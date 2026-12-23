import type { ReactNode } from 'react';
import { CATEGORY_BORDER, CATEGORY_SOFT, CATEGORY_SOLID, type CategoryTone } from '../../charts/palette';
import { addDays, formatOutput, parseValue, type Ymd } from '../../datepicker/dateUtils';

export interface CalendarEvent {
  id: string;
  /** Día local, `YYYY-MM-DD`. */
  date: string;
  /** Último día (incluido), si dura más de uno. */
  end?: string;
  title: string;
  /** `id` de una de las categorías. */
  category: string;
  detail?: string;
  /** Todavía sin aprobar. */
  pending?: boolean;
}

export interface CalendarCategory {
  id: string;
  /** Nombre en la leyenda y en el título del grupo («Feriados»). */
  label: string;
  /** Nombre delante de cada evento («Feriado: Navidad»). Sin él se usa `label`. */
  singular?: string;
  tone: CategoryTone;
  icon?: ReactNode;
}

export type ToneKey = CategoryTone | 'other';

/** Las clases de la paleta, más el gris de lo que no tiene categoría conocida. */
export const SOFT: Record<ToneKey, string> = { ...CATEGORY_SOFT, other: 'bg-deva-surface-2' };
export const BORDER: Record<ToneKey, string> = { ...CATEGORY_BORDER, other: 'border-deva-ink-soft' };
export const SOLID: Record<ToneKey, string> = { ...CATEGORY_SOLID, other: 'bg-deva-ink-soft' };

/** Rayas de lo pendiente. */
export const STRIPES: Record<ToneKey, string> = {
  blue: 'bg-[repeating-linear-gradient(45deg,var(--deva-chart-1)_0_2px,transparent_2px_4px)]',
  orange: 'bg-[repeating-linear-gradient(45deg,var(--deva-chart-2)_0_2px,transparent_2px_4px)]',
  teal: 'bg-[repeating-linear-gradient(45deg,var(--deva-chart-3)_0_2px,transparent_2px_4px)]',
  amber: 'bg-[repeating-linear-gradient(45deg,var(--deva-chart-4)_0_2px,transparent_2px_4px)]',
  violet: 'bg-[repeating-linear-gradient(45deg,var(--deva-chart-5)_0_2px,transparent_2px_4px)]',
  pink: 'bg-[repeating-linear-gradient(45deg,var(--deva-chart-6)_0_2px,transparent_2px_4px)]',
  other: 'bg-[repeating-linear-gradient(45deg,var(--deva-ink-soft)_0_2px,transparent_2px_4px)]',
};

export const capitalize = (text: string) => text.charAt(0).toUpperCase() + text.slice(1);

export const dayKey = (day: Ymd) => formatOutput(day, 'date');

/** Sólo `YYYY-MM-DD`: un ISO con hora se leería en UTC y podría caer en otro día. */
export const parseDay = (value: string | undefined): Ymd | null =>
  value && /^\d{4}-\d{2}-\d{2}$/.test(value) ? parseValue(value) : null;

/** Primer y último día que ocupa un evento; `null` si la fecha está mal escrita. */
function span(event: CalendarEvent): [string, string] | null {
  if (!parseDay(event.date)) return null;
  const last = parseDay(event.end) && event.end! > event.date ? event.end! : event.date;
  return [event.date, last];
}

/** Lo que hay en un día, contando los eventos de varios días que lo abarcan. */
export function eventsOnDay<E extends CalendarEvent>(events: readonly E[], day: string): E[] {
  return events.filter((event) => {
    const range = span(event);
    return range !== null && range[0] <= day && day <= range[1];
  });
}

/** Los eventos de cada día entre `first` y `last` (recorre los eventos una sola vez). */
export function eventsByDay<E extends CalendarEvent>(events: readonly E[], first: string, last: string) {
  const days = new Map<string, E[]>();
  for (const event of events) {
    const range = span(event);
    if (!range) continue;
    const stop = range[1] < last ? range[1] : last;
    for (let key = range[0] > first ? range[0] : first; key <= stop; key = dayKey(addDays(parseDay(key)!, 1))) {
      const list = days.get(key);
      if (list) list.push(event);
      else days.set(key, [event]);
    }
  }
  return days;
}

/** «Feriado: Navidad». Sin categoría conocida, sólo el título. */
export const eventName = (event: CalendarEvent, category: CalendarCategory | undefined) =>
  category ? `${category.singular ?? category.label}: ${event.title}` : event.title;
