# Fase 1, sesión 7 — Datos públicos españoles y webs (2026-12-04)

**Ángulo:** problemas que dependen de datos públicos o normativa española muy concreta, mirando apps **y webs** (instrucción de Ángel). Regla nueva aplicada: buscar competidores en Google Play y en web **en la misma sesión** antes de dar un hueco de 3 o más.

**Método:** búsquedas web (WebSearch), lectura directa de páginas con un subagente de lectura (OCU, Renfe, prensa) y con el navegador integrado (Google Play, API del INE). Lo que no pude leer lo marco.

## 1. Retrasos de tren: cuánto te deben y cuándo reclamar

**El cambio.** La Ley 9/2025 de Movilidad Sostenible (disposición adicional 31.ª) manda recuperar en Renfe las indemnizaciones de 50 % desde 15 minutos y 100 % desde 30 en Alta Velocidad y Larga Distancia, desde el 1 de enero de 2026 ([Andalucía Informa, nov. 2025](https://andaluciainforma.eldiario.es/?p=19904); [Ara, 13/11/2025](https://en.ara.cat/society/renfe-will-once-again-provide-compensation-for-delays-of-more-than-15-minutes-the-ave-high-speed-train_1_5560819.html)). Pero:
- **Renfe** dice que, mientras no haya desarrollo reglamentario, aplica su política actual: AVE/Avlo/Intercity 50 % desde 60 min y 100 % desde 90; Avant 50 % desde 15 y 100 % desde 30; Regional 25/50/100 % desde 30/45/60 min. Desde el 31/01/2026 no indemniza retrasos por limitaciones temporales de velocidad de Adif. Se reclama desde 24 h después de la llegada y hasta 3 meses después del viaje ([Renfe, compromiso de puntualidad](https://www.renfe.com/es/es/ayuda/compromiso-puntualidad.html), leída hoy).
- **OCU** sostiene que el derecho de 15/30 min es exigible desde el 1 de enero, que Renfe e Iryo suspendieron sus compromisos y que en algunos casos niegan incluso los mínimos del Reglamento (UE) 2021/782 (25 % con 60–119 min, 50 % con 120 o más). Pide **compensaciones automáticas** e iguales en todas las compañías ([OCU, 03/02/2026](https://www.ocu.org/organizacion/prensa/notas-de-prensa/2026/trenes030226); [OCU, 23/02/2026](https://www.ocu.org/organizacion/prensa/notas-de-prensa/2026/transporte230226)).
- En junio de 2026 el real decreto seguía sin publicarse ([Qué!, 19/06/2026](https://www.que.es/2026/06/19/indemnizaciones-renfe-retrasos-15-minutos/), solo visto en el resultado de búsqueda, no abierto). No encontré nada posterior.
- Cada operador tiene su vía y su plazo: Ouigo desde "Mis reservas" en un mes, Iryo con formulario o app ([Xataka](https://www.xataka.com/basics/como-reclamar-dinero-tus-billetes-renfe-ouigo-iryo-hay-retrasos-cancelaciones-cuanto-te-corresponde-cada-caso); [El Debate](https://www.eldebate.com/economia/20241021/te-han-retrasado-cancelado-tren-asi-puedes-reclamar-renfe-ouigo-e-iryo-cns_237650.html)). Las guías de prensa se contradicen entre sí en umbrales.

**Público (fuente independiente, INE).** En septiembre de 2026 viajaron en tren 4,48 millones de personas en larga distancia, 3,71 millones en media distancia y 49,7 millones en cercanías. En lo que va de año, larga distancia cae un 10,4 % y media distancia un 14,7 % ([INE, Estadística de Transporte de Personas, tabla 20239](https://www.ine.es/jaxiT3/Tabla.htm?t=20239), consultada por la API `servicios.ine.es/wstempus/js/ES/DATOS_TABLA/20239`). Son viajes, no personas distintas.

**Competencia.**
- Google Play (España, "indemnización retraso tren"): solo salen las apps de los operadores (Renfe, Iryo), Adif, horarios en tiempo real y vendedores de billetes. **Ninguna app dedicada a calcular o seguir indemnizaciones** (búsqueda leída hoy con el navegador integrado).
- Web: guías de prensa y de OCU, teléfono de OCU (900 055 124) para socios y no socios según su nota. Reclamador.es **no** gestiona reclamaciones ferroviarias según un resultado de búsqueda (no abierto, baja confianza).
- El paso de reclamar en sí es fácil dentro de cada operador. Lo difícil es **saber si te toca, cuánto, con qué norma y antes de qué fecha**, y seguir la reclamación si te la deniegan.

**Idea:** una web/PWA "¿Cuánto me debe el tren?": eliges operador y tipo de tren, pones la hora prevista y la real (o la detecta con datos abiertos en tiempo real, si existen para ese servicio), y te dice cuánto te corresponde según la política del operador **y** según el mínimo europeo, con el plazo y el enlace para reclamar; guarda tus reclamaciones y te avisa antes de que caduquen; si te deniegan, genera el texto citando el Reglamento 2021/782.

**Por qué no puntúa más:** la cantidad en juego por viaje es pequeña o media; el viajero ocasional lo necesita unas pocas veces al año; las reglas cambian (hay que mantener la tabla); y no hay vía de ingreso clara más allá de donaciones. No he comprobado si Renfe publica retrasos de Larga Distancia en tiempo real como dato abierto (pendiente para una posible Fase 2).

## 2. Alertas de subvenciones por perfil

- El Punto de Acceso General ya ofrece **gratis** suscripciones por correo a nuevas ayudas y una app con búsquedas guardadas ([administracion.gob.es, suscripciones](https://administracion.gob.es/pag_Home/ayudas/gestionSuscripciones.html), solo visto en resultados). La BDNS tiene su propia sección de alertas ([guía SNPSAP](https://www.pap.hacienda.gob.es/bdnstrans/estaticos/ayuda/AYUDA%20-%20Sistema%20Nacional%20de%20Publicidad%20de%20Subvenciones%20y%20Ayudas%20P%C3%BAblicas%20v2023.pdf)).
- De pago: [eInforma](https://www.einforma.com/subvenciones-empresas) (buscador gratis, alertas de pago).
- **Hueco 1**: lo básico ya es gratis y oficial.

## 3. Alertas de licitaciones para autónomos y micropymes

- La CNMC recoge que las microempresas casi no acceden a la contratación pública y que algunas pymes pagan servicios de alertas porque la Plataforma de Contratación es poco intuitiva ([CNMC, respuestas a consulta](https://www.cnmc.es/sites/default/files/PYME_Confidencial_9.pdf), solo visto en resultados).
- Pero el catálogo de datos.gob.es ya lista servicios con **alertas gratis**: [La Licitadora](https://datos.gob.es/es/aplicaciones/la-licitadora) (por sector y provincia, sin registro) y [Licitaciones al día](https://datos.gob.es/es/aplicaciones/licitaciones-al-dia) (cuenta gratis con alertas), además de [Licia](https://datos.gob.es/es/aplicaciones/licia-0).
- **Hueco 1.**

## 4. Buzones de notificaciones (DEHú, DEV de la DGT, Seguridad Social)

- La DEHú ya avisa por correo de cada notificación nueva ([AEAT](https://sede.agenciatributaria.gob.es/Sede/ayuda/consultas-informaticas/notificaciones-electronicas-ayuda-tecnica/recibir-avisos-nuevas-notificaciones-comunicaciones-dehu.html)). El riesgo real es suponer que el gestor lo revisa todo ([Declarando](https://declarando.es/blog/notificaciones-de-la-aeat-guia-para-autonomos), visto en resultados).
- Juntar buzones exige certificado digital y acceso a sedes con autenticación: **inviable** para una persona en 3–4 semanas y delicado en seguridad.

## 5. "¿Qué ayudas me corresponden?" para familias

- No hay un buscador estatal único; la guía oficial del Ministerio de Derechos Sociales existe pero se describe como farragosa ([El Debate, 28/05/2026](https://www.eldebate.com/familia/20260528/asi-puedes-pedir-ayudas-benefician-familias-actualizadas-gobierno_422124.html)). Hay portales privados ([ayuda-social.es](https://ayuda-social.es/empresas/)) y guías de Taxdown.
- Mantener reglas de 17 comunidades más ayuntamientos es demasiado para un solo desarrollador; error = recomendación equivocada sobre dinero.

## 6. Descartada sin puntuar: cita previa de extranjería

- Problema enorme y documentado (bots, reventa de citas de 50 a 200 €, esperas de 8–14 semanas en Madrid y Barcelona según prensa) ([Interior](https://www.interior.gob.es/opencms/es/detalle/articulo/La-Policia-Nacional-desarticula-un-grupo-criminal-dedicado-a-la-venta-fraudulenta-de-citas-de-extranjeria-mediante-bots/); [Qué!, 22/04/2026](https://www.que.es/2026/04/22/regularizacion-extranjeros-mercado-negro/)).
- Cualquier app que "consiga" citas automatizando la sede es justo lo que persigue la Policía. **Se descarta por motivos legales y éticos.**

## 7. También mirado: software de facturación de pago

- Holded (29 €/mes el plan autónomo) y Quipu tienen 4,2 en Trustpilot según su propia página o resultados de búsqueda ([guía fiscal](https://guiafiscal.es/comparativas/quipu-opiniones/)). No encontré un patrón de quejas recientes por precio. Sin idea nueva.

## Puntuaciones de la sesión

| Idea | Int. | Frec. | Púb. | Hueco | Viab. | Monet. | Total |
|---|---|---|---|---|---|---|---|
| Retrasos de tren: cuánto te deben y cuándo reclamar | 3 | 3 | 4 | 3 | 4 | 2 | **19** |
| Alertas de licitaciones para autónomos | 3 | 3 | 3 | 1 | 4 | 3 | 17 |
| Alertas de subvenciones por perfil | 3 | 2 | 4 | 1 | 3 | 3 | 16 |
| Buzones de notificaciones unificados | 4 | 2 | 4 | 2 | 1 | 2 | 15 |
| ¿Qué ayudas me corresponden? (familias) | 3 | 1 | 4 | 2 | 2 | 2 | 14 |

**Ninguna llega a 22.** La de trenes es la primera idea en siete sesiones con **hueco 3 comprobado en app y en web el mismo día**, pero pierde en frecuencia y monetización.

## Lo que aprendo para la próxima sesión

1. Los datos públicos sí crean huecos (trenes), pero los problemas de dinero público ya los cubre la propia Administración gratis (subvenciones, licitaciones).
2. Con la rúbrica actual, una herramienta gratuita para consumidores saca 2 en monetización casi siempre; para llegar a 22 necesita 5 en casi todo lo demás. Las ideas con más opciones son las que **un colectivo paga** (asociaciones, comunidades de vecinos, profesionales) o las de uso diario.
3. Propuesta para la sesión 8: **comunidades de vecinos autogestionadas y asociaciones pequeñas** (cuotas, derramas, actas, votaciones), mirando Google Play y webs el mismo día.
