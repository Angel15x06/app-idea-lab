import { test } from 'node:test';
import assert from 'node:assert/strict';
import { escalaMin, esferaSVG, leyenda } from '../src/esfera.js';

const renfeAVE = [
  { desdeMin: 60, inclusivo: true, porcentaje: 50 },
  { desdeMin: 90, inclusivo: false, porcentaje: 100 },
];

test('la esfera da una vuelta que deja ver el último tramo', () => {
  assert.equal(escalaMin([{ desdeMin: 15 }, { desdeMin: 30 }]), 60);
  assert.equal(escalaMin(renfeAVE), 120);
  assert.equal(escalaMin([{ desdeMin: 60 }, { desdeMin: 120 }]), 180);
});

test('una banda por tramo y el arco del retraso', () => {
  const svg = esferaSVG({ retrasoMin: 75, tramos: renfeAVE });
  assert.equal(svg.match(/class="banda/g).length, 2);
  assert.match(svg, /class="arco"/);
  // 75 de 120 min = 225°: el arco va por el lado largo (large-arc = 1) y acaba abajo a la izquierda.
  assert.match(svg, /A96 96 0 1 1 52\.1 187\.9/);
});

test('cada borde de tramo lleva su minuto escrito en la esfera', () => {
  const marcas = [...esferaSVG({ retrasoMin: 75, tramos: renfeAVE }).matchAll(/class="cifra-marca"[^>]*>([^<]+)</g)].map((m) => m[1]);
  assert.deepEqual(marcas, ['0′', '60′', '90′']);
});

test('sin retraso no hay arco; con más de una vuelta, el arco es el círculo entero', () => {
  assert.doesNotMatch(esferaSVG({ retrasoMin: 0, tramos: renfeAVE }), /class="arco"/);
  assert.match(esferaSVG({ retrasoMin: 300, tramos: renfeAVE }), /<circle class="arco"/);
});

test('leyenda con las palabras de la regla (desde / más de) y el vale', () => {
  assert.deepEqual(leyenda(renfeAVE), ['Desde 60′: 50 %', 'Más de 90′: 100 %']);
  assert.deepEqual(leyenda([{ desdeMin: 30, inclusivo: true, porcentaje: 25, soloVale: true }]), ['Desde 30′: 25 % en vale']);
});
