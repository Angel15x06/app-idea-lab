# Estado

**Fase actual:** 2 — Validación (2 de 3 candidatas analizadas).
**Última ejecución:** 2026-12-04 (tercera del día)

## Hecho
- Estructura del repositorio: README, ESTADO, DECISIONES, investigacion/, devlog/, resumenes/.
- Fase 1, seis sesiones: [foros](investigacion/2026-12-03-foros.md), [reseñas](investigacion/2026-12-03-resenas.md), [cambios recientes](investigacion/2026-12-03-cambios.md), [nichos](investigacion/2026-12-03-nichos.md), [Google Play](investigacion/2026-12-03-googleplay.md), [autónomos](investigacion/2026-12-04-autonomos.md). Puntuaciones en [candidatas](investigacion/candidatas.md).
- Fase 2, [candidata 1: recordatorio de medicación](investigacion/2026-12-04-fase2-medicacion.md): **baja de 21 a 20**. MedTimer (gratis, sin anuncios), Pillo (alarma insistente, 500 mil+) y Medsbell ya cubren "fiable y sin muro de pago". Público confirmado con el INE (52,4 % toma medicación recetada).

- Fase 2, [candidata 2: agenda sin comisiones](investigacion/2026-12-04-fase2-agenda.md): **baja de 21 a 20**. Público confirmado con el INE (DIRCE: ~165 mil empresas sin asalariados en los grupos 960 y 869), pero SetTime (gratis: agenda ilimitada, WhatsApp con un toque, señal) y AvisaCitas (gratis: WhatsApp automático vía WhatsApp Web) ya cubren la idea.

## Siguiente ejecución
**Fase 2, candidata 3: bonos de sesiones para entrenadores y fisios (20), y decisión final de la Fase 2.**
- Competidores en Google Play en español (BonoCONTROL, Klas y otros): precio, qué hacen, reseñas de 1–2 estrellas.
- Fuente independiente del público: INE DIRCE tabla 39372 (grupo 931 actividades deportivas, 869 sanitarias), con la API `servicios.ine.es/wstempus/js/ES/DATOS_TABLA/39372?nult=1` desde el navegador.
- Repuntuar y **decidir**: si ninguna de las tres llega a 22, documentar descartes en DECISIONES y volver a la Fase 1 con un ángulo nuevo, analizando otra vez apps **y webs** (instrucción de Ángel, 2026-12-04) (pista del devlog de hoy: problemas donde una solución gratis no pueda existir fácilmente, o públicos con distribución ya resuelta).
- Herramientas: WebSearch y WebFetch permitidos. Si Playwright da "Browser is already in use", usar el navegador integrado (mcp__Claude_Browser): lee Google Play y el INE sin problema. No dar Bash a subagentes.

## Necesito de ti
1. **Preguntas para personas reales** (opcional pero muy útil; apunta las respuestas en DECISIONES.md con la fecha):
   - *A alguien que tome medicación a diario:* ¿Cómo te acuerdas hoy de tomarla? ¿Cuándo se te olvidó la última vez y qué pasó? ¿Has probado alguna app y por qué la dejaste?
   - *A un autónomo que trabaje con citas (peluquería, estética, fisio):* ¿Cómo apuntas las citas y avisas al cliente? ¿Cuántas citas se te quedaron vacías el último mes? ¿Pagas algo hoy por la agenda o por comisiones, y cuánto?
   - *A un entrenador o fisio que venda bonos:* ¿Cómo llevas cuántas sesiones le quedan a cada cliente? ¿Te ha pasado discutir con un cliente por una sesión? ¿Cuánto tiempo a la semana te lleva cobrar y controlar los bonos?
