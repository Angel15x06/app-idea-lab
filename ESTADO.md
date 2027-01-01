# Estado

**Fase actual:** 6. Mejora continua (Fase 5 terminada el 2026-12-06: app publicada; mejoras 1 a 16 hechas). **Idea elegida: «¿Cuánto me debe el tren?»**, para calcular y seguir indemnizaciones por retrasos de tren (ver DECISIONES.md, 2026-12-05). Especificación en [SPEC.md](SPEC.md) y tareas en [PLAN.md](PLAN.md).
**Última ejecución:** 2027-01-01 (mejora 16)

## Hecho
- Estructura del repositorio: README, ESTADO, DECISIONES, investigacion/, devlog/, resumenes/.
- Fase 1, seis sesiones: [foros](investigacion/2026-12-03-foros.md), [reseñas](investigacion/2026-12-03-resenas.md), [cambios recientes](investigacion/2026-12-03-cambios.md), [nichos](investigacion/2026-12-03-nichos.md), [Google Play](investigacion/2026-12-03-googleplay.md), [autónomos](investigacion/2026-12-04-autonomos.md). Puntuaciones en [candidatas](investigacion/candidatas.md).
- Fase 1, segunda ronda, sesión 7: [datos públicos españoles y webs](investigacion/2026-12-04-datos-publicos.md). Mejor idea: retrasos de tren (19). Ninguna llega a 22.
- Fase 1, segunda ronda, sesión 8: [comunidades de vecinos y asociaciones](investigacion/2026-12-04-comunidades-asociaciones.md). Mejor idea: 17 (todas con hueco 1: Fynkus, Comunix, Fincasoft, Kananas, Ábaco).
- Fase 1, segunda ronda, sesión 9: [apps que funcionan fuera](investigacion/2026-12-04-apps-extranjeras.md). Mejor idea: coparentalidad (19). Ya existen en español Trazas (alertas por alérgeno), LuzFija.es (tarifa con Datadis) y tiketi (garantías).
- Fase 1, segunda ronda, sesión 10: [obligaciones de micronegocios](investigacion/2026-12-04-obligaciones-micronegocios.md). Mejor idea: APPCC digital (20, hueco 1). IVA turístico (vigente desde 1-12-2026) saca 19: ya hay Keyio, FactuStay, Partee y la app de la AEAT. Registro de jornada digital no aprobado.
- Fase 1, segunda ronda, sesión 11: [docentes y sanitarios de la pública](investigacion/2026-12-05-docentes-sanitarios.md). Mejor nota: IA para programaciones (20, hueco 1). Único hueco 3: jornada y guardias de enfermería con las reglas de un servicio de salud (19, viabilidad 2).
- Fase 1, segunda ronda, sesión 12: [viabilidad de la jornada de enfermería](investigacion/2026-12-05-viabilidad-jornada-enfermeria.md). En el SMS (Murcia) la jornada es una tabla programable, pero Turnio ya cuenta la jornada anual: baja a 18 y se descarta. RD 951/2026 confirmado en el BOE.
- Fase 1, segunda ronda, sesión 13: [cuidadores familiares](investigacion/2026-12-05-cuidadores-familiares.md). Público verificado: 1.748.901 personas con prestación de dependencia y 134.734 en espera. Mejores ideas: 19 (diario de conducta para demencia; coordinación entre familiares, que ya hace CarePilot en español desde julio de 2026). Ley 4/2026 verificada en el BOE.
- **2026-12-05: Ángel delega la elección** («elige entre una de las mejores»). Elegida la idea de retrasos de tren (19/30), la única con nota alta y hueco comprobado. Fase 1 cerrada.
- Fase 2 (primera vuelta) terminada **sin ganadora** (ninguna llega a 22):
  - [Recordatorio de medicación](investigacion/2026-12-04-fase2-medicacion.md): 20 (MedTimer, Pillo, Medsbell gratis).
  - [Agenda sin comisiones](investigacion/2026-12-04-fase2-agenda.md): 20 (SetTime y AvisaCitas gratis).
  - [Bonos de sesiones](investigacion/2026-12-04-fase2-bonos.md): 18 (EZbook, Klas, suites web con bonos).

- **Fase 3 terminada (2026-12-05):** [reglas verificadas y competidores](investigacion/2026-12-05-reglas-indemnizacion.md) (Renfe y BOE abiertos por mí; Iryo y Ouigo con confianza baja). Ha aparecido TrainRadar (solo Renfe): el hueco baja a 2 y la nota a 18; se sigue con un foco más concreto (DECISIONES). Escritos [SPEC.md](SPEC.md) y [PLAN.md](PLAN.md). Stack: PWA estática sin framework, con tests en `node --test`.

