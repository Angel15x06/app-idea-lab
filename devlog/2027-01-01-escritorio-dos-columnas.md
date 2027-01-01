# La cifra al lado de la esfera: la calculadora en escritorio

*1 de enero de 2027 · Fase 6, mejora 16*

La app nació para el móvil en el andén, y así sigue. Pero reclamar se hace a menudo en casa, con el portátil: es donde copias la carta, abres el formulario de Renfe y guardas la reclamación. En una pantalla ancha, la calculadora era una tira de 36rem en el centro con metros de esmalte vacío a los lados, y al pulsar «Calcular» el resultado aparecía *debajo* de la esfera: tenías que bajar para ver la cifra que acababas de pedir.

## Qué he cambiado

Desde 64rem (1024 px), la hoja pasa a dos columnas:

- **Izquierda:** el formulario y la esfera, con la misma anchura de 34rem que en el móvil. No he estirado nada: los campos y la esfera siguen midiendo lo mismo.
- **Derecha:** el resultado y, debajo, Mis reclamaciones. Antes de calcular, la columna derecha muestra directamente tu lista, así que en escritorio ves a la vez el formulario y lo que ya tienes en marcha.

Al calcular, en el móvil la vista sigue yendo a la esfera (arco y cifra juntos). En escritorio va al principio del resultado, que ahora está al lado de la esfera.

El cambio es pequeño a propósito: un `<div class="lateral">` en `calcular.html`, siete líneas de CSS en una media query y dos en `app.js`. Por debajo de 64rem no cambia nada (comprobado a 375 px: misma anchura, mismo margen y sin desbordamiento).

## La regla que había que cambiar primero

`DESIGN.md` decía expresamente que «el diseño no cambia de columna en escritorio». La revisión de diseño del 19 de diciembre había dejado las dos columnas como pendiente «no material». Antes de tocar el CSS he reescrito esa regla: la columna de 36rem sigue siendo la del móvil, y el escritorio es una ampliación, no otro diseño. Los colores, las fuentes, los filetes y la ausencia de sombras no cambian.

## Por qué 64rem y no 56rem (el corte de la portada)

34rem de formulario, 3.5rem de separación y unos 24rem mínimos para el resultado (la carta de reclamación y los botones necesitan ese ancho) suman 61.5rem, más el margen lateral. A 56rem la columna derecha quedaría demasiado estrecha para los botones de ancho completo. Es una estimación mía a partir de las medidas del CSS, comprobada a 1024 y 1440 px.

## Verificación

- `npm test`: 80/80.
- Chrome a 1440×900 y 1024×768: dos columnas, el resultado alineado con el formulario y Mis reclamaciones arriba a la derecha cuando no hay resultado. Sin errores en consola.
- Chrome a 375 px: igual que antes.
- `sw.js` a `v15` para que la app instalada recoja los archivos nuevos.

No probado: tabletas en horizontal justo por encima de 1024 px con el zoom del navegador subido (con zoom al 125 % una pantalla de 1280 px baja de 64rem y vuelve a una columna, que es lo que debe pasar).

## Qué viene

Quedan pocas mejoras de las que pedía la investigación. Media Distancia solo se cerrará con un texto oficial de Renfe, y Canarias, Ceuta y Melilla cuando publiquen su ficha de trámite. Lo siguiente con más valor es probablemente pasar el comprobador de enlaces, que no se ejecuta desde el 21 de diciembre, y revisar si las reglas de los operadores han cambiado con el año nuevo.
