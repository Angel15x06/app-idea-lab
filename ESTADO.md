# Estado

**Fase actual:** 1 terminada (6 sesiones). La siguiente ejecución empieza la **Fase 2** con las tres mejores candidatas (ver [DECISIONES](DECISIONES.md)).
**Última ejecución:** 2026-12-04

## Hecho
- Estructura del repositorio: README, ESTADO, DECISIONES, investigacion/, devlog/, resumenes/.
- [Investigación 1, foros](investigacion/2026-12-03-foros.md): 6 ideas puntuadas; la mejor, 20/30. Ninguna llega a 22.
- [Investigación 2, reseñas](investigacion/2026-12-03-resenas.md): 4 categorías nuevas; máximo sigue en 20/30.
- [Investigación 3, cambios recientes](investigacion/2026-12-03-cambios.md): 5 ideas; máximo 17/30.
- [Investigación 4, nichos](investigacion/2026-12-03-nichos.md): 7 ideas. Opositores llegó a 22 provisional.
- [Investigación 5, Google Play](investigacion/2026-12-03-googleplay.md): opositores baja a 20. Mejor: recordatorio de medicación personal, 21.
- [Investigación 6, autónomos](investigacion/2026-12-04-autonomos.md): las plataformas de citas cobran comisiones del 30–35 % y cuotas de 20–35 €/mes, pero ya hay apps pequeñas sin comisiones. **Agenda sin comisiones con recordatorio por WhatsApp, 21.** Ninguna llega a 22.

## Siguiente ejecución
**Fase 2 — Validación.** Análisis competitivo a fondo (skill competitive-brief) de:
1. Recordatorio de medicación personal (21).
2. Agenda de autónomo sin comisiones con recordatorio por WhatsApp (21).
3. Bonos de sesiones para entrenadores y fisios (20).

Para cada una: instalar o leer a fondo las 3–5 apps pequeñas que ya lo hacen (Google Play con Playwright), buscar quejas en foros de profesionales/pacientes, y definir un enfoque concreto que no exista. Repuntuar con honestidad. Si alguna llega a 22, elegirla y documentarlo en DECISIONES; si no, volver a la Fase 1 con ángulos nuevos.
- Para Google Play, usar Playwright (búsqueda, ficha y filtro de reseñas por estrellas funcionan).
- No lanzar subagentes que necesiten WebFetch o Bash: en ejecuciones automáticas se quedan esperando permiso.

## Necesito de ti
- Nada por ahora. (Opcional: si quieres que los subagentes puedan leer webs en las ejecuciones automáticas, permite WebFetch en la configuración del proyecto.)
