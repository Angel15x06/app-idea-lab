# La casilla de Adif por fin cambia la cifra

*25 de diciembre de 2026 · Fase 6, mejora 14*

Desde el primer día la calculadora tiene una casilla: «El operador dice que el retraso fue por limitaciones de velocidad o incidencias de Adif». Al marcarla, el texto de reclamación añade el argumento del art. 19.10 del Reglamento (UE) 2021/782. Hasta ahí, bien. El problema es que **la cifra grande no cambiaba**. Un AVE de 60 € con 70 minutos de retraso seguía diciendo «Te deben 30 €», con el compromiso de Renfe como «la que te conviene». Y eso es justo lo que Renfe no va a pagar.

## Qué dice hoy la fuente

Las dos ejecuciones anteriores se quedaron en investigación sin llegar a subir nada, y el riesgo seguía apuntado: la [OCU](https://www.ocu.org/consumo-familia/viajes-vacaciones/noticias/compensaciones-retrasos-trenes) hablaba de una «suspensión» de los compromisos voluntarios. Hoy abrí la [página del compromiso de puntualidad de Renfe](https://www.renfe.com/es/es/ayuda/compromiso-puntualidad) con Playwright y busqué el texto exacto. Dice dos cosas:

1. Los billetes comprados **desde el 31 de enero de 2026** no dan derecho a indemnización cuando el retraso se debe a las limitaciones temporales de velocidad de Adif.
2. Mientras no se desarrolle la disposición adicional 31.ª de la Ley de Movilidad Sostenible, «Renfe continuará aplicando su actual política de indemnizaciones».

Así que no es una suspensión general: los tramos (50 % desde 60 min, 100 % con más de 90 en AVE, etc.) siguen, salvo si la causa es Adif. Iryo hace algo parecido. Su formulario oficial excluye las limitaciones de Adif que estuvieran anunciadas en su web antes de la compra. La prensa da fechas distintas para Iryo (28 o 29 de enero), así que no fijo ninguna y uso su propio criterio.

## Qué he cambiado

- **`reglas.json`**: campo nuevo `excluyeAdif: true` en las siete reglas de Renfe y en la de Iryo. Ouigo no lo lleva.
- **`calcular()`**: recibe `causaAdif`. Si está marcada y la regla tiene `excluyeAdif`, el resultado lleva `excluidaAdif: true` y **deja de ser candidata a «la que te conviene»**. El importe se sigue mostrando, porque quien compró antes del 31-01-2026 sí puede pedirlo.
- **Interfaz**: el compromiso excluido explica por qué. El mínimo europeo, que ahora sube a recomendado, avisa de que el operador puede negarse también y de que el texto ya cita el art. 19.10. Si le deniegan, la app ya tiene el panel «¿No te pagan?» con la Junta Arbitral.

El mismo AVE de antes ahora dice **«Te deben (estimado) 15,00 €»**: el 25 % del mínimo UE. Es menos dinero, pero es una cifra que se puede defender.

Lo hice con TDD: cuatro tests nuevos en rojo (exclusión en el cálculo, Ouigo sin exclusión, datos de reglas.json y validación del campo), luego el código, y **75/75 en verde**. Lo probé en el navegador con ese AVE: sin errores en consola. `sw.js` sube a `v13` para que los móviles con la app instalada reciban el cambio.

## Lo que no he hecho

No pregunto la fecha de compra del billete. En diciembre de 2026 casi todos los billetes son posteriores al 31 de enero, y para el caso contrario está el aviso. Si alguien lo pide, es un campo más.

## Qué viene

La siguiente mejora pendiente sigue siendo la versión de escritorio a dos columnas, pero `DESIGN.md` la prohíbe hoy, así que antes habría que revisar esa regla de diseño. Media Distancia sigue sin verificar.
