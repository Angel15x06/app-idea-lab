// Capa de interfaz: conecta el formulario con la lógica pura de src/ (aquí no se calcula nada nuevo).
import { retrasoMinutos, leerPrecio, calcular } from './src/calculo.js';
import { fechaLimite, diasRestantes } from './src/plazos.js';
import { eventoICS } from './src/calendario.js';
import { textoReclamacion, textoSiguientePaso } from './src/texto.js';
import { JUNTAS as SEDES } from './src/juntas.js';
import { esferaSVG, leyenda } from './src/esfera.js';
import { cargar, guardar, crear, cambiarEstado, borrar, exportar, importar, ESTADOS, CLAVE_COPIA, cargarCopiados, sinCopia } from './src/almacen.js';

const $ = (id) => document.getElementById(id);
const form = $('formulario');
const salida = $('resultado');

// Fecha local de hoy en AAAA-MM-DD (toISOString daría la de UTC, que de madrugada es «ayer»).
const hoyISO = () => {
  const d = new Date();
  return new Date(d.getTime() - d.getTimezoneOffset() * 60000).toISOString().slice(0, 10);
};
const euros = (n) => `${n.toFixed(2).replace('.', ',')} €`; // espacio duro: el € no se queda solo en otra línea
const fechaES = (iso) => iso.split('-').reverse().join('-');
const esc = (s) => String(s).replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);

const nombreRegla = (r) =>
  r.ambito === 'ue' ? 'Mínimo europeo (Reglamento UE 2021/782)'
  : r.ambito === 'ley' ? 'Ley 9/2025, disposición adicional 31.ª'
  : `Compromiso de puntualidad de ${r.operador}`;

// Avisos que dependen de una regla concreta y no de un campo de reglas.json.
const AVISO_IRYO =
  'Según su formulario de reclamación, Iryo no paga si el retraso es por fuerza mayor o por limitaciones de velocidad ' +
  'de Adif anunciadas en su web antes de tu compra. Si compraste en otra web o en Casa Iryo, te paga con un vale (válido 6 meses). ' +
  'Hay que esperar 48 horas después del viaje para reclamar.';

let reglas = [];
let ultimo = null; // { viaje, resultados } del último cálculo, para «Copiar texto»

function rellenar(select, valores) {
  select.replaceChildren(...valores.map((v) => new Option(v, v)));
}

function productosDe(operador) {
  return [...new Set(reglas.filter((r) => r.operador === operador).flatMap((r) => r.productos))];
}

function mostrarError(id, mensaje, campos) {
  const p = $(id);
  p.textContent = mensaje;
  p.hidden = !mensaje;
  for (const c of campos) c.toggleAttribute('aria-invalid', Boolean(mensaje));
}

function leerFormulario() {
  const f = Object.fromEntries(new FormData(form));
  let ok = true;
  let precio, retrasoMin;
  try { precio = leerPrecio(f.precio); mostrarError('error-precio', '', [$('precio')]); }
  catch { ok = false; mostrarError('error-precio', 'Escribe el precio en euros, por ejemplo 45,90.', [$('precio')]); }
  try { retrasoMin = retrasoMinutos(f.prevista, f.real); mostrarError('error-horas', '', [$('prevista'), $('real')]); }
  catch { ok = false; mostrarError('error-horas', 'Indica la hora prevista y la hora real de llegada.', [$('prevista'), $('real')]); }
  if (!f.fecha) { ok = false; mostrarError('error-fecha', 'Indica la fecha del viaje.', [$('fecha')]); }
  else mostrarError('error-fecha', '', [$('fecha')]);
  if (!ok) return null;
  return {
    viaje: { operador: f.operador, producto: f.producto, numeroTren: f.numeroTren.trim(), fecha: f.fecha,
      prevista: f.prevista, real: f.real, precio, causaAdif: f.causaAdif === 'on' },
    retrasoMin,
  };
}

