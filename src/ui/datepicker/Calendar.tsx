import { useEffect, useRef, useState, type KeyboardEvent } from 'react';
import { cx } from '../primitives/cx';
import { ChevronDownIcon, ChevronRightIcon } from '../primitives/icons';
import {
  addMonths,
  clampDay,
  clampYmd,
  daysInMonth,
  MAX_YEAR,
  MIN_YEAR,
  MONTH_NAMES,
  monthGrid,
  parseValue,
  sameDay,
  today,
  WEEKDAY_INITIALS,
  ymdKey,
  type Ymd,
} from './dateUtils';

/** Un feriado: la fecha sola o con nombre. */
export type Holiday = string | { date: string; name?: string };

export interface CalendarProps {
  /** Día elegido (si hay). */
  selected: Ymd | null;
  onSelect: (day: Ymd) => void;
  /** Días que no se pueden elegir (por ejemplo el futuro). */
  isDisabled?: (day: Ymd) => boolean;
  /** Primer y último día posibles: apagan los botones de mes y recortan la lista de años. */
  min?: Ymd | null;
  max?: Ymd | null;
  /** Rango que se sombrea, con los extremos rellenos. */
  range?: { from: Ymd | null; to: Ymd | null };
  holidays?: readonly Holiday[];
  /** Escape o clic afuera: lo maneja quien abre el calendario. */
  onEscape?: () => void;
}

const capitalize = (text: string) => text.charAt(0).toUpperCase() + text.slice(1);
const dayLabel = (day: Ymd) => `${day.d} de ${MONTH_NAMES[day.m - 1]} de ${day.y}`;
const YEAR_COLUMNS = 4;

const iconButton =
  'flex size-8 items-center justify-center rounded-full text-deva-ink-soft focus-visible:outline-2 focus-visible:outline-deva-action';

/**
 * Calendario del mes: semanas desde el lunes, días de otros meses atenuados,
 * hoy con borde y el elegido relleno. Con el título se pasa a la lista de años.
 * Teclado: flechas mueven el día (±1 y ±7), RePág/AvPág el mes, Enter elige.
 * Los días apagados reciben foco (para poder pasar por ellos) pero no se eligen.
 */
