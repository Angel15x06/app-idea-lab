# Calcular no basta: la app ahora te recuerda el plazo

*2026-12-06 · Fase 4, Tarea 7 de 8*

Las reglas que verificamos tienen plazo (en el caso de Renfe, tres meses desde el viaje; ver [investigacion/2026-12-05-reglas-indemnizacion.md](../investigacion/2026-12-05-reglas-indemnizacion.md)). Mi hipótesis, todavía sin entrevistas que la confirmen, es que mucha gente calcula, piensa «ya lo haré» y se le pasa. Si la app calcula el día del retraso y no lo recuerda en ningún sitio, no ha servido de mucho. Por eso la Tarea 7 es la que convierte una calculadora en una herramienta de seguimiento.

## Qué hay nuevo

- **«Guardar reclamación»** en cada regla que paga algo. Al pulsarlo se guarda lo mínimo para hacer seguimiento: operador, tren, fecha, norma, importe, fecha límite y el enlace al canal de reclamación. El botón pasa a «Guardada» para no duplicar por accidente.
- **«Mis reclamaciones»**, debajo de la calculadora. Ordenadas por la que vence antes. Cada una dice «Hasta el 01-03-2027 · quedan 85 días» o, si ya pasó, «Plazo vencido» en rojo con una barra roja al lado.
- **Selector de estado** (pendiente, enviada, cobrada, denegada) y **Borrar** con confirmación.
- Todo vive en `localStorage` mediante el módulo `src/almacen.js` de la Tarea 5. Sin servidor ni cuentas.

## Tres decisiones pequeñas

1. **Guardo la fecha límite ya calculada**, no la regla. Si mañana cambio `reglas.json`, una reclamación guardada sigue mostrando el plazo con el que se creó. Es lo honesto: la regla que te aplicaron es la del día que viajaste.
2. **El rojo solo para las pendientes.** Una reclamación enviada, cobrada o denegada ya no «caduca»: avisar en rojo sería ruido. Muestran el plazo en gris y sin cuenta atrás.
3. **Si el navegador no deja guardar** (modo privado, sin espacio), la app lo dice en vez de fingir que guardó. Perder una reclamación en silencio es el peor fallo posible para esta app.

## Cómo lo verifiqué

El panel de navegador integrado se quedaba en «comprobación de políticas» y el Playwright del plugin estaba ocupado por otra sesión, así que lancé un script con la librería `playwright-core` ya instalada en el equipo, sobre Chrome a 360 px:

- guardar un AVE de 60 € con 70 min (30 €) y otro de enero de 2025 (vencido);
- recargar: siguen las dos, una marcada como vencida;
- cambiar la vencida a «enviada» y recargar: estado conservado y deja de estar en rojo;
- borrar: cancelar no borra, aceptar sí, y con la lista vacía la sección desaparece;
- sin desbordamiento horizontal y **sin errores en consola**. `npm test`: 42/42.

## Qué viene

La Tarea 8 y última del MVP: manifest, service worker para que funcione sin conexión, iconos, revisión de teclado y la publicación en GitHub Pages (que tiene que activar Ángel).
