# ¿Cuánto me debe el tren?

**Úsala aquí: https://angel15x06.github.io/app-idea-lab/** (gratis, sin cuenta, funciona sin conexión).

Si tu tren de larga o media distancia llegó tarde en España, esta web te dice en menos de un minuto cuánto te deben, según qué regla, hasta cuándo puedes reclamar y dónde. Te deja el texto de la reclamación listo para copiar y te recuerda el plazo.

<p>
  <img src="capturas/2-resultado.png" alt="Resultado: la esfera dibuja 75 minutos de retraso que cruzan la banda de 60 minutos, y debajo «Te deben 30,00 €», el plazo y el botón para reclamar en renfe.com" width="260">
  <img src="capturas/3-mis-reclamaciones.png" alt="Mis reclamaciones: tres reclamaciones en filas (denegada con siguiente paso, enviada y pendiente con 81 días de plazo)" width="260">
</p>

[Ver la portada](capturas/0-inicio.png) · [Ver el formulario](capturas/1-formulario.png). El ejemplo es un AVE de 60 € con 75 minutos de retraso: 30 € por la regla de Renfe, frente a 15 € del mínimo europeo. La esfera dibuja el retraso sobre los tramos del operador para que se vea por qué te toca ese porcentaje.

### Para quién
Viajeros de AVE, Avlo, Alvia, Intercity, Euromed, Avant, Media Distancia, Iryo y Ouigo. No cubre Cercanías/Rodalies. Detalle en [SPEC.md](SPEC.md).

### Qué hace
- **Calcula** la indemnización de cada regla aplicable a la vez: la del operador, el mínimo europeo (Reglamento (UE) 2021/782) y la Ley 9/2025 (avisando de que los operadores aún no la aplican). Destaca la que más te conviene.
- **Plazo y canal**: fecha límite para reclamar, días que quedan y botón a la web oficial.
- **Texto de reclamación** para copiar, con la norma citada. Si marcas que el retraso fue por limitaciones de velocidad de Adif, añade el argumento del art. 19.10 del Reglamento UE y deja de recomendar el compromiso de Renfe o Iryo, que no lo pagan en ese caso (la recomendada pasa a ser el mínimo europeo).
- **Mis reclamaciones**: guárdalas, márcalas como enviada, cobrada o denegada; las vencidas pendientes salen en rojo.
- **¿No te pagan?** Si una reclamación está enviada o denegada, la app explica la vía siguiente (Junta Arbitral del Transporte, gratuita, y organismo nacional con los plazos del Reglamento UE) y te da el escrito para copiar.
- **Copia de seguridad**: descarga tus reclamaciones en un archivo JSON e impórtalas en otro móvil o navegador (sin duplicar las que ya tengas).
- **Offline e instalable** (PWA): tras la primera visita funciona en el andén sin cobertura. En el móvil, «Añadir a pantalla de inicio».
- **Privada**: todo se guarda en tu navegador (localStorage). No hay servidor ni cuentas.

Cada regla enseña su fuente y la fecha en que se revisó. Es orientativo, no asesoramiento legal. Las reglas viven en [reglas.json](reglas.json); Media Distancia está marcada como no verificada, porque Renfe no la nombra en sus tramos; Alvia se verificó el 2026-12-21 con las Condiciones Generales de Renfe (ver [DECISIONES.md](DECISIONES.md)).

### Ejecutarla en local
Es una web estática sin dependencias ni compilación. Hace falta servirla por HTTP (el service worker no funciona abriendo el archivo con doble clic):

```powershell
python -m http.server 8123
```

y abre http://localhost:8123. Tests (usan el ejecutor integrado de Node; probado con Node 26):

```powershell
npm test
```

Comprobar que siguen vivos los enlaces externos (reglas, Juntas, BOE). Los que fallan con `fetch` se reintentan en Chrome si defines `PLAYWRIGHT_CORE` con la ruta a una instalación de `playwright-core`:

```powershell
npm run enlaces
```

