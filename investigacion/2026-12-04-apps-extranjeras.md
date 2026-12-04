# Fase 1, sesión 9 — Apps con éxito fuera: ¿falta su equivalente en España?

Fecha: 2026-12-04 (séptima ejecución del día). Ángulo propuesto en la [sesión 8](2026-12-04-comunidades-asociaciones.md): partir de tipos de herramienta que funcionan en inglés y comprobar si en España falta una versión en español o adaptada a las normas españolas. Regla aplicada: Google Play España **y** web antes de dar hueco 3 o más.

Leído directamente por mí (navegador integrado): búsquedas y fichas de Google Play España, la portada de LuzFija.es y la nota de prensa del INE sobre divorcios de 2025. El resto viene de resultados de búsqueda web; lo indico en cada caso.

## 1. Punto de partida: qué funciona fuera

Las listas de Product Hunt e Indie Hackers dan pocos datos verificables de apps de consumo en 2026: el caso más concreto es un *habit tracker* de un desarrollador solo que llega a ~840 $/mes ([Indie Hackers](https://www.indiehackers.com/post/from-0-to-1k-mrr-in-8-months-bootstrapping-habit-pixel-as-a-solo-dev-53d8687d15), cifra declarada por el autor). Los productos destacados de Product Hunt en 2026 son sobre todo de IA (dictado, CRM, búsqueda de fotos) ([abril 2026](https://www.producthunt.com/leaderboard/monthly/2026/4)), poco aptos para un solo desarrollador en 3–4 semanas.

Por eso elegí cinco **categorías** conocidas en EE. UU. y Reino Unido, con necesidad clara y que dependen de reglas locales, y comprobé si existen en España:

| Categoría (referente fuera) | Versión española |
|---|---|
| Coparentalidad tras la separación (OurFamilyWizard, TalkingParents) | ¿Existe? |
| Guardar tickets y avisar del fin de la garantía (Warranty Keeper) | ¿Existe? |
| Alertas de retirada de alimentos por alérgeno (avisos de la FSA británica) | ¿Existe? |
| Elegir tarifa de luz con el consumo real del contador (comparadores con datos del contador inteligente) | ¿Existe? |
| Inventario con fotos al entrar y salir del piso alquilado (apps de *move-in checklist*) | ¿Existe? |

## 2. Resultado por categoría

### 2.1 Coparentalidad (calendario, gastos y mensajes entre padres separados)
- **Público (fuente oficial, leída por mí):** en 2025 hubo 80.785 divorcios; el 41,6 % tenía solo hijos menores y el 7,4 % menores y mayores dependientes; la custodia compartida se dio en el 50,8 % de los divorcios con hijos ([INE, ENSD 2025](https://ine.es/dyngs/Prensa/ENSD2025.htm)). Estimación mía: unas 40.000 rupturas matrimoniales al año con hijos menores, más las de parejas no casadas que el INE no recoge aquí; el público acumulado es de cientos de miles de familias (estimación, sin fuente directa).
- **Competencia en Google Play España (leída por mí):** NIDDO (4,0★), Co-Parenting: Custodia y Plan, Our Days (3,1★), Coparentalys (1,1★), 2houses (2,6★), DuoWeek, Coparent App. Fuera de Play: **UNAF Parentâlis**, gratis y subvencionada por el Ministerio de Derechos Sociales ([eldiario.es](https://www.eldiario.es/1_811afe), resultado de búsqueda), **2BePart** (Alicante) y **OurFamilyWizard en español** ([nota de prensa](https://www.prnewswire.com/news-releases/ourfamilywizard-now-en-espanol-300319306.html)).
- **Lectura:** hay muchas opciones en español, varias con notas bajas. No encontré ninguna herramienta reconocida por juzgados españoles (en EE. UU. los jueces ordenan usar OurFamilyWizard). Hueco 2: el mercado existe pero está fragmentado y con calidad irregular.
- **Viabilidad 3:** dos usuarios que comparten datos exigen servidor, cuentas y cuidado con datos sensibles (conflictos familiares).

### 2.2 Tickets y garantías
- La garantía legal de bienes en España es de 3 años (dato conocido; no lo he verificado hoy en el BOE, no afecta a la nota).
- **tiketi**, app española y gratuita, ya guarda tickets y avisa del plazo de devolución y garantía ([El Referente](https://elreferente.es/tecnologicos/nace-tiketi-una-app-para-la-gestion-de-gastos), resultado de búsqueda); además hay varias apps en inglés (Warranty Tracker, ReceiptSafe). Uso poco frecuente y sin vía de pago clara. **Hueco 1.**

### 2.3 Alertas alimentarias según tus alérgenos
- La AESAN publica las alertas en su web, con una sección de alérgenos ([AESAN](https://www.aesan.gob.es/alertas)); no encontré app oficial.
- **Pero la idea ya está hecha:** "Trazas - alertas alimentarias" (Zylaris Software S.L.) lee las alertas de la AESAN, filtra por los 14 alérgenos y manda avisos al móvil, sin anuncios; actualizada el 2 de diciembre de 2026 ([Google Play](https://play.google.com/store/apps/details?id=com.zylaris.traza&hl=es&gl=ES), leída por mí). También aparecen "Alertas alimentarias" y "Alerta Alergenos" (imrevante). **Hueco 1.**

### 2.4 Elegir tarifa de luz con el consumo real (Datadis)
- Datadis da gratis la curva horaria del contador y se puede exportar en CSV ([tarifaluzhora.es](https://tarifaluzhora.es/noticias/consumo-horario-2026-luz-casa-consultar-gratis), resultado de búsqueda). El simulador de la CNMC acepta ese CSV, pero solo para el PVPC ([CNMC](https://www.cnmc.es/sites/default/files/editor_contenidos/Energia/Guias/201702_Guia%20Informativa%20Consumidores%20Electricidad.pdf), resultado de búsqueda).
- En Google Play España solo vi apps del precio horario del PVPC (Ahorra en Luz, WattLuz, TarifaLuzHora…), ninguna que cruce tu curva con las ofertas (búsqueda leída por mí).
- **Pero en web ya existe:** **LuzFija.es** compara mercado libre, PVPC y autoconsumo, "sin anuncios, registro ni comisiones", con botones "Importar CSV" e "Importar de Datadis" (portada leída por mí; código abierto en [GitHub](https://github.com/almax-es/luzfija.es)). También Simulador Factura Luz y ComparacionElectricidad.com aceptan ficheros horarios (resultado de búsqueda). **Hueco 1.**

### 2.5 Inventario con fotos al entrar y salir del piso alquilado
- **Público (INE vía prensa):** el 16,7 % de los hogares vivía en alquiler a precio de mercado en 2025 ([Forbes citando la ECV del INE](https://forbes.es/?p=869421), resultado de búsqueda; nota del INE: [ECV 2025](https://ine.es/dyngs/Prensa/ECV2025.pdf), no abierta).
- **Problema:** OCU recomienda hacer inventario y fotos con fecha al entrar, porque los contratos suelen decir "en perfecto estado" y luego se discuten los daños ([OCU](https://www.ocu.org/vivienda-y-energia/comprar-vender-alquilar/noticias/errores-alquiler-vivienda), resultado de búsqueda). La devolución de la fianza se describe en prensa como uno de los conflictos más habituales ([¡Hola!](https://www.hola.com/al-dia/20260325891701/plazo-legal-devolucion-fianza-alquiler-casero-inquilino/), divulgación, no estudio). No encontré ningún estudio con el porcentaje de fianzas no devueltas.
- **Competencia:** en Google Play España no hay una app dedicada (búsqueda leída por mí: solo inventarios de stock y gestores de alquileres para caseros). En web hay servicios de fotos certificadas como TrueScreen ([artículo](https://truescreen.io/es/analisis/acta-entrega-vivienda-alquilada-danos-fianza/)), de pago y genéricos. **Hueco 3.**
- **Límite:** se usa al entrar y al salir (una vez cada pocos años) y la gente no suele pagar por algo que usa tan poco. Unas fotos con fecha en una app no tienen el valor de prueba de un servicio certificado.

## 3. Puntuación

| Idea | Int. | Frec. | Púb. | Hueco | Viab. | Monet. | Total |
|---|---|---|---|---|---|---|---|
| Coparentalidad: calendario, gastos y mensajes | 4 | 4 | 3 | 2 | 3 | 3 | **19** |
| Inventario con fotos para recuperar la fianza | 4 | 1 | 4 | 3 | 4 | 2 | **18** |
| Alertas alimentarias por alérgeno | 3 | 3 | 3 | 1 | 5 | 1 | **16** |
| Tickets y garantías | 2 | 2 | 4 | 1 | 4 | 2 | **15** |
| Tarifa de luz con la curva de Datadis | 3 | 1 | 4 | 1 | 3 | 2 | **14** |

Monetización 3 en coparentalidad porque fuera la gente paga suscripción (OurFamilyWizard) y aquí hay modelos freemium (NIDDO); 1 en alertas porque la alternativa es gratis y sin anuncios.

## 4. Conclusiones

1. Ninguna llega a 22. La mejor del día (coparentalidad, 19) empata con retrasos de tren.
2. El método "copiar lo que funciona fuera" falla por el mismo motivo que los anteriores: **las categorías conocidas ya tienen su copia española**, a veces de hace días (Trazas, 2-12-2026) y a veces gratis y de código abierto (LuzFija.es).
3. El único hueco 3 del día (inventario del alquiler) es de uso muy poco frecuente.
4. Propuesta para la sesión 10: **obligaciones nuevas para pequeños empleadores** (por ejemplo, el registro de jornada digital, si se confirma su aprobación y plazos en el BOE). La obligación legal crea frecuencia diaria y disposición a pagar, y no se ha mirado aún (las sesiones previas cubrieron Verifactu, aplazado a 2028, y turnos para trabajadores).