function importeTexto(r) {
  if (r.importe === 0) return '0,00 €';
  return r.soloVale ? `${euros(r.importe)} en vale` : euros(r.importe);
}

function avisos(r, viaje) {
  const a = [];
  if (r.excluidaAdif)
    a.push(r.regla.operador === 'Renfe'
      ? 'Renfe no paga su compromiso si el retraso se debe a las limitaciones de velocidad de Adif y compraste el billete desde el 31-01-2026. Si lo compraste antes, sí puedes pedirlo.'
      : `${r.regla.operador} no paga su compromiso si el retraso se debe a limitaciones de velocidad de Adif anunciadas antes de tu compra.`);
  if (viaje.causaAdif && r.regla.ambito === 'ue' && reglas.some((x) => x.operador === viaje.operador && x.excluyeAdif))
    a.push(`${viaje.operador} puede negarse también a este mínimo. El texto de reclamación le recuerda el art. 19.10 del Reglamento UE: los fallos de Adif no le eximen. Si te lo deniega, mira «¿No te pagan?» en Mis reclamaciones.`);
  if (r.regla.estado === 'en_disputa')
    a.push('En la ley, pero Renfe y otros operadores no la aplican: falta su desarrollo reglamentario. Puedes citarla, sin garantía de cobro.');
  if (r.soloVale) a.push('Se paga como vale para otro viaje, no en dinero.');
  if (r.bajoMinimo) a.push(`Son ${euros(r.regla.minimoPagoEur)} o menos: el Reglamento UE permite al operador no pagarla.`);
  if (!r.regla.verificada) a.push('Regla interpretada por nosotros: la fuente oficial no nombra este tren. Compruébala antes de reclamar.');
  if (r.regla.id === 'iryo') a.push(AVISO_IRYO);
  return a;
}

function filaRegla(r, i, viaje, hoy) {
  const limite = fechaLimite(viaje.fecha, r.regla.plazo);
  const quedan = diasRestantes(limite, hoy);
  const plazo = quedan < 0
    ? `<span class="caducada">Plazo vencido el ${fechaES(limite)}</span>`
    : `Hasta el ${fechaES(limite)} · ${quedan === 1 ? 'queda 1 día' : `quedan ${quedan} días`}`;
  const lista = avisos(r, viaje);
  const cobra = r.importe > 0;
  return `
  <article class="regla${r.mejor ? ' mejor' : ''}${cobra ? '' : ' sin-importe'}">
    <div class="regla-cabeza">
      <h3>${esc(nombreRegla(r.regla))}${r.mejor ? ' <span class="etiqueta">La que te conviene</span>' : ''}</h3>
      <p class="importe"><span>${importeTexto(r)}</span><small>${r.porcentaje} % del billete</small></p>
    </div>
    ${lista.length ? `<ul class="avisos">${lista.map((t) => `<li>${esc(t)}</li>`).join('')}</ul>` : ''}
    ${cobra ? `
    ${r.mejor ? '' : `<p class="plazo">${plazo}</p>
    <div class="acciones">
      <a class="boton" href="${esc(r.regla.canal.url)}" target="_blank" rel="noopener">${esc(r.regla.canal.nombre)}</a>
      <button type="button" class="boton secundario" data-copiar="${i}">Copiar texto de reclamación</button>
      <button type="button" class="boton secundario" data-guardar="${i}">Guardar reclamación</button>
    </div>`}
    <details data-texto="${i}"><summary>Ver el texto</summary><pre>${esc(textoReclamacion(viaje, r))}</pre></details>` : ''}
    <p class="fuente">Fuente: <a href="${esc(r.regla.fuente.url)}" target="_blank" rel="noopener">${esc(new URL(r.regla.fuente.url).hostname)}</a>, revisada el ${fechaES(r.regla.fuente.fecha)}</p>
  </article>`;
}

