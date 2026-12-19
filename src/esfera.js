// Esfera del retraso: una vuelta de reloj en SVG con los tramos de la regla como bandas y el retraso como arco.
const C = 120; // centro del viewBox 240 × 240
const R = 96; // radio de bandas y arco

// La vuelta más corta (60, 120 o 180 min) que deja al menos 30 min de banda tras el último tramo.
export function escalaMin(tramos) {
  const ultimo = tramos.at(-1).desdeMin;
  return [60, 120, 180].find((e) => e >= ultimo + 30) ?? ultimo + 60;
}

const punto = (min, escala, r = R) => {
  const a = (min / escala) * 2 * Math.PI;
  return [(C + r * Math.sin(a)).toFixed(1), (C - r * Math.cos(a)).toFixed(1)];
};

const arco = (desde, hasta, escala) => {
  const [x1, y1] = punto(desde, escala);
  const [x2, y2] = punto(hasta, escala);
  const largo = (hasta - desde) / escala > 0.5 ? 1 : 0;
  return `M${x1} ${y1} A${R} ${R} 0 ${largo} 1 ${x2} ${y2}`;
};

export function esferaSVG({ retrasoMin, tramos }) {
  const escala = escalaMin(tramos);
  const marcas = Array.from({ length: 12 }, (_, i) => {
    const [x1, y1] = punto(i, 12, 112);
    const [x2, y2] = punto(i, 12, i % 3 ? 106 : 100);
    return `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}"/>`;
  }).join('');
  const bandas = tramos.map((t, i) =>
    `<path class="banda banda-${i}" d="${arco(t.desdeMin, Math.min(tramos[i + 1]?.desdeMin ?? escala, escala), escala)}"/>`).join('');
  const min = Math.max(0, retrasoMin);
  const fin = Math.min(min, escala);
  const [px, py] = punto(fin, escala);
  const retraso = min === 0 ? ''
    : min >= escala ? `<circle class="arco" cx="${C}" cy="${C}" r="${R}" pathLength="1" transform="rotate(-90 ${C} ${C})"/>`
    : `<path class="arco" d="${arco(0, fin, escala)}" pathLength="1"/><circle class="punta" cx="${px}" cy="${py}" r="8"/>`;
  return `<svg viewBox="0 0 240 240" aria-hidden="true" focusable="false">
    <circle class="cara" cx="${C}" cy="${C}" r="116"/>
    <g class="marcas">${marcas}</g>
    ${bandas}${retraso}
    ${[0, ...tramos.map((t) => t.desdeMin)].map((m) => {
      const [x, y] = punto(m, escala, 74); // por dentro de la banda, en el minuto donde empieza cada tramo
      return `<text class="cifra-marca" x="${x}" y="${(+y + 4).toFixed(1)}">${m}′</text>`;
    }).join('')}
  </svg>`;
}

export const leyenda = (tramos) => tramos.map((t) =>
  `${t.inclusivo ? 'Desde' : 'Más de'} ${t.desdeMin}′: ${t.porcentaje} %${t.soloVale ? ' en vale' : ''}`);
