# Fase 2 · Candidata 1: recordatorio de medicación personal

Fecha: 2026-12-04 (segunda ejecución del día). Método: Google Play en español leído con Playwright (búsquedas, fichas y reseñas visibles) y nota de prensa del INE leída directamente. Lo que no se pudo leer se indica.

Tesis de partida ([Google Play](2026-12-03-googleplay.md), [reseñas](2026-12-03-resenas.md)): Medisafe pone muro de pago y MyTherapy falla al avisar, así que faltaría un recordatorio **fiable y sin muro de pago**.

## 1. Tamaño del público (fuente independiente)
- [INE, Encuesta de Salud de España 2023](https://www.ine.es/dyngs/Prensa/es/ESdE2023.htm) (nota del 27-05-2025, con el Ministerio de Sanidad): el **52,4 %** de las personas de 15 años o más tomó algún medicamento recetado en las dos semanas anteriores a la entrevista (46,2 % de los hombres, 58,2 % de las mujeres). Lo leí en la página del INE.
- Esto confirma que el público es muy amplio. Cuántos de ellos querrían una app para recordarlo no lo dice ninguna fuente independiente que haya encontrado: se mantiene la nota **4**, como estimación propia.

## 2. Competencia en Google Play (búsqueda "recordatorio medicamentos", es-ES)
La búsqueda devuelve **más de 30 apps** en español. Las relevantes para la tesis:

| App | Descargas | Nota | Modelo | Qué dice de sí misma |
|---|---|---|---|---|
| [MedTimer](https://play.google.com/store/apps/details?id=com.futsch1.medtimer&hl=es&gl=ES) | 10 mil+ | 3,1 (319) | Gratis, **sin anuncios ni compras**, código abierto | "recordatorios de medicación con total privacidad sin conexión" |
| [Pillo](https://play.google.com/store/apps/details?id=xyz.rtrvr.pillo&hl=es&gl=ES) | 500 mil+ | 4,7 (21,4 mil) | Gratis con anuncios y compras | "sigue sonando hasta que los tomes" |
| [Medsbell](https://play.google.com/store/apps/details?id=dev.busy.medsbell&hl=es&gl=ES) | 1+ (nueva) | — | Compras en la app, "sin anuncios" | "una alarma de verdad te avisa, incluso con el móvil bloqueado o en reposo" |
| [Dr. Pills](https://play.google.com/store/apps/details?id=com.devsoldiers.calendar.pills.limit&hl=es&gl=ES) | 500 mil+ | 4,6 (18 mil) | Anuncios y compras | recordatorio "gratuito" |
| [TOM](https://play.google.com/store/apps/details?id=ch.innovation6.tom.android&hl=es&gl=ES) | 100 mil+ | 4,5 (2,89 mil) | — | gestor de recordatorios |
| [Mewdicate](https://play.google.com/store/apps/details?id=app.phamcham.mewdicate&hl=es&gl=ES) | 10 mil+ | 4,5 (1,25 mil) | Compras en la app | alarma y registro de tomas |
| [MiauMed](https://play.google.com/store/apps/details?id=com.just4fun.pillreminder&hl=es&gl=ES) | 5 mil+ | 4,4 (324) | Compras en la app | recordatorio y registro |

## 3. Lo que dicen las reseñas (las que muestra Google Play por defecto)
- **MedTimer**: "gratis, sin planes de pago, sin anuncios, funciona correctamente" (17-11-2026); "Muy buena alternativa gratis y libre a Medisafe" (05-01-2025). Las críticas son de **complejidad**: "Complicadísima. La he acabado desinstalando del lío monumental para añadir un medicamento" (22-04-2026), "si fuera más sencilla estaría bien" (14-11-2026); y una de privacidad: el widget muestra los medicamentos aunque la app tenga contraseña (31-03-2026). El autor responde a las críticas.
- **Pillo**: reseñas de octubre–noviembre de 2026 que valoran justo la insistencia: "Es bastante insistente... es lo que buscaba" (18-10-2026), "no se te va ni una toma" (18-10-2026). Queja: no se puede pagar para quitar anuncios en algunos países (23-10-2026).
- **Medsbell**: sin reseñas todavía.
- Límite: solo leí las reseñas que Google Play muestra al abrir el diálogo (14 de MedTimer, 20 de Pillo), no filtré por 1–2 estrellas.

## 4. ¿Queda algún enfoque?
- **Fiable y sin muro de pago**: cubierto por MedTimer (gratis, sin anuncios) y por Pillo (alarma insistente, gratis con anuncios). Medsbell acaba de salir con el mismo mensaje.
- **Sencillo para personas mayores**: la búsqueda "pastillero mayores sencillo" ya devuelve [Launcher Mayores y Pastillero](https://play.google.com/store/search?q=pastillero%20mayores%20sencillo&c=apps&hl=es&gl=ES), Pastillero Virtual, Mis Medicinas y otras. No las evalué una a una.
- **Privacidad / sin conexión**: es el argumento de MedTimer.
- No encuentro un enfoque concreto que no exista ya. La única brecha visible (MedTimer es difícil de configurar) es estrecha y la cubren apps sencillas como Pillo o Mewdicate.

## 5. Nueva puntuación
| Criterio | Antes | Ahora | Por qué |
|---|---|---|---|
| Intensidad | 5 | 5 | Dosis perdidas, en reseñas de 2026 |
| Frecuencia | 5 | 5 | Diaria |
| Público | 4 | 4 | INE: 52,4 % toma medicación recetada; no hay dato de cuántos usarían una app |
| Hueco | 2 | **1** | MedTimer, Pillo y Medsbell ya cubren "fiable y sin pago" |
| Viabilidad | 3 | 3 | Alarmas fiables en Android son la parte difícil |
| Monetización | 2 | 2 | Hay alternativas gratis sin anuncios; solo donaciones o coste cero |
| **Total** | 21 | **20** | |

**Conclusión:** la candidata no llega a 22. Se descarta como favorita, salvo que las respuestas de personas reales (ver "Necesito de ti" en [ESTADO](../ESTADO.md)) muestren algo que estas apps no hacen.

## Pendiente o no comprobado
- Reseñas de 1–2 estrellas filtradas de Pillo y Dr. Pills.
- Si MedTimer avisa a tiempo en móviles con ahorro de batería agresivo (Xiaomi, Samsung).
