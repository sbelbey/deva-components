/** Día calendario sin hora ni huso (mes de 1 a 12). */
export interface Ymd {
  y: number;
  m: number;
  d: number;
}

export type Section = 'day' | 'month' | 'year';

/** Lo que se ve en cada parte del campo: texto, posiblemente a medias o vacío. */
export interface Parts {
  day: string;
  month: string;
  year: string;
}

export const MIN_YEAR = 1900;
export const MAX_YEAR = 2099;

export const pad = (value: number, size = 2) => String(value).padStart(size, '0');

export const emptyParts = (): Parts => ({ day: '', month: '', year: '' });

export function daysInMonth(year: number, month: number): number {
  return new Date(year, month, 0).getDate();
}

export function today(): Ymd {
  const now = new Date();
  return { y: now.getFullYear(), m: now.getMonth() + 1, d: now.getDate() };
}

export const ymdKey = (value: Ymd) => value.y * 10000 + value.m * 100 + value.d;
export const sameDay = (a: Ymd | null, b: Ymd | null) => Boolean(a && b && ymdKey(a) === ymdKey(b));

/**
 * Valor de entrada → día. `YYYY-MM-DD` se lee tal cual; un ISO completo se lee
 * por sus partes UTC, igual que el DatePicker de DEVA (`dayjs(value).utc()`):
 * la medianoche local de Argentina (03:00Z) cae en el mismo día.
 */
export function parseValue(value: string | null | undefined): Ymd | null {
  if (!value) return null;
  const plain = /^(\d{4})-(\d{2})-(\d{2})$/.exec(value);
  if (plain) {
    const result = { y: Number(plain[1]), m: Number(plain[2]), d: Number(plain[3]) };
    return result.d <= daysInMonth(result.y, result.m) ? result : null;
  }
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return null;
  return { y: date.getUTCFullYear(), m: date.getUTCMonth() + 1, d: date.getUTCDate() };
}

/** Día → lo que se avisa afuera: `iso` es la medianoche local (como DEVA) y `date` es `YYYY-MM-DD`. */
export function formatOutput(value: Ymd, format: 'iso' | 'date'): string {
  if (format === 'date') return `${pad(value.y, 4)}-${pad(value.m)}-${pad(value.d)}`;
  return new Date(value.y, value.m - 1, value.d, 0, 0, 0, 0).toISOString();
}

export function partsFromYmd(value: Ymd): Parts {
  return { day: pad(value.d), month: pad(value.m), year: pad(value.y, 4) };
}

/** Partes → día, sólo si están completas y la fecha existe. */
export function composeParts(parts: Parts): Ymd | null {
  if (!parts.day || !parts.month || parts.year.length !== 4) return null;
  const result = { y: Number(parts.year), m: Number(parts.month), d: Number(parts.day) };
  // Mientras se escribe el año (0002, 0020, 0202) todavía no es una fecha.
  if (result.y < MIN_YEAR || result.y > MAX_YEAR) return null;
  if (result.m < 1 || result.m > 12 || result.d < 1) return null;
  if (result.d > daysInMonth(result.y, result.m)) return null;
  return result;
}

/**
 * Qué le falta a lo escrito para ser una fecha, o `null` si ya lo es o si no hay nada. Con las tres partes escritas es
 * una fecha que no existe (31/02, año fuera de 1900–2099); un año de menos de cuatro cifras (llega con ceros
 * adelante) o un día o mes en «00» cuentan como a medio escribir.
 */
export function incompleteDate(parts: Parts): string | null {
  if (composeParts(parts) || !(parts.day || parts.month || parts.year)) return null;
  const written = Number(parts.day) >= 1 && Number(parts.month) >= 1 && Number(parts.year) >= 1000;
  return written ? 'Esa fecha no existe' : 'La fecha está incompleta';
}

export interface TypeResult {
  parts: Parts;
  /** Dígitos escritos desde que se entró a la parte (para saber si es el primero o el segundo). */
  buffer: string;
  /** La parte quedó completa: el foco pasa a la siguiente. */
  advance: boolean;
}

/**
 * Un dígito en una parte de dos cifras. Si el primero no puede ser el comienzo de dos (4 en un día, 3 en una hora)
 * completa la parte; si juntos no forman un número válido (35, 24 h) se arranca de nuevo con el último.
 */
