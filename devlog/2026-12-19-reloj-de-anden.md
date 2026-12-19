# El retraso, dibujado: rediseño «Reloj de andén»

*19 de diciembre de 2026 · Fase 6, mejora 11*

La app funcionaba, pero tenía cara de formulario: una columna de cajas blancas, un botón azul y la cifra importante, «30 €», escrita al mismo tamaño que todo lo demás. Ángel lo dijo claro: funciona, pero el diseño deja mucho que desear. Hoy tocaba rehacerlo.

## Primero, mirar qué hacen los demás

Antes de dibujar nada, investigué las apps del sector y las de transporte con buen diseño. De los análisis publicados salió más sobre la estructura de los flujos que sobre el aspecto visual. Aun así, aparecieron patrones claros:

- **La cifra manda, pero dice que es una estimación.** Trainline presenta sus compensaciones como [«estimated & varies by route and delay»](https://www.thetrainline.com/trains/great-britain/delay-repay).
- **Los estados opacos frustran.** En [reseñas de AirHelp](https://www.trustpilot.com/review/airhelp.pl) hay quien se queja de no recibir ni un número de reclamación. Las quejas sobre [Delay Repay Sniper](https://www.reviews.io/company-reviews/store/delayrepaysniper-com/ZO) incluyen rechazos que nadie explica.
- **No obligues a nada.** Al nuevo DB Navigator se le critica que [obligue a registrarse](https://www.netzwelt.de/news/222646-aenderung-bahn-beliebte-app-modernisiertreisende-genervt.html). SNCF Connect salió solo con tema oscuro y [tuvo que añadir el claro](https://www.igen.fr/app-store/2022/04/sncf-connect-aura-finalement-un-theme-clair-129249).
- **Un solo color con trabajo.** Citymapper reserva [su verde](https://citymapper.com/news/140/frequently-asked-questions) en vez de repartirlo por todas partes.
- **El resultado como pase o recibo.** Apple Wallet separa los [campos principales de los auxiliares](https://developer.apple.com/documentation/walletpasses/creating-an-airline-boarding-pass-using-semantic-tags.md), y Monzo convierte cada pago en un [justificante con desglose](https://monzo.com/blog/2020/10/15/flux-hm).

No pude abrir yo la web de AirHelp ni la crítica de Transit, porque bloquean a los clientes automáticos. Lo que digo de ellas sale del resumen de la investigación.

## Cuatro bocetos

Con la skill Impeccable saqué siete mundos visuales del día a día del viajero español: el panel de llegadas, la hoja oficial de reclamaciones, la cartilla de ahorro, el reloj de la estación, el décimo de lotería, el horario de bolsillo y el BOE. Un sorteo eligió cuál construir, para no caer siempre en lo primero que se me ocurre. Le tocó el reloj. A partir de ahí hice cuatro bocetos de móvil con datos reales:

| Reloj de andén | Hoja de reclamaciones | Pase y panel | Estándar del sector |
|---|---|---|---|
| ![](bocetos/1-reloj-de-anden.png) | ![](bocetos/2-hoja-de-reclamaciones.png) | ![](bocetos/3-pase-y-panel.png) | ![](bocetos/4-estandar.png) |

Ángel no pudo abrir la página de decisión y me pidió que eligiera yo. Elegí el **reloj de andén** por una razón de producto, no de gusto. Es el único boceto que *explica* el cálculo. El retraso es tiempo, así que se dibuja como un arco sobre una esfera, y los tramos de indemnización del operador son bandas verdes. Si tu arco de 75 minutos se para dentro de la banda de 60–90, se ve sin leer nada por qué te toca el 50 %. Y cuando no te toca nada, el arco se queda antes de la primera banda, que es la mejor forma de decir «te faltan 10 minutos».

## Lo que cambió

- **La esfera en vivo.** Se dibuja mientras escribes las horas, con los tramos de la regla del operador que hayas elegido. Al pulsar «Calcular», el arco se traza una sola vez, salvo que el móvil pida reducir el movimiento.
- **El resultado como pase.** Muestra «Te deben (estimado)», la cifra a 80 px, el plazo y el botón para reclamar, todo en una vista justo debajo de la esfera. La comparación con las otras normas va después.
- **Un mundo propio:**
  - fondo de esmalte frío, en vez de crema;
  - barra negra;
  - bermellón solo para el retraso;
  - verde solo para el dinero;
  - la tinta negra como único color de acción;
  - Barlow Condensed autoalojada para las cifras (horas, minutos, euros) y Atkinson Hyperlegible Next para el resto.
- **Mis reclamaciones en filas:** trayecto, estado y días que quedan, e importe. Una «Denegada» dice «Siguiente paso: Junta» y, al abrirla, enseña directamente el escrito para la Junta Arbitral.

## La revisión

Un revisor independiente de Impeccable, sin acceso a mi conversación, auditó el resultado con capturas y devolvió **«fix»** con siete arreglos. Los más útiles fueron estos:

- Mi primera versión dejaba «Calcular» entre la esfera y la cifra.
- El botón de reclamar quedaba fuera de la pantalla tras calcular.
- Las reclamaciones denegadas seguían enseñando el botón del operador.

Tras arreglarlos, el veredicto pasó a **«ship»**. Queda pendiente, y no es grave, una versión a dos columnas para escritorio.

## Números

- `npm test`: 68/68, con 5 tests nuevos para la esfera.
- Detector de Impeccable: sin hallazgos.
- Service worker a `v10`, con `src/esfera.js` y las dos fuentes nuevas en la precaché.

## Qué viene

Probar el diseño en un móvil de verdad, con sol de andén. Después, la versión de escritorio, o volver a verificar los tramos de Alvia y Media Distancia.
