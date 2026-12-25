// Lógica pura del cálculo de indemnizaciones (sin DOM). Recibe las reglas de reglas.json.

const aMinutos = (hhmm) => {
  const m = /^(\d{1,2}):(\d{2})$/.exec(String(hhmm).trim());
  if (!m || +m[1] > 23 || +m[2] > 59) throw new Error('Hora no válida');
  return +m[1] * 60 + +m[2];
};

// Si la llegada real es "antes" que la prevista, el tren cruzó la medianoche: se suma un día.
export function retrasoMinutos(prevista, real) {
  const d = aMinutos(real) - aMinutos(prevista);
  return d < 0 ? d + 24 * 60 : d;
}

export function leerPrecio(texto) {
  const n = Number(String(texto).trim().replace(',', '.'));
  if (!String(texto).trim() || !Number.isFinite(n) || n <= 0) throw new Error('Precio no válido');
  return n;
}

const aplica = (r, operador, producto) =>
  (r.productos.includes(producto) || r.productos.includes('*')) &&
  (r.ambito !== 'operador' || r.operador === operador);

// Tramo más alto que se cumple. Renfe mezcla «igual o superior» (inclusivo) y «superior» (no inclusivo).
const tramoAplicado = (tramos, min) =>
  tramos.filter((t) => (t.inclusivo ? min >= t.desdeMin : min > t.desdeMin)).at(-1);

export function calcular({ operador, producto, precio, retrasoMin, causaAdif = false }, reglas) {
  const centimos = Math.round(precio * 100); // en céntimos para evitar errores de coma flotante
  const res = reglas
    .filter((r) => aplica(r, operador, producto))
    .map((regla) => {
      const tramo = tramoAplicado(regla.tramos, retrasoMin);
      const porcentaje = tramo?.porcentaje ?? 0;
      const importe = Math.round((centimos * porcentaje) / 100) / 100;
      // Art. 19.8 del Reglamento (UE) 2021/782: no se paga si son «4 € o menos».
      const bajoMinimo = regla.minimoPagoEur !== null && importe > 0 && importe <= regla.minimoPagoEur;
      // El operador no paga su compromiso si el retraso viene de las limitaciones de Adif (billetes desde 31-01-2026).
      const excluidaAdif = causaAdif && regla.excluyeAdif === true;
      return { regla, porcentaje, importe, bajoMinimo, soloVale: tramo?.soloVale === true, excluidaAdif, mejor: false };
    });
  // «mejor» = mayor importe cobrable de una regla vigente (la Ley 9/2025 en disputa nunca lo es).
  const candidatas = res.filter((r) => r.regla.estado === 'vigente' && r.importe > 0 && !r.bajoMinimo && !r.excluidaAdif);
  const mejor = candidatas.reduce((a, b) => (b.importe > a.importe ? b : a), candidatas[0]);
  if (mejor) mejor.mejor = true;
  return res;
}
