import { MAX_YEAR, MIN_YEAR, MONTH_NAMES, pad, today } from './dateUtils';

/** Mes calendario (de 1 a 12). */
export interface Ym {
  y: number;
  m: number;
}

/** Lo que se ve en cada parte del campo de mes. */
export interface MonthParts {
  month: string;
  year: string;
}

export const emptyMonth = (): MonthParts => ({ month: '', year: '' });

/** Meses contados desde el año 0, para comparar y sumar. */
export const monthIndex = ({ y, m }: Ym) => y * 12 + m - 1;
export const fromIndex = (index: number): Ym => ({ y: Math.floor(index / 12), m: (index % 12) + 1 });
export const monthText = ({ y, m }: Ym) => `${MONTH_NAMES[m - 1]} de ${y}`;
export const formatMonth = ({ y, m }: Ym) => `${pad(y, 4)}-${pad(m)}`;

/** `YYYY-MM` → mes; cualquier otra cosa, `null`. */
export function parseMonth(value: string | null | undefined): Ym | null {
  const match = /^(\d{4})-(0[1-9]|1[0-2])$/.exec(value ?? '');
  return match ? { y: Number(match[1]), m: Number(match[2]) } : null;
}

export const monthParts = ({ y, m }: Ym): MonthParts => ({ month: pad(m), year: pad(y, 4) });

/** Partes → mes, sólo si están completas y el año ya es un año. */
export function composeMonth({ month, year }: MonthParts): Ym | null {
  const result = { y: Number(year), m: Number(month) };
  if (result.m < 1 || result.m > 12 || result.y < MIN_YEAR || result.y > MAX_YEAR) return null;
  return result;
}

/** Como `incompleteDate`, para un mes. */
export function incompleteMonth(parts: MonthParts): string | null {
  if (composeMonth(parts) || !(parts.month || parts.year)) return null;
  const written = Number(parts.month) >= 1 && Number(parts.year) >= 1000;
  return written ? 'Ese mes no existe' : 'El mes está incompleto';
}

/** Lo que se puede pegar: `2026-12`, `12/2026` y `12-2026`. */
export function parsePastedMonth(text: string): Ym | null {
  const clean = text.trim();
  const iso = /^(\d{4})-(\d{1,2})$/.exec(clean);
  const local = /^(\d{1,2})[-/](\d{4})$/.exec(clean);
  if (iso) return composeMonth({ year: iso[1], month: iso[2] });
  return local ? composeMonth({ year: local[2], month: local[1] }) : null;
}

export interface MonthLimits {
  /** `YYYY-MM`. */
  minMonth?: string;
  maxMonth?: string;
  disableFuture?: boolean;
}

/** El primer y el último mes posibles. */
export function monthBounds({ minMonth, maxMonth, disableFuture }: MonthLimits) {
  const { y, m } = today();
  let max = parseMonth(maxMonth);
  if (disableFuture && (!max || monthIndex(max) >= monthIndex({ y, m }))) max = { y, m };
  return { min: parseMonth(minMonth), max };
}

export function clampMonth(month: Ym, min: Ym | null, max: Ym | null): Ym {
  if (min && monthIndex(month) < monthIndex(min)) return min;
  if (max && monthIndex(month) > monthIndex(max)) return max;
  return month;
}

/** Por qué un mes no se puede usar, o `null`. */
export function monthError(value: string | null | undefined, limits: MonthLimits): string | null {
  const month = parseMonth(value);
  if (!month) return null;
  const { min, max } = monthBounds(limits);
  if (min && monthIndex(month) < monthIndex(min)) return `Tiene que ser desde ${monthText(min)}`;
  if (max && monthIndex(month) > monthIndex(max)) {
    const { y, m } = today();
    return limits.disableFuture && monthIndex(max) === monthIndex({ y, m })
      ? 'Tiene que ser hasta el mes actual'
      : `Tiene que ser hasta ${monthText(max)}`;
  }
  return null;
}

/** Como `dateRangeError`, por meses. `maxMonths` cuenta los dos extremos. */
export function monthRangeError(
  from: string | null | undefined,
  to: string | null | undefined,
  { maxMonths }: { maxMonths?: number } = {},
): string | null {
  const first = parseMonth(from);
  const last = parseMonth(to);
  if (!first || !last) return null;
  const months = monthIndex(last) - monthIndex(first) + 1;
  if (months < 1) return 'El mes «hasta» es anterior a «desde»';
  if (maxMonths && months > maxMonths) {
    return `El rango puede ser de hasta ${maxMonths} ${maxMonths === 1 ? 'mes' : 'meses'}.`;
  }
  return null;
}
