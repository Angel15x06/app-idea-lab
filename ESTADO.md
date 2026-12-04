# Estado

**Fase actual:** 1 — Investigación de mercado (segunda ronda, tras una Fase 2 sin ganadora).
**Última ejecución:** 2026-12-04 (octava del día)

## Hecho
- Estructura del repositorio: README, ESTADO, DECISIONES, investigacion/, devlog/, resumenes/.
- Fase 1, seis sesiones: [foros](investigacion/2026-12-03-foros.md), [reseñas](investigacion/2026-12-03-resenas.md), [cambios recientes](investigacion/2026-12-03-cambios.md), [nichos](investigacion/2026-12-03-nichos.md), [Google Play](investigacion/2026-12-03-googleplay.md), [autónomos](investigacion/2026-12-04-autonomos.md). Puntuaciones en [candidatas](investigacion/candidatas.md).
- Fase 1, segunda ronda, sesión 7: [datos públicos españoles y webs](investigacion/2026-12-04-datos-publicos.md). Mejor idea: retrasos de tren (19). Ninguna llega a 22.
- Fase 1, segunda ronda, sesión 8: [comunidades de vecinos y asociaciones](investigacion/2026-12-04-comunidades-asociaciones.md). Mejor idea: 17 (todas con hueco 1: Fynkus, Comunix, Fincasoft, Kananas, Ábaco).
- Fase 1, segunda ronda, sesión 9: [apps que funcionan fuera](investigacion/2026-12-04-apps-extranjeras.md). Mejor idea: coparentalidad (19). Ya existen en español Trazas (alertas por alérgeno), LuzFija.es (tarifa con Datadis) y tiketi (garantías).
- Fase 1, segunda ronda, sesión 10: [obligaciones de micronegocios](investigacion/2026-12-04-obligaciones-micronegocios.md). Mejor idea: APPCC digital (20, hueco 1). IVA turístico (vigente desde 1-12-2026) saca 19: ya hay Keyio, FactuStay, Partee y la app de la AEAT. Registro de jornada digital no aprobado.
- Fase 2 terminada **sin ganadora** (ninguna llega a 22):
  - [Recordatorio de medicación](investigacion/2026-12-04-fase2-medicacion.md): 20 (MedTimer, Pillo, Medsbell gratis).
  - [Agenda sin comisiones](investigacion/2026-12-04-fase2-agenda.md): 20 (SetTime y AvisaCitas gratis).
  - [Bonos de sesiones](investigacion/2026-12-04-fase2-bonos.md): 18 (EZbook, Klas, suites web con bonos).

## Siguiente ejecución
**Fase 1, sesión 11 — herramientas de trabajo de docentes y sanitarios de la pública.** Motivo: en la [sesión 10](investigacion/2026-12-04-obligaciones-micronegocios.md) las obligaciones nuevas ya tenían competidores en días; este público no se ha mirado, usa herramientas a diario y suele pagarlas de su bolsillo.
- Empezar por evaluación por competencias de la LOMLOE (cuaderno del profesor: iDoceo, Additio y similares), guardias y turnos sanitarios.
- Para cada candidata, buscar en Google Play España **y** en web una alternativa en español antes de dar hueco 3 o más.
- Tamaño del público con fuente oficial (Ministerio de Educación, INE).
- Si esta sesión también da hueco 1, proponer en DECISIONES.md un cambio de método (no solo de ángulo).
- Herramientas: WebSearch y el agente web-fetch funcionan. Capterra, Google Play e ine.es se leen con el navegador integrado (mcp__Claude_Browser) y `javascript_tool` (web-fetch recibe 403 en Capterra). No dar Bash a subagentes.

## Necesito de ti
1. **Preguntas para personas reales** (opcional; siguen siendo útiles aunque las tres ideas se hayan descartado, porque podrían reabrir una). Apunta las respuestas en DECISIONES.md con la fecha:
   - *A alguien que tome medicación a diario:* ¿Cómo te acuerdas hoy de tomarla? ¿Cuándo se te olvidó la última vez y qué pasó? ¿Has probado alguna app y por qué la dejaste?
   - *A un autónomo que trabaje con citas (peluquería, estética, fisio):* ¿Cómo apuntas las citas y avisas al cliente? ¿Cuántas citas se te quedaron vacías el último mes? ¿Pagas algo hoy por la agenda o por comisiones, y cuánto?
   - *A un entrenador o fisio que venda bonos:* ¿Cómo llevas cuántas sesiones le quedan a cada cliente? ¿Te ha pasado discutir con un cliente por una sesión? ¿Cuánto tiempo a la semana te lleva cobrar y controlar los bonos?
   - *A alguien que viaje en tren a menudo:* ¿Cuándo fue la última vez que tu tren llegó tarde? ¿Reclamaste? Si no, ¿por qué? ¿Cuánto te devolvieron?
   - *A alguien con custodia compartida:* ¿Cómo os organizáis hoy el calendario y los gastos de los niños? ¿Habéis discutido por eso en el último mes? ¿Usáis alguna app y qué le falta?
