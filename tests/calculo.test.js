import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { retrasoMinutos, leerPrecio, calcular } from '../src/calculo.js';

const reglas = JSON.parse(readFileSync(new URL('../reglas.json', import.meta.url), 'utf8'));
const porId = (res, id) => res.find((r) => r.regla.id === id);
const renfe = (producto, precio, retrasoMin) =>
  calcular({ operador: 'Renfe', producto, precio, retrasoMin }, reglas);

test('retraso normal en minutos', () => {
  assert.equal(retrasoMinutos('10:00', '11:10'), 70);
});

test('medianoche: 23:50 → 00:35 son 45 min, no negativo', () => {
  assert.equal(retrasoMinutos('23:50', '00:35'), 45);
});

test('hora mal escrita lanza error', () => {
  assert.throws(() => retrasoMinutos('25:00', '10:00'), /Hora no válida/);
  assert.throws(() => retrasoMinutos('', '10:00'), /Hora no válida/);
});

test('precio con coma', () => {
  assert.equal(leerPrecio('45,90'), 45.9);
  assert.equal(leerPrecio(' 60 '), 60);
});

test('precio vacío, negativo o no numérico lanza error', () => {
  for (const t of ['', '   ', '0', '-3', 'abc', '12abc']) {
    assert.throws(() => leerPrecio(t), /Precio no válido/, `«${t}»`);
  }
});

test('umbral inclusivo: AVE 60 min exactos → 50 %', () => {
  assert.equal(porId(renfe('AVE', 60, 60), 'renfe-alta-velocidad').porcentaje, 50);
});

test('umbral no inclusivo: AVE 90 → 50 %, 91 → 100 %', () => {
  assert.equal(porId(renfe('AVE', 60, 90), 'renfe-alta-velocidad').porcentaje, 50);
  assert.equal(porId(renfe('AVE', 60, 91), 'renfe-alta-velocidad').porcentaje, 100);
});

test('umbral no inclusivo: Avant 15 → 0 %, 16 → 50 %', () => {
  assert.equal(porId(renfe('Avant', 10, 15), 'renfe-avant').porcentaje, 0);
  assert.equal(porId(renfe('Avant', 10, 16), 'renfe-avant').porcentaje, 50);
});

test('AVE 60 € y 70 min: Renfe 30 € (mejor), UE 15 €, Ley 60 € en disputa', () => {
  const res = renfe('AVE', 60, 70);
  assert.deepEqual(res.map((r) => r.regla.id).sort(), ['ley-9-2025-da31', 'renfe-alta-velocidad', 'ue-2021-782']);
  const op = porId(res, 'renfe-alta-velocidad');
  const ue = porId(res, 'ue-2021-782');
  const ley = porId(res, 'ley-9-2025-da31');
  assert.deepEqual([op.porcentaje, op.importe, op.mejor], [50, 30, true]);
  assert.deepEqual([ue.porcentaje, ue.importe, ue.mejor], [25, 15, false]);
  assert.deepEqual([ley.porcentaje, ley.importe, ley.mejor], [100, 60, false]);
  assert.equal(ley.regla.estado, 'en_disputa');
});

test('no aplica reglas de otro operador ni de otro producto', () => {
  const ids = renfe('Avant', 10, 40).map((r) => r.regla.id);
  assert.deepEqual(ids.sort(), ['renfe-avant', 'ue-2021-782']);
});

test('UE gana cuando el operador da menos', () => {
  // «Resto de enlaces»: Renfe exige más de 60 min; la UE paga desde 60 inclusive.
  const res = renfe('Resto de enlaces', 40, 60);
  const op = porId(res, 'renfe-resto');
  const ue = porId(res, 'ue-2021-782');
  assert.equal(op.importe, 0);
  assert.deepEqual([ue.importe, ue.mejor, op.mejor], [10, true, false]);
});

test('por debajo del mínimo de pago: 4 € o menos (art. 19.8)', () => {
  const justo = porId(renfe('Resto de enlaces', 16, 60), 'ue-2021-782'); // 25 % de 16 = 4 €
  assert.deepEqual([justo.importe, justo.bajoMinimo, justo.mejor], [4, true, false]);
  const encima = porId(renfe('Resto de enlaces', 16.04, 60), 'ue-2021-782'); // 4,01 €
  assert.equal(encima.bajoMinimo, false);
  assert.equal(porId(renfe('AVE', 2, 70), 'renfe-alta-velocidad').bajoMinimo, false); // sin mínimo
});

test('sin retraso suficiente → importe 0 y ninguna marcada como mejor', () => {
  const res = renfe('AVE', 60, 10);
  assert.ok(res.length > 0);
  for (const r of res) assert.deepEqual([r.porcentaje, r.importe, r.mejor, r.soloVale], [0, 0, false, false]);
});

test('Ouigo: 30–60 min solo vale; más de 60, dinero', () => {
  const ouigo = (min) => porId(calcular({ operador: 'Ouigo', producto: 'Ouigo', precio: 40, retrasoMin: min }, reglas), 'ouigo');
  assert.deepEqual([ouigo(45).importe, ouigo(45).soloVale], [20, true]);
  assert.deepEqual([ouigo(61).importe, ouigo(61).soloVale], [20, false]);
  assert.equal(ouigo(30).importe, 0);
});

test('importe redondeado a céntimos', () => {
  assert.equal(porId(renfe('AVE', 45.9, 70), 'ue-2021-782').importe, 11.48);
});

test('retraso por Adif: el compromiso de Renfe se excluye y la recomendada pasa al mínimo UE', () => {
  const res = calcular({ operador: 'Renfe', producto: 'AVE', precio: 60, retrasoMin: 70, causaAdif: true }, reglas);
  const r = porId(res, 'renfe-alta-velocidad');
  assert.deepEqual([r.importe, r.excluidaAdif, r.mejor], [30, true, false]);
  const ue = porId(res, 'ue-2021-782');
  assert.deepEqual([ue.importe, ue.excluidaAdif, ue.mejor], [15, false, true]);
});

test('sin la casilla de Adif, nada cambia; Ouigo no tiene esa exclusión', () => {
  assert.equal(porId(renfe('AVE', 60, 70), 'renfe-alta-velocidad').mejor, true);
  const o = porId(calcular({ operador: 'Ouigo', producto: 'Ouigo', precio: 40, retrasoMin: 61, causaAdif: true }, reglas), 'ouigo');
  assert.deepEqual([o.excluidaAdif, o.mejor], [false, true]);
});
