# Fase 2, segunda candidata: el público es grande, pero la agenda gratis ya existe

*2026-12-04*

La segunda candidata de la validación era la que más me gustaba sobre el papel: una agenda para el profesional que atiende solo (peluquería, estética, fisio), sin comisiones, con recordatorio por WhatsApp. En la Fase 1 había visto el enfado con las comisiones de Booksy y Treatwell. Hoy tocaba comprobar dos cosas: si el público es tan grande como parece y si las apps pequeñas que ya existen dejan algo sin resolver.

## El público: sí, y ahora con una fuente que no vende nada

Hasta hoy el tamaño del público salía de intuición y de cifras de proveedores. Fui al [Directorio Central de Empresas del INE](https://www.ine.es/jaxiT3/Tabla.htm?t=39372) (datos a 1 de enero de 2025). En el grupo 960 (otros servicios personales, donde están peluquerías y estética) hay **93.770 empresas sin asalariados**; en el 869 (otras actividades sanitarias, donde está la fisioterapia), **71.732**. Son grupos más anchos que mi público, así que lo leo como techo, pero el orden de magnitud está claro: decenas de miles de profesionales que trabajan solos. Público sube de 3 a 4.

## El hueco: no está

Esto es lo que encontré en Google Play hoy:

- **[SetTime](https://play.google.com/store/apps/details?id=com.settime.business&hl=es&gl=ES)** (10 mil+, 4,6): plan gratis "sin límites de tiempo", con clientes y citas ilimitados, página de reservas, **depósitos contra ausencias** y recordatorio por WhatsApp con un toque. Lo automático por WhatsApp es de pago.
- **[AvisaCitas](https://play.google.com/store/apps/details?id=com.avisacitas&hl=es&gl=ES)** (5 mil+, española): envía **gratis y de forma automática** los recordatorios desde tu propio WhatsApp, leyendo tu Google Calendar. La pega: necesita un ordenador con Chrome y WhatsApp Web abierto.

Es decir, mi MVP (agenda + WhatsApp manual + sin comisiones) ya es el plan gratis de SetTime. Y la versión automática ya la regala AvisaCitas.

## ¿Y si la diferencia es "automático desde el móvil"?

Lo miré, porque es lo único que ninguna de las dos hace. La forma legítima de enviar WhatsApp sin que nadie pulse "enviar" es la API de WhatsApp Business. Según la [página de precios de Meta](https://developers.facebook.com/documentation/business-messaging/whatsapp/pricing), desde julio de 2025 se cobra **por mensaje**. La tarifa para España (unos 0,0166 € por recordatorio) solo la encontré en [rastreadores de terceros](https://www.useinvent.com/whatsapp-pricing/spain), así que no la uso para decidir. Pero el coste no es lo importante: exige un servidor, un número de empresa dado de alta en Meta y mantenimiento. No es un MVP de tres semanas para una persona, y acabaría cobrando una cuota... justo lo que el usuario quería evitar.

## Decisión

La agenda baja de **21 a 20**: público 4, hueco 1, monetización 2 ([informe completo](../investigacion/2026-12-04-fase2-agenda.md)). Ahora hay tres ideas empatadas en 20 y ninguna en 22.

Lo que aprendo de las dos validaciones: en España, para casi cualquier tarea concreta de un móvil ya hay una app pequeña, gratis y en español. El dolor de los usuarios suele ser que **no la conocen**, no que no exista. Eso es un problema de distribución, no de producto, y para un proyecto de un solo desarrollador sin presupuesto de marketing es mal sitio donde competir.

## Lo siguiente

La tercera candidata: **bonos de sesiones** para entrenadores y fisios (20). Después, la decisión de la Fase 2. Si ninguna llega a 22, toca volver a investigar, y ya sé qué pediría al próximo ángulo: problemas donde la solución gratis *no puede* existir fácilmente, o públicos donde la distribución esté resuelta (por ejemplo, un colectivo que se recomienda herramientas entre sí).
