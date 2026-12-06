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