export function typeNumber(buffer: string, digit: string, max: number, min = 0) {
  let combined = (/^\d*$/.test(buffer) ? buffer : '') + digit;
  if (combined.length === 2 && (Number(combined) > max || Number(combined) < min)) combined = digit;
  const done = combined.length === 2 || Number(combined) > Math.floor(max / 10);
  return { value: pad(Number(combined)), buffer: done ? '' : combined, advance: done };
}

/** El año son cuatro dígitos; un quinto arranca de nuevo. */
export function typeYear(buffer: string, digit: string) {
  const next = (/^\d{4,}$/.test(buffer) || !/^\d*$/.test(buffer) ? '' : buffer) + digit;
  return { value: next.padStart(4, '0'), buffer: next, advance: next.length === 4 };
}

/**
 * Escribir un dígito en una parte de la fecha, como el campo de fecha de MUI:
 * día y mes de a dos dígitos (ver `typeNumber`), año de cuatro.
 */
export function typeDigit(parts: Parts, section: Section, buffer: string, digit: string): TypeResult {
  if (!/^\d$/.test(digit)) return { parts, buffer, advance: false };
  const result =
    section === 'year' ? typeYear(buffer, digit) : typeNumber(buffer, digit, section === 'day' ? 31 : 12, 1);
  return { parts: { ...parts, [section]: result.value }, buffer: result.buffer, advance: result.advance };
}

/** Flecha arriba (+1) o abajo (-1) sobre una parte: da la vuelta; una parte vacía arranca en la de hoy. */
export function stepSection(parts: Parts, section: Section, direction: 1 | -1, now: Ymd): Parts {
  if (section === 'year') {
    const current = parts.year ? Number(parts.year) : null;
    if (current === null) return { ...parts, year: pad(now.y, 4) };
    const next = Math.min(MAX_YEAR, Math.max(MIN_YEAR, current + direction));
    return { ...parts, year: pad(next, 4) };
  }
  if (section === 'month') {
    const current = parts.month ? Number(parts.month) : null;
    if (current === null) return { ...parts, month: pad(now.m) };
    return { ...parts, month: pad(((current - 1 + direction + 12) % 12) + 1) };
  }
  const year = parts.year.length === 4 ? Number(parts.year) : now.y;
  const month = parts.month ? Number(parts.month) : now.m;
  const max = daysInMonth(year, Math.min(12, Math.max(1, month)));
  const current = parts.day ? Number(parts.day) : null;
  if (current === null) return { ...parts, day: pad(now.d) };
  return { ...parts, day: pad(((current - 1 + direction + max) % max) + 1) };
}

export interface GridCell extends Ymd {
  /** Día de relleno de otro mes. */
  outside: boolean;
}

/** Semanas del mes, empezando en lunes, con días de relleno de los meses vecinos. */
export function monthGrid(year: number, month: number): GridCell[][] {
  const offset = (new Date(year, month - 1, 1).getDay() + 6) % 7;
  const total = Math.ceil((offset + daysInMonth(year, month)) / 7) * 7;
  const cells: GridCell[] = [];
  for (let i = 0; i < total; i += 1) {
    const date = new Date(year, month - 1, 1 - offset + i);
    cells.push({
      y: date.getFullYear(),
      m: date.getMonth() + 1,
      d: date.getDate(),
      outside: date.getMonth() !== month - 1,
    });
  }
  const weeks: GridCell[][] = [];
  for (let i = 0; i < cells.length; i += 7) weeks.push(cells.slice(i, i + 7));
  return weeks;
}

/** Suma (o resta) meses a un mes del calendario. */
export function addMonths(year: number, month: number, delta: number): { y: number; m: number } {
  const index = year * 12 + (month - 1) + delta;
  return { y: Math.floor(index / 12), m: (index % 12) + 1 };
}

export const MONTH_NAMES = [
  'enero',
  'febrero',
  'marzo',
  'abril',
  'mayo',
  'junio',
  'julio',
  'agosto',
  'septiembre',
  'octubre',
  'noviembre',
  'diciembre',
];

/** Lunes a domingo. */
export const WEEKDAY_INITIALS = ['L', 'M', 'M', 'J', 'V', 'S', 'D'];
export const WEEKDAY_NAMES = ['lunes', 'martes', 'miércoles', 'jueves', 'viernes', 'sábado', 'domingo'];

/** El último día del mes si el pedido no existe (31 → febrero). */
export function clampDay(year: number, month: number, day: number): Ymd {
  return { y: year, m: month, d: Math.min(day, daysInMonth(year, month)) };
}

