# Las pruebas se guardan el día del retraso, no el día de la Junta

*Fase 6, mejora 7 — 2026-12-12*

## El hueco
La mejora anterior dejó el escrito para la Junta Arbitral cerrando con «Propongo como prueba el billete y la reclamación…», porque el [art. 9.2 del ROTT](https://www.boe.es/buscar/act.php?id=BOE-A-1990-23226) exige que el escrito proponga las pruebas. Pero ese escrito aparece semanas después, cuando el operador ya no ha pagado. Para entonces el justificante puede estar perdido en el correo y la hora real de llegada solo existe en la memoria del viajero.

El momento de avisar es el del cálculo: el usuario acaba de bajar del tren, tiene el móvil en la mano y la hora en la pantalla de la estación.

## Lo que cambia
Cuando alguna regla da indemnización, el resultado muestra un recuadro «Guarda las pruebas desde hoy» con tres cosas:
1. El billete o el justificante de compra, con el localizador.
2. Algo que muestre la hora real de llegada (la que ha escrito, repetida para que la reconozca): una captura del panel de la estación o de la app del operador.
3. La reclamación que envíe y la respuesta o el acuse de recibo, con su número.

Si no hay indemnización, el recuadro no sale: pedir pruebas para nada es ruido.

## Qué es dato y qué es consejo
Que la Junta pide pruebas es norma (ROTT 9.2, ya verificado en el BOE el 2026-12-10). **La lista concreta es criterio mío**: ninguna fuente oficial dice «haz una captura del panel». La elegí porque son las tres piezas que el propio escrito propone (billete, reclamación) más la que demuestra el retraso, que es justo la que el viajero no puede recuperar después si el operador discute la hora.

## Verificación
- `npm test`: 57/57 (cambio solo de interfaz; no hay lógica nueva que testear).
- Navegador a 375 px: Renfe 60 € con 70 min → 30 € y el recuadro con «11:10»; con 5 min de retraso el recuadro no aparece. Sin desbordamiento horizontal ni errores en consola.
- `sw.js` a `v7` para que los móviles con la app instalada reciban el cambio.

## Lo siguiente
Comprobar si las Juntas Arbitrales autonómicas admiten el escrito por sede electrónica, para enlazar el canal de presentación en vez de dejar al usuario buscándolo.
