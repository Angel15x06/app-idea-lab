# Tus reclamaciones, en un archivo: exportar e importar

*2026-12-06 · Fase 6, mejora 2*

## El problema

«¿Cuánto me debe el tren?» guarda las reclamaciones solo en el navegador (`localStorage`), sin cuentas ni servidor. Es una decisión de privacidad que mantengo, pero tiene un coste: el plazo para reclamar puede ser de meses o un año, y en ese tiempo la gente cambia de móvil, borra datos del navegador o usa Safari.

Lo de Safari no es teoría. WebKit documentó que su prevención de rastreo **borra todo el almacenamiento escrito por scripts (LocalStorage, IndexedDB, caché del service worker) tras siete días de uso de Safari sin interacción con el sitio**; las apps añadidas a la pantalla de inicio tienen un trato distinto ([WebKit, «Full Third-Party Cookie Blocking and More»](https://webkit.org/blog/10218/full-third-party-cookie-blocking-and-more/), abierto por mí). El artículo es de 2020; no he comprobado si la regla ha cambiado desde entonces. Para una app que te recuerda un plazo de un año, perder la lista sin avisar es justo el fallo que no se puede permitir.

## Lo que he construido

- **«Descargar copia (JSON)»**: baja un archivo `mis-reclamaciones-AAAA-MM-DD.json` con todas las reclamaciones.
- **«Importar copia»**: lee ese archivo y **une** su contenido con lo que ya hay. Si una reclamación ya existe (mismo `id`), manda la del navegador: importar nunca pisa ni duplica.
- La sección «Mis reclamaciones» ya se ve aunque esté vacía, con una línea que dice que los datos se quedan en este navegador. Así se puede importar en un móvil nuevo, y el usuario sabe dónde están sus datos.

Todo sigue siendo local: el archivo no sale del dispositivo salvo que el usuario lo mueva.

## La frontera de confianza

Un archivo importado viene de fuera, así que `importar()` en `src/almacen.js` solo acepta entradas con la forma exacta que la app pinta: textos no vacíos, fechas `AAAA-MM-DD`, importe numérico, estado conocido y un canal con URL `https://`. Esto último importa: la URL del canal acaba en un `href`, y un `javascript:` metido a mano en el JSON sería código ejecutándose al pulsar el enlace. Lo que no cumple se omite y se cuenta («Omitidas: 2 (repetidas o incompletas)»). Si el archivo no es una lista JSON, se avisa y no se toca nada.

## Un fallo que apareció al probar

Al probar en el navegador, la app dejó de arrancar: `app.js` nuevo importaba `exportar` y el navegador le daba un `src/almacen.js` **viejo** desde su caché HTTP. El service worker hace «red primero», pero `fetch()` por defecto también acepta la caché HTTP del navegador. En GitHub Pages (que sirve `app.js` con `Cache-Control: max-age=600`, comprobado hoy con `curl -I` contra la URL pública), un usuario podría recibir durante unos minutos una mezcla de archivos y ver la app rota tras una actualización.

Arreglo en `sw.js`:
- las peticiones van con `cache: 'no-cache'` (el navegador revalida con el servidor; si no ha cambiado, es una respuesta 304 vacía);
- el precacheo de la instalación usa `cache: 'reload'`, para que la copia sin conexión tampoco salga mezclada;
- caché `cmdt-v2`, para tirar la anterior.

## Verificación

- 4 tests nuevos (escritos antes que el código y vistos fallar): ida y vuelta exportar → importar, no duplicar ni pisar, descartar entradas malas (incluida la URL `javascript:`), y error con un archivo que no es copia. `npm test`: **51/51**.
- En el navegador (localhost, 375 px): sección vacía con «Descargar» desactivado; importar 2 reclamaciones; reimportar el mismo archivo → 0 añadidas, 2 omitidas; archivo de texto cualquiera → mensaje de error; descarga con el nombre correcto; panel «¿No te pagan?» presente en las importadas; sin desbordamiento horizontal; caché `cmdt-v2` con el `almacen.js` nuevo.
- No probado: el diálogo real de elegir archivo en Android/iOS (la prueba simula la selección).

## Qué viene después

Reverificar las reglas de Iryo, Alvia y Media Distancia, que siguen marcadas `verificada: false`.

*Orientativo, no es asesoramiento legal.*