- **Fase 4, Tarea 1 hecha (2026-12-05):** `reglas.json` (11 reglas: UE, Ley 9/2025 en disputa, 7 de Renfe, Iryo y Ouigo), `src/reglas.js` (`validarRegla`) y `tests/reglas.test.js`. `npm test`: 11/11 en verde. Ouigo verificada con Playwright. Iryo, Alvia y Media Distancia, con `verificada: false` (ver DECISIONES).

- **Fase 4, Tarea 2 hecha (2026-12-05):** `src/calculo.js` (`retrasoMinutos`, `leerPrecio`, `calcular`) y `tests/calculo.test.js`. `npm test`: 26/26 en verde. Cinco decisiones de cálculo en DECISIONES (`mejor` solo si se cobra; cuentas en céntimos).

- **Fase 4, Tarea 3 hecha (2026-12-05):** `src/plazos.js` (`fechaLimite`, `diasRestantes`, en UTC; 31-01 + 1 mes → último día de febrero) y `tests/plazos.test.js`. `npm test`: 32/32 en verde.

- **Fase 4, Tarea 4 hecha (2026-12-05):** `src/texto.js` (`textoReclamacion`: carta con importe `12,50 €`, minutos, norma con enlace, nº de tren opcional y párrafo del art. 19.10 si `causaAdif`) y `tests/texto.test.js`. `npm test`: 36/36 en verde.

- **Fase 4, Tarea 5 hecha (2026-12-06):** `src/almacen.js` (`cargar`, `guardar`, `crear`, `cambiarEstado`, `borrar`; clave `cmdt.reclamaciones.v1`; JSON roto o que no es lista → `[]`; nada se muta) y `tests/almacen.test.js`. `npm test`: 42/42 en verde.

- **Fase 4, Tarea 6 hecha (2026-12-06):** interfaz (`index.html`, `estilos.css`, `app.js`, `PRODUCT.md`, fuente en `fuentes/`). Probada con Playwright a 360 px: AVE 60 €/70 min → 30 €, caso sin indemnización, error de precio, Iryo cruzando medianoche con art. 19.10 y copiar. Sin errores en consola; `npm test` 42/42. Aviso de Iryo: exclusión no confirmada (ver DECISIONES).

- **Fase 4, Tarea 7 hecha (2026-12-06):** «Mis reclamaciones» en `app.js`/`index.html`/`estilos.css` (guardar desde el resultado, lista ordenada por plazo, vencidas pendientes en rojo, selector de estado, borrar con `confirm`). Verificado a 360 px: guardar, recargar, cambiar estado, borrar; sin errores en consola. `npm test` 42/42.

- **Fase 4, Tarea 8 hecha (2026-12-06):** PWA. `manifest.webmanifest`, `sw.js` (caché `cmdt-v1`, red primero con caché de respaldo), iconos en `icons/` (SVG + PNG 192/512), `tests/sw.test.js` (lista de precaché completa). Verificado con Playwright a 360 px: carga y cálculo sin conexión, orden de Tab correcto, sin desbordamiento ni errores. `npm test` 45/45. No probado en móvil real.

- **Fase 5 hecha (2026-12-06):** README con la app primero (qué es, para quién, qué hace, local, tabla de archivos) y capturas en `capturas/`. Versión pública verificada con Playwright: cálculo, guardar y recarga sin red. [Post de lanzamiento](devlog/2026-12-06-lanzamiento.md).

- **Fase 6, mejora 1 hecha (2026-12-06):** «¿No te pagan? Siguiente paso» en reclamaciones enviadas/denegadas: Junta Arbitral del Transporte + plazos de los arts. 28.2 y 33 del Reglamento UE, con escrito para copiar (`textoSiguientePaso` en `src/texto.js`). `npm test` 47/47; verificado a 375 px y copia con Playwright. [Devlog](devlog/2026-12-06-siguiente-paso.md).

- **Fase 6, mejora 2 hecha (2026-12-06):** copia de seguridad: «Descargar copia (JSON)» e «Importar copia» (une sin duplicar; valida cada entrada y solo acepta URLs `https://`). `exportar`/`importar` en `src/almacen.js`. Arreglado de paso: `sw.js` pide con `cache: 'no-cache'` y precachea con `cache: 'reload'` (caché `cmdt-v2`) para no mezclar archivos nuevos y viejos tras una actualización. `npm test` 51/51; verificado a 375 px. [Devlog](devlog/2026-12-06-copia-seguridad.md).

