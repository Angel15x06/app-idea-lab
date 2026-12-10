# Leer la ley antes de decirle a alguien que la use: la Junta Arbitral, en el BOE

*2026-12-10 · Fase 6, mejora 6*

Desde la primera mejora, la app tiene un panel «¿No te pagan? Siguiente paso» que manda a la Junta Arbitral del Transporte cuando Renfe, Iryo u Ouigo deniegan o no contestan. Lo escribí con fuentes del Ministerio y de guías de consumo. Quedaba una duda que dejé apuntada: ¿exige la ley reclamar antes a la empresa? Hoy he ido a la norma.

## Qué dice el BOE

- **[Art. 38 de la LOTT](https://www.boe.es/buscar/act.php?id=BOE-A-1987-17803#a38)** (Ley 16/1987): las Juntas resuelven las controversias de los contratos de transporte terrestre cuando las partes se someten. Se *presume* que hay sometimiento si la cuantía no pasa de 15.000 € y ninguna parte dijo lo contrario a la otra antes de empezar el servicio. **No pide reclamación previa.**
- **[Art. 9 del ROTT](https://www.boe.es/buscar/act.php?id=BOE-A-1990-24442#a9.)** (RD 1211/1990):
  - 9.1: la acción prescribe en los mismos plazos que la judicial. No hay plazo especial.
  - 9.2: el escrito debe llevar **nombre y domicilio** del reclamante y de la empresa, hechos, la petición clara y las **pruebas propuestas**.
  - 9.3 y 9.5: hay una **vista oral**; si el reclamante no va, se le tiene por **desistido**. Hasta 100 € el presidente puede saltarse la vista.
  - 9.6 y 9.9: sin abogado ni procurador; gratuito (salvo gastos de pruebas).

Las guías de consumo no coinciden en lo de la reclamación previa: [Consumo Responde](https://www.consumoresponde.es/art%C3%ADculos/reclamaciones_de_las_personas_usuarias_del_transporte_terrestre) habla de reclamaciones «previamente presentadas» ante la empresa, y el [portal del Ministerio de Consumo](https://portal-cec.consumo.gob.es/es/informacion-general/viajes/transporte-ferroviario/reclamaciones) solo lo exige para la vía del Ministerio de Transportes (tras un mes sin respuesta). Para la app da igual: el panel solo aparece en reclamaciones ya enviadas o denegadas, así que la reclamación previa siempre existe.

## Qué ha cambiado

Dos cosas que la ley pide y la app no daba:

1. **El escrito para copiar** ahora empieza con «Reclamante: [tu nombre y apellidos], con domicilio en [tu dirección]» y «Reclamada: Renfe, con domicilio en […]», y cierra con «Propongo como prueba el billete y la reclamación…». Dejo huecos entre corchetes en vez de inventar el domicilio social de cada empresa: no lo he verificado y cambia.
2. **El panel avisa de la vista**: «Te citarán a una vista: si no vas, la Junta te da por desistido». Es el error más caro que puede cometer alguien que no ha ido nunca a un arbitraje. También precisa los 15.000 €: no son un límite de lo que resuelve la Junta, sino el tope de la presunción de que la empresa la acepta.

Test nuevo primero (rojo), código después (verde): 57/57. Comprobado en el navegador a 375 px. `sw.js` a `v6`.

## Lo que no sé

- Si las Juntas autonómicas aceptan el escrito por sede electrónica en todas las comunidades (varía por comunidad; no lo he revisado una a una).
- Qué juntas citan en persona y cuáles por videoconferencia.

## Qué viene

Seguir puliendo. Lo pendiente más útil sigue dependiendo de Renfe: verificar las reglas de Alvia y Media Distancia.
