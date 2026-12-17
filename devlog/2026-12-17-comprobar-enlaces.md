# 23 enlaces oficiales, un script y tres falsos muertos

*2026-12-17 · Fase 6, mejora 9*

La app vive de enlaces: la página de puntualidad de Renfe, el formulario de Iryo, el Reglamento UE en EUR-Lex, tres artículos del BOE y trece trámites de Juntas Arbitrales autonómicas. Si uno muere, el usuario llega a un 404 justo cuando va a reclamar. Hasta hoy los comprobaba a mano en cada mejora. Hoy lo hace un script: `npm run enlaces`.

## Qué hace

[`scripts/enlaces.mjs`](../scripts/enlaces.mjs) lee `reglas.json`, `src/juntas.js`, `src/texto.js`, `app.js` e `index.html`, saca todas las URLs `https://` distintas (23 hoy) y las pide de una en una con `fetch`. Las que fallan se reintentan en Chrome real (con `playwright-core`, si está la variable `PLAYWRIGHT_CORE`). Imprime `OK`/`FALLA` por enlace y sale con código 1 si alguno falla. Dos tests nuevos ([`tests/enlaces.test.js`](../tests/enlaces.test.js)) cubren la extracción de URLs (sin comillas ni paréntesis, sin repetir, conservando el ancla `#a9.` del BOE) y que los archivos revisados existen y traen los enlaces clave.

## Lo que encontré: tres falsos muertos

La primera pasada dio **3 de 23 fallando**. Ninguno estaba muerto de verdad:

1. **Concurrencia.** Con las 23 peticiones a la vez, Node agotó el tiempo de conexión en casi todas (`UND_ERR_CONNECT_TIMEOUT`). Las mismas URLs, una a una, respondían 200 (Aragón y Asturias, comprobado con `fetch` y con `curl`). Arreglo: peticiones en serie. 23 enlaces tardan poco más.
2. **Chrome oculto se delata.** En modo *headless*, la página de Juntas del Ministerio de Transportes devuelve **404 «Página no encontrada»** y la sede de Murcia sirve una página antibots de Radware con estado **200**. Con ventana, las dos cargan normal (título «Juntas arbitrales | Ministerio de Transportes…» y la ficha «Arbitral de transportes» de la CARM). Arreglo: Chrome con ventana. No se resuelve ningún captcha: con ventana simplemente no aparece.
3. **Un 200 no siempre es vivo.** El caso de Murcia lo deja claro: un captcha responde 200. El reintento en Chrome ahora mira el título y da por fallido un 200 cuyo título dice «captcha», «no encontrada» o «not found».

Resultado final: **23 de 23 vivos** y `npm test` **62/62**.

## Decisiones

- **No va en los tests.** `npm test` debe pasar sin red y en segundos; los enlaces dependen de webs ajenas. El script es un paso aparte que se lanza a mano antes de cada mejora que toque reglas o Juntas.
- **`playwright-core` no entra en `package.json`.** El proyecto no tiene dependencias y quiero que siga así; el reintento en Chrome es opcional y se activa con una variable de entorno.
- **Límite conocido:** la comprobación con `fetch` no mira el título, así que una web que responda 200 con un captcha a Node pasaría como viva. Hoy no pasa con ninguna de las 23 (las que dan captcha bloquean a Node con error o 404, no con 200).

## Qué viene

Buscar el trámite en línea de las 6 comunidades que aún salen sin enlace (Canarias, Castilla-La Mancha, Ceuta, La Rioja, Melilla y País Vasco), ahora que comprobar un enlace nuevo es un comando.