function pintar(viaje, retrasoMin) {
  const resultados = calcular({ ...viaje, retrasoMin }, reglas)
    .sort((a, b) => b.mejor - a.mejor); // la recomendada primero; el resto, en el orden de reglas.json
  ultimo = { viaje, resultados };
  const mejor = resultados.find((r) => r.mejor);
  const titular = mejor
    ? `<span>Te deben (estimado)</span> <strong>${importeTexto(mejor)}</strong>`
    : 'Con este retraso, ninguna regla en vigor te da indemnización';
  const hoy = hoyISO();
  const vencida = mejor && diasRestantes(fechaLimite(viaje.fecha, mejor.regla.plazo), hoy) < 0;
  const im = resultados.indexOf(mejor);
  const limite = mejor && fechaLimite(viaje.fecha, mejor.regla.plazo);
  const quedan = mejor && diasRestantes(limite, hoy);
  salida.innerHTML = `
    <h2 tabindex="-1">${titular}</h2>
    ${mejor ? `<p class="plazo-grande">${vencida ? `<span class="caducada">Plazo vencido el ${fechaES(limite)}</span>`
      : `Reclama antes del ${fechaES(limite)} · <b>${quedan === 1 ? 'queda 1 día' : `quedan ${quedan} días`}</b>`}</p>
    <div class="acciones principales">
      <a class="boton" href="${esc(mejor.regla.canal.url)}" target="_blank" rel="noopener">${esc(mejor.regla.canal.nombre)}</a>
      <button type="button" class="boton secundario" data-copiar="${im}">Copiar texto de reclamación</button>
      <button type="button" class="boton secundario" data-guardar="${im}">Guardar reclamación</button>
    </div>` : ''}
    <p class="resumen">${retrasoMin} minutos de retraso en un ${esc(viaje.producto)} de ${euros(viaje.precio)}.${
      mejor ? '' : ' Abajo tienes desde cuántos minutos paga cada regla.'}${
      vencida ? ' <strong class="caducada">Pero el plazo para reclamar ya ha vencido.</strong>' : ''}</p>
    ${resultados.map((r, i) => filaRegla(r, i, viaje, hoy)).join('')}
    ${mejor ? '' : `<ul class="umbrales">${resultados.map((r) =>
      `<li>${esc(nombreRegla(r.regla))}: desde ${r.regla.tramos[0].inclusivo ? '' : 'más de '}${r.regla.tramos[0].desdeMin} min</li>`).join('')}</ul>`}
    ${mejor ? `<section class="pruebas" aria-labelledby="pruebas-titulo">
      <h3 id="pruebas-titulo">Guarda las pruebas desde hoy</h3>
      <p>Si no te pagan y acudes a la Junta Arbitral, tendrás que aportarlas:</p>
      <ul>
        <li>El billete o el justificante de compra, con el localizador.</li>
        <li>Algo que muestre la hora real de llegada (${esc(viaje.real)}): una captura del panel de la estación o de la app del operador.</li>
        <li>La reclamación que envíes y la respuesta o el acuse de recibo, con su número.</li>
      </ul>
    </section>` : ''}
    <p class="legal">Orientativo, no es asesoramiento legal. Las reglas pueden cambiar: revisa la fuente de cada una.</p>
    <p class="estado-copia" role="status"></p>`;
  salida.hidden = false;
  const regla = (mejor ?? resultados.find((r) => r.regla.ambito === 'operador') ?? resultados[0]).regla;
  pintarEsfera(retrasoMin, regla, true);
  // El foco va al titular (lectores de pantalla), pero la vista se queda en la esfera para ver el arco y la cifra juntos.
  salida.querySelector('h2').focus({ preventScroll: true });
  const suave = !matchMedia('(prefers-reduced-motion: reduce)').matches;
  // En escritorio (dos columnas) el resultado está al lado de la esfera: se lleva a la vista su principio.
  const ancho = matchMedia('(min-width: 64rem)').matches;
  (ancho ? salida : $('esfera')).scrollIntoView({ block: ancho ? 'nearest' : 'start', behavior: suave ? 'smooth' : 'auto' });
}

