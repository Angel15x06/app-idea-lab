// Texto de reclamación listo para copiar (sin DOM).
import { retrasoMinutos } from './calculo.js';

const euros = (n) => `${n.toFixed(2).replace('.', ',')} €`;
const fechaES = (iso) => iso.split('-').reverse().join('-');

const nombreNorma = (regla) =>
  regla.ambito === 'ue' ? 'el Reglamento (UE) 2021/782, sobre los derechos de los viajeros de ferrocarril'
  : regla.ambito === 'ley' ? 'la disposición adicional 31.ª de la Ley 9/2025'
  : `el compromiso de puntualidad de ${regla.operador}`;

export function textoReclamacion(viaje, { regla, porcentaje, importe }) {
  const { operador, producto, numeroTren, fecha, origen, destino, prevista, real, precio, causaAdif } = viaje;
  const tren = numeroTren ? ` nº ${numeroTren}` : '';
  const trayecto = origen && destino ? ` de ${origen} a ${destino}` : '';
  const lineas = [
    `A la atención de ${operador}:`,
    '',
    `El ${fechaES(fecha)} viajé en el tren ${producto}${tren}${trayecto}, con llegada prevista a las ${prevista}. ` +
      `Llegó a las ${real}, con ${retrasoMinutos(prevista, real)} minutos de retraso.`,
    '',
    `Según ${nombreNorma(regla)} (${regla.fuente.url}), me corresponde una indemnización del ${porcentaje} % ` +
      `del precio del billete (${euros(precio)}), es decir, ${euros(importe)}.`,
  ];
  if (causaAdif) {
    lineas.push('',
      'Si el retraso se atribuye a limitaciones de velocidad u otras incidencias de Adif, recuerdo que, según el ' +
      'artículo 19.10 del Reglamento (UE) 2021/782, los actos del administrador de infraestructuras no se consideran ' +
      'actos de terceros y no eximen a la empresa ferroviaria de pagar la indemnización.');
  }
  lineas.push('', `Solicito el abono de ${euros(importe)} por el mismo medio de pago del billete.`, '', 'Un saludo.');
  return lineas.join('\n');
}
