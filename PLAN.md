# «¿Cuánto me debe el tren?» — Plan de implementación (MVP)

> **Para agentes:** sub-skill recomendada: superpowers:executing-plans (modo nativo, una tarea o bloque por ejecución). Los pasos usan casillas `- [ ]`.

**Objetivo:** PWA que calcula cuánto te deben por un retraso de tren en España, con plazo, canal, texto de reclamación y lista guardada.

**Arquitectura:** lógica pura en módulos ES (`src/*.js`, sin DOM) que reciben las reglas de `reglas.json`; una capa fina de interfaz (`app.js`) conecta formulario, resultados y lista. Todo estático en GitHub Pages; datos del usuario en `localStorage`.

**Stack:** HTML + CSS + JavaScript (módulos ES), sin framework ni build. Tests: `node --test` (Node ≥ 20), sin dependencias. E2E manual/Playwright al final.

**Spec:** [SPEC.md](SPEC.md). Reglas verificadas: [investigacion/2026-12-05-reglas-indemnizacion.md](investigacion/2026-12-05-reglas-indemnizacion.md).

## Restricciones globales
- Sin Cercanías/Rodalies (SPEC §2).
- Sin servidor, sin cuentas, sin dependencias de npm en producción (SPEC §7).
- Cada fila de `reglas.json` lleva `fuente.url` y `fuente.fecha`, y tiene al menos un test (SPEC R2).
- Importes en euros redondeados a céntimos; textos en español.
- Todo resultado muestra la fecha de verificación y «no es asesoramiento legal» (SPEC R7).
- Móvil de 360 px, contraste AA, etiquetas en todos los campos (SPEC R9).

## Foco de revisión (casos que ningún test obvio cubre)
1. Llegada pasada la medianoche (prevista 23:50, real 00:35 → 45 min, no negativo). Test en Tarea 2.
2. Retraso justo en el umbral (60 min exactos cuenta como ≥ 60). Test en Tarea 2.
3. Precio escrito con coma («45,90») o vacío/negativo → error claro, no `NaN`. Test en Tarea 2.
4. Plazo en meses desde el día 31 (31-01 + 1 mes → 28/29-02, no 03-03). Test en Tarea 3.
5. `localStorage` con JSON roto o vacío → lista vacía, sin romper la app. Test en Tarea 5.

---

### Tarea 1: Tabla de reglas `reglas.json` + validador

**Archivos:** crear `reglas.json`, `src/reglas.js`, `tests/reglas.test.js`, `package.json` (solo `"type": "module"` y `"scripts": {"test": "node --test"}`).

**Interfaces — produce:**
- Formato de regla:
  `{ id, ambito: "operador"|"ue"|"ley", operador, productos: string[], tramos: [{ desdeMin: number, porcentaje: number }], minimoPagoEur: number|null, plazo: { dias?: number, meses?: number }, canal: { nombre, url }, estado: "vigente"|"en_disputa", fuente: { url, fecha: "AAAA-MM-DD" } }`
- `validarRegla(regla) -> string[]` (lista de errores; vacía si es válida).

- [ ] Test: `toda regla de reglas.json es válida` — carga el JSON y espera `validarRegla(r)` vacío para cada fila.
- [ ] Test: `detecta regla sin fuente` y `detecta tramos desordenados` (desdeMin debe crecer).
- [ ] Ejecutar `npm test` → FALLA.
- [ ] Escribir `reglas.json` con las filas de la investigación del 2026-12-05 (UE 2021/782, Renfe por producto, Iryo, Ouigo, Ley 9/2025 DA 31.ª como `en_disputa`) y `validarRegla`.
- [ ] `npm test` → PASA. Commit «Tarea 1: tabla de reglas y validador».

### Tarea 2: Cálculo

**Archivos:** crear `src/calculo.js`, `tests/calculo.test.js`.

**Interfaces — consume:** reglas de la Tarea 1. **Produce:**
- `retrasoMinutos(prevista: "HH:MM", real: "HH:MM") -> number` (si real < prevista, suma 24 h).
- `leerPrecio(texto: string) -> number` (acepta coma; lanza `Error("Precio no válido")` si vacío, ≤ 0 o no numérico).
- `calcular({ operador, producto, precio, retrasoMin }, reglas) -> Array<{ regla, porcentaje, importe, bajoMinimo: boolean, mejor: boolean }>` — solo reglas aplicables (ámbito `ue`/`ley` aplica a todos los operadores de su lista; `operador` solo al suyo y producto); `porcentaje` = tramo más alto con `desdeMin <= retrasoMin`; filas con 0 % se incluyen con importe 0; `mejor` = mayor importe entre las `vigente`.

