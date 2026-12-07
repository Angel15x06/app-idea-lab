import { test } from 'node:test';
import assert from 'node:assert/strict';
import { cargar, guardar, crear, cambiarEstado, borrar, CLAVE } from '../src/almacen.js';

// Imitación mínima de localStorage: solo lo que usa el almacén.
const falso = (inicial = {}) => {
  const datos = { ...inicial };
  return { getItem: (k) => (k in datos ? datos[k] : null), setItem: (k, v) => { datos[k] = String(v); }, datos };
};

test('ida y vuelta guardar/cargar con la clave v1', () => {
  const s = falso();
  const lista = [crear({ operador: 'Renfe', importe: 12.5 })];
  guardar(s, lista);
  assert.equal(CLAVE, 'cmdt.reclamaciones.v1');
  assert.ok(CLAVE in s.datos);
  assert.deepEqual(cargar(s), lista);
});

test('JSON roto, clave ausente o algo que no es lista → []', () => {
  assert.deepEqual(cargar(falso()), []);
  assert.deepEqual(cargar(falso({ [CLAVE]: '{roto' })), []);
  assert.deepEqual(cargar(falso({ [CLAVE]: '{"a":1}' })), []);
});

test('crear: id único, estado pendiente y conserva los datos', () => {
  const a = crear({ operador: 'Ouigo' }), b = crear({ operador: 'Ouigo' });
  assert.equal(a.estado, 'pendiente');
  assert.equal(a.operador, 'Ouigo');
  assert.notEqual(a.id, b.id);
});

test('cambiarEstado no muta la lista original', () => {
  const r = crear({ operador: 'Iryo' });
  const lista = [r];
  const nueva = cambiarEstado(lista, r.id, 'enviada');
  assert.equal(nueva[0].estado, 'enviada');
  assert.equal(lista[0].estado, 'pendiente');
  assert.notEqual(nueva, lista);
});

test('cambiarEstado rechaza estados desconocidos', () => {
  const r = crear({});
  assert.throws(() => cambiarEstado([r], r.id, 'perdida'), /Estado no válido/);
});

test('borrar quita solo esa reclamación sin mutar', () => {
  const a = crear({}), b = crear({});
  const lista = [a, b];
  assert.deepEqual(borrar(lista, a.id), [b]);
  assert.equal(lista.length, 2);
});

// --- Copia de seguridad (exportar / importar JSON) ---
import { exportar, importar } from '../src/almacen.js';

const valida = (extra = {}) => ({
  ...crear({
    operador: 'Renfe', producto: 'AVE', fecha: '2026-11-20', norma: 'Renfe AVE', importe: 30,
    limite: '2027-11-20', canal: { nombre: 'Web de Renfe', url: 'https://www.renfe.com' },
  }),
  ...extra,
});

test('exportar → importar en un navegador vacío devuelve las mismas reclamaciones', () => {
  const lista = [valida(), valida({ estado: 'enviada' })];
  const r = importar(exportar(lista), []);
  assert.deepEqual(r.lista, lista);
  assert.equal(r.nuevas, 2);
  assert.equal(r.descartadas, 0);
});

test('importar no duplica ni pisa las que ya están (mismo id)', () => {
  const a = valida();
  const copia = exportar([{ ...a, estado: 'cobrada' }, valida()]);
  const r = importar(copia, [a]);
  assert.equal(r.lista.length, 2);
  assert.equal(r.lista.find((x) => x.id === a.id).estado, 'pendiente'); // manda la del navegador
  assert.equal(r.nuevas, 1);
});

test('importar descarta entradas incompletas o peligrosas', () => {
  const malas = [
    { id: 'x' },
    valida({ estado: 'inventado' }),
    valida({ limite: 'mañana' }),
    valida({ importe: '30' }),
    valida({ canal: { nombre: 'x', url: 'javascript:alert(1)' } }),
  ];
  const r = importar(JSON.stringify([...malas, valida()]), []);
  assert.equal(r.nuevas, 1);
  assert.equal(r.descartadas, 5);
});

// --- Aviso de copia: reclamaciones en curso que no están en ninguna copia descargada ---
import { sinCopia, cargarCopiados, CLAVE_COPIA } from '../src/almacen.js';

test('sinCopia cuenta las no cobradas que no están en la última copia', () => {
  const p = valida(), e = valida({ estado: 'enviada' }), c = valida({ estado: 'cobrada' }), d = valida({ estado: 'denegada' });
  assert.equal(sinCopia([p, e, c, d], []), 3); // la cobrada ya está cerrada; la denegada aún puede ir a la Junta
  assert.equal(sinCopia([p, e], [p.id]), 1);
  assert.equal(sinCopia([p, e], [p.id, e.id]), 0);
  assert.equal(sinCopia([], []), 0);
});

test('cargarCopiados: clave ausente, JSON roto o no lista → []', () => {
  assert.deepEqual(cargarCopiados(falso()), []);
  assert.deepEqual(cargarCopiados(falso({ [CLAVE_COPIA]: '{roto' })), []);
  assert.deepEqual(cargarCopiados(falso({ [CLAVE_COPIA]: '{"a":1}' })), []);
  assert.deepEqual(cargarCopiados(falso({ [CLAVE_COPIA]: '["a","b"]' })), ['a', 'b']);
});

test('importar un archivo que no es una copia lanza error', () => {
  assert.throws(() => importar('{roto', []), /no es una copia/);
  assert.throws(() => importar('{"a":1}', []), /no es una copia/);
});