// Esfera: los tramos de la regla como bandas y el retraso como arco. «dibujar» anima el arco una vez, al calcular.
function pintarEsfera(retrasoMin, regla, dibujar = false) {
  $('esfera-svg').innerHTML = esferaSVG({ retrasoMin: retrasoMin ?? 0, tramos: regla.tramos });
  $('esfera-svg').classList.toggle('dibuja', dibujar);
  $('esfera-min').textContent = retrasoMin === null ? '—' : `${retrasoMin} min`;
  $('esfera-sub').textContent = retrasoMin === null ? 'escribe las horas' : 'de retraso';
  $('esfera-regla').textContent = nombreRegla(regla);
  $('esfera-leyenda').innerHTML = leyenda(regla.tramos).map((t, i) => `<li><i class="muestra-${i}"></i>${esc(t)}</li>`).join('');
}

// Mientras escribes: la regla del operador elegido y el retraso, sin mostrar errores todavía.
function esferaEnVivo() {
  const regla = reglas.find((r) => r.ambito === 'operador' && r.operador === $('operador').value && r.productos.includes($('producto').value));
  if (!regla) return;
  let min = null;
  try { min = retrasoMinutos($('prevista').value, $('real').value); } catch { /* horas incompletas */ }
  pintarEsfera(min, regla);
}

async function copiar(i, boton) {
  const r = ultimo.resultados[i];
  const estado = salida.querySelector('.estado-copia');
  try {
    await navigator.clipboard.writeText(textoReclamacion(ultimo.viaje, r));
    boton.textContent = 'Copiado';
    estado.textContent = 'Texto copiado al portapapeles.';
  } catch {
    estado.textContent = 'No se pudo copiar. Abre «Ver el texto» y cópialo a mano.';
    salida.querySelector(`[data-texto="${i}"]`).open = true;
  }
}

// --- Mis reclamaciones (localStorage vía src/almacen.js) ---
let guardadas = [];

function persistir(lista) {
  try {
    guardar(localStorage, lista);
    guardadas = lista;
    return true;
  } catch { // modo privado o almacenamiento lleno: avisar en vez de perder el cambio en silencio
    $('estado-lista').textContent = 'No se pudo guardar en este navegador (¿modo privado o sin espacio?).';
    return false;
  }
}

function guardarReclamacion(i, boton) {
  const { viaje } = ultimo;
  const r = ultimo.resultados[i];
  const nueva = crear({
    operador: viaje.operador, producto: viaje.producto, numeroTren: viaje.numeroTren, fecha: viaje.fecha,
    norma: nombreRegla(r.regla), importe: r.importe, soloVale: Boolean(r.soloVale),
    limite: fechaLimite(viaje.fecha, r.regla.plazo), canal: r.regla.canal,
  });
  if (!persistir([nueva, ...guardadas])) return;
  boton.textContent = 'Guardada';
  boton.disabled = true;
  pintarLista();
  $('estado-lista').textContent = 'Reclamación guardada en «Mis reclamaciones».';
}

let abierta = null; // la ficha que el usuario acaba de tocar sigue abierta al repintar

