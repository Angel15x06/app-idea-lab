// Texto de reclamación listo para copiar (sin DOM).
import { retrasoMinutos } from './calculo.js';

export const euros = (n) => `${n.toFixed(2).replace('.', ',')} €`;
const fechaES = (iso) => iso.split('-').reverse().join('-');

const nombreNorma = (regla) =>
  regla.ambito === 'ue' ? 'el Reglamento (UE) 2021/782, sobre los derechos de los viajeros de ferrocarril'
  : regla.ambito === 'ley' ? 'la disposición adicional 31.ª de la Ley 9/2025'
  : `el compromiso de puntualidad de ${regla.operador}`;

export function textoReclamacion(viaje, { regla, porcentaje, importe, soloVale }) {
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
      `del precio del billete (${euros(precio)}), es decir, ${euros(importe)}${soloVale ? ', en vale para otro viaje' : ''}.`,
  ];
  if (causaAdif) {
    lineas.push('',
      'Si el retraso se atribuye a limitaciones de velocidad u otras incidencias de Adif, recuerdo que, según el ' +
      'artículo 19.10 del Reglamento (UE) 2021/782, los actos del administrador de infraestructuras no se consideran ' +
      'actos de terceros y no eximen a la empresa ferroviaria de pagar la indemnización.');
  }
  // Ouigo 30–60 min solo da vale: pedir dinero contradice la regla que se cita.
  const pido = soloVale ? `el vale de ${euros(importe)} para un próximo viaje` : `el abono de ${euros(importe)} por el mismo medio de pago del billete`;
  lineas.push('', `Solicito ${pido}.`, '', 'Un saludo.');
  return lineas.join('\n');
}

// Vía siguiente cuando la empresa deniega (estado 'denegada') o no contesta ('enviada'): Junta Arbitral del Transporte.
export function textoSiguientePaso({ operador, producto, numeroTren, fecha, norma, importe, soloVale, estado }) {
  const tren = numeroTren ? ` nº ${numeroTren}` : '';
  const cuanto = euros(importe) + (soloVale ? ' en vale' : '');
  const respuesta = estado === 'denegada'
    ? `${operador} la denegó.`
    : `${operador} no ha dado respuesta en el plazo de un mes que fija el artículo 28.2 del Reglamento (UE) 2021/782.`;
  // Art. 9.2 del ROTT (RD 1211/1990): el escrito lleva nombre y domicilio de ambas partes, la petición y las pruebas.
  return [
    'A la Junta Arbitral del Transporte:',
    '',
    'Reclamante: [tu nombre y apellidos], con domicilio en [tu dirección].',
    `Reclamada: ${operador}, con domicilio en [domicilio social de la empresa; viene en su web o en las condiciones del billete].`,
    '',
    `El ${fechaES(fecha)} viajé en el tren ${producto}${tren}${producto.startsWith(operador) ? '' : ` de ${operador}`}, que llegó con retraso. ` +
      `Reclamé a la empresa una indemnización de ${cuanto} (${norma}), y ${respuesta}`,
    '',
    `Solicito que la Junta resuelva esta reclamación y condene a ${operador} a abonarme ${cuanto}.`,
    '',
    'Propongo como prueba el billete y la reclamación presentada a la empresa' + (estado === 'denegada' ? ', con su respuesta.' : '.'),
    '',
    'Un saludo.',
  ].join('\n');
}
