import {
  useEffect,
  useId,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
  type HTMLAttributes,
  type KeyboardEvent,
  type ReactNode,
} from 'react';
import { chartVars } from '../charts/palette';
import {
  addDays,
  addMonths,
  clampDay,
  MONTH_NAMES,
  pad,
  today,
  WEEKDAY_NAMES,
  weekStart,
  type Ymd,
} from '../datepicker/dateUtils';
import { Alert } from '../primitives/Alert';
import { Button } from '../primitives/Button';
import { cx } from '../primitives/cx';
import { IconButton } from '../primitives/IconButton';
import { ChevronLeftIcon, ChevronRightIcon } from '../primitives/icons';
import { SegmentedControl } from '../primitives/SegmentedControl';
import { ToggleGroup } from '../primitives/ToggleGroup';
import { CalendarDay, type CalendarView, type RenderEventInfo } from './calendar/CalendarDay';
import {
  capitalize,
  dayKey,
  eventsByDay,
  parseDay,
  type CalendarCategory,
  type CalendarEvent,
} from './calendar/calendarEvents';
import { CategorySwatch } from './calendar/CategorySwatch';

export interface EventCalendarProps<E extends CalendarEvent> extends Omit<HTMLAttributes<HTMLDivElement>, 'children'> {
  view: CalendarView;
  onViewChange: (view: CalendarView) => void;
  /** Día de referencia del período que se ve, `YYYY-MM-DD`. */
  date: string;
  onDateChange: (date: string) => void;
  events: readonly E[];
  /** El orden vale para la leyenda y para los eventos de un día. */
  categories: readonly CalendarCategory[];
  /** Clic, Enter o Espacio en un día. */
  onSelectDay?: (date: string) => void;
  selectedDay?: string;
  /** Los días quedan a la vista, atenuados, hasta que llega lo nuevo. */
  loading?: boolean;
  /** Se muestra en lugar de la grilla. */
  error?: ReactNode;
  onRetry?: () => void;
  /** Cuántos eventos se ven por día en el mes. */
  maxPerDay?: number;
  /** Para juntar los de un día («3 guardias»). */
  collapse?: (events: E[]) => E[];
  /** Con `onActiveCategoriesChange`, la leyenda además filtra. */
  activeCategories?: readonly string[];
  onActiveCategoriesChange?: (categories: string[]) => void;
  /** Botones de la app, a la derecha del título. */
  headerActions?: ReactNode;
  renderEvent?: (event: E, info: RenderEventInfo) => ReactNode;
}

const VIEWS = [
  { value: 'month', label: 'Mes' },
  { value: 'week', label: 'Semana' },
] as const;

/** Por debajo de este ancho los días de la semana van uno abajo del otro (igual que `@min-[640px]`). */
const NARROW = 640;

/** Hoy. Si cambia el día con la app abierta, se corrige al volver a la ventana. */
function useToday() {
  const [key, setKey] = useState(() => dayKey(today()));
  useEffect(() => {
    const refresh = () => setKey(dayKey(today()));
    window.addEventListener('focus', refresh);
    document.addEventListener('visibilitychange', refresh);
    return () => {
      window.removeEventListener('focus', refresh);
      document.removeEventListener('visibilitychange', refresh);
    };
  }, []);
  return key;
}

/** El mismo día del mes anterior o siguiente (o el último, si no existe). */
const shiftMonth = (day: Ymd, delta: number) => {
  const { y, m } = addMonths(day.y, day.m, delta);
  return clampDay(y, m, day.d);
};

const sameMonth = (a: string, b: string) => a.slice(0, 7) === b.slice(0, 7);

