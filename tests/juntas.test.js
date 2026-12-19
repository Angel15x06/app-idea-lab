import { test } from 'node:test';
import assert from 'node:assert/strict';
import { JUNTAS } from '../src/juntas.js';

test('hay una entrada por cada comunidad y ciudad autónoma (19), sin repetir', () => {
  assert.equal(JUNTAS.length, 19);
  assert.equal(new Set(JUNTAS.map((j) => j.comunidad)).size, 19);
});

test('cada enlace es https y oficial; las que no tienen trámite en línea no llevan enlace', () => {
  const oficial = /^https:\/\/[^/]*\.(es|cat|gal|madrid|eus|larioja\.org)\//;
  for (const j of JUNTAS) {
    for (const t of j.territorios ?? []) assert.match(t.url, oficial, t.nombre);
    if (j.url) assert.match(j.url, oficial, j.comunidad);
  }
  assert.equal(JUNTAS.filter((j) => j.url).length, 15);
  assert.deepEqual(JUNTAS.filter((j) => !j.url && !j.territorios).map((j) => j.comunidad), ['Canarias', 'Ceuta', 'Melilla']);
});

test('País Vasco: una Junta por territorio histórico, cada una con su enlace', () => {
  const pv = JUNTAS.find((j) => j.comunidad === 'País Vasco');
  assert.deepEqual(pv.territorios.map((t) => t.nombre), ['Álava', 'Bizkaia', 'Gipuzkoa']);
});

test('ordenadas alfabéticamente para poder buscar a ojo', () => {
  const nombres = JUNTAS.map((j) => j.comunidad);
  assert.deepEqual(nombres, [...nombres].sort((a, b) => a.localeCompare(b, 'es')));
});
