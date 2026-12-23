import { pad } from './dateUtils';

/** Lo que se ve en cada parte del campo de hora: texto, posiblemente vacío. */
export interface TimeParts {
  hour: string;
  minute: string;
}

export const emptyTime = (): TimeParts => ({ hour: '', minute: '' });

/** `HH:mm` → partes; cualquier otra cosa, `null`. */
export function parseTime(value: string | null | undefined): TimeParts | null {
  const match = /^([01]\d|2[0-3]):([0-5]\d)$/.exec(value ?? '');
  return match ? { hour: match[1], minute: match[2] } : null;
}

export const composeTime = ({ hour, minute }: TimeParts) => (hour && minute ? `${hour}:${minute}` : null);

/** Lo que se puede pegar: `8:30`, `08:30`, `0830` y `8.30`. */
export function parsePastedTime(text: string): TimeParts | null {
  const match = /^(\d{1,2})[:.]?(\d{2})$/.exec(text.trim());
  return match ? parseTime(`${pad(Number(match[1]))}:${match[2]}`) : null;
}

export interface TimeLimits {
  /** `HH:mm`. */
  min?: string;
  max?: string;
}

/** Por qué una hora no se puede usar, o `null` si se puede (o si está incompleta). */
export function timeError(value: string | null | undefined, { min, max }: TimeLimits): string | null {
  if (!value || !parseTime(value)) return null;
  // Las dos son `HH:mm`: se comparan como texto.
  if (min && value < min) return `Tiene que ser desde las ${min}`;
  if (max && value > max) return `Tiene que ser hasta las ${max}`;
  return null;
}

const toMinutes = ({ hour, minute }: TimeParts) => Number(hour) * 60 + Number(minute);

function hoursLabel(minutes: number) {
  const hours = Math.floor(minutes / 60);
  const rest = minutes % 60;
  if (rest === 0) return `${hours} h`;
  return hours === 0 ? `${rest} min` : `${hours} h ${rest} min`;
}

/**
 * Cuánto dura un turno de `start` a `end`; si termina antes (o a la misma hora) de empezar, cruza la medianoche.
 * Con una punta incompleta, `null`. La misma cuenta y el mismo texto que Personal en DEVA.
 */
export function timeRangeInfo(start: string, end: string) {
  const first = parseTime(start);
  const last = parseTime(end);
  if (!first || !last) return null;
  const from = toMinutes(first);
  const to = toMinutes(last);
  const crossesMidnight = to <= from;
  const minutes = crossesMidnight ? to + 24 * 60 - from : to - from;
  const text = `Dura ${hoursLabel(minutes)}${crossesMidnight ? ' y termina al día siguiente' : ''}`;
  return { minutes, crossesMidnight, text };
}
