import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { extraerEnlaces, ARCHIVOS } from '../scripts/enlaces.mjs';

test('extrae URLs https sin comillas ni paréntesis, sin repetir y conservando el ancla del BOE', () => {
  const t = `a "https://x.es/a" y (https://www.boe.es/b?id=1#a9.) 'https://x.es/a' http://no.es <a href="https://y.cat/c">`;
  assert.deepEqual(extraerEnlaces(t), ['https://x.es/a', 'https://www.boe.es/b?id=1#a9.', 'https://y.cat/c']);
  assert.deepEqual(extraerEnlaces('sin enlaces'), []);
});

test('los archivos que se revisan existen y juntos traen los enlaces de las Juntas y del BOE', () => {
  const urls = extraerEnlaces(ARCHIVOS.map((a) => readFileSync(new URL('../' + a, import.meta.url), 'utf8')).join('\n'));
  assert.ok(urls.some((u) => u.includes('boe.es')));
  assert.ok(urls.some((u) => u.includes('sede.xunta.gal')));
  assert.ok(urls.length >= 20);
});
