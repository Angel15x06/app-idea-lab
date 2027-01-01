---
name: ¿Cuánto me debe el tren?
description: Calculadora móvil de indemnizaciones por retraso de tren en España, con la esfera del retraso y Mis reclamaciones.
colors:
  esmalte: "#f2f3f0"
  superficie: "#ffffff"
  tinta: "#131517"
  tinta-hover: "#2c3035"
  tinta-suave: "#555b62"
  barra-texto: "#c9ced4"
  linea: "#d3d7d1"
  bermellon: "#e4572e"
  bermellon-texto: "#b23a17"
  dinero: "#1e7a4c"
  dinero-fondo: "#dcefe3"
  banda-0: "#cfe5d8"
  banda-1: "#9fcbb2"
  banda-2: "#6faf8b"
  aviso: "#6b4e00"
  aviso-fondo: "#fbf1d4"
  peligro: "#b3261e"
  peligro-fondo: "#fcebe8"
  estado-pendiente-fondo: "#e5e8eb"
  estado-enviada: "#3d348b"
  estado-enviada-fondo: "#e4e1f6"
  estado-denegada-fondo: "#fbe0db"
typography:
  cifra-resultado:
    fontFamily: "Barlow Condensed, Atkinson Hyperlegible Next, system-ui, sans-serif"
    fontSize: "clamp(3.5rem, 19vw, 5rem)"
    fontWeight: 700
    lineHeight: 0.95
    letterSpacing: "-0.01em"
  cifra-esfera:
    fontFamily: "Barlow Condensed, Atkinson Hyperlegible Next, system-ui, sans-serif"
    fontSize: "clamp(2.5rem, 12vw, 3.25rem)"
    fontWeight: 700
    lineHeight: 0.95
  cifra-campo:
    fontFamily: "Barlow Condensed, Atkinson Hyperlegible Next, system-ui, sans-serif"
    fontSize: "1.75rem"
    fontWeight: 600
  cifra-importe:
    fontFamily: "Barlow Condensed, Atkinson Hyperlegible Next, system-ui, sans-serif"
    fontSize: "1.75rem"
    fontWeight: 700
    lineHeight: 1.1
  headline:
    fontFamily: "Atkinson Hyperlegible Next, system-ui, sans-serif"
    fontSize: "clamp(1.4rem, 6vw, 1.75rem)"
    fontWeight: 700
    lineHeight: 1.15
    letterSpacing: "-0.015em"
  title:
    fontFamily: "Atkinson Hyperlegible Next, system-ui, sans-serif"
    fontSize: "1.05rem"
    fontWeight: 700
    lineHeight: 1.3
  body:
    fontFamily: "Atkinson Hyperlegible Next, system-ui, sans-serif"
    fontSize: "1.0625rem"
    fontWeight: 400
    lineHeight: 1.5
    fontFeature: "\"tnum\""
  label:
    fontFamily: "Atkinson Hyperlegible Next, system-ui, sans-serif"
    fontSize: "0.9rem"
    fontWeight: 700
  pastilla:
    fontFamily: "Atkinson Hyperlegible Next, system-ui, sans-serif"
    fontSize: "0.75rem"
    fontWeight: 800
rounded:
  aviso: "8px"
  control: "10px"
  tarjeta: "12px"
  pastilla: "99px"
spacing:
  xs: "0.5rem"
  sm: "0.75rem"
  md: "1rem"
  lg: "1.25rem"
  xl: "2rem"
  hoja: "36rem"
