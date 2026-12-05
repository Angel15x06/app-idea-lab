import { test } from 'node:test';
import assert from 'node:assert/strict';
import { fechaLimite, diasRestantes } from '../src/plazos.js';

test('+3 meses', () => {
  assert.equal(fechaLimite('2026-12-05', { meses: 3 }), '2027-03-05');
});

test('31-01 + 1 mes = último día de febrero', () => {
  assert.equal(fechaLimite('2027-01-31', { meses: 1 }), '2027-02-28');
  assert.equal(fechaLimite('2028-01-31', { meses: 1 }), '2028-02-29'); // bisiesto
});

test('+30 días cruzando año', () => {
  assert.equal(fechaLimite('2026-12-15', { dias: 30 }), '2027-01-14');
});

test('diasRestantes: 0 el mismo día, −1 al día siguiente, positivo antes', () => {
  assert.equal(diasRestantes('2027-03-05', '2027-03-05'), 0);
  assert.equal(diasRestantes('2027-03-05', '2027-03-06'), -1);
  assert.equal(diasRestantes('2027-03-05', '2026-12-05'), 90);
});

test('cruza el cambio de hora sin perder un día', () => {
  assert.equal(diasRestantes('2027-04-01', '2027-03-27'), 5); // cambio de hora el 28-03-2027
});

test('fecha no válida lanza error', () => {
  assert.throws(() => fechaLimite('05/12/2026', { meses: 3 }), /Fecha no válida/);
});