function itemLista(c, hoy) {
  const quedan = diasRestantes(c.limite, hoy);
  const vencida = c.estado === 'pendiente' && quedan < 0;
  // El plazo solo urge mientras no se haya enviado; una enviada, cobrada o denegada ya no caduca.
  const linea = c.estado === 'denegada' ? '<span class="paso-junta">Siguiente paso: Junta</span>'
    : c.estado !== 'pendiente' ? ''
    : vencida ? `<span class="caducada">Plazo vencido el ${fechaES(c.limite)}</span>`
    : `<span class="dias">${quedan === 1 ? 'Queda 1 día' : `Quedan ${quedan} días`}</span>`;
  const titulo = `${c.producto} del ${fechaES(c.fecha)}${c.numeroTren ? ` (tren ${c.numeroTren})` : ''}`;
  const nombreEstado = c.estado[0].toUpperCase() + c.estado.slice(1);
  return `
  <li class="guardada${vencida ? ' vencida' : ''}">
    <details class="ficha" data-ficha="${esc(c.id)}"${c.id === abierta ? ' open' : ''}>
      <summary>
        <span class="ficha-texto"><b>${esc(titulo)}</b>
          <span class="ficha-linea"><span class="estado estado-${esc(c.estado)}">${esc(nombreEstado)}</span> ${linea}</span></span>
        <span class="ficha-importe">${esc(importeTexto(c))}<small>${esc(c.operador)}</small></span>
      </summary>
      ${c.estado === 'denegada' || c.estado === 'enviada' ? siguientePaso(c) : ''}
      <p class="fuente">${esc(c.norma)}${c.estado === 'pendiente' ? ` · plazo hasta el ${fechaES(c.limite)}` : ''}</p>
      <div class="acciones">
        <label class="estado-campo">Estado
          <select data-estado="${esc(c.id)}">${ESTADOS.map((e) =>
            `<option value="${e}"${e === c.estado ? ' selected' : ''}>${e[0].toUpperCase() + e.slice(1)}</option>`).join('')}</select>
        </label>
        ${c.estado === 'denegada' ? '' : `<a class="boton secundario" href="${esc(c.canal.url)}" target="_blank" rel="noopener">${esc(c.canal.nombre)}</a>`}
        ${c.estado === 'pendiente' && !vencida ? `<button type="button" class="boton secundario" data-calendario="${esc(c.id)}">Añadir plazo al calendario</button>` : ''}
        <button type="button" class="boton secundario" data-borrar="${esc(c.id)}">Borrar</button>
      </div>
    </details>
  </li>`;
}

// Fuentes abiertas el 2026-12-06: Juntas Arbitrales (Ministerio de Transportes) y arts. 28 y 33 del Reglamento (UE) 2021/782.
const JUNTAS = 'https://www.transportes.gob.es/transporte-terrestre/servicios-al-transportista/juntas-arbitrales/juntas-arbitrales-del-transporte-funcionamiento';
const REGLAMENTO = 'https://eur-lex.europa.eu/legal-content/ES/TXT/?uri=CELEX:32021R0782';
// Leídos en el BOE el 2026-12-10: art. 38 LOTT (presunción hasta 15.000 €) y art. 9 ROTT (escrito, vista, desistimiento).
const LOTT = 'https://www.boe.es/buscar/act.php?id=BOE-A-1987-17803#a38';
const ROTT = 'https://www.boe.es/buscar/act.php?id=BOE-A-1990-24442#a9.';
// Leído en el BOE el 2026-12-13: art. 7.2 ROTT (Junta del origen, del destino o del domicilio de la empresa, a elección del demandante).
const ROTT7 = 'https://www.boe.es/buscar/act.php?id=BOE-A-1990-24442#a7.';

