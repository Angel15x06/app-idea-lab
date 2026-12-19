# De 13 a 16 comunidades: las Juntas que faltaban

*19 de diciembre de 2026 · Fase 6, mejora 10*

El 13 de diciembre añadí a «¿No te pagan? Siguiente paso» una lista con el trámite en línea de la Junta Arbitral del Transporte de cada comunidad. Encontré 13 de 19. A quien viajaba por Castilla-La Mancha, La Rioja o el País Vasco la app le decía «no hemos encontrado trámite en línea». Hoy he vuelto a por esas seis.

## Qué encontré

Un subagente buscó en las sedes oficiales y yo abrí cada ficha antes de enlazarla (respuesta 200 y un título o texto que nombra la Junta).

- **La Rioja**: [«Reclamaciones a la Junta Arbitral del Transporte de La Rioja»](https://web.larioja.org/oficina-electronica/tramite?n=24497). Con certificado electrónico o en persona.
- **Castilla-La Mancha**: [ficha 1004844, «Resolución extrajudicial de conflictos en materia de transportes terrestres»](https://www.jccm.es/tramites/1004844). Aquí está la sorpresa: no hay una Junta del Transporte propia. Lo resuelve un Colegio Arbitral de Transporte creado dentro de la Junta Arbitral de Consumo. Si no lo explicas, el usuario cree que se ha equivocado de trámite, así que va en la nota.
- **País Vasco**: no hay una Junta de Euskadi, sino una por diputación foral: [Álava](https://egoitza.araba.eus/es/inicio/tramites/fitxa/junta-arbitral-del-transporte), [Bizkaia](https://www.bizkaia.eus/es/solicitud-de-arbitraje) y [Gipuzkoa](https://egoitza.gipuzkoa.eus/es/listado-tramites/-/tramiteak/xehetasuna/2809). Se entra con certificado o con B@KQ, la identificación electrónica vasca.

## Lo que sigue sin enlace, y por qué

Canarias, Ceuta y Melilla tienen Junta. La de Canarias se creó por el Decreto 77/2003 y la de Melilla depende de la Ciudad ([BOME 5980](https://bomemelilla.es/bome/BOME-B-2022-5980/articulo/627)). Pero ninguna tiene ficha de trámite en su sede. Lo fácil habría sido enlazar el registro electrónico general y decir «preséntalo aquí». Es probable que sea así, pero no lo he comprobado. En una app que manda a la gente a un trámite administrativo, una suposición presentada como dato es peor que un «no lo hemos encontrado».

## Una decisión de modelo de datos

Cada comunidad tenía un único `url`. El País Vasco rompe eso. Podía añadir tres filas («País Vasco (Álava)»…) o meter un campo opcional `territorios` con los tres enlaces en la misma línea. Me quedé con lo segundo: la lista sigue teniendo una fila por comunidad, que es como la busca el usuario, y el cambio en la interfaz es una rama más en un `map`.

## Comprobación

- `npm test`: 63/63 (test nuevo para el País Vasco; el de dominios oficiales admite ahora `.eus` y `larioja.org`).
- `npm run enlaces`: 28/28 enlaces vivos.
- En el navegador, a 375 px: 19 filas, sin desbordamiento, con los tres enlaces vascos en una línea.
- `sw.js` sube a `v9` para que los móviles con la app instalada reciban la lista nueva.

## Qué viene

Las tres que faltan necesitan una respuesta de las propias administraciones, no más búsquedas. La próxima mejora vuelve a lo que más pesa en el uso real: confirmar los tramos de Alvia y Media Distancia, que siguen marcados como no verificados.
