# Investigación 5 — Competidores en Google Play en español (2026-12-03)

**Ángulo:** comprobar en Google Play (España, en español) el hueco "Android + español + pago único" que se repetía en las sesiones 1–4, empezando por la única idea en el umbral (opositores, 22/30).

**Método:** búsquedas y fichas de Google Play leídas con Playwright (`hl=es&gl=ES`), y reseñas de 1 y 2 estrellas usando el filtro "Valoración por estrellas" del diálogo de reseñas. Todo leído directamente hoy por mí, sin subagentes. Las descargas y valoraciones son las que muestra la ficha el 2026-12-03; cambian con el tiempo.

**Limitación:** Google Play solo muestra unas pocas reseñas por filtro, ordenadas por "más relevantes". No es una muestra estadística. En `meal.planner` el filtro de 2 estrellas devolvió reseñas positivas, así que de esa app solo cito las de 1 estrella.

---

## 1. Opositores: el hueco en Android no existe

La búsqueda [planificador oposiciones](https://play.google.com/store/search?q=planificador%20oposiciones&c=apps&hl=es&gl=ES) devuelve al menos **siete planificadores** (no apps de tests), casi todos actualizados entre agosto y noviembre de 2026:

| App | Descargas | Nota | Modelo | Lo que ya hace |
|---|---|---|---|---|
| [OpositApp](https://play.google.com/store/apps/details?id=es.opositapp.educacion&hl=es&gl=ES) | 10 mil+ | 4,3 (147) | Freemium, ~1 €/mes | Temario, OpoPlan (planificación automática, premium), simulacros, foro |
| [OpoZulo](https://play.google.com/store/apps/details?id=com.vibing.opozulo&hl=es&gl=ES) | 5 mil+ | 4,3 (12) | Compras en la app | Plan por vueltas que se recalcula, Pomodoro, PDF, offline y sin registro |
| [Opo Plan](https://play.google.com/store/apps/details?id=com.jmstudio.opoplan&hl=es&gl=ES) | 5 mil+ | 4,2 (13) | Gratis con anuncios | Bloques, temas, vueltas, flashcards, sorteo de temas, convocatorias del BOE |
| [Opotracker (Olcina)](https://play.google.com/store/apps/details?id=com.guiolmar.opotracker&hl=es&gl=ES) | 100+ | — | 4,99 €/mes, 29,99 €/año o 59,99 € pago único | Tablero de vueltas, ritmo hacia el examen, cronómetro, simulacros |
| [OpoTracker (Hypatia Labs)](https://play.google.com/store/apps/details?id=es.opotracker.app&hl=es&gl=ES) | 10+ | — | Freemium | "Te dice cada día si llegas", repaso por curva del olvido (Pro) |
| [Cénit](https://play.google.com/store/apps/details?id=io.github.parzival8.cenit&hl=es&gl=ES) | 10+ | — | Gratis + premium de **pago único** | Vueltas, pegar el índice del temario, temas/día hasta el examen, offline |
| [OposTracker (MINDANGO)](https://play.google.com/store/apps/details?id=es.egea.opostracker&hl=es&gl=ES) | 100+ | — | Gratis | Fechas y fases de cada convocatoria, avisos |

- **Lo que se queja la gente** (OpositApp, 1 estrella): el límite gratuito de temas tras pasar a freemium. Ejemplos: "una vez alcanzas el límite (de 10 […]) no te deja hacer nada más" (24-04-2026) y "a partir de 23 te dice que tienes que pagar" (20-12-2025). La desarrolladora responde que el premium cuesta 1 €/mes.
- **Lectura:** la queja es real, pero ya hay alternativas gratis (Opo Plan, OpoZulo, Cénit) y una de pago único (Cénit). Lo que yo iba a construir —vueltas, repasos, ritmo hasta el examen, offline, pago único— **ya existe** y se está lanzando a buen ritmo.
- **Nueva nota:** hueco 2 → **1**; monetización 3 → **2** (competir contra gratis y contra 1 €/mes). **22 → 20.**

## 2. Fútbol base: un competidor fuerte

- [SubTime – Cambios y Minutos](https://play.google.com/store/apps/details?id=com.gametimes&hl=es&gl=ES): 100 mil+ descargas, 5,0 con 806 reseñas, actualizada en septiembre de 2026. La ficha dice que la usan "más de 60.000 entrenadores" (dato del propio desarrollador) y su función central es el "tiempo de juego justo para cada jugador". No aparecieron reseñas de 1–2 estrellas.
- También [Match Keeper](https://play.google.com/store/apps/details?id=com.lucatoni.keeper&hl=es&gl=ES) (5 mil+, actualizada hoy) y [Banquillo](https://play.google.com/store/apps/details?id=com.clavedemi.banquillo&hl=es&gl=ES) (50+, en español, actualizada hoy).
- **Nueva nota:** hueco 3 → **1**. **20 → 18.**

## 3. Recordatorio de medicación: el dolor más fuerte de la sesión

Las dos apps grandes tienen quejas recientes y graves:

- [Medisafe](https://play.google.com/store/apps/details?id=com.medisafe.android.client&hl=es&gl=ES) (5 M+, **3,0** con 250 mil reseñas): muro de pago. "La prueba gratuita de 14 días terminó y ya de plano no la puedo usar" (03-10-2026); "no me permite ingresar y exportar mi historial a menos que pague" (10-08-2026); antes limitaba a 2 medicamentos (03-01-2025).
- [MyTherapy](https://play.google.com/store/apps/details?id=eu.smartpatient.mytherapy&hl=es&gl=ES) (5 M+, 4,6): fallos de fiabilidad en 2026. "Ya he perdido varias tomas de medicamentos" porque la notificación no suena (07-10-2026); suena 5–10 minutos tarde (22-11-2026); dosis cada 8 h que "se reinicia" al día siguiente (17-09-2026); publicidad con sonido dentro de los recordatorios (22-09-2026).
- **Pero hay alternativas:** [MedTimer](https://play.google.com/store/apps/details?id=com.futsch1.medtimer&hl=es&gl=ES) (código abierto, offline, ilimitado; 10 mil+, 3,1), [Dr. Pills](https://play.google.com/store/apps/details?id=com.devsoldiers.calendar.pills.limit&hl=es&gl=ES) (500 mil+, 4,6, con anuncios) y [TOM](https://play.google.com/store/apps/details?id=ch.innovation6.tom.android&hl=es&gl=ES) (100 mil+, 4,5).
- **Medicación de un familiar:** [FamilyMeds](https://play.google.com/store/apps/details?id=com.ncs.familymedsapp&hl=es&gl=ES) (10+, actualizada el 23-11-2026) ya ofrece "un perfil para cada persona", gratis y sin anuncios hasta 2 personas con 5 medicamentos.
- **Nueva nota (personal):** intensidad 4 → **5** (las reseñas hablan de dosis perdidas, no de molestias). Hueco se queda en 2. **20 → 21.**
- **Nueva nota (compartida):** hueco 3 → **2** por FamilyMeds. **20 → 19.**

## 4. Menú familiar y compra: cubierto en español

- [CestaChef](https://play.google.com/store/apps/details?id=com.onelogic.cestachef&hl=es&gl=ES) (50 mil+, 4,7, actualizada el 25-11-2026), con supermercados españoles. Sus quejas de 1–2 estrellas son de fallos (no abre en algunos Samsung) y de alergias mal filtradas (03-10-2026), no de un hueco de producto.
- [Planificador de menú semanal](https://play.google.com/store/apps/details?id=meal.planner&hl=es&gl=ES) (1 M+, 4,7). Quejas de 1 estrella: la versión gratis solo planifica una semana (20-11-2026).
- **Nueva nota:** hueco 3 → **2** (el cierre de Mealime no deja un vacío en español). **20 → 19.**

## 5. Otras comprobaciones rápidas (sin reseñas leídas)

- **Rutina visual infantil:** [pictoYA](https://play.google.com/store/apps/details?id=com.csdcorp.pictoYA&hl=es&gl=ES) (4,9), [PictogramAgenda](https://play.google.com/store/apps/details?id=com.lorenzomoreno.pictogramagenda&hl=es&gl=ES) (4,3) y otras con pictogramas ARASAAC. La nota de hueco (2) se mantiene.
- **Clases particulares:** [Klas: alumnos, clases y pagos](https://play.google.com/store/apps/details?id=com.seblful.klas&hl=es&gl=ES) (10+, actualizada en noviembre de 2026). Nota sin cambios.

---

## Conclusión (juicio propio)

1. **Ninguna candidata llega ya a 22/30.** La mejor es el recordatorio de medicación personal (21).
2. El patrón "Android + español + pago único" **no era un hueco**: era un punto ciego nuestro por no haber podido leer Google Play. En todas las categorías revisadas hay apps en español, recientes y con planes gratis o de pago único.
3. Lo que sí aparece es otro patrón: **apps grandes que empeoran** (muros de pago, anuncios, recordatorios que no suenan). Es una oportunidad de "hacerlo bien", pero contra alternativas gratis la monetización es débil.
4. Según las reglas, si ninguna llega a 22 se vuelve a la Fase 1 con ángulos nuevos. Ver [DECISIONES.md](../DECISIONES.md).

## No cubierto
- Reseñas de 1–2 estrellas de los planificadores pequeños (casi no tienen).
- Si MyTherapy permite compartir con un cuidador (no lo comprobé).
- App Store en iOS para estas mismas categorías.
