// Portada: el ejemplo de la esfera y los tramos de cada tren, con las mismas reglas que la calculadora.
import { calcular } from './src/calculo.js';
import { esferaSVG, leyenda } from './src/esfera.js';
import { euros } from './src/texto.js';
import { cargar } from './src/almacen.js';

const $ = (id) => document.getElementById(id);
const EJEMPLO = { operador: 'Renfe', producto: 'AVE', precio: 60 };
const MAX = 120; // minutos que abarcan el control y las barras
const NOMBRES = {
  'renfe-alta-velocidad': 'AVE, Avlo e Intercity', 'renfe-avant': 'Avant', 'renfe-regional': 'Regional',
  'renfe-media-distancia': 'Media Distancia', 'renfe-alvia': 'Alvia', iryo: 'Iryo', ouigo: 'Ouigo',
};

function filaTren(r) {
  const bandas = r.tramos.map((t, i) => {
    const hasta = r.tramos[i + 1]?.desdeMin ?? MAX;
    return `<span class="tramo paga-${t.porcentaje}" style="left:${t.desdeMin / MAX * 100}%;width:${(hasta - t.desdeMin) / MAX * 100}%">${t.porcentaje} %${t.soloVale ? ' vale' : ''}</span>`;
  }).join('');
  return `<li><p>${NOMBRES[r.id]}${r.verificada ? '' : ' <small>(sin confirmar)</small>'}</p>
    <div class="pista" aria-hidden="true">${bandas}</div><span class="solo-lector">${leyenda(r.tramos).join('; ')}</span></li>`;
}

function pintar(min, reglas) {
  const resultados = calcular({ ...EJEMPLO, retrasoMin: min }, reglas);
  const { tramos } = resultados.find((r) => r.regla.ambito === 'operador').regla;
  const importe = resultados.find((r) => r.mejor)?.importe ?? 0;
  $('esfera-svg').innerHTML = esferaSVG({ retrasoMin: min, tramos });
  $('min').textContent = `${min} min`;
  $('frase').textContent = importe ? 'Te deben' : `Aún nada: paga desde ${tramos[0].desdeMin} min`;
  $('euros').textContent = euros(importe);
  $('euros').classList.toggle('nada', !importe);
  $('retraso').setAttribute('aria-valuetext', `${min} minutos: te deben ${euros(importe)}`);
  $('retraso').style.setProperty('--r', min / MAX);
  $('tramos').style.setProperty('--r', min / MAX);
}

try {
  const n = cargar(localStorage).length;
  if (n) {
    $('ir-mis').innerHTML = `Reclamaciones<span class="contador">${n}</span>`;
    $('ir-mis').setAttribute('aria-label', `Mis reclamaciones (${n})`);
  }
} catch { /* localStorage bloqueado: el enlace se queda sin contador */ }

try {
  const reglas = await (await fetch('reglas.json')).json();
  $('trenes').innerHTML = reglas.filter((r) => NOMBRES[r.id])
    .sort((a, b) => a.tramos[0].desdeMin - b.tramos[0].desdeMin).map(filaTren).join('');
  $('esfera-svg').classList.add('dibuja'); // el arco se dibuja una vez, al abrir
  pintar(+$('retraso').value, reglas);
  $('retraso').addEventListener('input', (e) => {
    $('esfera-svg').classList.remove('dibuja');
    pintar(+e.target.value, reglas);
  });
} catch {
  $('trenes').innerHTML = '<li class="error">No se pudieron cargar las reglas. Recarga la página.</li>';
}
