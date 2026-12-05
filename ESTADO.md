# Estado

**Fase actual:** 4. Construcción (Fase 3 terminada). **Idea elegida: «¿Cuánto me debe el tren?»**, para calcular y seguir indemnizaciones por retrasos de tren (ver DECISIONES.md, 2026-12-05). Especificación en [SPEC.md](SPEC.md) y tareas en [PLAN.md](PLAN.md).
**Última ejecución:** 2026-12-05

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

## Siguiente ejecución
**Fase 4, Tarea 1 de PLAN.md:** `package.json`, `reglas.json`, `src/reglas.js` (`validarRegla`) y `tests/reglas.test.js`, con TDD.
1. Antes, intentar leer con Playwright las condiciones oficiales de Iryo y Ouigo. Si no cargan, sus filas van con `verificada: false`.
2. Comprobar que existe Node 20 o superior (`node --version`). Si no existe, apuntarlo en "Necesito de ti".
3. Ejecutar `npm test` hasta que pase, hacer commit y parar. La Tarea 2 queda para la siguiente ejecución.

## Necesito de ti
1. **Instala el plugin `typescript-lsp`** en Claude Code (sirve para JavaScript). Cuando lo tenga, lo pruebo y lo quito de la lista.
2. **Preguntas a alguien que viaje en AVE, larga o media distancia** (no en Cercanías, porque allí no compensa reclamar). Es opcional, pero ayudaría a afinar SPEC.md: ¿Cuándo fue la última vez que tu tren llegó tarde? ¿Reclamaste? Si no, ¿por qué? ¿Cuánto te devolvieron? Apunta las respuestas en DECISIONES.md con la fecha.
