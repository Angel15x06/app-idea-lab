// Comprueba que siguen vivos los enlaces externos de la app (reglas, Juntas, BOE...).
// Uso: npm run enlaces   (opcional: PLAYWRIGHT_CORE=<ruta a playwright-core> para reintentar en Chrome)
import { readFile } from 'node:fs/promises';
import { fileURLToPath, pathToFileURL } from 'node:url';

export const ARCHIVOS = ['reglas.json', 'src/juntas.js', 'src/texto.js', 'app.js', 'index.html', 'calcular.html'];

// Devuelve las URLs https distintas del texto, en orden de aparición.
export function extraerEnlaces(texto) {
  return [...new Set(texto.match(/https:\/\/[^\s"'`<>)\]]+/g) ?? [])];
}

const NAVEGADOR = { 'user-agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0 Safari/537.36' };

async function conFetch(url) {
  try {
    const r = await fetch(url, { headers: NAVEGADOR, redirect: 'follow', signal: AbortSignal.timeout(20000) });
    return r.status;
  } catch (e) {
    return `error: ${e.cause?.code ?? e.name}`;
  }
}

// Algunas webs oficiales (el Ministerio) devuelven 404 a cualquier cliente que no sea un navegador.
async function conNavegador(urls) {
  const ruta = process.env.PLAYWRIGHT_CORE;
  if (!ruta || urls.length === 0) return new Map();
  const { chromium } = await import(pathToFileURL(ruta + '/index.mjs').href);
  // Con ventana: en modo oculto el Ministerio da 404 y la sede de Murcia, una página antibots.
  const nav = await chromium.launch({ channel: 'chrome', headless: false });
  const res = new Map();
  try {
    const page = await nav.newPage();
    for (const url of urls) {
      try {
        const r = await page.goto(url, { waitUntil: 'load', timeout: 45000 });
        const titulo = await page.title();
        // Un 200 con título de captcha o de «no encontrada» no cuenta como vivo.
        res.set(url, !r ? 'sin respuesta' : /captcha|no encontrada|not found/i.test(titulo) ? `${r.status()} «${titulo}»` : r.status());
      } catch (e) {
        res.set(url, `error: ${e.name}`);
      }
    }
  } finally {
    await nav.close();
  }
  return res;
}

const vivo = (s) => typeof s === 'number' && s < 400;

async function main() {
  const raiz = fileURLToPath(new URL('..', import.meta.url));
  const textos = await Promise.all(ARCHIVOS.map((a) => readFile(raiz + a, 'utf8')));
  const urls = extraerEnlaces(textos.join('\n'));
  // De una en una: con las 23 a la vez, Node agotaba el tiempo de conexión en casi todas.
  const fetchs = [];
  for (const url of urls) fetchs.push(await conFetch(url));
  const dudosas = urls.filter((_, i) => !vivo(fetchs[i]));
  const nav = await conNavegador(dudosas);
  let muertos = 0;
  urls.forEach((url, i) => {
    const final = nav.has(url) ? nav.get(url) : fetchs[i];
    const ok = vivo(final);
    if (!ok) muertos++;
    const via = nav.has(url) ? ` (fetch ${fetchs[i]}, Chrome ${final})` : ` (${final})`;
    console.log(`${ok ? 'OK   ' : 'FALLA'} ${url}${via}`);
  });
  console.log(`\n${urls.length} enlaces, ${muertos} fallan${process.env.PLAYWRIGHT_CORE ? '' : ' (sin reintento en Chrome: define PLAYWRIGHT_CORE)'}.`);
  process.exitCode = muertos ? 1 : 0;
}

if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]) await main();