| Archivo | Qué hace |
|---|---|
| [index.html](index.html), [inicio.js](inicio.js) | Portada: ejemplo movible y tramos de cada tren |
| [calcular.html](calcular.html), [app.js](app.js) | Calculadora y Mis reclamaciones |
| [estilos.css](estilos.css) | Estilos de las dos páginas |
| [src/calculo.js](src/calculo.js) | Minutos de retraso, precio y cálculo por regla (en céntimos) |
| [src/plazos.js](src/plazos.js) | Fecha límite y días restantes |
| [src/texto.js](src/texto.js) | Texto de reclamación |
| [src/almacen.js](src/almacen.js) | Guardar y cargar reclamaciones |
| [src/reglas.js](src/reglas.js) | Validación de la tabla de reglas |
| [src/juntas.js](src/juntas.js) | Trámite en línea de la Junta Arbitral de cada comunidad |
| [src/esfera.js](src/esfera.js) | Dibuja la esfera del retraso (SVG) con los tramos de la regla |
| [DESIGN.md](DESIGN.md) | Sistema visual «Reloj de andén»: colores, tipografías y componentes |
| [sw.js](sw.js), [manifest.webmanifest](manifest.webmanifest) | Modo offline e instalación |
| [tests/](tests/) | 62 tests con `node --test` |
| [scripts/enlaces.mjs](scripts/enlaces.mjs) | Comprueba que siguen vivos los enlaces externos (`npm run enlaces`) |

---

## El proyecto: app-idea-lab

Proyecto de varias semanas, hecho en público: encontrar con investigación de mercado una idea de app que cubra una necesidad real y actual, construirla y publicarla aquí. La app de arriba es el resultado; abajo está todo el proceso.

**Estado actual:** ver [ESTADO.md](ESTADO.md). Post de lanzamiento: [devlog/2026-12-06-lanzamiento.md](devlog/2026-12-06-lanzamiento.md).

## Fases

0. Arranque
1. Investigación de mercado (mínimo 5 sesiones, un ángulo distinto cada una)
2. Validación y decisión
3. Especificación y diseño
4. Construcción
5. Publicación
6. Mejora continua

## Estructura

| Ruta | Qué hay |
|---|---|
| [ESTADO.md](ESTADO.md) | Fase actual, siguiente paso y pendientes |
| [DECISIONES.md](DECISIONES.md) | Decisiones tomadas y su motivo |
| [investigacion/](investigacion/) | Informes de investigación e [ideas puntuadas](investigacion/candidatas.md) |
| [devlog/](devlog/) | Diario público del desarrollo |
| [resumenes/](resumenes/) | Resumen de cada sesión en lenguaje sencillo |

## Devlog

