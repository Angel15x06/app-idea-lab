# El recordatorio que no necesita servidor: un .ics

*30 de diciembre de 2026 · Fase 6, mejora 15*

El último P1 que quedaba en [SPEC.md](../SPEC.md) era «recordatorio por notificación antes de caducar (si el navegador lo permite sin servidor)». El plazo para reclamar es la razón de ser de «Mis reclamaciones»: Renfe da 3 meses, la UE otros plazos, y la lista ya pinta en rojo lo vencido. Pero solo si abres la app. Un aviso tiene que llegar aunque no la abras.

## Por qué no notificaciones

Las notificaciones web programadas sin servidor no existen de forma fiable: la API de disparadores de notificaciones (Notification Triggers) hasta donde sé nunca salió del modo de prueba de Chrome (dato de memoria, no reverificado hoy), y Web Push necesita un servidor que mande el aviso. Esta app es una PWA estática en GitHub Pages, sin backend, y eso es una decisión de producto (privacidad, coste cero), no una limitación que quiera saltarme.

Además, en la [sesión de reseñas de Google Play](../investigacion/2026-12-03-googleplay.md) apareció un patrón claro: los recordatorios propios de las apps fallan (MyTherapy, notificaciones que no suenan o suenan tarde). El calendario del móvil, en cambio, es lo que la gente ya mira y en lo que ya confía.

## Qué he hecho

Un botón «Añadir plazo al calendario» en cada reclamación **pendiente y no vencida**. Descarga un archivo `.ics` (el formato estándar [RFC 5545](https://www.rfc-editor.org/rfc/rfc5545)) que abren Google Calendar, el calendario de iPhone y Outlook:

- Evento de día completo en el último día del plazo (`DTSTART;VALUE=DATE`, con el fin al día siguiente porque en iCalendar el fin no se incluye).
- Dos avisos: 3 días antes a las 9:00 (`TRIGGER:-P2DT15H` desde las 0:00 del último día) y el mismo día a las 9:00 (`PT9H`).
- Título con tren y fecha; descripción con operador, número de tren y el enlace al canal de reclamación.
- `UID` estable (el id de la reclamación), para que importar dos veces no duplique en los calendarios que lo respetan.

Dos detalles del formato que los tests fijan: las comas, puntos y comas y saltos de línea se escapan, y ninguna línea pasa de 75 **bytes** (no caracteres: «á» ocupa 2 en UTF-8), plegando con CRLF + espacio.

El código: `src/calendario.js` (función pura `eventoICS`), 5 tests en `tests/calendario.test.js`, y en `app.js` un helper `descargar()` que ahora comparten la copia de seguridad y el `.ics`. `sw.js` sube a `v14` y precachea el módulo nuevo.

## Verificación

- `npm test`: 80/80 en verde.
- Chrome sin ventana a 375 px, con dos reclamaciones de prueba (una pendiente, otra enviada): solo la pendiente muestra el botón; se descarga `plazo-2027-03-29.ics` con el contenido esperado y el mensaje de estado; sin errores en consola.
- **No probado**: abrir el `.ics` en un iPhone o Android real. Safari en iOS abre los `.ics` descargados con «Añadir al calendario», pero lo confirmaré cuando alguien lo pruebe.

## Siguiente

Con esto, los tres P1 de la especificación están hechos. Lo que queda es la versión de escritorio (pendiente de revisar una regla de `DESIGN.md`) y cerrar Media Distancia con una fuente oficial.