components:
  barra:
    backgroundColor: "{colors.tinta}"
    textColor: "{colors.superficie}"
    height: "3.5rem"
  campo:
    backgroundColor: "{colors.superficie}"
    textColor: "{colors.tinta}"
    rounded: "{rounded.control}"
    padding: "0.55rem 0.75rem"
    height: "3rem"
  campo-hora-real:
    textColor: "{colors.bermellon-texto}"
    typography: "{typography.cifra-campo}"
  boton-principal:
    backgroundColor: "{colors.tinta}"
    textColor: "{colors.superficie}"
    rounded: "{rounded.control}"
    padding: "0.7rem 1.2rem"
    height: "3.25rem"
  boton-principal-hover:
    backgroundColor: "{colors.tinta-hover}"
  boton-secundario:
    backgroundColor: "transparent"
    textColor: "{colors.tinta}"
    rounded: "{rounded.control}"
    padding: "0.7rem 1.2rem"
    height: "3.25rem"
  boton-secundario-hover:
    backgroundColor: "{colors.superficie}"
  regla-mejor:
    backgroundColor: "{colors.superficie}"
    rounded: "{rounded.tarjeta}"
    padding: "1.1rem 1rem"
  etiqueta-mejor:
    backgroundColor: "{colors.dinero-fondo}"
    textColor: "{colors.dinero}"
    typography: "{typography.pastilla}"
    rounded: "{rounded.pastilla}"
    padding: "0.1rem 0.5rem"
  estado-pendiente:
    backgroundColor: "{colors.estado-pendiente-fondo}"
    textColor: "{colors.tinta}"
    rounded: "{rounded.pastilla}"
    padding: "0.05rem 0.5rem"
  estado-enviada:
    backgroundColor: "{colors.estado-enviada-fondo}"
    textColor: "{colors.estado-enviada}"
    rounded: "{rounded.pastilla}"
    padding: "0.05rem 0.5rem"
  estado-cobrada:
    backgroundColor: "{colors.dinero-fondo}"
    textColor: "{colors.dinero}"
    rounded: "{rounded.pastilla}"
    padding: "0.05rem 0.5rem"
  estado-denegada:
    backgroundColor: "{colors.estado-denegada-fondo}"
    textColor: "{colors.peligro}"
    rounded: "{rounded.pastilla}"
    padding: "0.05rem 0.5rem"
  aviso:
    backgroundColor: "{colors.aviso-fondo}"
    textColor: "{colors.aviso}"
    rounded: "{rounded.aviso}"
    padding: "0.6rem 0.8rem"
---

# Design System: ¿Cuánto me debe el tren?

## Overview

**Creative North Star: "Reloj de andén"**

El retraso es una magnitud de tiempo y se dibuja como tal. La pieza central es una esfera de reloj blanca de dos horas, con marcas de bastón y borde de tinta, sobre la que un arco bermellón recorre los minutos de retraso cruzando los tramos de indemnización del operador, pintados como bandas verdes. Todo lo demás es señalética de estación: fondo de esmalte frío, tinta casi negra, una barra superior negra y cifras condensadas que se leen como un panel de horarios.

La densidad es la de una herramienta de una sola columna (36rem como máximo; en escritorio, el formulario y el resultado uno al lado del otro), pensada para el móvil en el andén: controles de 48 px o más, etiquetas en negrita encima de cada campo, y una jerarquía que lleva la vista a dos cifras, los minutos en la esfera y los euros en verde. El color tiene significado fijo: el bermellón es el retraso, el verde es el dinero, el rojo de peligro es el plazo vencido. No hay decoración que no diga algo.

Rechaza el formulario en tarjetas blancas con un número verde suelto, habitual en el sector, y también el aspecto anterior de billete crema con tinta azul.

**Key Characteristics:**
- Esfera de 2 h como signatura: arco bermellón, bandas de tramo verdes, minutos en el centro.
- Cifras (horas, minutos, euros) en Barlow Condensed; interfaz en Atkinson Hyperlegible Next; números tabulares en todo.
- Un solo color de acción: la tinta. El bermellón y el verde nunca son botones.
- Bordes de 1,5 px en tinta o línea; radios de 10–12 px; sin sombras.
- Separación por filetes horizontales, no por tarjetas apiladas.

## Colors

Esmalte frío y tinta, con tres colores semánticos que nunca cambian de significado.

