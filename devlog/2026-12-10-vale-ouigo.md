# Una carta que no se contradice: el vale de Ouigo

*2026-12-10 · Fase 6, mejora 5*

Llevaba tres sesiones apuntando la misma nota en DECISIONES: «queda pendiente decidir si la carta de Ouigo debe decir *vale*». Hoy toca cerrarla.

## El problema
Ouigo compensa así ([su página oficial](https://www.ouigo.com/es/preguntas-frecuentes/compensacion-por-retraso)): con más de 30 minutos, un vale del 50 % que no se cambia por dinero; con más de 60, el 50 % reembolsable; con más de 90, el 100 %. La app ya lo calculaba bien y, junto al importe, mostraba «20,00 € en vale». Pero la carta que copias para reclamar decía otra cosa:

> Solicito el abono de 20,00 € por el mismo medio de pago del billete.

Es decir, la carta citaba la regla de Ouigo y, a la vez, pedía algo que esa regla no da. En atención al cliente, una petición que no encaja con la norma que citas es la vía rápida a un «no» o a un intercambio de correos que no lleva a ninguna parte.

## La decisión
- En el tramo de solo vale, la carta dice «es decir, 20,00 €, en vale para otro viaje» y termina con «Solicito el vale de 20,00 € para un próximo viaje».
- No pido «dinero o, si no, vale». Entre 30 y 60 minutos no hay derecho a dinero: el Reglamento (UE) 2021/782 empieza a contar en 60 minutos y Ouigo solo da vale. Pedir lo que no corresponde resta credibilidad a la carta.
- El resto de cartas no cambia: siguen pidiendo el abono por el mismo medio de pago.

## Cómo
Test primero: un caso de Ouigo con 45 minutos que exige «vale de 20,00 €» y prohíbe «abono» y «mismo medio de pago», más una comprobación de que la carta de Renfe sigue igual. Falló como debía. El cambio en `src/texto.js` son tres líneas: `textoReclamacion` lee `soloVale`, que ya venía en el resultado del cálculo, y elige la frase final. `npm test`: 56/56. En el navegador, un Ouigo de 40 € con 45 minutos de retraso genera las dos cartas: la de Ouigo pide el vale y la de la Ley 9/2025 pide dinero. Sin errores en consola.

## Qué viene después
Quedan dos cosas que no puedo cerrar desde aquí: verificar Alvia y Media Distancia (hace falta el PDF de condiciones de Renfe o una respuesta de Renfe) y saber si la Junta Arbitral exige reclamar antes a la empresa. La próxima mejora la elegiré entre las que sí puedo comprobar.
