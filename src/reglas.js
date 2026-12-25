// Valida una fila de reglas.json. Devuelve la lista de errores (vacía si es válida).
const AMBITOS = ['operador', 'ue', 'ley'];
const ESTADOS = ['vigente', 'en_disputa'];
const esUrl = (u) => typeof u === 'string' && /^https?:\/\//.test(u);
const esFecha = (f) => typeof f === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(f);
const esNum = (n) => typeof n === 'number' && Number.isFinite(n);

export function validarRegla(r) {
  if (!r || typeof r !== 'object') return ['la regla no es un objeto'];
  const e = [];
  if (typeof r.id !== 'string' || !r.id) e.push('id vacío');
  if (!AMBITOS.includes(r.ambito)) e.push(`ambito desconocido: ${r.ambito}`);
  if (r.ambito === 'operador' && (typeof r.operador !== 'string' || !r.operador)) e.push('operador vacío');
  if (!Array.isArray(r.productos) || r.productos.length === 0) e.push('productos vacío');

  if (!Array.isArray(r.tramos) || r.tramos.length === 0) e.push('tramos vacío');
  else r.tramos.forEach((t, i) => {
    if (!esNum(t.desdeMin) || t.desdeMin < 0) e.push(`tramos[${i}].desdeMin no válido`);
    if (typeof t.inclusivo !== 'boolean') e.push(`tramos[${i}].inclusivo no es booleano`);
    if (!esNum(t.porcentaje) || t.porcentaje < 0 || t.porcentaje > 100) e.push(`tramos[${i}].porcentaje fuera de 0–100`);
    if ('soloVale' in t && typeof t.soloVale !== 'boolean') e.push(`tramos[${i}].soloVale no es booleano`);
    if (i > 0 && !(t.desdeMin > r.tramos[i - 1].desdeMin)) e.push('tramos desordenados: desdeMin debe crecer');
  });

  if (r.minimoPagoEur !== null && !(esNum(r.minimoPagoEur) && r.minimoPagoEur >= 0)) e.push('minimoPagoEur no válido');
  const p = r.plazo ?? {};
  if (!(esNum(p.dias) && p.dias > 0) && !(esNum(p.meses) && p.meses > 0)) e.push('plazo sin dias ni meses');
  if (!r.canal?.nombre || !esUrl(r.canal?.url)) e.push('canal sin nombre o url');
  if (!ESTADOS.includes(r.estado)) e.push(`estado desconocido: ${r.estado}`);
  if (typeof r.verificada !== 'boolean') e.push('verificada no es booleano');
  if ('excluyeAdif' in r && typeof r.excluyeAdif !== 'boolean') e.push('excluyeAdif no es booleano');
  if (!esUrl(r.fuente?.url) || !esFecha(r.fuente?.fecha)) e.push('fuente sin url o fecha AAAA-MM-DD');
  return e;
}
