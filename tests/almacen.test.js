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