- [ ] Tests: `medianoche` (23:50→00:35 = 45); `umbral exacto` (60 min con tramo 60 → aplica); `precio con coma` («45,90» → 45.9); `precio vacío lanza error`; `AVE 60 € 70 min` (valores esperados según `reglas.json`); `UE gana cuando el operador da menos` (marca `mejor`); `por debajo del mínimo de pago` (`bajoMinimo` true si importe < `minimoPagoEur`); `sin retraso suficiente → importe 0`.
- [ ] `npm test` → FALLA; implementar; `npm test` → PASA. Commit.

### Tarea 3: Plazos

**Archivos:** crear `src/plazos.js`, `tests/plazos.test.js`.

**Produce:** `fechaLimite(fechaViaje: "AAAA-MM-DD", plazo: {dias?, meses?}) -> "AAAA-MM-DD"`; `diasRestantes(fechaLimite, hoy) -> number` (negativo si caducada).

- [ ] Tests: `+3 meses`; `31-01 + 1 mes = 28-02 (2027)` y `29-02 en 2028`; `+30 días cruzando año`; `diasRestantes` 0 el mismo día y −1 al día siguiente.
- [ ] FALLA → implementar (fechas en UTC para evitar el cambio de hora) → PASA. Commit.

### Tarea 4: Texto de reclamación

**Archivos:** crear `src/texto.js`, `tests/texto.test.js`.

**Produce:** `textoReclamacion({ operador, producto, numeroTren?, fecha, origen?, destino?, prevista, real, precio }, resultado) -> string`.

- [ ] Tests: incluye importe con formato `12,50 €`, minutos de retraso, la norma (`resultado.regla.fuente.url` o su nombre) y el nº de tren si existe; no incluye «undefined».
- [ ] FALLA → implementar → PASA. Commit.

### Tarea 5: Almacén de reclamaciones

**Archivos:** crear `src/almacen.js`, `tests/almacen.test.js`.

**Produce:** `cargar(storage) -> Reclamacion[]`; `guardar(storage, lista) -> void`; `crear(datos) -> Reclamacion` con `id`, `estado: "pendiente"`; `cambiarEstado(lista, id, estado) -> Reclamacion[]` (estados: pendiente, enviada, cobrada, denegada); `borrar(lista, id)`. `storage` es cualquier objeto con `getItem/setItem` (en tests, un objeto falso). Clave: `"cmdt.reclamaciones.v1"`.

- [ ] Tests: ida y vuelta guardar/cargar; `JSON roto → []`; `clave ausente → []`; `cambiarEstado` no muta la lista original.
- [ ] FALLA → implementar → PASA. Commit.

### Tarea 6: Interfaz (calculadora + resultado)

**Archivos:** crear `index.html`, `estilos.css`, `app.js`. Usar la skill Impeccable para el diseño.

- [ ] Formulario: operador → producto (filtrado por reglas), fecha, hora prevista/real, precio, nº de tren (opcional). Resultado: tarjeta por regla, la `mejor` destacada, plazo («hasta el 05-03-2027, quedan 90 días»), botón al canal, botón «Copiar texto», aviso legal y fecha de verificación.
- [ ] Verificar en el navegador (servidor estático local): caso AVE 60 €/70 min; caso 0 €; precio vacío muestra error junto al campo. Sin errores en consola.
- [ ] `npm test` sigue en verde. Commit.

### Tarea 7: Mis reclamaciones

**Archivos:** modificar `index.html`, `app.js`.

- [ ] «Guardar reclamación» desde el resultado; lista con días restantes, caducadas en rojo, selector de estado y borrar (con confirmación).
- [ ] Verificar en el navegador: guardar, recargar y sigue; cambiar estado; borrar. Commit.

### Tarea 8: PWA, accesibilidad y publicación

**Archivos:** crear `manifest.webmanifest`, `sw.js`, iconos en `icons/`; modificar `index.html`.

- [ ] Service worker que precachea los archivos estáticos (versión en el nombre de la caché).
- [ ] Comprobar con Playwright: carga offline tras la primera visita; recorrido con teclado; ancho 360 px.
- [ ] Ángel activa GitHub Pages (en "Necesito de ti"); comprobar la URL pública. README completo con capturas (Fase 5).
