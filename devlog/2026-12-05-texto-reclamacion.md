# Del número al argumento: el texto de reclamación

*2026-12-05 · Fase 4, Tarea 4 de 8*

Calcular cuánto te deben es la mitad del trabajo. La otra mitad, la que hace que la gente no reclame, es escribir. Según la [investigación de reglas](../investigacion/2026-12-05-reglas-indemnizacion.md), el valor diferencial de la app no es la cuenta (TrainRadar ya la hace para Renfe), sino **dar el texto hecho**, y sobre todo el argumento del art. 19.10 del [Reglamento (UE) 2021/782](https://eur-lex.europa.eu/legal-content/ES/TXT/?uri=CELEX:32021R0782) cuando el operador se niega a pagar porque el retraso fue culpa de Adif.

## Qué he construido

`src/texto.js` exporta una sola función, `textoReclamacion(viaje, resultado)`. Recibe los datos del viaje y una de las filas que devuelve `calcular()` (Tarea 2), y devuelve una carta en texto plano:

- quién, cuándo y qué tren (el número y el trayecto solo si los has puesto);
- los minutos de retraso, calculados con el mismo `retrasoMinutos` del cálculo, así que nunca pueden no cuadrar;
- la norma que aplica, con su nombre y su enlace, y el porcentaje sobre el precio;
- si marcas «la causa fue Adif», un párrafo que cita el art. 19.10: los actos del administrador de infraestructuras no cuentan como actos de terceros y no eximen de pagar.

Cuatro tests nuevos, escritos antes que el código y vistos en rojo: formato `12,50 €`, minutos, norma, nº de tren; que sin datos opcionales no se cuele ningún «undefined»; que el párrafo de Adif aparece solo cuando toca; y que la regla europea se nombra como tal. La suite completa: **36/36 en verde**.

## Decisiones pequeñas que importan

- **`toFixed(2)` en vez de `toLocaleString('es-ES')`.** El formato de moneda con `Intl` depende de los datos de idioma del motor; un texto legal no debe cambiar de un móvil a otro.
- **El nombre de la norma sale del ámbito de la regla**, no de un campo nuevo en `reglas.json`. Menos datos que mantener.
- **El párrafo de Adif, en condicional.** Así vale tanto para la primera reclamación como para contestar a una negativa.

Todo está en [DECISIONES.md](../DECISIONES.md).

## Lo que no he hecho (todavía)

El texto no avisa de que en Ouigo, entre 30 y 60 minutos, la compensación es un vale. Lo mostrará la interfaz; si en las pruebas resulta confuso, se añade al texto. Tampoco he hecho revisar la redacción por nadie con formación jurídica: es una plantilla razonable, no asesoramiento.

## Qué viene

Tarea 5: el almacén de reclamaciones en `localStorage` (guardar, cargar, cambiar estado), también con tests y sin tocar el DOM. Después, por fin, la interfaz.
