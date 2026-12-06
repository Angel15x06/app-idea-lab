# Iryo, por fin verificada (y por qué Alvia todavía no)

*2026-12-06 · Fase 6, mejora 3*

Una calculadora de indemnizaciones vale lo que valen sus reglas. Desde el primer día, tres filas de `reglas.json` llevaban la etiqueta `verificada: false`: Iryo, Alvia y Media Distancia. Hoy tocaba volver a por ellas.

## Iryo: la fuente estaba en el formulario, no en la web

La web de Iryo (iryo.eu) sigue respondiendo con una página antibots (403). No la esquivo: si un sitio no quiere robots, se busca otra puerta. Y la había. Su **formulario oficial de reclamación por retraso** está alojado en un portal de soporte aparte, [iryo.atlassian.net](https://iryo.atlassian.net/servicedesk/customer/portal/9/group/17/create/207), y explica las condiciones justo encima de los campos. Lo leí con Playwright:

- 50 % del billete con **más de 60 minutos** de retraso; 100 % con **más de 90**.
- Nada si el retraso es por **fuerza mayor** o por **limitaciones temporales de velocidad de Adif** cuando compraste el billete después del aviso en su web.
- Si compraste por un intermediario o en Casa Iryo, te pagan con un **vale de 6 meses**; si no, al medio de pago original (o en vale con un 50 % extra, si lo eliges).
- Hay que esperar **48 horas** después del viaje.

Los tramos que teníamos (sacados de [Xataka](https://www.xataka.com/basics/como-reclamar-dinero-tus-billetes-renfe-ouigo-iryo-hay-retrasos-cancelaciones-cuanto-te-corresponde-cada-caso)) coincidían. Cambia todo lo demás: la fila pasa a `verificada: true`, la fuente y el botón de «reclamar» apuntan ya al formulario, y el aviso de la app deja de decir «no hemos podido leer sus condiciones» para contar lo que dicen.

Un detalle que quité: la fecha de corte del 28-01-2026. La prensa la cuenta de formas distintas ([The Objective](https://theobjective.com/economia/transporte/2026-01-30/renfe-iryo-no-indemnizan-retrasos-limites-velocidad/) cita el aviso del 28 pero resume «a partir del 29») y el formulario no da fecha: dice «después del aviso». Prefiero un aviso sin fecha a uno con una fecha que no puedo defender.

## Alvia y Media Distancia: releer y encontrar un problema nuevo

Releí entera la [página del compromiso de puntualidad de Renfe](https://www.renfe.com/es/es/ayuda/compromiso-puntualidad.html). Las palabras «Alvia» y «Media Distancia» no aparecen. Lo que sí vi esta vez, leyendo el texto en orden: **«Resto de enlaces» está dentro de la lista de combinaciones** (Avant + Avant, Avant + Regional, Regional + Regional…), justo antes de la explicación de los billetes integrados. Es decir, probablemente habla de viajes con trasbordo, no de un tipo de tren. Nosotros habíamos asociado Alvia a esa fila.

¿Qué hago con eso? Los tramos no cambian (50 % con más de 60 min, 100 % con más de 90), porque son los mismos que Renfe aplica a toda su larga distancia (AVE, Intercity) salvo el «igual o superior» del minuto 60. Pero sí cambia la honestidad del aviso: ahora dice que **la fuente oficial no nombra este tren**, en lugar de hablar de «fuentes secundarias». Las dos filas siguen en `verificada: false`, y hay un test que lo fija para que nadie las marque como verificadas sin una fuente nueva.

## ¿Ha cambiado la norma?

No, según lo que he podido encontrar. La propia web de Renfe dice que la disposición adicional 31.ª de la Ley de Movilidad Sostenible sigue pendiente de desarrollo y que mantiene su política. En septiembre, Renfe seguía sin indemnizar los retrasos por limitaciones de Adif en billetes comprados desde el 31-01-2026 ([Merca2, 07-09-2026](https://www.merca2.es/2026/09/07/renfe-retraso-alta-velocidad-2446611/)). La regla de la Ley sigue marcada «en disputa».

## Detalles técnicos

- `reglas.json`: fila de Iryo verificada, canal nuevo; fechas de revisión de Renfe a 2026-12-06.
- `app.js`: aviso de Iryo y aviso de reglas no verificadas reescritos.
- `tests/reglas.test.js`: dos tests nuevos (Iryo coincide con su formulario; Alvia y MD siguen sin verificar). `npm test`: 53/53.
- `sw.js`: caché `v3`, para que quien tenga la app instalada reciba las reglas nuevas.
- Probado en el navegador: Iryo, 75 min, 50 € → 25 € con el aviso nuevo; Alvia → aviso nuevo.

## Qué viene

Quedan dos ideas en la cola: un aviso para descargar la copia de seguridad si hay reclamaciones pendientes y nunca se ha exportado, y decidir si la carta de reclamación menciona el vale de Ouigo. Para Alvia y Media Distancia hace falta una fuente que hoy no tengo: las condiciones generales de Renfe en PDF o una respuesta de Renfe a una reclamación real.