- **Fase 6, mejora 3 hecha (2026-12-06):** reverificadas las reglas. Iryo pasa a `verificada: true` con su [formulario oficial](https://iryo.atlassian.net/servicedesk/customer/portal/9/group/17/create/207) (tramos iguales; aviso reescrito; canal nuevo). Alvia y Media Distancia siguen sin verificar: Renfe no las nombra y «Resto de enlaces» parece ser de trasbordos. `sw.js` a `v3`. `npm test` 53/53; verificado en navegador. [Devlog](devlog/2026-12-06-reverificacion-reglas.md).

- **Fase 6, mejora 4 hecha (2026-12-08):** aviso «Tienes N reclamaciones sin copia de seguridad» bajo «Mis reclamaciones» (cuenta las no cobradas cuyo id no está en `cmdt.copiados.v1`; se oculta al descargar; lo importado cuenta como copiado). `cargarCopiados`/`sinCopia` en `src/almacen.js`. `sw.js` a `v4`. `npm test` 55/55; verificado a 375 px. [Devlog](devlog/2026-12-08-aviso-copia.md).

- **Fase 6, mejora 5 hecha (2026-12-10):** la carta de reclamación de Ouigo con 30–60 min (`soloVale`) pide «el vale de X € para un próximo viaje» en vez del abono en dinero. `src/texto.js`, test nuevo, `sw.js` a `v5`. `npm test` 56/56; verificado en navegador. [Devlog](devlog/2026-12-10-vale-ouigo.md).

- **Fase 6, mejora 6 hecha (2026-12-10):** Junta Arbitral comprobada en el BOE (art. 38 LOTT y art. 9 ROTT): no exige reclamación previa. El escrito para la Junta lleva huecos para nombres y domicilios y «Propongo como prueba…»; el panel avisa de la vista (si no vas, desistes) y explica los 15.000 € como presunción. `sw.js` a `v6`. `npm test` 57/57; verificado a 375 px. [Devlog](devlog/2026-12-10-junta-arbitral-boe.md).

- **Fase 6, mejora 7 hecha (2026-12-12):** recuadro «Guarda las pruebas desde hoy» en el resultado cuando hay indemnización (billete con localizador, captura de la hora real, reclamación con acuse). La lista es criterio propio; la norma (ROTT 9.2) solo exige proponer pruebas. `sw.js` a `v7`. `npm test` 57/57; verificado a 375 px. [Devlog](devlog/2026-12-12-guarda-pruebas.md).

- **Fase 6, mejora 8 hecha (2026-12-13):** «¿Dónde lo presento?» en el panel de siguiente paso. Lista de las 19 comunidades (`src/juntas.js`): 13 con enlace a su trámite oficial, abierto por mí, y 6 sin trámite en línea encontrado. Explica el art. 7.2 ROTT: tú eliges la Junta del origen, la del destino o la del domicilio de la empresa. `sw.js` a `v8`. `npm test` 60/60; verificado a 375 px. [Devlog](devlog/2026-12-13-sedes-juntas.md).

- **Fase 6, mejora 9 hecha (2026-12-17):** `npm run enlaces` (`scripts/enlaces.mjs`): saca las 23 URLs externas de la app, las pide en serie con `fetch` y reintenta las dudosas en Chrome con ventana (`PLAYWRIGHT_CORE`). Hoy: 23/23 vivos. Tres falsos muertos explicados en el devlog (concurrencia, Chrome oculto detectado, captcha con 200). `npm test` 62/62. Sin cambios en la app, así que `sw.js` sigue en `v8`. [Devlog](devlog/2026-12-17-comprobar-enlaces.md).

- **Fase 6, mejora 10 hecha (2026-12-19):** trámite de la Junta en Castilla-La Mancha (Colegio Arbitral de Transporte, dentro de Consumo), La Rioja y País Vasco (campo `territorios`: Álava, Bizkaia y Gipuzkoa). Ya son 16 de 19 comunidades. Canarias, Ceuta y Melilla siguen sin ficha (el órgano existe). `sw.js` a `v9`. `npm test` 63/63, `npm run enlaces` 28/28; verificado a 375 px. [Devlog](devlog/2026-12-19-juntas-que-faltaban.md).

- **Fase 6, mejora 11 hecha (2026-12-19, a petición de Ángel):** rediseño «Reloj de andén» con Impeccable. El retraso se dibuja como un arco sobre una esfera, con los tramos del operador como bandas (`src/esfera.js`, en vivo mientras escribes). El resultado muestra cifra, plazo y acción en una vista; Mis reclamaciones va en filas plegables. 4 bocetos en `devlog/bocetos/`; Ángel delegó la elección. Revisión final: «ship». `DESIGN.md` nuevo. `sw.js` a `v10`. `npm test` 68/68. [Devlog](devlog/2026-12-19-reloj-de-anden.md).

- **Fase 6, mejora 12 hecha (2026-12-19, a petición de Ángel):** portada en `index.html` + `inicio.js` (esfera con control deslizante y tramos de cada tren, sacados de `reglas.json`). La calculadora pasa a `calcular.html`, que es la que abre la app instalada. `sw.js` a `v11`. `npm test` 70/70; probada a 320, 390, 820 y 1440 px y sin conexión. [Devlog](devlog/2026-12-19-portada.md).

- **Fase 6, mejora 13 hecha (2026-12-21):** Alvia verificada con las [Condiciones Generales de Renfe](https://www.renfe.com/content/dam/renfe-viajeros/ayuda/condiciones-generales/ccgt-2026-sep.pdf) (art. 2.3: 50 % desde 60 min incluido, 100 % con más de 90) y la página en inglés («Long Distance trains»). El minuto 60 ahora cuenta. Media Distancia sigue sin verificar (ningún texto oficial la iguala a «Regional»). `sw.js` a `v12`. `npm test` 71/71, `npm run enlaces` 29/29; verificado en navegador. [Devlog](devlog/2026-12-21-alvia-verificada.md).
- **Fase 6, mejora 14 hecha (2026-12-25):** la casilla «retraso por Adif» ya cambia el cálculo. Campo `excluyeAdif` en las reglas de Renfe e Iryo. Con la casilla marcada, su compromiso se muestra pero deja de ser «la que te conviene», y pasa a serlo el mínimo UE, con aviso. Fuente: [renfe.com](https://www.renfe.com/es/es/ayuda/compromiso-puntualidad) (billetes desde el 31-01-2026), abierta con Playwright. Riesgo de la OCU aclarado en parte: no es una suspensión general. `sw.js` a `v13`. `npm test` 75/75; verificado en navegador. [Devlog](devlog/2026-12-25-casilla-adif.md).
- **Fase 6, mejora 15 hecha (2026-12-30):** «Añadir plazo al calendario» en reclamaciones pendientes no vencidas: descarga un `.ics` (RFC 5545) con avisos 3 días antes y el último día a las 9:00 (`src/calendario.js`, `tests/calendario.test.js`). Cierra los tres P1 de SPEC.md. `sw.js` a `v14`. `npm test` 80/80; verificado en Chrome a 375 px; no probado en móvil real. [Devlog](devlog/2026-12-30-recordatorio-calendario.md).
- **Fase 6, mejora 16 hecha (2027-01-01):** calculadora a dos columnas desde 64rem: formulario y esfera a la izquierda, resultado y Mis reclamaciones a la derecha (`.lateral` en `calcular.html`, media query en `estilos.css`, desplazamiento en `app.js`). Regla de `DESIGN.md` actualizada. `sw.js` a `v15`. `npm test` 80/80; verificado en Chrome a 1440, 1024 y 375 px. [Devlog](devlog/2027-01-01-escritorio-dos-columnas.md).

## Siguiente ejecución
**Fase 6, una mejora por ejecución.** Antes de tocar la interfaz, leer `DESIGN.md` (sistema visual «Reloj de andén»). Idea para la siguiente: pasar el comprobador de enlaces (no se ejecuta desde el 21-12) y revisar si las reglas de Renfe, Iryo u Ouigo han cambiado con el año nuevo. Media Distancia solo se cerrará con una respuesta real de Renfe o una ficha oficial. La exclusión por Adif ya está en el cálculo (ver DECISIONES 2026-12-25). Canarias, Ceuta y Melilla solo se podrán completar si publican una ficha de trámite. Antes de tocar reglas o Juntas, lanzar el comprobador:
`PLAYWRIGHT_CORE="$LOCALAPPDATA/npm-cache/_npx/9833c18b2d85bc59/node_modules/playwright-core" npm run enlaces` (en Bash). Para verificar Alvia/MD hace falta el PDF de condiciones de Renfe o una respuesta real de Renfe. Sin verificar: canal en línea del Ministerio para viajeros (no encontrado).
- Scripts de verificación: en el scratchpad, con `playwright-core` de la caché de npx (`%LOCALAPPDATA%/npm-cache/_npx/9833c18b2d85bc59`) y `chromium.launch({ channel: 'chrome' })`. Servidor local: `.claude/launch.json` (puerto 8123).
- Si se añade un archivo que use la app, meterlo en `ARCHIVOS` de `sw.js` y subir `VERSION`.
- LSP operativo (typescript-lsp con TypeScript 5.9.3).

- **GitHub Pages activo** (comprobado el 2026-12-06): https://angel15x06.github.io/app-idea-lab/ sirve `main` (raíz), responde 200 y funciona offline (verificado en la Fase 5).

## Necesito de ti
Nada obligatorio. Opcional:
- Instalar la app en tu móvil desde la URL pública y probarla en modo avión (apúntalo en DECISIONES.md).
- Si quieres difundirla, compartir el [post de lanzamiento](devlog/2026-12-06-lanzamiento.md) donde te parezca (yo no publico fuera del repo).
- claude-mem no guarda memorias desde el 30-12 (sesión caducada): ejecutar `/login` en Claude Code o `claude auth login`.