### Primary
- **Tinta de andén** (tinta): texto, barra superior, borde de la esfera, botón principal y filetes que abren cada sección. Es el único color de acción.
- **Tinta en reposo pulsado** (tinta-hover): fondo del botón y del contador al pasar el ratón; un escalón más claro que la tinta.

### Secondary
- **Bermellón del retraso** (bermellon): el arco de la esfera, su punta, el borde del campo de hora real, el anillo de foco y el cursor de los campos.
- **Bermellón para texto** (bermellon-texto): el mismo rojo oscurecido para texto pequeño con contraste suficiente: hora real, «quedan N días», días restantes en las fichas.

### Tertiary
- **Verde dinero** (dinero): la cifra de «Te deben», el importe de la mejor regla, la etiqueta «Mejor» y el estado «Cobrada».
- **Fondo dinero** (dinero-fondo): relleno de las pastillas verdes.
- **Bandas de tramo** (banda-0, banda-1, banda-2): de claro a medio, un verde por tramo de indemnización en la esfera y en su leyenda.

### Neutral
- **Esmalte frío** (esmalte): fondo de página. Gris verdoso frío, nunca crema.
- **Blanco de esfera** (superficie): cara de la esfera, campos, la regla destacada, recuadros de pruebas y texto de carta.
- **Gris de rótulo** (tinta-suave): texto secundario, ayudas, leyendas, cifras de la esfera.
- **Gris de barra** (barra-texto): enlaces sobre la barra negra.
- **Línea** (linea): bordes de campo en reposo y filetes entre reglas y fichas.
- **Ámbar de aviso** (aviso, aviso-fondo): avisos de la regla y aviso de copia de seguridad.
- **Rojo de peligro** (peligro, peligro-fondo): errores, plazo caducado, paso a la Junta Arbitral, ficha vencida.
- **Estados** (estado-pendiente-fondo, estado-enviada, estado-enviada-fondo, estado-denegada-fondo): fondos y texto de las pastillas de estado.

### Named Rules
**The Un Color, Un Significado Rule.** Bermellón es retraso, verde es dinero, rojo de peligro es plazo vencido o error. Ningún color semántico se usa como adorno ni como color de botón.

**The Esmalte No Es Crema Rule.** El fondo es #F2F3F0, frío. Volver a un fondo cálido de papel recupera el mundo descartado.

## Typography

**Display Font:** Barlow Condensed 600/700, autoalojada (con Atkinson Hyperlegible Next y system-ui)
**Body Font:** Atkinson Hyperlegible Next 200–800 variable, autoalojada (con system-ui)

**Character:** Atkinson aporta la legibilidad de señalética accesible para leer en movimiento; Barlow Condensed solo pone las cifras, estrechas y altas como en un panel de salidas. Todo el texto usa números tabulares.

### Hierarchy
- **Cifra de resultado** (700, clamp(3.5rem, 19vw, 5rem), 0.95): «30,00 €» en verde dinero; una por pantalla.
- **Cifra de esfera** (700, clamp(2.5rem, 12vw, 3.25rem), 0.95): minutos en el centro de la esfera.
- **Cifra de campo** (600, 1.75rem): las dos horas del formulario.
- **Cifra de importe** (700, 1.75rem / 1.6rem en fichas): importe de cada regla y de cada reclamación guardada.
- **Headline** (700, clamp(1.4rem, 6vw, 1.75rem), 1.15): títulos de sección; el de resultado lleva delante «Te deben (estimado)» en 1rem gris como parte de la misma frase.
- **Title** (700, 1.05rem, 1.3): nombre de cada regla y de cada ficha.
- **Body** (400, 1.0625rem, 1.5): texto corrido; introducción con máximo de 60ch.
- **Label** (700, 0.9rem): etiquetas de campo, siempre encima del control.
- **Pastilla** (800, 0.75rem): etiquetas y estados.

