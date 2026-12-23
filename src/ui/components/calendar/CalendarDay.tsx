import { Fragment, type ReactNode } from 'react';
import { WEEKDAY_NAMES, MONTH_NAMES, weekdayIndex, type Ymd } from '../../datepicker/dateUtils';
import { cx } from '../../primitives/cx';
import {
  BORDER,
  capitalize,
  eventName,
  SOFT,
  SOLID,
  STRIPES,
  type CalendarCategory,
  type CalendarEvent,
  type ToneKey,
} from './calendarEvents';

export type CalendarView = 'month' | 'week';

export interface RenderEventInfo {
  category: CalendarCategory | undefined;
  view: CalendarView;
  /** El día en el que se está dibujando. */
  date: string;
}

export interface CalendarDayProps<E extends CalendarEvent> {
  day: Ymd;
  date: string;
  view: CalendarView;
  /** Todo lo del día, ya ordenado. */
  events: E[];
  categories: ReadonlyMap<string, CalendarCategory>;
  outside: boolean;
  isToday: boolean;
  selected: boolean;
  /** Es la única parada de Tab de la grilla. */
  tabStop: boolean;
  maxPerDay: number;
  collapse?: (events: E[]) => E[];
  renderEvent?: (event: E, info: RenderEventInfo) => ReactNode;
  onSelect: () => void;
  onFocus: () => void;
}

const count = (n: number, one: string, many: string) => `${n} ${n === 1 ? one : many}`;

/** Lo que lee un lector de pantalla: fecha, cantidad, pendientes y qué hay (sin juntar ni recortar). */
function dayName(day: Ymd, events: CalendarEvent[], categories: ReadonlyMap<string, CalendarCategory>) {
  const date = `${capitalize(WEEKDAY_NAMES[weekdayIndex(day)])} ${day.d} de ${MONTH_NAMES[day.m - 1]} de ${day.y}`;
  if (events.length === 0) return date;
  const pending = events.filter((event) => event.pending).length;
  const head = [
    date,
    count(events.length, 'evento', 'eventos'),
    pending > 0 && count(pending, 'pendiente', 'pendientes'),
  ]
    .filter(Boolean)
    .join(', ');
  const list = events
    .map((event) => `${eventName(event, categories.get(event.category))}${event.pending ? ' (pendiente)' : ''}`)
    .join('; ');
  return `${head}: ${list}`;
}

function EventChip({
  event,
  category,
  wrap,
}: {
  event: CalendarEvent;
  category: CalendarCategory | undefined;
  /** El texto baja de renglón en lugar de cortarse. */
  wrap: boolean;
}) {
  const tone = category?.tone ?? 'other';
  const name = eventName(event, category);
  return (
    <span
      data-event=""
      data-pending={event.pending ? 'true' : 'false'}
      title={event.detail ? `${name} · ${event.detail}` : name}
      className={cx(
        'relative flex min-w-0 items-start gap-1 rounded-[4px] py-px pr-1 text-xs leading-4 text-deva-ink',
        SOFT[tone],
        event.pending ? 'pl-2.5' : cx('border-l-[3px] pl-1', BORDER[tone]),
      )}
    >
      {event.pending && (
        <span data-stripe="" aria-hidden="true" className={cx('absolute inset-y-0 left-0 w-1.5', STRIPES[tone])} />
      )}
      {category?.icon && (
        <span aria-hidden="true" className="mt-0.5 inline-flex shrink-0 [&>svg]:size-3">
          {category.icon}
        </span>
      )}
      {/* `relative`: sin esto el texto oculto de «(pendiente)» se escapa del recorte y agranda el día. */}
      <span className={cx('relative min-w-0', wrap ? 'break-words' : 'truncate')}>
        {category && (
          <span
            className={category.icon ? 'sr-only' : 'font-semibold'}
          >{`${category.singular ?? category.label}: `}</span>
        )}
        {event.title}
        {event.pending && <span className="sr-only"> (pendiente)</span>}
      </span>
    </span>
  );
}

/** Un día de la grilla. */
export function CalendarDay<E extends CalendarEvent>({
  day,
  date,
  view,
  events,
  categories,
  outside,
  isToday,
  selected,
  tabStop,
  maxPerDay,
  collapse,
  renderEvent,
  onSelect,
  onFocus,
}: CalendarDayProps<E>) {
  const month = view === 'month';
  const entries = collapse && events.length > 0 ? collapse(events) : events;
  const shown = month ? entries.slice(0, maxPerDay) : entries;
  const hidden = entries.length - shown.length;
  const tones = [...new Set(events.map((event): ToneKey => categories.get(event.category)?.tone ?? 'other'))];

  return (
    <div
      role="gridcell"
      data-date={date}
      data-outside={outside ? 'true' : 'false'}
      tabIndex={tabStop ? 0 : -1}
      aria-label={dayName(day, events, categories)}
      aria-current={isToday ? 'date' : undefined}
      aria-selected={selected}
      onClick={onSelect}
      onFocus={onFocus}
      className={cx(
        'flex min-w-0 cursor-pointer flex-col gap-1 overflow-hidden p-1',
        month ? 'min-h-14 @min-[640px]:min-h-28' : 'min-h-14 @min-[640px]:min-h-64',
        selected
          ? 'bg-[color-mix(in_srgb,var(--deva-action)_12%,var(--deva-surface))] shadow-[inset_0_0_0_2px_var(--deva-action)]'
          : outside
            ? 'bg-deva-surface-2'
            : 'bg-deva-surface hover:bg-deva-surface-2',
        'focus-visible:outline-3 focus-visible:-outline-offset-3 focus-visible:outline-deva-brand',
      )}
    >
      <span className={cx('flex items-center gap-1.5', month && 'justify-center @min-[640px]:justify-start')}>
        {!month && (
          <span className="text-xs font-semibold text-deva-ink-soft @min-[640px]:hidden">
            {capitalize(WEEKDAY_NAMES[weekdayIndex(day)].slice(0, 3))}
          </span>
        )}
        <span
          className={cx(
            'inline-flex size-6 items-center justify-center rounded-full text-xs tabular-nums',
            isToday
              ? 'bg-deva-action font-bold text-deva-on-action'
              : outside
                ? 'font-medium text-deva-ink-soft'
                : 'font-medium text-deva-ink',
          )}
        >
          {day.d}
        </span>
      </span>
      <span
        className={cx('min-w-0 flex-col gap-0.5', month ? 'hidden @min-[640px]:flex' : 'flex', outside && 'opacity-60')}
      >
        {shown.map((event) => {
          const category = categories.get(event.category);
          return renderEvent ? (
            <Fragment key={event.id}>{renderEvent(event, { category, view, date })}</Fragment>
          ) : (
            <EventChip key={event.id} event={event} category={category} wrap={!month} />
          );
        })}
        {hidden > 0 && <span className="pl-1 text-xs text-deva-ink-soft">{`+${hidden} más`}</span>}
      </span>
      {month && events.length > 0 && (
        <span
          data-compact=""
          aria-hidden="true"
          className={cx(
            'flex flex-wrap items-center justify-center gap-0.5 @min-[640px]:hidden',
            outside && 'opacity-60',
          )}
        >
          {tones.map((tone) => (
            <span key={tone} data-dot={tone} className={cx('size-1.5 rounded-full', SOLID[tone])} />
          ))}
          <span className="pl-0.5 text-xs font-semibold text-deva-ink tabular-nums">{events.length}</span>
        </span>
      )}
    </div>
  );
}
