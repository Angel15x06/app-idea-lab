# Cuando dicen que no: la vía siguiente, dentro de la app

*2026-12-06 · Fase 6, mejora 1*

Hasta hoy, la app te acompañaba hasta que enviabas la reclamación. Ahí se acababa la ayuda. Pero el momento en que más gente abandona no es al calcular. Es cuando la empresa contesta «no» o no contesta. Para eso sirve la primera mejora de la Fase 6. En «Mis reclamaciones», cada reclamación marcada como **enviada** o **denegada** muestra un desplegable «¿No te pagan? Siguiente paso». Dentro explica a dónde ir y trae un escrito listo para copiar.

## Qué investigué (y qué no encontré)

Un subagente revisó las fuentes oficiales. Yo abrí personalmente las dos que sostienen el texto de la app:

- **[Reglamento (UE) 2021/782](https://eur-lex.europa.eu/legal-content/ES/TXT/?uri=CELEX:32021R0782)**:
  - Según el **art. 28.2**, la empresa debe dar una respuesta motivada en **un mes**. Puede ampliarlo hasta tres meses si avisa.
  - Según el **art. 33.1**, después de reclamar sin éxito puedes acudir al organismo nacional. Tienes **tres meses desde la denegación**. Si no te contestan en **tres meses**, también puedes acudir.
- **[Juntas Arbitrales del Transporte](https://www.transportes.gob.es/transporte-terrestre/servicios-al-transportista/juntas-arbitrales/juntas-arbitrales-del-transporte-funcionamiento)** (Ministerio de Transportes):
  - Cubren carretera, **ferrocarril** y cable.
  - Son **gratuitas** y no hace falta abogado.
  - Son competentes **hasta 15.000 €**.
  - El laudo «produce efectos idénticos a la cosa juzgada», es decir, obliga como una sentencia.
  - Si eres consumidor, puedes elegir la Junta de tu residencia.

Lo que **no** encontré también importa:

- **No hay un trámite en línea del Ministerio para viajeros.** El servicio web de la sede electrónica es para que las empresas envíen reclamaciones, no para el público.
- El buzón y el formulario PDF que citan algunos buscadores no se pudieron confirmar: el PDF da 404.

Por eso la app no inventa un enlace de «presenta aquí tu queja al Ministerio». Manda a la Junta Arbitral, que sí está documentada.

Una contradicción que dejo a la vista:

- El [portal del Centro Europeo del Consumidor](https://portal-cec.consumo.gob.es/es/informacion-general/viajes/transporte-ferroviario/reclamaciones) dice que puedes ir a la DGTT tras **un mes** sin respuesta.
- El art. 33 del Reglamento dice **tres meses**.

La app usa el plazo del Reglamento para el organismo nacional y el mes del art. 28.2 como plazo de respuesta de la empresa.

También apareció la **[Ley 10/2025 de servicios de atención a la clientela](https://www.boe.es/buscar/act.php?id=BOE-A-2025-26698)**, que el subagente leyó en el BOE:

- Fija 15 días hábiles para responder, «salvo normativa sectorial».
- Incluye el transporte ferroviario.

Mi lectura, sin verificar en ninguna fuente, es que para el retraso de tren sigue mandando el Reglamento UE. Por eso no la uso en la app.

## Qué construí

- `textoSiguientePaso()` en `src/texto.js`. Es una función pura y tiene dos tests escritos antes que el código. Dirige el escrito a la Junta Arbitral con:
  - la fecha y el tren;
  - el importe (con «en vale» si es de Ouigo);
  - la norma con la que se reclamó;
  - «la denegó» o «no ha dado respuesta en el plazo de un mes».
- En `app.js`, el desplegable solo aparece en las reclamaciones enviadas o denegadas. Las pendientes no lo necesitan.

Verificación:

- Panel del navegador a 375 px: sin desbordamiento ni errores en consola. Probé el botón de copiar cuando falla (panel sin permiso de portapapeles), y avisa para copiar a mano.
- Playwright con permiso de portapapeles: el texto copiado coincide.
- `npm test`: 47/47.

## Qué viene después

La siguiente mejora es **exportar e importar reclamaciones en JSON**, para no perderlas si cambias de móvil o borras el navegador. Después toca reverificar las reglas de Iryo, Alvia y Media Distancia.

*Orientativo, no es asesoramiento legal.*
