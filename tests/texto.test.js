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

test('si el tramo es solo vale (Ouigo 30–60 min), pide el vale y no el abono en dinero', () => {
  const ouigo = { regla: { id: 'ouigo', ambito: 'operador', operador: 'Ouigo', fuente: { url: 'https://www.ouigo.com/x' } }, porcentaje: 50, importe: 20, soloVale: true };
  const t = textoReclamacion({ ...viaje, operador: 'Ouigo', producto: 'Ouigo', real: '10:45', precio: 40 }, ouigo);
  assert.match(t, /vale de 20,00 €/);
  assert.doesNotMatch(t, /mismo medio de pago|abono/);
  assert.match(textoReclamacion(viaje, resultado), /abono de 12,50 € por el mismo medio de pago/);
});

import { textoSiguientePaso } from '../src/texto.js';

const guardada = {
  operador: 'Renfe', producto: 'AVE', numeroTren: '03063', fecha: '2026-12-01',
  norma: 'Compromiso de puntualidad de Renfe', importe: 12.5, estado: 'denegada',
};

test('siguiente paso si la deniegan: importe, fecha, tren, operador y «denegó»', () => {
  const t = textoSiguientePaso(guardada);
  assert.match(t, /12,50 €/);
  assert.match(t, /01-12-2026/);
  assert.match(t, /03063/);
  assert.match(t, /Renfe/);
  assert.match(t, /deneg/);
  assert.doesNotMatch(t, /undefined|null|NaN/);
});

test('siguiente paso si no contestan: habla de falta de respuesta, no de denegación', () => {
  const { numeroTren, ...sinTren } = guardada;
  const t = textoSiguientePaso({ ...sinTren, estado: 'enviada' });
  assert.match(t, /no (he recibido|ha dado) respuesta|sin respuesta/);
  assert.doesNotMatch(t, /deneg|nº|undefined/);
});

// Art. 9.2 del ROTT (RD 1211/1990): nombre y domicilio de ambas partes, petición clara y pruebas propuestas.
test('el escrito a la Junta trae huecos para nombres y domicilios y propone pruebas', () => {
  const t = textoSiguientePaso(guardada);
  assert.match(t, /Reclamante: \[tu nombre/);
  assert.match(t, /Reclamada: Renfe, con domicilio en \[/);
  assert.match(t, /Propongo como prueba/);
  assert.match(t, /su respuesta/);
  assert.doesNotMatch(textoSiguientePaso({ ...guardada, estado: 'enviada' }), /su respuesta/);
});
