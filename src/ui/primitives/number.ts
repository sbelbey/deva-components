/**
 * Lectura y escritura de números como se escriben en Argentina: coma decimal y punto de miles, aceptando el punto
 * del teclado numérico como decimal cuando no puede ser de miles.
 */

/** Redondea corriendo la coma en el texto: `1.005` con 2 es `1.01` (multiplicando por 100 daría `1.00`). */
function round(value: number, decimals: number): number {
  const sign = value < 0 ? -1 : 1;
  const [mantissa, exponent = '0'] = String(Math.abs(value)).split('e');
  const shifted = Math.round(Number(`${mantissa}e${Number(exponent) + decimals}`));
  const [digits, power = '0'] = String(shifted).split('e');
  return sign * Number(`${digits}e${Number(power) - decimals}`) || 0;
}

/** Miles con punto cada tres cifras; nunca empieza en 0, así «0.125» es un decimal. */
const THOUSANDS = /^[1-9]\d{0,2}(\.\d{3})+$/;

export function parseLocaleNumber(text: string, { decimals }: { decimals?: number } = {}): number | null {
  let body = text.replace(/[\s$%]/g, '');
  const negative = body.startsWith('-');
  if (negative) body = body.slice(1);
  // Con tres decimales o más, «1.500» puede ser uno y medio: se toma como decimal.
  const ambiguous = (decimals ?? 0) >= 3 && body.split('.').length === 2;
  if (body.includes(',')) {
    if (!/^[\d.]*,\d*$/.test(body)) return null;
    body = body.replace(/\./g, '').replace(',', '.');
  } else if (THOUSANDS.test(body) && !ambiguous) {
    body = body.replace(/\./g, '');
  }
  if (!/^(\d+\.?\d*|\.\d+)$/.test(body)) return null;
  const value = (negative ? -1 : 1) * Number(body);
  if (!Number.isFinite(value)) return null;
  return decimals === undefined ? value || 0 : round(value, decimals);
}

export interface FormatLocaleNumberOptions {
  /** Máximo de decimales (redondea). Sin él se muestran hasta 10. */
  decimals?: number;
  /** Completa con ceros hasta esta cantidad. */
  minDecimals?: number;
  /** `false`: sin puntos de miles, para editar. */
  grouping?: boolean;
}

export function formatLocaleNumber(
  value: number | null,
  { decimals = 10, minDecimals = 0, grouping = true }: FormatLocaleNumberOptions = {},
): string {
  if (value === null || value === undefined || !Number.isFinite(value)) return '';
  const rounded = round(value, decimals);
  const text = new Intl.NumberFormat('es-AR', {
    useGrouping: false,
    minimumFractionDigits: Math.min(minDecimals, decimals),
    maximumFractionDigits: decimals,
  }).format(rounded);
  if (!grouping) return text;
  // Los miles a mano: según la versión, `es-AR` no separa los números de cuatro cifras.
  const [whole, fraction] = text.split(',');
  const grouped = whole.replace(/\B(?=(\d{3})+$)/g, '.');
  return fraction === undefined ? grouped : `${grouped},${fraction}`;
}
