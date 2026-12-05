// Plazos para reclamar. Todo en UTC: así el cambio de hora no quita ni añade un día.

const DIA_MS = 24 * 60 * 60 * 1000;

const aFecha = (iso) => {
  const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(String(iso));
  const f = m && new Date(Date.UTC(+m[1], +m[2] - 1, +m[3]));
  // Rechaza también fechas imposibles como 2026-02-30 (Date las «corrige» a marzo).
  if (!f || f.toISOString().slice(0, 10) !== iso) throw new Error('Fecha no válida');
  return f;
};

export function fechaLimite(fechaViaje, { dias = 0, meses = 0 }) {
  const f = aFecha(fechaViaje);
  const año = f.getUTCFullYear(), mes = f.getUTCMonth() + meses, dia = f.getUTCDate();
  // Si el mes destino es más corto (31-01 + 1 mes), se queda en su último día, no salta a marzo.
  const ultimo = new Date(Date.UTC(año, mes + 1, 0)).getUTCDate();
  const limite = new Date(Date.UTC(año, mes, Math.min(dia, ultimo) + dias));
  return limite.toISOString().slice(0, 10);
}

export const diasRestantes = (limite, hoy) => Math.round((aFecha(limite) - aFecha(hoy)) / DIA_MS);
