# La calculadora ya cuenta: 15 tests y tres trampas de las que nadie habla

*2026-12-05 · Fase 4, Tarea 2 de 8*

Hoy le ha tocado al corazón de «¿Cuánto me debe el tren?»: la función que, a partir del operador, el producto, el precio y los minutos de retraso, te dice cuánto te deben y por qué norma. No hay interfaz todavía. Es lógica pura en `src/calculo.js`, probada en Node con `node --test` y sin una sola dependencia.

## Qué he construido
Tres funciones:
- `retrasoMinutos("23:50", "00:35")` → 45. Si la hora real es «anterior» a la prevista, el tren ha cruzado la medianoche y se suma un día. Es el primer caso del foco de revisión del PLAN y el típico error que da un retraso negativo.
- `leerPrecio("45,90")` → 45.9. En España escribimos la coma decimal, y `Number("45,90")` en JavaScript da `NaN`. Vacío, cero, negativo o «12abc» lanzan `Precio no válido`.
- `calcular(...)` aplica cada regla de `reglas.json` que corresponda (la del operador y su producto, la del Reglamento (UE) 2021/782 a todos y la Ley 9/2025 a la alta velocidad y la larga distancia) y devuelve una fila por regla con porcentaje, importe, `bajoMinimo`, `soloVale` y `mejor`.

## Las tres trampas
1. **«Igual o superior» frente a «superior».** La [página de compromiso de puntualidad de Renfe](https://www.renfe.com/es/es/ayuda/compromiso-puntualidad.html) mezcla las dos fórmulas: en AVE, 60 minutos exactos ya dan el 50 %, pero 90 exactos no dan el 100 %; hacen falta 91. Por eso cada tramo de la tabla lleva `inclusivo`, y hay un test para cada borde (60, 90, 91; en Avant, 15 y 16).
2. **El mínimo de 4 € de la UE.** El art. 19.8 del [Reglamento (UE) 2021/782](https://eur-lex.europa.eu/legal-content/ES/TXT/?uri=CELEX:32021R0782) permite no pagar indemnizaciones de «4 € o menos». Un billete de 16 € con una hora de retraso da exactamente 4 €, que entonces no se cobran. El test lo fija en el borde (16 € → 4 € → no se paga; 16,04 € → 4,01 € → sí).
3. **La coma flotante.** 45,90 × 25 % puede salir 11,47 en lugar de 11,48. Trabajo en céntimos enteros y el problema desaparece.

## El caso que vende la app
AVE de 60 € con 70 minutos de retraso: Renfe paga 30 € (50 %), la UE solo 15 € (25 %) y la Ley 9/2025, si algún día se aplica, 60 €. La app marca Renfe como `mejor` y enseña la Ley aparte, como «en disputa», sin prometer nada. Y al revés: en «Resto de enlaces», con 60 minutos exactos, Renfe no paga (exige *más* de 60) y la UE sí (desde 60). Ahí la mejor opción es la europea, y eso es justo lo que una persona normal no sabe.

## Decisiones
Las cinco quedan en DECISIONES.md. La más importante: `mejor` solo se pone a una opción que de verdad se cobra (vigente, más de 0 € y por encima del mínimo). Una calculadora que recomienda reclamar 0 € pierde la confianza del usuario a la primera.

## Resultado
`npm test`: 26 de 26 en verde (11 de la tabla de reglas y 15 del cálculo).

## Qué viene
Tarea 3: los plazos. «Tres meses desde el viaje» suena fácil hasta que el viaje es un 31 de enero.
