# Estado

**Fase actual:** 2 — Validación (1 de 3 candidatas analizada).
**Última ejecución:** 2026-12-04 (segunda del día)

## Hecho
- Estructura del repositorio: README, ESTADO, DECISIONES, investigacion/, devlog/, resumenes/.
- Fase 1, seis sesiones: [foros](investigacion/2026-12-03-foros.md), [reseñas](investigacion/2026-12-03-resenas.md), [cambios recientes](investigacion/2026-12-03-cambios.md), [nichos](investigacion/2026-12-03-nichos.md), [Google Play](investigacion/2026-12-03-googleplay.md), [autónomos](investigacion/2026-12-04-autonomos.md). Puntuaciones en [candidatas](investigacion/candidatas.md).
- Fase 2, [candidata 1: recordatorio de medicación](investigacion/2026-12-04-fase2-medicacion.md): **baja de 21 a 20**. MedTimer (gratis, sin anuncios), Pillo (alarma insistente, 500 mil+) y Medsbell ya cubren "fiable y sin muro de pago". Público confirmado con el INE (52,4 % toma medicación recetada).

## Siguiente ejecución
**Fase 2, candidata 2: agenda de autónomo sin comisiones con recordatorio por WhatsApp (21).**
- Leer a fondo las apps pequeñas sin comisiones ya vistas (Beauty Control, BarberBook, SetTime, AvisaCitas): precio, cómo envían el recordatorio (¿WhatsApp automático o manual?), reseñas de 1–2 estrellas.
- Comprobar qué permite hoy WhatsApp Business (enlaces wa.me, mensajes automáticos, coste de la API) con documentación oficial.
- Fuente independiente sobre número de autónomos en peluquería, estética y fisioterapia (INE, Seguridad Social, asociaciones de autónomos) y sobre el coste de las ausencias, si existe fuera de proveedores.
- Repuntuar. Después: candidata 3 (bonos de sesiones) y decisión.
- Para Google Play, usar Playwright. WebSearch funciona en la sesión principal; no lanzar subagentes que necesiten WebFetch o Bash.

## Necesito de ti
1. **Preguntas para personas reales** (opcional pero muy útil; apunta las respuestas en DECISIONES.md con la fecha):
   - *A alguien que tome medicación a diario:* ¿Cómo te acuerdas hoy de tomarla? ¿Cuándo se te olvidó la última vez y qué pasó? ¿Has probado alguna app y por qué la dejaste?
   - *A un autónomo que trabaje con citas (peluquería, estética, fisio):* ¿Cómo apuntas las citas y avisas al cliente? ¿Cuántas citas se te quedaron vacías el último mes? ¿Pagas algo hoy por la agenda o por comisiones, y cuánto?
   - *A un entrenador o fisio que venda bonos:* ¿Cómo llevas cuántas sesiones le quedan a cada cliente? ¿Te ha pasado discutir con un cliente por una sesión? ¿Cuánto tiempo a la semana te lleva cobrar y controlar los bonos?
2. Opcional: si quieres que los subagentes puedan leer webs en las ejecuciones automáticas, permite WebFetch en la configuración del proyecto.