export function Calendar({
  selected,
  onSelect,
  isDisabled,
  min = null,
  max = null,
  range,
  holidays,
  onEscape,
}: CalendarProps) {
  const now = today();
  // Sin día elegido se abre donde esté la otra punta del rango, o en hoy, siempre dentro de los límites.
  const [initial] = useState(() => selected ?? clampYmd(range?.from ?? range?.to ?? now, min, max));
  const [view, setView] = useState({ y: initial.y, m: initial.m });
  const [focusDay, setFocusDay] = useState<Ymd>(initial);
  const [yearView, setYearView] = useState(false);
  const [focusYear, setFocusYear] = useState(initial.y);
  const rootRef = useRef<HTMLDivElement>(null);
  const shouldFocus = useRef(true);

  const weeks = monthGrid(view.y, view.m);
  const from = range?.from ?? null;
  const to = range?.to ?? null;
  const shaded = from && to && ymdKey(from) <= ymdKey(to) ? { from: ymdKey(from), to: ymdKey(to) } : null;

  const named = new Map<number, string>();
  holidays?.forEach((holiday) => {
    const { date, name } = typeof holiday === 'string' ? { date: holiday, name: undefined } : holiday;
    const day = parseValue(date);
    if (day) named.set(ymdKey(day), name ?? '');
  });
  const monthHolidays = [...named]
    .filter(([key]) => Math.floor(key / 100) === view.y * 100 + view.m)
    .sort(([a], [b]) => a - b);

  const firstYear = min?.y ?? MIN_YEAR;
  const lastYear = max?.y ?? MAX_YEAR;
  const years: number[] = [];
  for (let year = firstYear; year <= lastYear; year += 1) years.push(year);
  const clampYear = (year: number) => Math.min(lastYear, Math.max(firstYear, year));

  // Al abrir y al moverse con el teclado, el foco sigue al día enfocado.
  useEffect(() => {
    if (yearView || !shouldFocus.current) return;
    rootRef.current
      ?.querySelector<HTMLButtonElement>(`[data-day="${focusDay.y}-${focusDay.m}-${focusDay.d}"]`)
      ?.focus();
  }, [focusDay, view, yearView]);

  useEffect(() => {
    if (!yearView) return;
    const option = rootRef.current?.querySelector<HTMLElement>(`[data-year="${focusYear}"]`);
    option?.scrollIntoView?.({ block: 'nearest' });
    option?.focus();
  }, [yearView, focusYear]);

  const goTo = (day: Ymd) => {
    shouldFocus.current = true;
    setFocusDay(day);
    setView({ y: day.y, m: day.m });
  };

  const moveDays = (days: number) => {
    const next = new Date(focusDay.y, focusDay.m - 1, focusDay.d + days);
    goTo({ y: next.getFullYear(), m: next.getMonth() + 1, d: next.getDate() });
  };

  // Un 31 que pasa a un mes más corto va a su último día.
  const moveMonths = (months: number) => {
    const next = addMonths(focusDay.y, focusDay.m, months);
    goTo(clampDay(next.y, next.m, focusDay.d));
  };

  const weekday = () => (new Date(focusDay.y, focusDay.m - 1, focusDay.d).getDay() + 6) % 7;

  const handleGridKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    const steps: Record<string, () => void> = {
      ArrowLeft: () => moveDays(-1),
      ArrowRight: () => moveDays(1),
      ArrowUp: () => moveDays(-7),
      ArrowDown: () => moveDays(7),
      PageUp: () => moveMonths(-1),
      PageDown: () => moveMonths(1),
      Home: () => moveDays(-weekday()),
      End: () => moveDays(6 - weekday()),
    };
    const step = steps[event.key];
    if (step) {
      event.preventDefault();
      step();
    }
  };

  const handleYearKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    const targets: Record<string, number> = {
      ArrowLeft: focusYear - 1,
      ArrowRight: focusYear + 1,
      ArrowUp: focusYear - YEAR_COLUMNS,
      ArrowDown: focusYear + YEAR_COLUMNS,
      Home: firstYear,
      End: lastYear,
    };
    const target = targets[event.key];
    if (target === undefined) return;
    event.preventDefault();
    setFocusYear(clampYear(target));
  };

  const chooseYear = (year: number) => {
    goTo(clampYmd({ y: year, m: view.m, d: 1 }, min, max));
    setYearView(false);
  };

  const prev = addMonths(view.y, view.m, -1);
  const next = addMonths(view.y, view.m, 1);
  const prevOff = min !== null && ymdKey({ ...prev, d: daysInMonth(prev.y, prev.m) }) < ymdKey(min);
  const nextOff = max !== null && ymdKey({ ...next, d: 1 }) > ymdKey(max);
  const monthTitle = `${capitalize(MONTH_NAMES[view.m - 1])} ${view.y}`;
  const monthButtons = [
    { label: 'Mes anterior', month: prev, off: prevOff, icon: 'size-4 rotate-180' },
    { label: 'Mes siguiente', month: next, off: nextOff, icon: 'size-4' },
  ];

  return (
    <div
      ref={rootRef}
      className="w-[304px] p-3 font-deva text-deva-ink"
      onKeyDown={(event) => {
        if (event.key === 'Escape') {
          event.preventDefault();
          event.stopPropagation();
          onEscape?.();
        }
      }}
    >
      <div className="mb-2 flex items-center justify-between">
        <button
          type="button"
          aria-expanded={yearView}
          onClick={() => {
            setFocusYear(clampYear(view.y));
            setYearView((current) => !current);
          }}
          className="flex h-8 items-center gap-1 rounded-deva px-2 text-sm font-semibold hover:bg-deva-surface-2 focus-visible:outline-2 focus-visible:outline-deva-action"
        >
          {monthTitle}
          <ChevronDownIcon className={cx('size-4 transition-transform duration-150', yearView && 'rotate-180')} />
        </button>
        {!yearView && (
          <div className="flex gap-1">
            {monthButtons.map((button) => (
              <button
                key={button.label}
                type="button"
                aria-label={button.label}
                // `aria-disabled` y no `disabled`: un botón apagado de golpe perdería el foco.
                aria-disabled={button.off || undefined}
                onClick={() => {
                  if (!button.off) goTo(clampYmd({ ...button.month, d: 1 }, min, max));
                }}
                className={cx(
                  iconButton,
                  button.off ? 'cursor-not-allowed opacity-40' : 'hover:bg-deva-surface-2 hover:text-deva-ink',
                )}
              >
                <ChevronRightIcon className={button.icon} />
              </button>
            ))}
          </div>
        )}
      </div>

      {yearView ? (
        <div
          role="listbox"
          aria-label="Año"
          onKeyDown={handleYearKeyDown}
          className="grid max-h-[232px] grid-cols-4 gap-1 overflow-y-auto"
        >
          {years.map((year) => (
            <button
              key={year}
              type="button"
              role="option"
              data-year={year}
              tabIndex={year === focusYear ? 0 : -1}
              aria-selected={year === view.y}
              aria-current={year === now.y ? 'true' : undefined}
              onClick={() => chooseYear(year)}
              className={cx(
                'h-9 rounded-full text-sm focus-visible:outline-2 focus-visible:outline-deva-action',
                year === view.y ? 'bg-deva-action font-semibold text-deva-on-action' : 'hover:bg-deva-surface-2',
                year === now.y && year !== view.y && 'border border-deva-ink-soft/50',
              )}
            >
              {year}
            </button>
          ))}
        </div>
      ) : (
        <>
          <div
            role="grid"
            aria-label={monthTitle}
            aria-multiselectable={shaded ? true : undefined}
            onKeyDown={handleGridKeyDown}
          >
            <div role="row" className="mb-1 grid grid-cols-7">
              {WEEKDAY_INITIALS.map((initial_, index) => (
                <span
                  // eslint-disable-next-line react/no-array-index-key
                  key={index}
                  role="columnheader"
                  className="flex size-10 items-center justify-center text-xs font-semibold text-deva-ink-soft"
                >
                  {initial_}
                </span>
              ))}
            </div>
            {weeks.map((week) => (
              <div role="row" key={`${week[0].y}-${week[0].m}-${week[0].d}`} className="grid grid-cols-7">
                {week.map((day) => {
                  const key = ymdKey(day);
                  const disabled = Boolean(isDisabled?.(day));
                  const isSelected = sameDay(day, selected);
                  const mark =
                    shaded && key >= shaded.from && key <= shaded.to
                      ? key === shaded.from || key === shaded.to
                        ? 'end'
                        : 'middle'
                      : undefined;
                  const filled = isSelected || mark === 'end';
                  const isToday = sameDay(day, now);
                  const isFocus = sameDay(day, focusDay);
                  const holiday = named.get(key);
                  return (
                    <button
                      key={`${day.y}-${day.m}-${day.d}`}
                      type="button"
                      role="gridcell"
                      data-day={`${day.y}-${day.m}-${day.d}`}
                      data-autofocus={isFocus ? '' : undefined}
                      data-range={mark}
                      data-holiday={holiday === undefined ? undefined : ''}
                      aria-label={
                        holiday === undefined ? dayLabel(day) : `${dayLabel(day)}, feriado${holiday && `: ${holiday}`}`
                      }
                      aria-selected={isSelected || mark !== undefined}
                      aria-current={isToday ? 'date' : undefined}
                      aria-disabled={disabled || undefined}
                      tabIndex={isFocus ? 0 : -1}
                      onClick={() => {
                        if (!disabled) onSelect(day);
                      }}
                      className={cx(
                        'relative mx-auto flex size-10 items-center justify-center text-sm focus-visible:outline-2 focus-visible:outline-deva-action',
                        mark === 'middle' && !filled && 'bg-deva-action/10',
                        // En el medio del rango es una banda corrida; hoy conserva su borde redondo.
                        (mark !== 'middle' || filled || isToday) && 'rounded-full',
                        day.outside && !filled && 'text-deva-ink-soft/60',
                        !disabled && !filled && 'hover:bg-deva-surface-2',
                        isToday && !filled && 'border border-deva-ink-soft/50',
                        filled && 'bg-deva-action font-semibold text-deva-on-action',
                        disabled && 'cursor-not-allowed opacity-40',
                      )}
                    >
                      {day.d}
                      {holiday !== undefined && (
                        <span
                          aria-hidden="true"
                          className={cx(
                            'absolute bottom-1 size-1 rounded-full',
                            filled ? 'bg-deva-on-action' : 'bg-deva-danger',
                          )}
                        />
                      )}
                    </button>
                  );
                })}
              </div>
            ))}
          </div>
          {monthHolidays.length > 0 && (
            <ul
              aria-label="Feriados del mes"
              className="mt-2 border-t border-deva-line pt-2 text-xs text-deva-ink-soft"
            >
              {monthHolidays.map(([key, name]) => (
                <li key={key}>{`${key % 100} · ${name || 'Feriado'}`}</li>
              ))}
            </ul>
          )}
        </>
      )}
    </div>
  );
}