### Named Rules
**The Cifra Condensada Rule.** Barlow Condensed solo para horas, minutos y euros. Nunca para palabras, títulos ni botones.

## Layout

Una columna centrada de 36rem como máximo con 1.25rem de margen lateral; la barra superior alinea su contenido con esa misma columna. El formulario es una rejilla con 1rem de separación; las filas de dos campos van a 1fr 1fr con 0.75rem, y la fila de operador, tren y fecha a 0.85fr 0.85fr 1.55fr con 0.5rem, que por debajo de 22rem baja la fecha a su propia línea. La esfera ocupa min(15rem, 68vw) centrada. Las secciones de resultado y Mis reclamaciones se abren con un filete de tinta de 1,5 px y 2–2.5rem de aire; dentro, las reglas y fichas se separan con filetes de línea de 1 px. Desde 40rem crece el relleno superior e inferior de la hoja. Desde 64rem (escritorio) la hoja pasa a 64rem y a dos columnas: a la izquierda el formulario y la esfera, con la misma anchura de 34rem que en el móvil; a la derecha, con 3.5rem de separación, el resultado y Mis reclamaciones (envueltos en `.lateral`). La introducción ocupa las dos. La barra superior se alinea con esos 64rem. Al calcular en escritorio la vista va al principio del resultado, no a la esfera.

La portada (`index.html`) es la excepción: usa hasta 64rem. En móvil va en una columna (titular, esfera, control, cifra y acción) y desde 56rem la esfera crece a 27rem a la derecha. Sus secciones se abren con el mismo filete de tinta; pasos y dudas son filas con filete, nunca tarjetas.

## Elevation & Depth

Sistema plano sin sombras. La profundidad se expresa con contraste de fondo (blanco sobre esmalte), bordes de 1,5 px y filetes. La única capa que se distingue es la regla destacada: blanca con borde de tinta.

### Named Rules
**The Andén Plano Rule.** Ninguna sombra. Si algo necesita destacar, gana borde de tinta y fondo blanco, no elevación.

## Shapes

Esquinas suavemente redondeadas y rectas de borde: 10px para controles (campos, botones, recuadro de pruebas, ficha vencida), 12px para la regla destacada, 8px para avisos y el texto de carta, píldora completa para etiquetas, estados y contador. Bordes de 1,5px en controles y contenedores principales; 1px para filetes y recuadros secundarios. La esfera es el único círculo: borde de tinta de 3px, marcas de bastón redondeadas, bandas de 14px y arco de 9px con extremo redondo. El desplegable de las fichas usa un chevrón dibujado con bordes de 2px, no un glifo.

## Components

### Barra superior
Negra de tinta, al menos 3.5rem de alto, con el nombre en blanco (800) a la izquierda y el enlace «Mis reclamaciones» en gris de barra a la derecha, que se vuelve blanco al pasar el ratón. El contador es una píldora #2c3035 con cifra blanca en 800.

### Buttons
- **Shape:** suavemente redondeado (10px), borde de 1,5px en tinta, al menos 3.25rem de alto, texto en 800.
- **Primary:** fondo tinta, texto blanco, 0.7rem 1.2rem. «Calcular» ocupa todo el ancho a 1.1rem; la acción principal del resultado (reclamar en el canal oficial) también ocupa toda la fila.
- **Hover / Focus:** fondo tinta-hover en 160ms ease-out; foco con anillo bermellón de 3px separado 2px.
- **Secundario:** transparente con borde y texto de tinta; al pasar el ratón se rellena de blanco. Deshabilitado al 55% de opacidad.

### Chips
- **Etiqueta «Mejor»:** píldora verde dinero sobre fondo dinero, 0.75rem en 800, junto al título de la regla.
- **Pastillas de estado:** una marca por estado: Pendiente gris, Enviada violeta, Cobrada verde, Denegada roja.