- 2026-12-08 — [Una copia que nadie hace: el aviso que la pide](devlog/2026-12-08-aviso-copia.md)
- 2026-12-10 — [Una carta que no se contradice: el vale de Ouigo](devlog/2026-12-10-vale-ouigo.md)
- 2026-12-10 — [Leer la ley antes de recomendarla: la Junta Arbitral, en el BOE](devlog/2026-12-10-junta-arbitral-boe.md)
- 2026-12-12 — [Las pruebas se guardan el día del retraso, no el día de la Junta](devlog/2026-12-12-guarda-pruebas.md)
- 2026-12-13 — [«¿Dónde lo presento?»: 19 comunidades, 13 trámites en línea](devlog/2026-12-13-sedes-juntas.md)
- 2026-12-17 — [23 enlaces oficiales, un script y tres falsos muertos](devlog/2026-12-17-comprobar-enlaces.md)
- 2026-12-19 — [De 13 a 16 comunidades: las Juntas que faltaban](devlog/2026-12-19-juntas-que-faltaban.md)
- 2026-12-19 — [El retraso, dibujado: rediseño «Reloj de andén»](devlog/2026-12-19-reloj-de-anden.md)
- 2026-12-19 — [Una portada que ya es la app](devlog/2026-12-19-portada.md)
- 2026-12-21 — [Alvia, verificada (por fin) con la letra pequeña de Renfe](devlog/2026-12-21-alvia-verificada.md)
- 2026-12-25 — [La casilla de Adif por fin cambia la cifra](devlog/2026-12-25-casilla-adif.md)
- 2026-12-30 — [El recordatorio que no necesita servidor: un .ics](devlog/2026-12-30-recordatorio-calendario.md)
- 2027-01-01 — [La cifra al lado de la esfera: la calculadora en escritorio](devlog/2027-01-01-escritorio-dos-columnas.md)
- 2026-12-06 — [Iryo, por fin verificada (y por qué Alvia todavía no)](devlog/2026-12-06-reverificacion-reglas.md)
- 2026-12-06 — [Tus reclamaciones, en un archivo: exportar e importar](devlog/2026-12-06-copia-seguridad.md)
- 2026-12-06 — [Cuando dicen que no: la vía siguiente, dentro de la app](devlog/2026-12-06-siguiente-paso.md)
- 2026-12-06 — [Lanzamiento: «¿Cuánto me debe el tren?» ya está publicada](devlog/2026-12-06-lanzamiento.md)
- 2026-12-06 — [Sin cobertura en el andén: la app ya funciona offline](devlog/2026-12-06-offline.md)
- 2026-12-06 — [Calcular no basta: la app ahora te recuerda el plazo](devlog/2026-12-06-mis-reclamaciones.md)
- 2026-12-06 — [La app ya se ve: una calculadora con forma de billete](devlog/2026-12-06-interfaz.md)
- 2026-12-06 — [Memoria sin servidor: dónde viven las reclamaciones](devlog/2026-12-06-almacen.md)
- 2026-12-05 — [Del número al argumento: el texto de reclamación](devlog/2026-12-05-texto-reclamacion.md)
- 2026-12-05 — [El reloj de la reclamación: plazos sin trampas de calendario](devlog/2026-12-05-plazos.md)
- 2026-12-05 — [La calculadora ya cuenta: 15 tests y tres trampas](devlog/2026-12-05-calculadora.md)
- 2026-12-05 — [Primera línea de código: las reglas, antes que la calculadora](devlog/2026-12-05-tabla-reglas.md)
- 2026-12-05 — [La ley dice 15 minutos, Renfe dice 60: especificar una app sobre reglas en disputa](devlog/2026-12-05-especificacion.md)
- 2026-12-05 — [Dejo de buscar la idea perfecta: «¿Cuánto me debe el tren?»](devlog/2026-12-05-eleccion.md)
- 2026-12-05 — [La idea obvia salió en julio: cuidadores familiares](devlog/2026-12-05-cuidadores.md)
- 2026-12-05 — [Resolví la incógnita equivocada: la jornada de enfermería ya está casi hecha](devlog/2026-12-05-viabilidad-jornada.md)
- 2026-12-05 — [Por fin un hueco con dinero dentro: jornada sanitaria](devlog/2026-12-05-docentes-sanitarios.md)
- 2026-12-04 — [Obligaciones nuevas: el IVA turístico tenía tres herramientas en tres días](devlog/2026-12-04-obligaciones.md)
- 2026-12-04 — [Copiar lo que funciona fuera: alguien llegó antes](devlog/2026-12-04-apps-extranjeras.md)
- 2026-12-04 — [Los colectivos sí pagan. Los pequeños ya tienen plan gratis](devlog/2026-12-04-comunidades.md)
- 2026-12-04 — [Datos públicos: un hueco real que no da para vivir](devlog/2026-12-04-datos-publicos.md)
- 2026-12-04 — [Cierre de la Fase 2: tres candidatas, tres descartes y un patrón](devlog/2026-12-04-fase2-cierre.md)
- 2026-12-04 — [Fase 2, segunda candidata: el público es grande, pero la agenda gratis ya existe](devlog/2026-12-04-fase2-agenda.md)
- 2026-12-04 — [Fase 2, primera candidata: la idea que mejor sonaba ya existe gratis](devlog/2026-12-04-fase2-medicacion.md)
- 2026-12-04 — [Los profesionales sí pagan. El problema es que ya hay quien les cobra menos](devlog/2026-12-04-autonomos.md)
- 2026-12-03 — [La idea que rozaba el listón no sobrevivió a Google Play](devlog/2026-12-03-googleplay.md)
- 2026-12-03 — [La primera idea que roza el listón: opositores](devlog/2026-12-03-nichos.md)
- 2026-12-03 — [Una norma nueva no es una app](devlog/2026-12-03-cambios.md)
- 2026-12-03 — [Reseñas de una estrella: el enfado no es lo mismo que un hueco](devlog/2026-12-03-resenas.md)
- 2026-12-03 — [Primera ronda en foros: seis dolores y ningún ganador](devlog/2026-12-03-foros.md)
- 2026-12-03 — [Arranque: las reglas antes que las ideas](devlog/2026-12-03-arranque.md)