/** Calendario de mes o semana con los eventos de la app. No sabe qué es cada categoría. */
export function EventCalendar<E extends CalendarEvent>({
  view,
  onViewChange,
  date,
  onDateChange,
  events,
  categories,
  onSelectDay,
  selectedDay,
  loading = false,
  error,
  onRetry,
  maxPerDay = 3,
  collapse,
  activeCategories,
  onActiveCategoriesChange,
  headerActions,
  renderEvent,
  className,
  ...rest
}: EventCalendarProps<E>) {
  const titleId = useId();
  const rootRef = useRef<HTMLDivElement>(null);
  const todayKey = useToday();
  const anchor = parseDay(date) ?? parseDay(todayKey)!;
  const anchorKey = dayKey(anchor);
  const month = view === 'month';

  // El mes son siempre 6 semanas, para que no salte el alto.
  const first = weekStart(month ? { ...anchor, d: 1 } : anchor);
  const days = Array.from({ length: month ? 42 : 7 }, (_, i) => addDays(first, i));
  const keys = days.map(dayKey);
  const inPeriod = (key: string) => (month ? sameMonth(key, anchorKey) : keys.includes(key));

  const byId = useMemo(() => new Map(categories.map((category) => [category.id, category])), [categories]);
  const byDay = useMemo(() => {
    const order = new Map(categories.map((category, i) => [category.id, i]));
    const rank = (event: E) => order.get(event.category) ?? categories.length;
    const visible = events.filter(
      (event) => !activeCategories || !order.has(event.category) || activeCategories.includes(event.category),
    );
    return eventsByDay(
      visible.sort((a, b) => rank(a) - rank(b)),
      keys[0],
      keys[keys.length - 1],
    );
  }, [events, categories, activeCategories, keys[0], keys[keys.length - 1]]);

  // Una sola parada de Tab: el último día que tuvo el foco, o el elegido, hoy o el de referencia.
  const [cursor, setCursor] = useState<string | null>(null);
  const tabDay =
    cursor && keys.includes(cursor)
      ? cursor
      : ([selectedDay, todayKey].find((key) => key && inPeriod(key)) ?? anchorKey);

  const cellOf = (key: string) => rootRef.current?.querySelector<HTMLElement>(`[role="gridcell"][data-date="${key}"]`);
  // Al pasar de período con el teclado, el día nuevo recién existe después de dibujar.
  const pendingFocus = useRef<string | null>(null);
  useLayoutEffect(() => {
    const key = pendingFocus.current;
    if (!key || !inPeriod(key)) return;
    pendingFocus.current = null;
    cellOf(key)?.focus();
  });

  const moveTo = (day: Ymd) => {
    const key = dayKey(day);
    setCursor(key);
    if (inPeriod(key)) return cellOf(key)?.focus();
    pendingFocus.current = key;
    onDateChange(key);
  };

  const goTo = (key: string) => {
    pendingFocus.current = null;
    setCursor(null);
    onDateChange(key);
  };
  const step = (delta: 1 | -1) => goTo(dayKey(month ? shiftMonth(anchor, delta) : addDays(anchor, delta * 7)));

  const changeView = (next: CalendarView) => {
    pendingFocus.current = null;
    setCursor(null);
    // Desde el mes actual, la semana de hoy; desde otro, la del día de referencia.
    if (next === 'week' && sameMonth(anchorKey, todayKey) && anchorKey !== todayKey) onDateChange(todayKey);
    onViewChange(next);
  };

  const onKeyDown = (event: KeyboardEvent) => {
    const from = parseDay((event.target as HTMLElement).dataset.date);
    if (!from || event.ctrlKey || event.metaKey || event.altKey) return;
    const width = rootRef.current!.clientWidth;
    // En la semana angosta los días están uno abajo del otro.
    const vertical = !month && width > 0 && width < NARROW ? 1 : 7;
    const monday = weekStart(from);
    const targets: Record<string, () => Ymd> = {
      ArrowLeft: () => addDays(from, -1),
      ArrowRight: () => addDays(from, 1),
      ArrowUp: () => addDays(from, -vertical),
      ArrowDown: () => addDays(from, vertical),
      Home: () => monday,
      End: () => addDays(monday, 6),
      PageUp: () => (month ? shiftMonth(from, -1) : addDays(from, -7)),
      PageDown: () => (month ? shiftMonth(from, 1) : addDays(from, 7)),
      t: today,
      T: today,
    };
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      onSelectDay?.(dayKey(from));
    } else if (Object.prototype.hasOwnProperty.call(targets, event.key)) {
      event.preventDefault();
      moveTo(targets[event.key]());
    }
  };

  const last = days[days.length - 1];
  const title = month
    ? `${capitalize(MONTH_NAMES[anchor.m - 1])} de ${anchor.y}`
    : `${pad(first.d)}/${pad(first.m)} al ${pad(last.d)}/${pad(last.m)}/${last.y}`;
  const unit = month ? 'Mes' : 'Semana';
  const weeks = Array.from({ length: days.length / 7 }, (_, i) => days.slice(i * 7, i * 7 + 7));

  return (
    <div
      {...rest}
      ref={rootRef}
      className={cx('@container flex min-w-0 flex-col gap-3 font-deva text-deva-ink', chartVars, className)}
    >
      <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
        <SegmentedControl label="Vista" value={view} options={VIEWS} onChange={changeView} />
        <div className="flex items-center gap-1">
          <IconButton size="sm" label={`${unit} anterior`} icon={<ChevronLeftIcon />} onClick={() => step(-1)} />
          <Button size="sm" variant="quiet" onClick={() => goTo(dayKey(today()))}>
            Hoy
          </Button>
          <IconButton size="sm" label={`${unit} siguiente`} icon={<ChevronRightIcon />} onClick={() => step(1)} />
        </div>
        <h2 id={titleId} aria-live="polite" className="text-lg font-semibold tracking-[-0.01em] tabular-nums">
          {title}
        </h2>
        {headerActions && <div className="ml-auto flex flex-wrap items-center gap-2">{headerActions}</div>}
      </div>

      {onActiveCategoriesChange ? (
        <ToggleGroup
          label="Categorías"
          hideLabel
          size="sm"
          value={activeCategories ?? categories.map((category) => category.id)}
          onChange={onActiveCategoriesChange}
          options={categories.map((category) => ({
            value: category.id,
            label: category.label,
            adornment: <CategorySwatch category={category} />,
          }))}
        />
      ) : (
        // Sin viñetas Safari deja de anunciarla como lista.
        <ul role="list" aria-label="Categorías" className="m-0 flex list-none flex-wrap gap-x-4 gap-y-2 p-0 text-sm">
          {categories.map((category) => (
            <li key={category.id} className="flex items-center gap-1.5">
              <CategorySwatch category={category} />
              {category.label}
            </li>
          ))}
        </ul>
      )}

      <span role="status" className="sr-only">
        {loading ? 'Cargando…' : ''}
      </span>

      {error ? (
        <Alert
          action={
            onRetry && (
              <Button size="sm" variant="outline" tone="danger" onClick={onRetry}>
                Reintentar
              </Button>
            )
          }
        >
          {error}
        </Alert>
      ) : (
        <div
          role="grid"
          aria-labelledby={titleId}
          aria-busy={loading || undefined}
          onKeyDown={onKeyDown}
          className={cx(
            'flex min-w-0 flex-col gap-px overflow-hidden rounded-deva border border-deva-line bg-deva-line',
            'transition-opacity duration-150 ease-out motion-reduce:transition-none',
            loading && 'opacity-50',
          )}
        >
          <div role="row" className={cx('grid-cols-7 gap-px', month ? 'grid' : 'hidden @min-[640px]:grid')}>
            {WEEKDAY_NAMES.map((name) => (
              <div
                key={name}
                role="columnheader"
                aria-label={name}
                className="bg-deva-surface py-1.5 text-center text-xs font-semibold text-deva-ink-soft"
              >
                {capitalize(name.slice(0, 3))}
              </div>
            ))}
          </div>
          {weeks.map((week) => (
            <div
              key={dayKey(week[0])}
              role="row"
              className={cx('grid gap-px', month ? 'grid-cols-7' : 'grid-cols-1 @min-[640px]:grid-cols-7')}
            >
              {week.map((day) => {
                const key = dayKey(day);
                return (
                  <CalendarDay
                    key={key}
                    day={day}
                    date={key}
                    view={view}
                    events={byDay.get(key) ?? []}
                    categories={byId}
                    outside={month && day.m !== anchor.m}
                    isToday={key === todayKey}
                    selected={key === selectedDay}
                    tabStop={key === tabDay}
                    maxPerDay={maxPerDay}
                    collapse={collapse}
                    renderEvent={renderEvent}
                    onSelect={() => onSelectDay?.(key)}
                    onFocus={() => setCursor(key)}
                  />
                );
              })}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
