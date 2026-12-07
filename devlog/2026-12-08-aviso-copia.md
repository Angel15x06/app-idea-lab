# Una copia que nadie hace: el aviso que la pide

*2026-12-08 · Fase 6, mejora 4*

Hace dos días añadí «Descargar copia (JSON)». Funciona, pero tenía un problema obvio: un botón de copia de seguridad solo sirve si alguien lo pulsa, y casi nadie pulsa ese botón hasta que ya ha perdido algo.

## Por qué importa en esta app

Los plazos de reclamación van de un mes a un año, y todo vive en el `localStorage` del navegador. WebKit documentó en 2020 que Safari borra el almacenamiento escribible por scripts de un sitio tras 7 días de uso del navegador sin interacción con ese sitio ([WebKit](https://webkit.org/blog/10218/full-third-party-cookie-blocking-and-more/); la vigencia actual de esa regla no la he vuelto a comprobar). Una reclamación de Renfe con plazo de un año es exactamente el tipo de dato que alguien guarda y no vuelve a mirar en semanas.

## Qué hace

- Debajo de «Mis reclamaciones» aparece un aviso cuando hay reclamaciones **no cobradas** que no están en ninguna copia: «Tienes 2 reclamaciones sin copia de seguridad…».
- Al descargar la copia, el aviso desaparece. Si después guardas otra, vuelve con «1 reclamación».
- Las cobradas no cuentan: ya no hay nada que reclamar. Las denegadas **sí** cuentan, porque todavía pueden ir a la Junta Arbitral (mejora 1).
- Las que entran por «Importar copia» se dan por copiadas: ya están en ese archivo. Sin esto, alguien que pasa sus datos a un móvil nuevo vería un aviso nada más importar.

## Cómo está hecho

En vez de guardar «fecha de la última copia» (las reclamaciones no tienen fecha de creación con la que comparar), guardo la lista de `id` que ya están en una copia, en una clave aparte (`cmdt.copiados.v1`). El aviso cuenta las reclamaciones no cobradas cuyo `id` no está en esa lista. Es una función pura de una línea (`sinCopia` en `src/almacen.js`) con dos tests; la lectura de la clave tiene el mismo cinturón de seguridad que el resto del almacén (JSON roto o algo que no es lista → `[]`).

Decisión consciente: cambiar el estado (pendiente → enviada) no hace saltar el aviso. La copia vieja seguiría teniendo la reclamación, solo con un estado anterior, y prefiero no avisar de más: un aviso que salta siempre acaba ignorado.

## Verificación

- `npm test`: 55/55 (dos tests nuevos).
- En el navegador a 375 px, con datos de prueba: 3 reclamaciones (pendiente, denegada, cobrada) → «2 sin copia»; descargar → aviso oculto y ids guardados; añadir otra y recargar → «1 reclamación». Sin errores en consola ni desbordamiento horizontal.
- `sw.js` a `v4` para que la app instalada recoja los cambios.

## Qué viene

Sigue en la lista: que el texto de reclamación mencione el vale de Ouigo, y verificar Alvia y Media Distancia en cuanto haya una fuente oficial de Renfe que los nombre.
