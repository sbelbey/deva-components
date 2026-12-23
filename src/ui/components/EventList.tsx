import type { HTMLAttributes, ReactNode } from 'react';
import { chartVars } from '../charts/palette';
import { cx } from '../primitives/cx';
import { CalendarIcon, ClockIcon } from '../primitives/icons';
import type { CalendarCategory, CalendarEvent } from './calendar/calendarEvents';
import { CategorySwatch } from './calendar/CategorySwatch';
import { EmptyState } from './EmptyState';
import { List } from './List';
import { ListGroup } from './ListGroup';
import { ListItem } from './ListItem';

export interface EventListProps<E extends CalendarEvent> extends Omit<HTMLAttributes<HTMLDivElement>, 'children'> {
  /** Lo de un día (ver `eventsOnDay`). */
  events: readonly E[];
  categories: readonly CalendarCategory[];
  /** Nombre accesible de la lista. */
  label?: string;
  /** Botones de cada evento, al final de la fila. */
  renderActions?: (event: E) => ReactNode;
  emptyTitle?: ReactNode;
  emptyDescription?: ReactNode;
  emptyAction?: ReactNode;
}

/** Lo que hay en un día, agrupado por categoría. */
export function EventList<E extends CalendarEvent>({
  events,
  categories,
  label = 'Eventos del día',
  renderActions,
  emptyTitle = 'No hay nada cargado este día',
  emptyDescription,
  emptyAction,
  className,
  ...rest
}: EventListProps<E>) {
  const known = new Set(categories.map((category) => category.id));
  const groups = [
    ...categories.map((category) => ({
      id: category.id,
      label: category.label,
      category,
      events: events.filter((event) => event.category === category.id),
    })),
    { id: '', label: 'Otros', category: undefined, events: events.filter((event) => !known.has(event.category)) },
  ].filter((group) => group.events.length > 0);

  return (
    <div {...rest} className={cx('min-w-0 font-deva text-deva-ink', chartVars, className)}>
      {events.length === 0 ? (
        <EmptyState
          size="sm"
          icon={<CalendarIcon />}
          title={emptyTitle}
          description={emptyDescription}
          action={emptyAction}
        />
      ) : (
        <List label={label}>
          {groups.map((group) => (
            <ListGroup key={group.id} label={group.label}>
              {group.events.map((event) => (
                <ListItem
                  key={event.id}
                  start={<CategorySwatch category={group.category} />}
                  primary={event.title}
                  secondary={
                    (event.detail || event.pending) && (
                      <>
                        {event.detail && <span className="block">{event.detail}</span>}
                        {event.pending && (
                          <span className="flex items-center gap-1 font-semibold text-deva-warn">
                            <ClockIcon className="size-3.5 shrink-0" />
                            Pendiente de aprobar
                          </span>
                        )}
                      </>
                    )
                  }
                  actions={renderActions?.(event)}
                />
              ))}
            </ListGroup>
          ))}
        </List>
      )}
    </div>
  );
}
