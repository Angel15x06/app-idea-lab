import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { validarRegla } from '../src/reglas.js';

const reglas = JSON.parse(readFileSync(new URL('../reglas.json', import.meta.url), 'utf8'));

const base = () => ({
  id: 'prueba',
  ambito: 'operador',
  operador: 'Renfe',
  productos: ['AVE'],
  tramos: [
    { desdeMin: 60, inclusivo: true, porcentaje: 50 },
    { desdeMin: 90, inclusivo: false, porcentaje: 100 },
  ],
  minimoPagoEur: null,
  plazo: { meses: 3 },
  canal: { nombre: 'renfe.com', url: 'https://www.renfe.com' },
  estado: 'vigente',
  verificada: true,
  fuente: { url: 'https://www.renfe.com', fecha: '2026-12-05' },
});

test('toda regla de reglas.json es válida', () => {
  assert.ok(reglas.length > 0);
  for (const r of reglas) assert.deepEqual(validarRegla(r), [], r.id);
});

test('los id de reglas.json no se repiten', () => {
  const ids = reglas.map((r) => r.id);
  assert.equal(new Set(ids).size, ids.length);
});

test('Iryo coincide con su formulario oficial (revisado el 2026-12-06)', () => {
  const r = reglas.find((x) => x.id === 'iryo');
  assert.equal(r.verificada, true);
  assert.deepEqual(r.tramos, [
    { desdeMin: 60, inclusivo: false, porcentaje: 50 },
    { desdeMin: 90, inclusivo: false, porcentaje: 100 },
  ]);
  assert.equal(r.canal.url, r.fuente.url);
});

test('Alvia coincide con las Condiciones Generales de Renfe (sept. 2026, art. 2.3)', () => {
  const r = reglas.find((x) => x.id === 'renfe-alvia');
  assert.equal(r.verificada, true);
  assert.deepEqual(r.tramos, [
    { desdeMin: 60, inclusivo: true, porcentaje: 50 },
    { desdeMin: 90, inclusivo: false, porcentaje: 100 },
  ]);
  assert.match(r.fuente.url, /^https:\/\/www\.renfe\.com\/.*ccgt-2026-sep\.pdf$/);
});

test('Media Distancia sigue sin verificar: Renfe no la nombra en sus tramos', () => {
  assert.equal(reglas.find((x) => x.id === 'renfe-media-distancia').verificada, false);
});

test('la regla base de prueba es válida', () => {
  assert.deepEqual(validarRegla(base()), []);
});

test('detecta regla sin fuente', () => {
  const r = base();
  delete r.fuente;
  assert.ok(validarRegla(r).some((e) => e.includes('fuente')));
});

test('detecta fuente con fecha mal escrita', () => {
  const r = base();
  r.fuente.fecha = '05/12/2026';
  assert.ok(validarRegla(r).some((e) => e.includes('fuente')));
});

test('detecta tramos desordenados', () => {
  const r = base();
  r.tramos.reverse();
  assert.ok(validarRegla(r).some((e) => e.includes('tramos')));
});

test('detecta porcentaje fuera de 0–100', () => {
  const r = base();
  r.tramos[1].porcentaje = 150;
  assert.ok(validarRegla(r).some((e) => e.includes('porcentaje')));
});

test('detecta estado y ámbito desconocidos', () => {
  const r = base();
  r.estado = 'quizá';
  r.ambito = 'otro';
  const errores = validarRegla(r);
  assert.ok(errores.some((e) => e.includes('estado')));
  assert.ok(errores.some((e) => e.includes('ambito')));
});

test('detecta plazo vacío y canal sin url', () => {
  const r = base();
  r.plazo = {};
  r.canal = { nombre: 'x' };
  const errores = validarRegla(r);
  assert.ok(errores.some((e) => e.includes('plazo')));
  assert.ok(errores.some((e) => e.includes('canal')));
});

test('regla de operador sin operador es inválida', () => {
  const r = base();
  r.operador = null;
  assert.ok(validarRegla(r).some((e) => e.includes('operador')));
});

test('no revienta con null', () => {
  assert.ok(validarRegla(null).length > 0);
});

test('Renfe e Iryo excluyen los retrasos por limitaciones de Adif (renfe.com, revisado el 2026-12-25); Ouigo no', () => {
  for (const r of reglas.filter((x) => x.ambito === 'operador'))
    assert.equal(r.excluyeAdif === true, r.operador !== 'Ouigo', r.id);
});

test('detecta excluyeAdif que no es booleano', () => {
  assert.deepEqual(validarRegla({ ...base(), excluyeAdif: 'sí' }), ['excluyeAdif no es booleano']);
});
