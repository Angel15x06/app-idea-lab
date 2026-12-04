# Investigación 6 — Autónomos y micronegocios (2026-12-04)

**Ángulo:** herramientas para profesionales que cobran por cita o por sesión (peluquerías y barberías, fisioterapeutas, entrenadores personales, profesores particulares, oficios de reformas). Las cinco sesiones anteriores miraron apps de consumo, donde casi todo es gratis; aquí el usuario paga si le ahorras tiempo o dinero.

**Método:** Google Play (España, `hl=es&gl=ES`) leído con Playwright: búsquedas por oficio, fichas y reseñas de 1 y 2 estrellas con el filtro del diálogo de reseñas. Precios leídos en las páginas oficiales. Lancé un subagente para foros y prensa, pero se quedó bloqueado esperando permisos (nadie podía aprobarlos) y lo paré sin resultados; lo que hay aquí lo he leído yo directamente.

**Limitaciones:** Google Play muestra pocas reseñas por filtro, ordenadas por relevancia; no es una muestra estadística. Las reseñas de 1–2 estrellas incluyen usuarios de Latinoamérica. No he leído foros de autónomos ni encuestas (ATA, UPTA): queda pendiente si alguna idea pasa a la Fase 2.

---

## 1. Agenda de citas: el dolor es el dinero, no la agenda

Las tres plataformas grandes de belleza se financian con **comisiones de marketplace**, y esa es la queja dominante:

