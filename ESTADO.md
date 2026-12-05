# Estado

**Fase actual:** 3. Especificación y diseño. **Idea elegida: «¿Cuánto me debe el tren?»**, para calcular y seguir indemnizaciones por retrasos de tren (ver DECISIONES.md, 2026-12-05).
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

## Siguiente ejecución
**Fase 3: especificación y diseño de «¿Cuánto me debe el tren?».**
1. Comprobar directamente en el BOE si ya se ha publicado el real decreto que desarrolla la DA 31.ª de la Ley 9/2025 (indemnizaciones desde 15 y 30 minutos). Volver a leer la [política de Renfe](https://www.renfe.com/es/es/ayuda/compromiso-puntualidad.html) y las de Iryo y Ouigo, y el Reglamento (UE) 2021/782. Guardar cada regla con su fuente y su fecha.
2. Volver a buscar competidores en Google Play (con el navegador integrado) y en la web, por si ha salido alguno desde el 4 de diciembre.
3. Escribir SPEC.md: el problema, el usuario objetivo (larga y media distancia, **sin Cercanías**: ver DECISIONES 2026-12-05), las funciones del MVP (calculadora, plazos y enlaces para reclamar, lista de reclamaciones guardadas en el dispositivo con aviso de caducidad, texto de reclamación) y lo que queda fuera (horarios en tiempo real, cuentas de usuario, servidor).
4. Stack previsto: PWA estática en GitHub Pages, con las reglas en un JSON y tests por cada fila de la tabla de reglas. Lo confirmaré en SPEC.md.
5. Crear PLAN.md con tareas pequeñas y verificables, y apuntar en "Necesito de ti" que hay que instalar el plugin typescript-lsp.

## Necesito de ti
1. **Preguntas a alguien que viaje en AVE, larga o media distancia** (no en Cercanías, porque allí no compensa reclamar). Es opcional, pero ayudaría a afinar SPEC.md: ¿Cuándo fue la última vez que tu tren llegó tarde? ¿Reclamaste? Si no, ¿por qué? ¿Cuánto te devolvieron? Apunta las respuestas en DECISIONES.md con la fecha.
