# SPEC — «¿Cuánto me debe el tren?»

Versión 1 (MVP). Fecha: 2026-12-05. Origen de la decisión: [DECISIONES.md](DECISIONES.md) (2026-12-05).
Reglas legales y de operadores verificadas: [investigacion/2026-12-05-reglas-indemnizacion.md](investigacion/2026-12-05-reglas-indemnizacion.md).

## 1. Problema
Cuando un tren de larga o media distancia llega tarde en España, el viajero no sabe cuánto le toca, ni según qué regla (la del operador, el mínimo europeo del Reglamento (UE) 2021/782 o la Ley 9/2025), ni hasta cuándo ni dónde reclamar. Las guías de prensa se contradicen y OCU denuncia que los operadores a veces niegan incluso los mínimos europeos ([OCU, 23-02-2026](https://www.ocu.org/organizacion/prensa/notas-de-prensa/2026/transporte230226)). Resultado: mucha gente no reclama, o reclama tarde y pierde el plazo. En Google Play no hay ninguna app dedicada a calcularlo para varios operadores (comprobado el 4 y el 5 de diciembre de 2026). El competidor más cercano es [TrainRadar](https://mytrainradar.com/indemnizacion-retrasos-renfe/): solo cubre Renfe, y el resumen para reclamar es de pago y solo en Android.

**En qué nos diferenciamos:** cubre varios operadores (Renfe por producto, Iryo y Ouigo) y compara la regla del operador con el mínimo UE y la ley, en euros. Además, sigue el plazo de cada reclamación y prepara el texto para copiar, incluido el argumento del art. 19.10 del Reglamento UE cuando el operador se niega a pagar porque el retraso lo causaron las limitaciones de velocidad de Adif. Es gratis, no pide cuenta y funciona en cualquier móvil.

## 2. Usuario objetivo
- **Principal:** quien viaja en AVE, Avlo, Alvia, Intercity, Euromed, Avant, Ouigo, Iryo o Media Distancia y acaba de sufrir un retraso. Usa el móvil, en el andén o en casa, y quiere una respuesta en menos de un minuto.
- **Tamaño (INE):** 4,48 millones de viajes de larga distancia y 3,71 millones de media distancia solo en septiembre de 2026 ([INE, tabla 20239](https://www.ine.es/jaxiT3/Tabla.htm?t=20239)). Son viajes, no personas.
- **Fuera:** Cercanías/Rodalies. Billetes baratos, no compensa reclamar (respuesta real recogida por Ángel, DECISIONES 2026-12-05).

## 3. Objetivos
1. Dar la cantidad que corresponde (en € y en %) con su regla y su fuente en **menos de 60 segundos** desde que se abre la app.
2. Que ninguna reclamación guardada caduque sin aviso: mostrar los días que quedan.
3. Dejar el **texto de reclamación listo para copiar** y el enlace al canal oficial del operador.
4. Cero coste de mantenimiento: sin servidor, sin cuentas, sin datos personales fuera del dispositivo.

## 4. No-objetivos (v1)
- **Horarios o retrasos en tiempo real.** Renfe publica datos abiertos (los usa Raíltrack), pero añadirlos multiplica el trabajo; el usuario sabe la hora a la que llegó. Queda para P2.
- **Tramitar la reclamación en nombre del usuario.** Requiere servidor, poderes y datos personales.
- **Cercanías, metro, autobús, avión.** Otro público y otras reglas.
- **Cuentas de usuario y sincronización.** Todo queda en el navegador (localStorage).
- **Monetización.** El coste es cero (GitHub Pages); donaciones o afiliación se valoran después del lanzamiento.

## 5. Historias de usuario
1. Como viajero de AVE que llegó 40 minutos tarde, quiero saber cuánto me deben y por qué regla, para decidir si reclamo.
2. Como viajero, quiero ver a la vez lo que ofrece el operador y el mínimo europeo, para reclamar lo que sea mayor.
3. Como viajero, quiero el enlace exacto y el plazo para reclamar, para no buscarlo.
4. Como viajero, quiero guardar la reclamación y ver cuántos días me quedan, para no perder el plazo.
5. Como viajero al que el operador ha denegado la indemnización, quiero un texto que cite la norma, para insistir o ir a la vía siguiente.
6. Caso límite: si el retraso no llega a ningún umbral, quiero que me lo diga claro (0 €) y no que me haga perder el tiempo.
7. Caso límite: si la indemnización es menor que el mínimo europeo de pago (4 €), quiero saber que el operador puede no pagarla.

## 6. Requisitos

### P0 — imprescindibles
| # | Requisito | Criterio de aceptación |
|---|---|---|
| R1 | **Calculadora**: operador, producto, precio pagado, hora prevista y hora real de llegada (o minutos de retraso). | Dado AVE de Renfe, 60 € y 70 min de retraso, cuando calculo, entonces veo la cantidad de cada regla aplicable, el % y el enlace a su fuente. |
| R2 | **Reglas como datos**: tabla `reglas.json` con operador, producto, umbral, %, plazo, canal, fuente y fecha de verificación. | Cada fila de la tabla tiene al menos un test; cambiar una regla no exige tocar código. |
| R3 | **Varias reglas a la vez**: política del operador y Reglamento (UE) 2021/782; se destaca la mayor. | Si la regla UE da más que la del operador, se marca la UE como «la que te conviene». |
| R4 | **Plazo y canal**: fecha límite calculada desde la fecha del viaje y botón al canal oficial. | La fecha límite sale de `plazoDias`/`plazoMeses` de la regla; el botón abre la URL de la regla. |
| R5 | **Mis reclamaciones**: guardar, marcar como enviada/cobrada/denegada, borrar. Persisten en el navegador. | Recargar la página no las pierde; muestra «quedan N días»; caducadas en rojo. |
| R6 | **Texto de reclamación** listo para copiar, con datos del viaje y la norma aplicable. Casilla «el retraso se debió a limitaciones de velocidad de Adif»: el texto añade el argumento del art. 19.10 del Reglamento (UE) 2021/782. | Botón «Copiar» que pone el texto en el portapapeles; incluye nº de tren si lo puso; con la casilla marcada aparece «art. 19.10». |
| R7 | **Avisos honestos**: cada resultado indica la fecha de verificación de la regla y que no es asesoramiento legal. | Visible bajo el resultado. |
| R8 | **PWA instalable y offline**: manifest + service worker; funciona sin conexión tras la primera visita. | Lighthouse marca instalable; con la red cortada, la calculadora responde. |
| R9 | **Accesible**: formularios con etiquetas, contraste AA, usable con teclado y en móvil de 360 px. | Revisión manual + axe sin errores graves. |

### P1 — después del MVP
- Texto para la vía siguiente si deniegan (hoja de reclamaciones/arbitraje u organismo nacional), con su enlace.
- Exportar/importar reclamaciones (JSON) para cambiar de móvil.
- Recordatorio por notificación antes de caducar (si el navegador lo permite sin servidor).

### P2 — consideraciones futuras
- Retraso automático con datos abiertos de Renfe (GTFS-RT). El modelo de datos ya guarda nº de tren y fecha para permitirlo.
- Otros países de la UE (las reglas UE ya están en la tabla).

## 7. Stack (decisión)
**PWA estática en GitHub Pages**: HTML + CSS + JavaScript con módulos ES, **sin framework ni build**. Tests con el runner nativo de Node (`node --test`), sin dependencias.
- Por qué no Android: el usuario reclama desde el móvil justo al bajar del tren; una PWA se abre con un enlace, funciona en iPhone y Android y no necesita tienda.
- Por qué sin framework: son 2 pantallas y una tabla de reglas; un framework añadiría build y dependencias sin aportar nada.
- La lógica (cálculo, plazos, texto) va en módulos puros `src/*.js` sin DOM, para poder testearla en Node.

## 8. Métricas de éxito
Sin analítica en el MVP (privacidad y coste cero). Se medirá de forma indirecta:
- **Adelantado:** estrellas y issues del repositorio; prueba con 3 personas reales (tiempo hasta ver la cantidad < 60 s, medido a mano).
- **Retrasado:** respuestas de usuarios que cuenten si cobraron.
Si más adelante se añade analítica, será sin cookies (p. ej. GoatCounter) y se decidirá en DECISIONES.md.

## 9. Preguntas abiertas
- (Legal, no bloqueante) ¿Se publica el desarrollo reglamentario de la Ley 9/2025, DA 31.ª? La tabla lo recoge como regla «en disputa» con su fuente hasta que haya norma o práctica clara.
- (Datos, no bloqueante) ¿Qué precio usar en billetes de ida y vuelta o abonos? MVP: el usuario introduce el precio del trayecto afectado; el texto lo explica.
- (Usuario, no bloqueante) Respuesta de alguien que viaje en larga distancia (en "Necesito de ti").

## 10. Plazos y fases
Ver [PLAN.md](PLAN.md). Objetivo: MVP publicado en 3 semanas desde 2026-12-05.