/** Mete un día entre dos límites (cualquiera puede faltar). */
export function clampYmd(day: Ymd, min: Ymd | null, max: Ymd | null): Ymd {
  if (min && ymdKey(day) < ymdKey(min)) return min;
  if (max && ymdKey(day) > ymdKey(max)) return max;
  return day;
}

/** Lo que se puede pegar: `22/12/2026` (también con guiones, puntos o año de dos cifras) y `2026-12-22`. */
export function parsePastedDate(text: string): Ymd | null {
  const clean = text.trim();
  const iso = /^(\d{4})-(\d{1,2})-(\d{1,2})$/.exec(clean);
  const local = /^(\d{1,2})([-/.])(\d{1,2})\2(\d{4}|\d{2})$/.exec(clean);
  if (!iso && !local) return null;
  const [y, m, d] = iso ? [iso[1], iso[2], iso[3]] : [local![4], local![3], local![1]];
  let year = Number(y);
  if (y.length === 2) year += year + 2000 > today().y + 10 ? 1900 : 2000;
  return composeParts({ day: d, month: m, year: String(year) });
}

export interface DateLimits {
  /** `YYYY-MM-DD` o ISO. */
  minDate?: string;
  maxDate?: string;
  disablePast?: boolean;
  disableFuture?: boolean;
  /** Recibe `YYYY-MM-DD`. */
  isDateDisabled?: (date: string) => boolean;
}

/** El primer y el último día posibles: con varios límites vale el más estricto. */
export function dateBounds({ minDate, maxDate, disablePast, disableFuture }: DateLimits) {
  const now = today();
  let min = parseValue(minDate);
  let max = parseValue(maxDate);
  if (disablePast && (!min || ymdKey(min) <= ymdKey(now))) min = now;
  if (disableFuture && (!max || ymdKey(max) >= ymdKey(now))) max = now;
  return { min, max };
}

const shortDate = (day: Ymd) => `${pad(day.d)}-${pad(day.m)}-${day.y}`;

/** Por qué una fecha no se puede usar, o `null` si se puede (o si todavía no es una fecha). */
export function dateError(date: string | null | undefined, limits: DateLimits): string | null {
  const day = parseValue(date);
  if (!day) return null;
  const { min, max } = dateBounds(limits);
  const now = today();
  if (min && ymdKey(day) < ymdKey(min)) {
    return limits.disablePast && sameDay(min, now)
      ? 'Tiene que ser desde hoy'
      : `Tiene que ser desde el ${shortDate(min)}`;
  }
  if (max && ymdKey(day) > ymdKey(max)) {
    return limits.disableFuture && sameDay(max, now)
      ? 'Tiene que ser hasta hoy'
      : `Tiene que ser hasta el ${shortDate(max)}`;
  }
  return limits.isDateDisabled?.(formatOutput(day, 'date')) ? 'Ese día no se puede elegir' : null;
}

/** Días de calendario entre dos fechas, en UTC: no depende del cambio de hora de ningún país. */
const dayNumber = (day: Ymd) => Date.UTC(day.y, day.m - 1, day.d) / 86400000;

/**
 * Por qué un rango de fechas no sirve, o `null` (también con una punta vacía). `maxDays` cuenta los dos extremos.
 * Los textos son los de la caja de DEVA.
 */
export function dateRangeError(
  from: string | null | undefined,
  to: string | null | undefined,
  { maxDays }: { maxDays?: number } = {},
): string | null {
  const first = parseValue(from);
  const last = parseValue(to);
  if (!first || !last) return null;
  const days = dayNumber(last) - dayNumber(first) + 1;
  if (days < 1) return 'La fecha «hasta» es anterior a «desde»';
  if (maxDays && days > maxDays) return `El rango puede ser de hasta ${maxDays} ${maxDays === 1 ? 'día' : 'días'}.`;
  return null;
}

/** Suma (o resta) días a un día local. */
export function addDays({ y, m, d }: Ymd, delta: number): Ymd {
  const date = new Date(y, m - 1, d + delta);
  return { y: date.getFullYear(), m: date.getMonth() + 1, d: date.getDate() };
}

/** Lugar en la semana: 0 es lunes. */
export function weekdayIndex({ y, m, d }: Ymd): number {
  return (new Date(y, m - 1, d).getDay() + 6) % 7;
}

/** El lunes de la semana de un día. */
export function weekStart(day: Ymd): Ymd {
  return addDays(day, -weekdayIndex(day));
}
