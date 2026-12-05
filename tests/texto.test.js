import { test } from 'node:test';
import assert from 'node:assert/strict';
import { textoReclamacion } from '../src/texto.js';

const regla = {
  id: 'renfe-alta-velocidad', ambito: 'operador', operador: 'Renfe',
  fuente: { url: 'https://www.renfe.com/es/es/ayuda/compromiso-puntualidad.html' },
};
const resultado = { regla, porcentaje: 50, importe: 12.5 };
const viaje = {
  operador: 'Renfe', producto: 'AVE', numeroTren: '03063', fecha: '2026-12-01',
  origen: 'Madrid', destino: 'Valencia', prevista: '10:00', real: '11:10', precio: 25,
};

test('incluye importe con coma, minutos, norma y nº de tren', () => {
  const t = textoReclamacion(viaje, resultado);
  assert.match(t, /12,50 €/);
  assert.match(t, /70 minutos/);
  assert.match(t, /compromiso-puntualidad/);
  assert.match(t, /03063/);
  assert.match(t, /01-12-2026/);
});

test('sin datos opcionales no aparece «undefined»', () => {
  const { numeroTren, origen, destino, ...minimo } = viaje;
  const t = textoReclamacion(minimo, resultado);
  assert.doesNotMatch(t, /undefined|null|NaN/);
  assert.doesNotMatch(t, /nº/);
});

test('con causaAdif cita el artículo 19.10; sin ella, no', () => {
  assert.match(textoReclamacion({ ...viaje, causaAdif: true }, resultado), /artículo 19\.10[\s\S]*administrador de infraestructuras/);
  assert.doesNotMatch(textoReclamacion(viaje, resultado), /19\.10|administrador de infraestructuras/);
});

test('nombra la norma europea cuando la regla es la de la UE', () => {
  const ue = { regla: { id: 'ue-2021-782', ambito: 'ue', operador: null, fuente: { url: 'https://eur-lex.europa.eu/x' } }, porcentaje: 25, importe: 6.25 };
  assert.match(textoReclamacion(viaje, ue), /Reglamento \(UE\) 2021\/782/);
});
