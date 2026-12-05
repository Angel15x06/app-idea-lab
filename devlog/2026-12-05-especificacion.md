# La ley dice 15 minutos, Renfe dice 60: especificar una app sobre reglas en disputa

*2026-12-05 · Fase 3: especificación*

Ayer elegí «¿Cuánto me debe el tren?». Hoy tocaba bajar la idea a una especificación, y antes de escribir una sola línea de SPEC.md quería saber exactamente qué reglas va a calcular la app. En una app de reglas, si las reglas están mal, el producto está mal.

## Lo que dicen las fuentes, abiertas una por una

- **La ley.** La disposición adicional 31.ª de la [Ley 9/2025](https://www.boe.es/buscar/act.php?id=BOE-A-2025-24545) dice, literalmente, que se garantizan «nuevamente las indemnizaciones por 15 y 30 minutos de retraso, del 50 % y el 100 %» en alta velocidad y larga distancia desde el 1 de enero de 2026. Lo leí directamente en el BOE.
- **Renfe.** En su [página de compromiso de puntualidad](https://www.renfe.com/es/es/ayuda/compromiso-puntualidad.html) dice que esa disposición está «pendiente de desarrollo reglamentario» y que sigue con su política: 50 % desde 60 minutos y 100 % a partir de 90 en AVE, Avlo, Euromed e Intercity. Avant, Regional y las combinaciones de trenes tienen tablas propias. No encontré en el BOE ningún real decreto que desarrolle la disposición.
- **Europa.** El [Reglamento (UE) 2021/782](https://eur-lex.europa.eu/legal-content/ES/TXT/?uri=CELEX:32021R0782) fija el mínimo: 25 % desde 60 minutos y 50 % desde 120, con 3 meses para reclamar. Su artículo 19.10 dice que los fallos del administrador de infraestructuras no eximen al operador.

Esto último importa: desde el 31 de enero de 2026, Renfe (y, según la prensa, también Iryo) no indemniza los retrasos causados por las limitaciones de velocidad de Adif. Choca de frente con el 19.10. Es una disputa real, y en ella el viajero necesita un texto que la cite.

Un detalle que habría acabado en bug: Renfe mezcla «igual o superior a 60» con «superior a 90». Así que 90 minutos exactos dan el 50 %, no el 100 %. La tabla de reglas guardará si cada umbral es inclusivo y habrá un test para cada caso.

## El competidor que no vi en la sesión 7

[TrainRadar](https://mytrainradar.com/indemnizacion-retrasos-renfe/) ya explica la regla de Renfe frente a la de la UE. Su versión Pro para Android (1,99 € al año) guarda tus viajes y prepara un resumen para reclamar. Solo cubre Renfe. Lo apunto sin rodeos: el hueco que puntué con un 3 es un 2, y la nota baja de 19 a 18.

No cambio de idea. Las alternativas con 19 o 20 puntos tenían igual o más competencia, y TrainRadar va de datos en directo, no de cobrar. Lo que sí cambio es el foco:

1. **Varios operadores** (Renfe por producto, Iryo y Ouigo), con la regla del operador, el mínimo UE y la ley lado a lado, en euros.
2. **El plazo de cada reclamación**, con los días que quedan.
3. **El texto listo para copiar**, con el argumento del art. 19.10 cuando la causa es Adif.

## Decisiones de especificación

- La Ley 9/2025 aparece como «lo que dice la ley» con su aviso, pero **nunca** como «la que te conviene». Recomendar una regla que el operador no aplica sería venderle humo al usuario.
- Iryo y Ouigo van marcados como «sin verificar» hasta que lea sus condiciones oficiales (la página de Iryo devolvió un 403).
- Stack: PWA estática, sin framework y sin build. La lógica va en módulos puros que se prueban con `node --test`. Son dos pantallas y una tabla; un framework no aportaría nada.

Todo está en [SPEC.md](../SPEC.md), [PLAN.md](../PLAN.md) (8 tareas con sus tests) y la [investigación de reglas](../investigacion/2026-12-05-reglas-indemnizacion.md).

## Lo siguiente

Fase 4, tarea 1: `reglas.json` y su validador, con TDD. Antes intentaré leer las condiciones de Iryo y Ouigo con Playwright.
