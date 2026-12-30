// Recordatorio del plazo como archivo .ics (RFC 5545): lo abre cualquier calendario, sin servidor ni permisos.
import { fechaLimite } from './plazos.js';

const escapar = (s) => String(s).replace(/[\\;,]/g, '\\$&').replace(/\r?\n/g, '\\n');
const compacta = (iso) => iso.replaceAll('-', '');
const fechaES = (iso) => iso.split('-').reverse().join('/');

// RFC 5545: máximo 75 bytes por línea; las siguientes empiezan por un espacio. Se cuenta en bytes porque «á» ocupa 2.
function plegar(linea) {
  const codificador = new TextEncoder();
  let salida = '', bytes = 0;
  for (const letra of linea) {
    const n = codificador.encode(letra).length;
    if (bytes + n > 75) { salida += '\r\n '; bytes = 1; }
    salida += letra;
    bytes += n;
  }
  return salida;
}

const aviso = (cuando, texto) => ['BEGIN:VALARM', 'ACTION:DISPLAY', `DESCRIPTION:${texto}`, `TRIGGER:${cuando}`, 'END:VALARM'];

export function eventoICS(c, ahora) {
  const titulo = escapar(`Último día para reclamar: ${c.producto} del ${fechaES(c.fecha)}`);
  const detalle = escapar(`${c.operador}${c.numeroTren ? `, tren ${c.numeroTren}` : ''}. Reclama en ${c.canal.nombre}: ${c.canal.url}`);
  return [
    'BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//Cuanto me debe el tren//ES',
    'BEGIN:VEVENT',
    `UID:${c.id}@cuanto-me-debe-el-tren`,
    `DTSTAMP:${ahora.toISOString().replace(/[-:]|\.\d+/g, '')}`,
    `DTSTART;VALUE=DATE:${compacta(c.limite)}`,
    `DTEND;VALUE=DATE:${compacta(fechaLimite(c.limite, { dias: 1 }))}`, // el fin no se incluye
    `SUMMARY:${titulo}`,
    `DESCRIPTION:${detalle}`,
    // El evento empieza a las 0:00: 3 días antes a las 9:00 y el último día a las 9:00.
    ...aviso('-P2DT15H', titulo),
    ...aviso('PT9H', titulo),
    'END:VEVENT', 'END:VCALENDAR',
  ].map(plegar).join('\r\n') + '\r\n';
}
