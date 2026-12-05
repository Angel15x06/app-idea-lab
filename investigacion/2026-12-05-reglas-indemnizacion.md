# Reglas de indemnización por retraso de tren y competidores (Fase 3)

**Fecha:** 2026-12-05. **Método:** un subagente con búsqueda web y lectura de páginas. Después abrí yo mismo con el navegador integrado las tres fuentes clave: Renfe, el BOE y TrainRadar. Además, comprobé Google Play.
**Marcas:** **[V]** = la abrí y la verifiqué yo. **[A]** = la abrió el subagente. **[B]** = solo aparece en un resultado de búsqueda o en prensa (confianza baja).

## 1. Reglamento (UE) 2021/782, el mínimo europeo [A]
[EUR-Lex, CELEX 32021R0782](https://eur-lex.europa.eu/legal-content/ES/TXT/?uri=CELEX:32021R0782)
- **Art. 19.1:** 25 % del precio con 60 a 119 minutos de retraso y 50 % desde 120 minutos.
- **Art. 19.3:** se calcula sobre el precio que se pagó de verdad. En un billete de ida y vuelta cuenta el trayecto afectado y, si no figura, la mitad del billete.
- **Art. 19.7:** se paga en un mes. **Art. 19.8:** el operador puede no pagar indemnizaciones de 4 € o menos.
- **Art. 19.10:** no se indemnizan las circunstancias extraordinarias ajenas a la explotación, la culpa del viajero ni los actos de terceros. **Los fallos del administrador de infraestructuras (Adif) y la huelga del personal propio sí se indemnizan.**
- **Art. 28.2:** la reclamación se presenta en 3 meses y el operador responde en 1 mes.
- No sé qué exenciones ha notificado España (art. 2.6). La [página del Gobierno](https://administracion.gob.es/tu-espacio-europeo/derechos-obligaciones/ciudadanos/viajes/pasajeros/tren) no cita exenciones generales.

## 2. Ley 9/2025, DA 31.ª [V]
[BOE-A-2025-24545](https://www.boe.es/buscar/act.php?id=BOE-A-2025-24545). La leí directamente en el BOE: garantiza «nuevamente las indemnizaciones por 15 y 30 minutos de retraso, del 50 % y el 100 %» en alta velocidad y larga distancia, con efectos desde el 1 de enero de 2026.
- **No hay desarrollo reglamentario en el BOE** [A]. La versión consolidada solo recoge el RDL 7/2026, que modifica el art. 26.
- **Renfe no la aplica** [V]: en su página dice que la DA 31.ª está «pendiente de desarrollo reglamentario» y que sigue aplicando su política actual.
- **Consecuencia para la app:** se guarda como regla `en_disputa`. La app la muestra («lo que dice la ley»), pero no la marca como «la que te conviene».

## 3. Renfe, compromiso de puntualidad [V]
[renfe.com](https://www.renfe.com/es/es/ayuda/compromiso-puntualidad.html), leída el 2026-12-05.

| Producto | Tramos |
|---|---|
| AVE, Avlo, AVE Euromed, Intercity | **igual o superior a** 60 min: 50 %; **superior a** 90 min: 100 % |
| AVE España–Francia, tramo español | igual que el anterior |
| Avant | más de 15 min: 50 %; más de 30 min: 100 % |
| Regional | más de 30 min: 25 %; más de 45 min: 50 %; más de 60 min: 100 % |
| Combinaciones (Avant + Avant, Avant + Regional, Regional + Regional) | más de 30 min: 50 %; más de 60 min: 100 % |
| «Resto de enlaces» | más de 60 min: 50 %; más de 90 min: 100 % |

- **Ojo con los umbrales:** unos dicen «igual o superior» y otros «superior». La tabla de reglas necesita guardar si cada umbral es inclusivo.
- **Alvia y Media Distancia** no aparecen con su nombre. En el MVP los trato como «Resto» (60/90) y «Regional», con confianza media, y la app lo dirá.
- **Plazo:** desde 24 h después de la llegada hasta 3 meses desde el viaje. **Canal:** «Solicita indemnización» en renfe.com, en puntos de venta o en la agencia donde se compró el billete.
- **Exclusión discutible:** en los billetes comprados desde el 31-01-2026, Renfe no indemniza los retrasos causados por limitaciones temporales de velocidad de Adif. Choca con el art. 19.10 del reglamento europeo, según el cual los actos del administrador de infraestructuras no eximen. TrainRadar también dice que las organizaciones de consumidores lo discuten [V].

## 4. Iryo y Ouigo (confianza baja) [B]
- **Iryo:** su página devolvió el error 403. Según las respuestas de Iryo publicadas en OCU y en prensa: 50 % con más de 60 min, 100 % con más de 90 min, reclamación desde 48 h después del viaje por formulario web y plazo de unos 3 meses. Tampoco indemniza las limitaciones de velocidad de Adif desde el 31-01-2026.
- **Ouigo:** según el resultado de búsqueda de sus propias preguntas frecuentes: con más de 30 min, un vale del 50 %; con más de 60 min, un 50 % reembolsable; con más de 90 min, el 100 %. Se gestiona en «Mis reservas». No he confirmado el plazo.
- **Antes de la Tarea 1 del PLAN** hay que abrir sus condiciones con Playwright. Si no cargan, las filas de Iryo y Ouigo se marcan como «sin verificar» y la app lo mostrará.

## 5. Si el operador deniega la reclamación [A]
- **DGTT (Ministerio de Transportes)** es el organismo nacional de aplicación del reglamento europeo. Se puede acudir a ella tras un mes sin respuesta o si no estás de acuerdo con la respuesta ([CEC](https://portal-cec.consumo.gob.es/es/informacion-general/viajes/transporte-ferroviario/reclamaciones)). No encontré una URL para presentar la reclamación.
- **Juntas Arbitrales del Transporte:** son autonómicas y gratuitas; OCU [B] indica un límite de 15.000 €. **Otras vías:** consumo y la hoja de reclamaciones.

## 6. Competidores (revisión del 5 de diciembre)
| Nombre | Qué hace | Precio | Verificado |
|---|---|---|---|
| [TrainRadar](https://mytrainradar.com/indemnizacion-retrasos-renfe/) (Metranos Ltd) | Retrasos de Renfe en directo con datos abiertos y guía de indemnización con la tabla de Renfe frente a la UE. Su app Android «Mis viajes» guarda tus trayectos con el retraso y **prepara un resumen para reclamar a Renfe** (CSV o imagen). Solo Renfe; para Iryo y Ouigo remite a sus webs. | Gratis; Pro 1,99 €/año | **[V]** |
| [Raíltrack](https://play.google.com/store/apps/details?id=es.railtrack.app&hl=es&gl=ES) | Mapa de trenes en directo. Su última versión añade «Viajar con puntualidad», sin más detalle. | Gratis con Plus opcional | [V] ficha de Google Play |
| [trafico.live](https://trafico.live/trenes/reclamaciones) | Guía y calculadora orientativa **solo con las reglas UE** (25/50 %). No tramita. | — | [A] |
| [Managora](https://managora.net/en/guias/reclamar-a-renfe-por-retraso-o-cancelacion-de-tren) | Gestoría que tramita la reclamación y la arbitral. | Desde 99 € | [A] |
| Aferioja | Guía para reclamar a Renfe. | ? | [B] |

Google Play (España, «indemnización retraso tren», 05-12-2026) [V]: siguen saliendo solo las apps de operadores, horarios y venta de billetes. Ninguna app se dedica a calcular y hacer seguimiento de reclamaciones de varios operadores.

## Conclusión
- **El hueco es menor de lo que puntué en la sesión 7.** TrainRadar ya explica la regla de Renfe y su versión Pro guarda viajes para reclamar. **Revisión: hueco 3 → 2, total 19 → 18.**
- **Lo que nadie hace junto, y la app sí:** (1) **varios operadores** (Renfe por producto, Iryo y Ouigo), con la regla del operador, el mínimo UE y la ley, en euros; (2) **seguimiento del plazo** de cada reclamación; (3) **texto listo para copiar** que, si el retraso se debe a Adif, cita el art. 19.10 frente a la exclusión de Renfe e Iryo. Esto último es lo que más valor añade: es una disputa real de 2026 y ningún competidor da el texto.
- La app es gratis, funciona en el navegador (también en iPhone) y no necesita cuenta. Frente a Managora (99 €) cubre el caso «lo hago yo mismo».
