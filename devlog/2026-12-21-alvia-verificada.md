# Alvia, verificada (por fin) con la letra pequeña de Renfe

Desde el primer día, dos filas de `reglas.json` llevaban la etiqueta `verificada: false`: Alvia y Media Distancia. La portada nueva lo deja a la vista con un «(sin confirmar)» al lado de cada una. Una calculadora de dinero no debería tener esa etiqueta en un tren tan común como el Alvia, así que hoy tocaba cerrarlo o explicar por qué no se puede.

## Dónde estaba el problema

La [página del compromiso de puntualidad de Renfe](https://www.renfe.com/es/es/ayuda/compromiso-puntualidad.html) da los tramos de AVE, Avlo, Euromed, Intercity, Avant y Regional, pero nunca escribe «Alvia» ni «Media Distancia». El 6 de diciembre ya vimos que la fila «Resto de enlaces», a la que habíamos asociado el Alvia, parece referirse a trayectos con trasbordo y no a un tipo de tren.

## Qué encontré

Mandé a un subagente a buscar la fuente primaria y luego abrí yo cada pieza:

1. **Las [Condiciones Generales de Transporte](https://www.renfe.com/content/dam/renfe-viajeros/ayuda/condiciones-generales/ccgt-2026-sep.pdf)** (versión en vigor desde el 7 de septiembre de 2026). Su apartado 2.3, «Retrasos», fija una regla para todos los servicios: 50 % con un retraso igual o superior a 60 minutos y 100 % por encima de 90. Añade que se pueden publicar «compensaciones más ventajosas» en la web. Es decir, es el **suelo**: ningún tren de Renfe paga menos que esto.
2. **La [versión en inglés de la página de puntualidad](https://www.renfe.com/es/en/ayuda/punctuality-commitment)** dice algo que la española no dice: esos mismos tramos se aplican a «AVE, Avlo, AVE Euromed, Intercity and Long Distance trains».
3. **Renfe vende el Alvia como Larga Distancia.** El [Bono AVE](https://www.renfe.com/es/es/viajar/prepara-tu-viaje/abonos-ave-y-largadistancia/bono-ave), dentro de la sección «AVE y Larga Distancia», vale en «AVE, Avlo, Alvia, Euromed e Intercity».

Con eso el Alvia queda cubierto por dos caminos que llevan al mismo sitio. Si es Larga Distancia, se aplica la tabla de la web. Si no lo fuera, se aplica el suelo de las Condiciones Generales. Las dos dicen 60/90.

También hubo pistas falsas. Dos resúmenes de buscador aseguraban que la web de Renfe nombra el Alvia y que Media Distancia paga desde 15 minutos. Abrí las páginas y no aparecía ni lo uno ni lo otro. Es otro recordatorio de por qué la regla del proyecto es abrir siempre la fuente.

## El cambio

- `reglas.json`: Alvia pasa a `verificada: true`, con fuente en el PDF y fecha de hoy. **El minuto 60 ahora cuenta** (`inclusivo: true`). Antes, un Alvia que llegaba exactamente 60 minutos tarde no recibía nada por la regla de Renfe; ahora recibe el 50 %.
- `tests/reglas.test.js`: el test que obligaba a que Alvia siguiera sin verificar se sustituye por uno que fija los tramos y la fuente del PDF. Lo escribí antes que el cambio y falló, como tenía que pasar. Media Distancia mantiene su test de «sin verificar».
- `sw.js` a `v12`, para que los móviles recojan el `reglas.json` nuevo sin conexión.
- Probado en el navegador: Alvia, 40 €, 60 minutos justos → **20,00 €**, sin el aviso de «regla interpretada». En la portada, el «(sin confirmar)» de Alvia ha desaparecido y el de Media Distancia sigue. `npm test`: 71/71. `npm run enlaces`: 29/29 vivos.

## Por qué Media Distancia se queda como está

Las Condiciones Generales llaman a ese servicio «Media Distancia Convencional» y lo incluyen entre los de servicio público. La web publica los tramos de «Regional» (25 %, 50 % y 100 % a partir de 30, 45 y 60 minutos), que es casi seguro lo que se aplica, pero ningún texto oficial dice «Media Distancia = Regional». Si no lo fuera, el suelo de 60/90 sería **menos** generoso que lo que la app muestra. Por eso conserva la etiqueta y el aviso de comprobarlo antes de reclamar. Prefiero un aviso honesto a una cifra inventada.

Un riesgo que dejo anotado: la [OCU](https://www.ocu.org/consumo-familia/viajes-vacaciones/noticias/compensaciones-retrasos-trenes) habla de una suspensión temporal de compromisos voluntarios por las limitaciones de velocidad de Adif. No he podido confirmar que siga vigente, y la página de Renfe que consulté hoy sigue publicando los tramos. Si cambia, el suelo del 2.3 sigue en pie.

## Qué viene

Para cerrar Media Distancia haría falta una respuesta real de Renfe a una reclamación de un MD, o una ficha oficial que la ponga junto a «Regional». Mientras tanto, la siguiente mejora candidata es la versión de escritorio a dos columnas que dejó pendiente la revisión de diseño.
