import { test } from 'node:test';
import assert from 'node:assert/strict';
import { JUNTAS } from '../src/juntas.js';

test('hay una entrada por cada comunidad y ciudad autónoma (19), sin repetir', () => {
  assert.equal(JUNTAS.length, 19);
  assert.equal(new Set(JUNTAS.map((j) => j.comunidad)).size, 19);
});

test('cada enlace es https y oficial; las que no tienen trámite en línea no llevan enlace', () => {
  for (const j of JUNTAS) {
    if (j.url === null) continue;
    assert.match(j.url, /^https:\/\/[^/]*\.(es|cat|gal|madrid)\//, j.comunidad);
  }
  assert.equal(JUNTAS.filter((j) => j.url).length, 13);
});

test('ordenadas alfabéticamente para poder buscar a ojo', () => {
  const nombres = JUNTAS.map((j) => j.comunidad);
  assert.deepEqual(nombres, [...nombres].sort((a, b) => a.localeCompare(b, 'es')));
});
