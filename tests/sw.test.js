import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, existsSync, readdirSync } from 'node:fs';

const raiz = new URL('../', import.meta.url);
const sw = readFileSync(new URL('sw.js', raiz), 'utf8');
const archivos = [...sw.match(/const ARCHIVOS = \[([\s\S]*?)\];/)[1].matchAll(/'([^']+)'/g)].map((m) => m[1]);

// Si falta un archivo, cache.addAll falla entero y la app no funciona offline.
test('todos los archivos precacheados existen', () => {
  for (const a of archivos.filter((a) => a !== './')) {
    assert.ok(existsSync(new URL(a, raiz)), `falta ${a}`);
  }
});

test('todo el código de src/ está precacheado', () => {
  for (const f of readdirSync(new URL('src/', raiz))) {
    assert.ok(archivos.includes(`src/${f}`), `src/${f} no está en ARCHIVOS`);
  }
});

test('los iconos del manifest están precacheados', () => {
  const manifest = JSON.parse(readFileSync(new URL('manifest.webmanifest', raiz), 'utf8'));
  for (const i of manifest.icons) assert.ok(archivos.includes(i.src), `${i.src} no está en ARCHIVOS`);
});

test('las dos páginas y sus scripts están precacheados', () => {
  for (const pagina of ['index.html', 'calcular.html']) {
    assert.ok(archivos.includes(pagina), `${pagina} no está en ARCHIVOS`);
    const html = readFileSync(new URL(pagina, raiz), 'utf8');
    for (const [, script] of html.matchAll(/<script[^>]+src="([^"]+)"/g)) assert.ok(archivos.includes(script), `${script} no está en ARCHIVOS`);
  }
});

test('la app instalada abre la calculadora y conserva su identidad', () => {
  const manifest = JSON.parse(readFileSync(new URL('manifest.webmanifest', raiz), 'utf8'));
  assert.equal(manifest.start_url, 'calcular.html');
  assert.equal(manifest.id, '/app-idea-lab/'); // sin id, cambiar start_url la convertiría en otra app
});