function siguientePaso(c) {
  const cuando = c.estado === 'denegada'
    ? 'Si la han denegado, tienes 3 meses desde la denegación para acudir al Ministerio de Transportes (organismo nacional).'
    : 'Deben contestarte en un mes (art. 28.2). Si pasan 3 meses sin respuesta, puedes acudir al Ministerio de Transportes (art. 33).';
  return `
    <details class="siguiente"${c.estado === 'denegada' ? ' open' : ''}>
      <summary>¿No te pagan? Siguiente paso</summary>
      <p>Lleva la reclamación a la <a href="${JUNTAS}" target="_blank" rel="noopener">Junta Arbitral del Transporte</a> de tu comunidad:
        es gratuita, no necesitas abogado y su laudo obliga como una sentencia. Hasta 15.000 € se entiende que la empresa acepta
        la Junta salvo que te dijera lo contrario antes del viaje (<a href="${LOTT}" target="_blank" rel="noopener">art. 38 LOTT</a>).
        Rellena los huecos entre corchetes. <strong>Te citarán a una vista: si no vas, la Junta te da por desistido</strong>
        (en reclamaciones de hasta 100 € puede hacerse por escrito; <a href="${ROTT}" target="_blank" rel="noopener">art. 9 ROTT</a>).
        ${cuando} <a href="${REGLAMENTO}" target="_blank" rel="noopener">Reglamento (UE) 2021/782</a>.</p>
      <pre>${esc(textoSiguientePaso(c))}</pre>
      <button type="button" class="boton secundario" data-copiar-paso="${esc(c.id)}">Copiar escrito para la Junta</button>
      <details class="sedes">
        <summary>¿Dónde lo presento? Trámite en línea de tu comunidad</summary>
        <p>Tú eliges la Junta: la del origen o destino del viaje, o la del domicilio de la empresa
          (<a href="${ROTT7}" target="_blank" rel="noopener">art. 7.2 ROTT</a>). Para presentarlo en línea casi todas piden Cl@ve, DNI electrónico o certificado.</p>
        <ul>${SEDES.map((j) => j.url
          ? `<li><a href="${esc(j.url)}" target="_blank" rel="noopener">${esc(j.comunidad)}</a> <span>(${esc(j.nota)})</span></li>`
          : j.territorios
          ? `<li>${esc(j.comunidad)}: ${j.territorios.map((t) => `<a href="${esc(t.url)}" target="_blank" rel="noopener">${esc(t.nombre)}</a>`).join(', ')} <span>(${esc(j.nota)})</span></li>`
          : `<li>${esc(j.comunidad)} <span>(no hemos encontrado trámite en línea: mira la web de tu comunidad o ve en persona)</span></li>`).join('')}</ul>
      </details>
    </details>`;
}

function descargar(texto, type, download) {
  const url = URL.createObjectURL(new Blob([texto], { type }));
  Object.assign(document.createElement('a'), { href: url, download }).click();
  setTimeout(() => URL.revokeObjectURL(url)); // tras el click, o algunos navegadores cancelan la descarga
}

let copiados = [];

function marcarCopiados(ids) {
  copiados = [...new Set([...copiados, ...ids])];
  try { localStorage.setItem(CLAVE_COPIA, JSON.stringify(copiados)); } catch { /* sin almacenamiento: el aviso volverá, no se pierde nada */ }
}

function pintarLista() {
  const hoy = hoyISO();
  const n = sinCopia(guardadas, copiados);
  $('aviso-copia').hidden = n === 0;
  $('aviso-copia').textContent = `${n === 1 ? 'Tienes 1 reclamación' : `Tienes ${n} reclamaciones`} sin copia de seguridad. `
    + 'Si pasas semanas sin abrir la app, el navegador puede borrar sus datos (pasa en iPhone). Descarga una copia y guárdala en tus archivos.';
  $('vacia').hidden = guardadas.length > 0;
  $('ir-mis').innerHTML = guardadas.length ? `Reclamaciones<span class="contador">${guardadas.length}</span>` : 'Mis reclamaciones';
  $('ir-mis').setAttribute('aria-label', guardadas.length ? `Mis reclamaciones (${guardadas.length})` : 'Mis reclamaciones');
  $('exportar').disabled = guardadas.length === 0;
  $('lista').innerHTML = [...guardadas]
    .sort((a, b) => a.limite.localeCompare(b.limite)) // lo que vence antes, arriba
    .map((c) => itemLista(c, hoy)).join('');
}

