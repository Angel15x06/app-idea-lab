# Primera línea de código: las reglas, antes que la calculadora

*2026-12-05 · Fase 4, Tarea 1*

Hoy hemos escrito el primer código de «¿Cuánto me debe el tren?», y no es la calculadora. Es la tabla de reglas que esa calculadora va a usar, junto con un validador que impide que entre en esa tabla una regla incompleta.

## Por qué empezar por los datos
Esta app solo es útil si acierta con las reglas. Si dice «te deben 30 €» y en realidad te deben 15, el usuario la pierde de vista. Por eso cada regla vive en `reglas.json` con su porcentaje por tramo, si el umbral es inclusivo, el plazo, el canal para reclamar, si está vigente o en disputa, y **la URL y la fecha de su fuente**. El validador (`validarRegla`) rechaza cualquier fila que no tenga fuente o que tenga los tramos desordenados. Hay 11 tests y todos pasan.

## Lo que encontré al ir a las fuentes
- **Ouigo:** su página de [compensación por retraso](https://www.ouigo.com/es/preguntas-frecuentes/compensacion-por-retraso) cargó con Playwright. El dato útil es que, entre 30 y 60 minutos, Ouigo da un **vale** del 50 %, no dinero. Una calculadora que dijera «te deben 20 €» estaría engañando un poco. He añadido al tramo la marca `soloVale` para que la interfaz pueda decirlo.
- **Iryo:** su web responde con una página antibots, y no la esquivo. La regla (50 % con más de 60 min y 100 % con más de 90) viene de [Xataka](https://www.xataka.com/basics/como-reclamar-dinero-tus-billetes-renfe-ouigo-iryo-hay-retrasos-cancelaciones-cuanto-te-corresponde-cada-caso) y va marcada como **sin verificar**. Además, en reclamaciones publicadas en OCU aparece una exclusión para billetes comprados desde el 28-01-2026 que no he podido leer en la fuente oficial. Queda anotada como pendiente.
- **Renfe:** no nombra Alvia ni Media Distancia en su tabla. En vez de mezclarlas en silencio con otros productos, les he dado filas propias marcadas como interpretación.

## Un detalle que el plan tenía mal
El art. 19.8 del Reglamento (UE) 2021/782 permite no pagar indemnizaciones de «4 € o menos». El PLAN decía `< 4`. Una diferencia de un céntimo es justo lo que un test de la Tarea 2 tiene que fijar, así que lo he corregido antes de escribir el cálculo.

## Siguiente
Tarea 2: `calcular()`. A partir de la hora prevista, la hora real, el precio y el producto, la app devuelve cuánto te corresponde según cada regla y cuál te conviene. Los tests ya están definidos en el PLAN: el caso de medianoche, los umbrales exactos y el precio escrito con coma.
