// Reclamaciones guardadas en el navegador. `storage` es localStorage (o un falso en los tests).

export const CLAVE = 'cmdt.reclamaciones.v1';
export const ESTADOS = ['pendiente', 'enviada', 'cobrada', 'denegada'];

export function cargar(storage) {
  try {
    const lista = JSON.parse(storage.getItem(CLAVE));
    return Array.isArray(lista) ? lista : [];
  } catch {
    return []; // JSON roto: la app arranca vacía en vez de romperse.
  }
}

export function guardar(storage, lista) {
  storage.setItem(CLAVE, JSON.stringify(lista));
}

export function crear(datos) {
  return { ...datos, id: crypto.randomUUID(), estado: 'pendiente' };
}

export function cambiarEstado(lista, id, estado) {
  if (!ESTADOS.includes(estado)) throw new Error('Estado no válido');
  return lista.map((r) => (r.id === id ? { ...r, estado } : r));
}

export function borrar(lista, id) {
  return lista.filter((r) => r.id !== id);
}

// --- Copia de seguridad: pasar las reclamaciones a otro navegador o móvil ---

export function exportar(lista) {
  return JSON.stringify(lista, null, 2);
}

const FECHA = /^\d{4}-\d{2}-\d{2}$/;
const texto = (v) => typeof v === 'string' && v.length > 0;

// El archivo viene de fuera: solo se aceptan entradas con la forma que pinta la app.
// La URL del canal acaba en un href, así que solo https (nada de javascript:).
function esValida(c) {
  return c && texto(c.id) && texto(c.operador) && texto(c.producto) && texto(c.norma)
    && FECHA.test(c.fecha) && FECHA.test(c.limite)
    && Number.isFinite(c.importe) && ESTADOS.includes(c.estado)
    && c.canal && texto(c.canal.nombre) && /^https:\/\//.test(c.canal.url);
}

// --- Aviso de copia: ids que ya están en una copia descargada o importada ---
export const CLAVE_COPIA = 'cmdt.copiados.v1';

export function cargarCopiados(storage) {
  try {
    const ids = JSON.parse(storage.getItem(CLAVE_COPIA));
    return Array.isArray(ids) ? ids : [];
  } catch {
    return [];
  }
}

// Las cobradas ya están cerradas; el resto aún sirve (plazo, o la Junta si la deniegan).
export function sinCopia(lista, copiados) {
  return lista.filter((c) => c.estado !== 'cobrada' && !copiados.includes(c.id)).length;
}

// Une la copia con lo que ya hay. Si un id ya existe, manda la del navegador.
export function importar(contenido, actual) {
  let datos;
  try { datos = JSON.parse(contenido); } catch { datos = null; }
  if (!Array.isArray(datos)) throw new Error('El archivo no es una copia de «Mis reclamaciones».');
  const ids = new Set(actual.map((c) => c.id));
  const nuevas = datos.filter((c) => esValida(c) && !ids.has(c.id) && ids.add(c.id));
  return { lista: [...actual, ...nuevas], nuevas: nuevas.length, descartadas: datos.length - nuevas.length };
}