async function iniciar() {
  try { guardadas = cargar(localStorage); copiados = cargarCopiados(localStorage); } catch { guardadas = []; } // localStorage puede estar bloqueado
  pintarLista();
  $('lista').addEventListener('change', (e) => {
    const id = e.target.dataset.estado;
    abierta = id ?? abierta;
    if (id && persistir(cambiarEstado(guardadas, id, e.target.value))) {
      pintarLista();
      $('estado-lista').textContent = 'Estado actualizado.';
    }
  });
  $('lista').addEventListener('click', (e) => {
    const paso = e.target.closest('[data-copiar-paso]');
    if (paso) {
      const c = guardadas.find((g) => g.id === paso.dataset.copiarPaso);
      navigator.clipboard.writeText(textoSiguientePaso(c)).then(
        () => { paso.textContent = 'Copiado'; $('estado-lista').textContent = 'Escrito copiado al portapapeles.'; },
        () => { $('estado-lista').textContent = 'No se pudo copiar. Selecciona el texto y cópialo a mano.'; });
      return;
    }
    const cal = e.target.closest('[data-calendario]')?.dataset.calendario;
    if (cal) {
      const c = guardadas.find((g) => g.id === cal);
      descargar(eventoICS(c, new Date()), 'text/calendar', `plazo-${c.limite}.ics`);
      $('estado-lista').textContent = 'Recordatorio descargado. Ábrelo para añadirlo a tu calendario.';
      return;
    }
    const id = e.target.closest('[data-borrar]')?.dataset.borrar;
    if (!id || !confirm('¿Borrar esta reclamación? No se puede deshacer.')) return;
    if (persistir(borrar(guardadas, id))) {
      pintarLista();
      $('estado-lista').textContent = 'Reclamación borrada.';
    }
  });

  $('exportar').addEventListener('click', () => {
    descargar(exportar(guardadas), 'application/json', `mis-reclamaciones-${hoyISO()}.json`);
    marcarCopiados(guardadas.map((c) => c.id));
    pintarLista();
    $('estado-lista').textContent = 'Copia descargada. Ábrela con «Importar copia» en el otro móvil o navegador.';
  });
  $('importar').addEventListener('click', () => $('archivo').click());
  $('archivo').addEventListener('change', async (e) => {
    const f = e.target.files[0];
    e.target.value = ''; // permite volver a elegir el mismo archivo
    if (!f) return;
    try {
      const r = importar(await f.text(), guardadas);
      const antes = new Set(guardadas.map((c) => c.id));
      if (!persistir(r.lista)) return;
      marcarCopiados(r.lista.filter((c) => !antes.has(c.id)).map((c) => c.id)); // ya están en ese archivo
      pintarLista();
      $('estado-lista').textContent = `Reclamaciones añadidas: ${r.nuevas}.`
        + (r.descartadas ? ` Omitidas: ${r.descartadas} (repetidas o incompletas).` : '');
    } catch (err) {
      $('estado-lista').textContent = err.message;
    }
  });

  try {
    reglas = await (await fetch('reglas.json')).json();
  } catch {
    salida.hidden = false;
    salida.innerHTML = '<p class="error">No se pudieron cargar las reglas. Recarga la página.</p>';
    return;
  }
  const operadores = [...new Set(reglas.filter((r) => r.ambito === 'operador').map((r) => r.operador))];
  rellenar($('operador'), operadores);
  rellenar($('producto'), productosDe(operadores[0]));
  $('operador').addEventListener('change', (e) => rellenar($('producto'), productosDe(e.target.value)));
  for (const id of ['operador', 'producto', 'prevista', 'real']) $(id).addEventListener('input', esferaEnVivo);
  $('operador').addEventListener('change', esferaEnVivo); // tras rellenar los productos
  esferaEnVivo();
  $('fecha').value = hoyISO();
  $('fecha').max = hoyISO();

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const datos = leerFormulario();
    if (datos) return pintar(datos.viaje, datos.retrasoMin);
    salida.hidden = true; // no dejar a la vista un resultado de datos anteriores
    form.querySelector('[aria-invalid]')?.focus();
  });
  salida.addEventListener('click', (e) => {
    const b = e.target.closest('[data-copiar]');
    if (b) copiar(+b.dataset.copiar, b);
    const g = e.target.closest('[data-guardar]');
    if (g) guardarReclamacion(+g.dataset.guardar, g);
  });
}

iniciar();

// Sin service worker (navegador antiguo o file://) la app sigue funcionando, solo que sin modo offline.
if ('serviceWorker' in navigator) navigator.serviceWorker.register('sw.js').catch(() => {});
