# Estado

**Fase actual:** 1 — Investigación de mercado (segunda ronda, tras una Fase 2 sin ganadora).
**Última ejecución:** 2026-12-04 (cuarta del día)

## Hecho
- Estructura del repositorio: README, ESTADO, DECISIONES, investigacion/, devlog/, resumenes/.
- Fase 1, seis sesiones: [foros](investigacion/2026-12-03-foros.md), [reseñas](investigacion/2026-12-03-resenas.md), [cambios recientes](investigacion/2026-12-03-cambios.md), [nichos](investigacion/2026-12-03-nichos.md), [Google Play](investigacion/2026-12-03-googleplay.md), [autónomos](investigacion/2026-12-04-autonomos.md). Puntuaciones en [candidatas](investigacion/candidatas.md).
- Fase 2 terminada **sin ganadora** (ninguna llega a 22):
  - [Recordatorio de medicación](investigacion/2026-12-04-fase2-medicacion.md): 20 (MedTimer, Pillo, Medsbell gratis).
  - [Agenda sin comisiones](investigacion/2026-12-04-fase2-agenda.md): 20 (SetTime y AvisaCitas gratis).
  - [Bonos de sesiones](investigacion/2026-12-04-fase2-bonos.md): 18 (EZbook, Klas, suites web con bonos).

## Siguiente ejecución
**Fase 1, sesión 7 — ángulo nuevo, analizando apps y webs** (instrucción de Ángel, 2026-12-04).
- Ángulo propuesto: **herramientas web de pago con quejas recientes** (Trustpilot, foros, Hacker News, Indie Hackers) en España, más problemas que necesitan **datos públicos españoles** (datos abiertos de ministerios, ayuntamientos, BOE) que nadie ha integrado bien. Motivo en [el informe de bonos](investigacion/2026-12-04-fase2-bonos.md), sección 5.
- Regla nueva para esta ronda: comprobar competidores en Google Play **y** en web en la misma sesión, antes de dar a una idea un hueco de 3 o más.
- Herramientas: WebSearch y WebFetch permitidos. Si Playwright da "Browser is already in use", usar el navegador integrado (mcp__Claude_Browser): lee Google Play y el INE (API `servicios.ine.es/wstempus/js/ES/DATOS_TABLA/<tabla>`). No dar Bash a subagentes.

## Necesito de ti
1. **Preguntas para personas reales** (opcional; siguen siendo útiles aunque las tres ideas se hayan descartado, porque podrían reabrir una). Apunta las respuestas en DECISIONES.md con la fecha:
   - *A alguien que tome medicación a diario:* ¿Cómo te acuerdas hoy de tomarla? ¿Cuándo se te olvidó la última vez y qué pasó? ¿Has probado alguna app y por qué la dejaste?
   - *A un autónomo que trabaje con citas (peluquería, estética, fisio):* ¿Cómo apuntas las citas y avisas al cliente? ¿Cuántas citas se te quedaron vacías el último mes? ¿Pagas algo hoy por la agenda o por comisiones, y cuánto?
   - *A un entrenador o fisio que venda bonos:* ¿Cómo llevas cuántas sesiones le quedan a cada cliente? ¿Te ha pasado discutir con un cliente por una sesión? ¿Cuánto tiempo a la semana te lleva cobrar y controlar los bonos?
