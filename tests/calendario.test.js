import { test } from 'node:test';
import assert from 'node:assert/strict';
import { eventoICS } from '../src/calendario.js';

const c = {
  id: 'abc123', operador: 'Renfe', producto: 'AVE', numeroTren: '03063', fecha: '2026-12-31',
  limite: '2027-03-31', canal: { nombre: 'Formulario de Renfe', url: 'https://www.renfe.com/es/es/ayuda' },
};
const ahora = new Date(Date.UTC(2026, 11, 31, 8, 5, 9));
const lineas = (ics) => ics.split('\r\n');

test('evento de día completo en el último día, con fin exclusivo al día siguiente', () => {
  const l = lineas(eventoICS(c, ahora));
  assert.equal(l[0], 'BEGIN:VCALENDAR');
  assert.ok(l.includes('DTSTART;VALUE=DATE:20270331'));
  assert.ok(l.includes('DTEND;VALUE=DATE:20270401')); // cruza de mes
  assert.ok(l.includes('DTSTAMP:20261231T080509Z'));
  assert.ok(l.includes('UID:abc123@cuanto-me-debe-el-tren'));
  assert.equal(l.at(-2), 'END:VCALENDAR'); // termina en CRLF
  assert.equal(l.at(-1), '');
});

test('dos avisos: 3 días antes a las 9:00 y el mismo día a las 9:00', () => {
  const ics = eventoICS(c, ahora);
  assert.match(ics, /TRIGGER:-P2DT15H/);
  assert.match(ics, /TRIGGER:PT9H/);
  assert.equal(ics.match(/BEGIN:VALARM/g).length, 2);
});

test('el texto escapa comas, puntos y comas y saltos según RFC 5545', () => {
  const raro = { ...c, producto: 'AVE, Madrid; Sevilla\nida' };
  const ics = eventoICS(raro, ahora).replace(/\r\n /g, ''); // deshace el plegado
  assert.match(ics, /AVE\\, Madrid\\; Sevilla\\nida/);
});

test('ninguna línea pasa de 75 bytes, aunque lleve tildes', () => {
  const largo = { ...c, canal: { nombre: 'Atención al cliente ñññ áéíóú '.repeat(5), url: c.canal.url } };
  for (const l of lineas(eventoICS(largo, ahora))) {
    assert.ok(new TextEncoder().encode(l).length <= 75, l);
  }
});

test('incluye el tren, el canal y su enlace', () => {
  const ics = eventoICS(c, ahora).replace(/\r\n /g, '');
  assert.match(ics, /SUMMARY:Último día para reclamar: AVE del 31\/12\/2026/);
  assert.match(ics, /tren 03063/);
  assert.match(ics, /https:\/\/www\.renfe\.com\/es\/es\/ayuda/);
});
