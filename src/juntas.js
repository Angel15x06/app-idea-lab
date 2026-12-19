// Dónde presentar el escrito a la Junta Arbitral del Transporte, por comunidad. Fichas oficiales abiertas el 2026-12-13 (Castilla-La Mancha, La Rioja y País Vasco, el 2026-12-19).
// territorios: varias Juntas en la misma comunidad (País Vasco, una por diputación foral).
// url: null sin territorios = no encontramos trámite en línea propio (hay que ir a la web de la comunidad o en persona).
export const JUNTAS = [
  { comunidad: 'Andalucía', url: 'https://www.juntadeandalucia.es/organismos/fomentoarticulaciondelterritorioyvivienda/areas/servicios-transporte/servicios-transportista/paginas/juntas-arbitrales.html', nota: 'una Junta por provincia; en línea, por el registro electrónico general' },
  { comunidad: 'Aragón', url: 'https://www.aragon.es/tramitador/-/tramite/arbitraje-materia-transporte-terrestre', nota: 'con Cl@ve, DNIe o certificado' },
  { comunidad: 'Asturias', url: 'https://miprincipado.asturias.es/-/dboid-6269000049868573707573', nota: 'con Cl@ve' },
  { comunidad: 'Canarias', url: null },
  { comunidad: 'Cantabria', url: 'https://sede.cantabria.es/sede/catalogo-de-tramites/tramite/junta-arbitral-de-transportes/299', nota: 'también en persona en Santander' },
  { comunidad: 'Castilla y León', url: 'https://www.tramitacastillayleon.jcyl.es/web/jcyl/AdministracionElectronica/es/Plantilla100Detalle/1251181050732/Tramite/1284285605590/Tramite', nota: 'con certificado u otro medio electrónico' },
  { comunidad: 'Castilla-La Mancha', url: 'https://www.jccm.es/tramites/1004844', nota: 'lo resuelve el Colegio Arbitral de Transporte, dentro de la Junta Arbitral de Consumo; con certificado o Cl@ve' },
  { comunidad: 'Cataluña', url: 'https://web.gencat.cat/ca/seu-electronica/tramitacio/2026-reclamacio-davant-la-junta-arbitral-del-transport-dins-el-territ', nota: 'con idCAT Mòbil o certificado; en catalán' },
  { comunidad: 'Ceuta', url: null },
  { comunidad: 'Comunidad de Madrid', url: 'https://sede.comunidad.madrid/denuncias-reclamaciones-recursos/arbitraje-materia-transporte', nota: 'con firma electrónica; también en persona' },
  { comunidad: 'Comunitat Valenciana', url: 'https://sede.gva.es/es/detall-tramit?id_proc=G2652', nota: 'con certificado; Juntas en Alicante, Castellón y Valencia' },
  { comunidad: 'Extremadura', url: 'https://www.juntaex.es/w/3660', nota: 'modelo en PDF y registro electrónico general' },
  { comunidad: 'Galicia', url: 'https://sede.xunta.gal/es/detalle-procedemento?codtram=IF322A', nota: 'con Chave365 o certificado' },
  { comunidad: 'Illes Balears', url: 'https://www.caib.es/seucaib/es/tramites/tramite/506745', nota: 'con Cl@ve, DNIe o certificado' },
  { comunidad: 'La Rioja', url: 'https://web.larioja.org/oficina-electronica/tramite?n=24497', nota: 'con certificado; también en persona' },
  { comunidad: 'Melilla', url: null },
  { comunidad: 'Navarra', url: 'https://www.navarra.es/es/tramites/on/-/line/junta-arbitral-de-transportes-de-navarra', nota: 'con Cl@ve, DNIe o certificado' },
  {
    comunidad: 'País Vasco', url: null, nota: 'una Junta por diputación foral; con certificado o B@KQ',
    territorios: [
      { nombre: 'Álava', url: 'https://egoitza.araba.eus/es/inicio/tramites/fitxa/junta-arbitral-del-transporte' },
      { nombre: 'Bizkaia', url: 'https://www.bizkaia.eus/es/solicitud-de-arbitraje' },
      { nombre: 'Gipuzkoa', url: 'https://egoitza.gipuzkoa.eus/es/listado-tramites/-/tramiteak/xehetasuna/2809' },
    ],
  },
  { comunidad: 'Región de Murcia', url: 'https://sede.carm.es/web/pagina?IDCONTENIDO=526&IDTIPO=240&RASTRO=c%24m', nota: 'con Cl@ve, DNIe o certificado' },
];
