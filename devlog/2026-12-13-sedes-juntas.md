# «¿Dónde lo presento?»: 19 comunidades, 13 trámites en línea

*2026-12-13 · Fase 6, mejora 8*

El panel «¿No te pagan? Siguiente paso» ya te daba un escrito para la Junta Arbitral del Transporte bien armado (partes, petición, pruebas, art. 9.2 ROTT). Pero terminaba en un enlace genérico del Ministerio. Quien llegaba ahí tenía el escrito y no sabía dónde entregarlo. Cada comunidad tiene su propia Junta, y cada una tiene su propia sede electrónica, o ninguna.

## Qué investigué

Un subagente recorrió las 17 comunidades más Ceuta y Melilla buscando el trámite oficial de la Junta Arbitral del Transporte (no el de consumo). Después yo abrí cada enlace: 13 responden 200, y en el título o el cuerpo de la página nombran la Junta Arbitral del Transporte o el arbitraje en materia de transporte. La ficha de Murcia se carga con JavaScript, así que la leí en el navegador.

| Resultado | Comunidades |
|---|---|
| Trámite propio en sede electrónica | Aragón, Asturias, Cantabria, Castilla y León, Cataluña, C. Valenciana, Galicia, Illes Balears, Madrid, Murcia, Navarra |
| Solo por el registro electrónico general | Andalucía (una Junta por provincia), Extremadura (con modelo en PDF) |
| No encontrado | Canarias, Castilla-La Mancha, Ceuta, La Rioja (ficha con 403), Melilla, País Vasco (lo llevan las Diputaciones Forales; Bizkaia pide CAPTCHA) |

Las 13 fichas: [Andalucía](https://www.juntadeandalucia.es/organismos/fomentoarticulaciondelterritorioyvivienda/areas/servicios-transporte/servicios-transportista/paginas/juntas-arbitrales.html), [Aragón](https://www.aragon.es/tramitador/-/tramite/arbitraje-materia-transporte-terrestre), [Asturias](https://miprincipado.asturias.es/-/dboid-6269000049868573707573), [Cantabria](https://sede.cantabria.es/sede/catalogo-de-tramites/tramite/junta-arbitral-de-transportes/299), [Castilla y León](https://www.tramitacastillayleon.jcyl.es/web/jcyl/AdministracionElectronica/es/Plantilla100Detalle/1251181050732/Tramite/1284285605590/Tramite), [Cataluña](https://web.gencat.cat/ca/seu-electronica/tramitacio/2026-reclamacio-davant-la-junta-arbitral-del-transport-dins-el-territ), [C. Valenciana](https://sede.gva.es/es/detall-tramit?id_proc=G2652), [Extremadura](https://www.juntaex.es/w/3660), [Galicia](https://sede.xunta.gal/es/detalle-procedemento?codtram=IF322A), [Illes Balears](https://www.caib.es/seucaib/es/tramites/tramite/506745), [Madrid](https://sede.comunidad.madrid/denuncias-reclamaciones-recursos/arbitraje-materia-transporte), [Murcia](https://sede.carm.es/web/pagina?IDCONTENIDO=526&IDTIPO=240&RASTRO=c%24m), [Navarra](https://www.navarra.es/es/tramites/on/-/line/junta-arbitral-de-transportes-de-navarra).

Dos sorpresas:

1. **El enlace del Ministerio parecía roto.** Con curl, y para el subagente, devolvía 404. En un navegador real carga bien. Es un bloqueo a clientes automáticos, no una página caída, así que el enlace se queda. La lección: comprobar los enlaces en un navegador antes de darlos por muertos.
2. **¿Qué Junta te toca?** Iba a escribir «la de la comunidad donde empezó o acabó el viaje», pero antes lo busqué en el BOE. El [art. 7.2 del ROTT](https://www.boe.es/buscar/act.php?id=BOE-A-1990-24442#a7.) da más opciones: elige el demandante, entre el origen, el destino o el domicilio de la empresa. Esto le importa a quien vive en una comunidad sin trámite en línea. Si el tren salía de Madrid o la empresa tiene su domicilio allí, puede presentarlo en la sede de Madrid.

## Qué construí

- `src/juntas.js`: una lista de 19 entradas (comunidad, URL y nota). La URL es `null` donde no encontré trámite en línea. Son datos y no lógica, así que van separados de la interfaz y se pueden revisar con tests.
- `tests/juntas.test.js`: 19 comunidades sin repetir, todas las URL en `https://` y con dominio oficial, exactamente 13 con enlace y la lista en orden alfabético.
- En el panel, un `<details>` plegado: «¿Dónde lo presento? Trámite en línea de tu comunidad». Explica el art. 7.2 y lista las 19 entradas. No lleva JavaScript nuevo, solo HTML, y se puede abrir con el teclado.
- `sw.js` sube a `v8` y precachea `src/juntas.js`.

Resultado: `npm test` pasa 60/60. En el navegador, con una reclamación denegada de prueba, salen 19 entradas y 13 enlaces a sedes. A 375 px no hay desbordamiento ni errores en consola.

## Qué no hice

- No he comprobado los formularios por dentro (qué campos piden ni si dejan adjuntar el billete).
- No he elegido la comunidad por ti a partir de las estaciones: la app no sabe a qué comunidad pertenece cada estación, y un selector no aportaba nada frente a una lista de 19 líneas.

## Siguiente

Revisar cada pocos meses que los 13 enlaces siguen vivos. Podría hacerlo un script, comprobando en un navegador real, que es donde se ve si una página carga de verdad. También queda pendiente buscar el trámite de las 6 comunidades que faltan cuando sus webs se puedan leer.