### Cards / Containers
- **Regla destacada:** blanca, borde de tinta de 1,5px, radio 12px, relleno 1.1rem 1rem; el resto de reglas van sin caja, separadas por filetes.
- **Recuadro de pruebas:** blanco, borde de línea de 1px, radio 10px.
- **Avisos:** fondo ámbar, texto ámbar oscuro, radio 8px, en lista.
- **Shadow Strategy:** ninguna (ver Elevation & Depth).

### Inputs / Fields
- **Style:** blanco, borde de línea de 1,5px, radio 10px, al menos 3rem de alto; cursor bermellón. Etiqueta en negrita encima, ayuda gris debajo.
- **Horas:** en Barlow Condensed 600 a 1.75rem. La hora real lleva borde bermellón y texto y etiqueta en bermellón para texto.
- **Hover / Focus:** borde gris de rótulo al pasar; anillo bermellón al enfocar.
- **Error:** borde rojo de peligro y mensaje en negrita roja.
- **Casilla:** 1.35rem con acento de tinta.

### Navigation
La navegación es la barra superior: el nombre lleva a la portada y, a la derecha, el enlace a Mis reclamaciones; los enlaces del cuerpo van en tinta con subrayado de 1,5px que engorda a 2,5px al pasar.

### Esfera del retraso (signatura)
Esfera blanca de 2 h con 12 marcas de bastón de tinta, bandas de tramo de 14px en los verdes de banda, los minutos de cada borde de tramo escritos en gris (800, 11px) y el arco bermellón de 9px con su punta redonda. En el centro, los minutos en cifra de esfera y «de retraso» en gris. Debajo, el nombre de la regla en negrita y la leyenda con muestras de 0.75rem. Movimiento firma: el arco se dibuja de 0 al retraso en 800ms cubic-bezier(0.16, 1, 0.3, 1), una vez al calcular, y la punta aparece a los 650ms; con reducción de movimiento, sin animación.

### Control del retraso (portada)
Control deslizante de 0 a 120 minutos con carril de 0.5rem, recorrido en bermellón y tirador de 2rem bermellón con borde blanco y contorno de tinta. Es bermellón porque representa el retraso, no porque sea una acción.

### Tramos de cada tren (portada)
Una barra de 2rem por tren, todas en la misma escala de 0 a 120 minutos. El verde depende del porcentaje (25, 50 o 100 %), no del orden, para poder comparar trenes. Cada tramo lleva su porcentaje escrito, y una línea bermellón marca el retraso elegido en el control.

### Fichas de Mis reclamaciones
Lista sin caja con filetes de línea. Cada ficha es un desplegable: título en 1rem negrita, línea de estado en 0.85rem gris con los días restantes en bermellón para texto, importe en cifra a 1.6rem a la derecha y chevrón que gira 180° en 160ms. La ficha vencida se encierra en borde rojo de 1,5px sobre fondo de peligro, radio 10px, y su paso siguiente va en rojo.

## Do's and Don'ts

### Do:
- **Do** usar la tinta (#131517) como único color de botón y de acción.
- **Do** escribir horas, minutos y euros en Barlow Condensed y todo número con cifras tabulares.
- **Do** reservar el bermellón para el retraso y el foco, y el verde para el dinero.
- **Do** separar bloques con filetes (1,5px tinta entre secciones, 1px línea dentro) antes que con tarjetas.
- **Do** mantener controles de al menos 3rem de alto con etiqueta visible encima.
- **Do** dibujar el arco una sola vez y desactivarlo con prefers-reduced-motion.

### Don't:
- **Don't** usar fondos crema o de papel ni tinta azul: es el mundo descartado.
- **Don't** añadir sombras; la profundidad es borde y blanco sobre esmalte.
- **Don't** pintar botones en bermellón o verde.
- **Don't** usar Barlow Condensed para palabras, títulos o botones.
- **Don't** meter cada bloque en una tarjeta blanca; solo la regla destacada lleva caja.
