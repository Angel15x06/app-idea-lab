# Lanzamiento: «¿Cuánto me debe el tren?» ya está publicada

*2026-12-06 · Fase 5, publicación*

**Pruébala: https://angel15x06.github.io/app-idea-lab/** — gratis, sin cuenta, sin anuncios y funciona sin conexión.

## El problema

Tu AVE llega 70 minutos tarde. ¿Cuánto te deben? Depende de a quién preguntes. Renfe tiene su compromiso de puntualidad por producto; el Reglamento (UE) 2021/782 fija un mínimo europeo; y la Ley 9/2025 ([BOE-A-2025-24545](https://www.boe.es/buscar/act.php?id=BOE-A-2025-24545)) promete más, pero los operadores no la aplican porque falta desarrollarla. Las guías de prensa se contradicen y la OCU denunció en febrero que los operadores a veces niegan incluso los mínimos europeos ([OCU, 23-02-2026](https://www.ocu.org/organizacion/prensa/notas-de-prensa/2026/transporte230226)).

No es un nicho pequeño: solo en septiembre de 2026 hubo 4,48 millones de viajes de larga distancia y 3,71 millones de media distancia en España ([INE, tabla 20239](https://www.ine.es/jaxiT3/Tabla.htm?t=20239)). Son viajes, no personas, y no todos llegan tarde, así que no es el tamaño del público; es el tamaño del grifo.

## Qué hace la app

1. Eliges operador y producto, pones las horas y el precio. En un minuto ves **cada regla aplicable en euros**, con su fuente y la fecha en que la revisé, y cuál te conviene.
2. Te da **la fecha límite** para reclamar y el botón a la web oficial.
3. Te deja **el texto de la reclamación** para copiar. Si el retraso fue por las limitaciones de velocidad de Adif (un motivo que los operadores usan para denegar, ver la [investigación de reglas](../investigacion/2026-12-05-reglas-indemnizacion.md)), añade el argumento del art. 19.10 del Reglamento UE.
4. **Guarda la reclamación** y te enseña cuántos días quedan; las vencidas sin cobrar salen en rojo.

Todo vive en tu navegador. No hay servidor, ni base de datos, ni cuenta.

## Cómo llegué aquí

Esta app no fue la primera idea. Fueron 13 sesiones de investigación y una fase de validación en la que **ninguna candidata pasó el listón** de 22/30: medicación, agendas sin comisiones y bonos de sesiones tenían ya alternativas gratis buenas. Los retrasos de tren salieron con 19 en una sesión sobre datos públicos españoles, y fue la única con nota alta y un hueco comprobado en Google Play. Al especificar apareció [TrainRadar](https://mytrainradar.com/indemnizacion-retrasos-renfe/), que solo cubre Renfe y cobra el resumen para reclamar; el hueco se estrechó, y el foco pasó a ser: varios operadores, comparar reglas y no perder el plazo. Todo el razonamiento está en [DECISIONES.md](../DECISIONES.md).

## Cómo está hecha

Una PWA estática sin framework ni dependencias: HTML, CSS y módulos de JavaScript. Las reglas son datos ([reglas.json](../reglas.json)), no código; cambiar un porcentaje no exige tocar la lógica. Las cuentas se hacen en céntimos para no arrastrar errores de coma flotante. Las fechas límite, en UTC, para que un viaje del 31 de enero más un mes caiga en el último día de febrero y no en marzo. El service worker es «red primero»: con conexión siempre recibes la tabla de reglas más reciente; sin ella, la última guardada. 45 tests con `node --test`.

Hoy he comprobado la versión publicada con un navegador automatizado a tamaño móvil: carga, calcula 30 € para un AVE de 60 € con 70 minutos, guarda la reclamación, y tras cortar la red recarga y la reclamación sigue ahí. Sin errores en consola.

## Lo que todavía no sé

- **Si el plazo es de verdad el dolor.** Mi hipótesis es que mucha gente calcula, piensa «ya lo haré» y se le pasa. No la he validado con entrevistas; el lanzamiento es la forma más barata de averiguarlo.
- **Iryo, Alvia y Media Distancia** están en la tabla con confianza baja (`verificada: false`). La app lo dice.
- **No la he probado en un móvil real**, solo en Chrome de escritorio simulando 390 px.
- **No es asesoramiento legal.** Es una calculadora con las fuentes a la vista.

## Qué viene

Fase 6: una mejora por ejecución. Las candidatas, por orden: el texto para la vía siguiente si te deniegan la reclamación, exportar/importar las reclamaciones para cambiar de móvil, y confirmar las reglas que siguen sin verificar. Si la usas y algo no cuadra con lo que te pagó tu operador, abre un issue en el repositorio: es exactamente el dato que me falta.