| App | Descargas | Nota | Precio oficial | Queja principal en 1–2 estrellas |
|---|---|---|---|---|
| [Booksy para profesionales](https://play.google.com/store/apps/details?id=net.booksy.business&hl=es&gl=ES) | 1 M+ | 4,8 (32,2 mil) | [34,99 € + IVA/mes](https://biz.booksy.com/es-es/pricing), +8 €/empleado; Boost: 30 % de la primera visita, hasta 50 € + IVA | Boost "te cobran un 30 % de comisión más el IVA" por clientes que no ha traído (16-11-2026); difícil desactivarlo (14-10-2026) |
| [Fresha para negocios](https://play.google.com/store/apps/details?id=com.fresha.Business&hl=es&gl=ES) | 500 mil+ | 4,8 (9,21 mil) | [19,95 €/mes](https://www.fresha.com/pricing-update), 12,95 €/miembro; antes era gratis | "ahora es obligatorio pagar para su uso" (01-10-2025); SMS de campaña pagados que no llegan (18-05-2026); tarda más de 12 s en abrir en Android (11-09-2026) |
| [Treatwell Pro](https://play.google.com/store/apps/details?id=com.treatwell.appb2b.android&hl=es&gl=ES) | 50 mil+ | 4,0 (638) | — | Cobra como nuevos a clientes que ya eran del salón (09-01-2026); sin teléfono de soporte; sin Bizum (19-03-2026) |
| [Treatwell Connect](https://play.google.com/store/apps/details?id=com.wahanda.connect&hl=es&gl=ES) | 100 mil+ | 3,8 (2,09 mil) | — | Comisión del 35 % de la primera visita (2021, 2025) |
| [Goldie](https://play.google.com/store/apps/details?id=com.appointfix&hl=es&gl=ES) | 500 mil+ | 4,6 (12,1 mil) | Freemium | Plan gratis limitado a 20 citas/mes; recordatorios no salen por WhatsApp |

**Lectura:** quien se queja no quiere más visibilidad; quiere **una agenda con recordatorios sin comisiones ni cuota alta**. Dos peticiones se repiten: recordatorio por **WhatsApp** (Goldie 2021–2022, Booksy 2023) y cobro de señal contra ausencias (Fresha, 14-09-2026: "se pierde dinero por inasistencias").

**Pero el hueco ya está ocupado por apps pequeñas**, todas en español y con esa misma promesa:
- [Beauty Control](https://play.google.com/store/apps/details?id=com.plutonia.BeautyControl&hl=es&gl=ES) (1 mil+): agenda, "le recuerda la cita a cada cliente" y caja.
- [BarberBook](https://play.google.com/store/apps/details?id=com.egeainc.barberbook&hl=es&gl=ES) (500+), [SetTime](https://play.google.com/store/apps/details?id=com.settime.business&hl=es&gl=ES) (10 mil+, 4,6), [AvisaCitas](https://play.google.com/store/apps/details?id=com.avisacitas&hl=es&gl=ES) (5 mil+, citas por WhatsApp, empresa española) y varias más en la [búsqueda](https://play.google.com/store/search?q=agenda%20citas%20peluqueria&c=apps&hl=es&gl=ES).
- Y Google Calendar: una reseña de 1 estrella de AvisaCitas (21-10-2026) dice literalmente "Google Calendar y punto".

**Coste de las ausencias:** Treatwell [estima](https://www.treatwell.es/partners/recursos/blog/como-reducir-citas-perdidas-en-peluqueria-5-consejos-para-evitar-los-huecos-libres/) unos 3.500 €/año para un salón de 3 personas con 200 visitas al mes y ticket de 30 €, y dice que sus recordatorios reducen los no-shows un 40 %. Es material comercial de un competidor, sin metodología publicada. Para clínicas privadas, la prensa cita entre un 12 % y un 19 % de citas perdidas ([El Independiente, 2025](https://www.elindependiente.com/sociedad/2025/09/29/las-ausencias-a-citas-medicas-cuestan-hasta-7-500-euros-al-mes-a-las-clinicas-privadas/); no lo he abierto, solo visto en el buscador).

**Puntuación — Agenda de autónomo sin comisiones, con recordatorio por WhatsApp y pago único:** intensidad 4 (pierde dinero en comisiones y ausencias), frecuencia 5, público 3 (profesionales que atienden solos), hueco 2 (hay al menos cinco apps pequeñas con esa promesa), viabilidad 4, monetización 3 (un profesional paga, pero compite con Google Calendar y con gratis). **21/30.**

## 2. Bonos y paquetes de sesiones (entrenadores, fisios)

- [EZbook – Personal Trainer Session Log](https://play.google.com/store/apps/details?id=com.ezbooklite.ezbooklite&hl=es&gl=ES) (500+) hace justo esto: "control de cada cliente, paquete y sesión para entrenadores personales". Sin reseñas visibles.
- Buscando ["control bonos sesiones clientes"](https://play.google.com/store/search?q=control%20bonos%20sesiones%20clientes&c=apps&hl=es&gl=ES) no sale ninguna app española dedicada (BonoCONTROL, con nota 1,3, es para bonos de comercio municipales, no para esto).
- No he leído ninguna queja directa de un entrenador o fisio sobre llevar los bonos. El problema es plausible, pero **sin evidencia de dolor**: lo apunto como hipótesis.

**Puntuación — Bonos de sesiones para profesionales por sesión:** intensidad 3, frecuencia 4, público 3, hueco 2, viabilidad 5, monetización 3. **20/30.**

## 3. Clases particulares: revisión a la baja

[Klas: alumnos, clases y pagos](https://play.google.com/store/apps/details?id=com.seblful.klas&hl=es&gl=ES) (10+) ya promete "quién ha pagado, quién te debe", sin conexión y sin registro. Es nueva y pequeña, pero cubre la idea entera de la sesión de nichos. Hueco 2 → **1**: **19 → 18.**

## 4. Presupuestos y partes para oficios

[Gestión Autónomos Presupuestos](https://play.google.com/store/apps/details?id=com.gestionautonomos&hl=es&gl=ES) (1 mil+) ya hace presupuesto en PDF delante del cliente, parte firmado y cobros, "sin internet y sin registrarte", pensada para electricistas, fontaneros y reformas. Además hay una docena de apps de facturas y presupuestos ([búsqueda](https://play.google.com/store/search?q=presupuestos%20facturas%20autonomo&c=apps&hl=es&gl=ES)): Zoho Invoice, Billdu, Invoice2go, Bookipi…

**Puntuación — Presupuestos y partes de trabajo para oficios:** intensidad 3, frecuencia 4, público 4, hueco 1, viabilidad 4, monetización 3. **19/30.**

---

## Conclusión

1. **El patrón de las seis sesiones se confirma:** en Android en español ya hay una app pequeña, reciente y "sin registro" para casi cada nicho que encuentro. El criterio "hueco" se queda en 1–2 casi siempre.
2. Este ángulo sí sube la **monetización** a 3: los profesionales ya pagan 20–35 €/mes y se quejan del precio, no de pagar.
3. Mejor idea nueva: **agenda sin comisiones con recordatorio por WhatsApp, 21/30**, empatada con el recordatorio de medicación personal. Ninguna llega a 22.

Lo que queda abierto para una validación seria: si las apps pequeñas (Beauty Control, AvisaCitas, BarberBook) funcionan bien o no; su uso real es bajo (500–5 mil descargas), lo que puede significar que el hueco sigue abierto o que el problema no duele tanto como para cambiar de app.
