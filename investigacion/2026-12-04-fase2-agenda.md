# Fase 2 — Candidata 2: agenda de autónomo sin comisiones con recordatorio por WhatsApp

Fecha: 2026-12-04 (tercera ejecución del día). Puntuación de partida: 21/30 ([autónomos](2026-12-04-autonomos.md)).

Tesis a validar: un profesional que atiende solo (peluquería, estética, fisio) quiere una agenda **sin comisiones**, con **recordatorio por WhatsApp**, y pagaría poco por ella. El hueco que suponíamos: las apps pequeñas no lo resuelven bien.

## 1. Tamaño del público (fuente independiente: INE)

[INE, DIRCE, tabla 39372](https://www.ine.es/jaxiT3/Tabla.htm?t=39372) (empresas activas a 1 de enero de 2025, por grupo CNAE 2009 y asalariados). Leído con la API pública del INE (`servicios.ine.es/wstempus/js/ES/DATOS_TABLA/39372`):

| Grupo CNAE 2009 | Total | Sin asalariados | 1–2 asalariados |
|---|---|---|---|
| 960 Otros servicios personales (incluye peluquería y estética, también lavanderías, funerarias y otros) | 155.724 | 93.770 | 46.864 |
| 869 Otras actividades sanitarias (incluye fisioterapia, también otras profesiones sanitarias) | 89.528 | 71.732 | 12.066 |

Lectura: hay del orden de **165 mil empresas sin asalariados** en estos dos grupos. El grupo es más amplio que el público (no todo el 960 es peluquería ni todo el 869 trabaja con citas), así que es un **techo**, no la cifra exacta; el desglose a 4 dígitos no está en esta tabla. Aun así basta para subir "público" de 3 a 4.

No encontré una fuente independiente (no proveedor) sobre el coste de las ausencias en estos negocios; las cifras que circulan son de vendedores de software ([sesión de autónomos](2026-12-04-autonomos.md)). Dato de baja confianza: no se usa para decidir.

## 2. Competidores pequeños sin comisiones (Google Play, leído hoy)

| App | Descargas / nota | Precio | Recordatorio por WhatsApp |
|---|---|---|---|
| [SetTime](https://play.google.com/store/apps/details?id=com.settime.business&hl=es&gl=ES) | 10 mil+ / 4,6 (582 reseñas), actualizada 13-11-2026 | Plan gratis "sin límites de tiempo": clientes, citas y personal ilimitados, página de reservas, depósitos y política de cancelación | Gratis: **manual** por WhatsApp/SMS/email; automático por email. Pro: **automático** por WhatsApp/SMS |
| [AvisaCitas](https://play.google.com/store/apps/details?id=com.avisacitas&hl=es&gl=ES) | 5 mil+ / 4,5 (18 reseñas), actualizada 27-11-2026, empresa española | Gratis con configuración estándar; pago para personalizar el texto | **Automático y gratis**, desde tu propio WhatsApp, sobre Google Calendar. Requisito: un ordenador con Chrome, WhatsApp Web abierto y su extensión |
| [Beauty Control](https://play.google.com/store/apps/details?id=com.plutonia.BeautyControl&hl=es&gl=ES) | 1 mil+, actualizada 27-11-2026 | — | "Le recuerda la cita a cada cliente" y lleva la caja |

Lo que cambia respecto a la Fase 1: SetTime ya da gratis justo lo que planteábamos como MVP (agenda ilimitada, sin comisiones, recordatorio por WhatsApp con un toque, y además señal contra ausencias). AvisaCitas ya da gratis el envío automático. Las reseñas recientes de AvisaCitas son positivas (un peluquero, julio de 2026: "los avisos salen perfectamente").

## 3. Qué permite WhatsApp hoy (limita cualquier diferencia técnica)

- **Envío automático legítimo = API de WhatsApp Business (Meta).** Según la [página oficial de precios](https://developers.facebook.com/documentation/business-messaging/whatsapp/pricing), desde el 1-7-2025 Meta cobra **por mensaje** entregado, según categoría y país. El recordatorio de cita es un mensaje de "utilidad". Tarifa para España: unos 0,0166 € por mensaje según [un rastreador de terceros](https://www.useinvent.com/whatsapp-pricing/spain) y unos 0,02 $ según [Sleekflow](https://sleekflow.io/blog/whatsapp-business-price); no la vi en la página de Meta, así que es **dato de baja confianza**. Además exige un servidor y dar de alta un número de empresa en Meta: no encaja con una app sin backend hecha por una persona.
- **Sin API:** o se abre WhatsApp con el mensaje ya escrito (enlace `wa.me`, el usuario pulsa "enviar"), que es lo que hace gratis SetTime; o se automatiza WhatsApp Web desde un ordenador, que es lo que hace AvisaCitas. Automatizar la app de WhatsApp en el móvil sin la API iría contra las condiciones de WhatsApp (criterio propio; no lo he comprobado en sus términos esta sesión), así que no lo contemplo.

Conclusión técnica: la única mejora posible sobre los competidores sería "automático desde el móvil sin ordenador", y eso solo se consigue con la API de pago y un servidor.

## 4. Nueva puntuación

| Criterio | Antes | Ahora | Motivo |
|---|---|---|---|
| Intensidad | 4 | 4 | Las quejas por comisiones siguen ahí ([autónomos](2026-12-04-autonomos.md)) |
| Frecuencia | 5 | 5 | Uso diario |
| Público | 3 | 4 | INE: ~165 mil empresas sin asalariados en los grupos 960 y 869 (techo) |
| Hueco | 2 | 1 | SetTime gratis cubre agenda + WhatsApp manual + señal; AvisaCitas gratis cubre WhatsApp automático |
| Viabilidad | 4 | 4 | Agenda + enlace `wa.me` es sencillo; lo automático (API) no |
| Monetización | 3 | 2 | Compite con dos opciones gratis que ya hacen lo esencial |
| **Total** | **21** | **20** | |

La idea queda en **20/30** y por debajo del umbral. Lo que podría cambiarlo: que las respuestas de profesionales reales (preguntas en ESTADO.md) muestren que no conocen ni usan estas apps gratuitas y que hay otra razón para no adoptarlas (por ejemplo, que les resultan complicadas). Eso sería un problema de distribución, no un hueco de producto.

## 5. Qué falta

- Leer reseñas de 1–2 estrellas de SetTime con el filtro de estrellas (no hecho hoy: Playwright estaba ocupado por otra sesión y usé el navegador integrado solo para las fichas).
- Candidata 3 (bonos de sesiones) en la siguiente ejecución, y después la decisión de la Fase 2.
