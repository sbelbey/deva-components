import type { ReactNode } from 'react';
import { Button } from '../../primitives/Button';
import { Checkbox } from '../../primitives/Checkbox';
import { cx } from '../../primitives/cx';
import { ArrowLeftIcon } from '../../primitives/icons';
import { alignOf, columnClasses, columnStyle } from './columns';
import { nextSort } from './sort';
import type { DataTableColumn, DataTableSort } from './types';

export interface TableHeadProps<T> {
  columns: readonly DataTableColumn<T>[];
  sort: DataTableSort | null;
  onSort: (sort: DataTableSort | null) => void;
  selection?: { checked: boolean; indeterminate: boolean; disabled: boolean; onChange: (checked: boolean) => void };
  /** Con algo marcado: la barra que se monta sobre los nombres de columna. */
  bar?: { count: number; actions: ReactNode; onClear: () => void };
  expandable: boolean;
  chevron: boolean;
  sticky: boolean;
}

const ARIA_SORT = { asc: 'ascending', desc: 'descending' } as const;

export function TableHead<T>({
  columns,
  sort,
  onSort,
  selection,
  bar,
  expandable,
  chevron,
  sticky,
}: TableHeadProps<T>) {
  // Pegada arriba, la línea la dibuja una sombra: los bordes de una tabla no se mueven con la cabecera.
  const cell = cx('h-[42px]', sticky && 'bg-deva-surface shadow-[inset_0_-1px_0_var(--deva-line)]');
  return (
    <thead className={sticky ? 'sticky top-0 z-10' : undefined}>
      <tr className={cx('border-b border-deva-line', bar && 'relative')}>
        {selection && (
          <th scope="col" className={cx(cell, 'w-12 px-3.5 py-1')}>
            <div className="flex">
              <Checkbox ariaLabel="Marcar todas" {...selection} />
            </div>
            {bar && (
              <div className="absolute top-1/2 left-12 flex -translate-y-1/2 items-center gap-3 text-left text-sm font-medium text-deva-ink">
                <span className="font-semibold tabular-nums">{`${bar.count} ${bar.count === 1 ? 'marcada' : 'marcadas'}`}</span>
                {bar.actions}
                <Button variant="quiet" tone="action" size="sm" onClick={bar.onClear}>
                  Desmarcar todo
                </Button>
              </div>
            )}
          </th>
        )}
        {expandable && (
          <th scope="col" className={cx(cell, 'w-12 px-2')}>
            <span className="sr-only">Detalle</span>
          </th>
        )}
        {columns.map((column) => {
          const direction = sort?.key === column.key ? sort.direction : undefined;
          const sortable = Boolean(column.sortValue);
          return (
            <th
              key={column.key}
              scope="col"
              aria-sort={sortable ? (direction ? ARIA_SORT[direction] : 'none') : undefined}
              aria-label={column.headerLabel}
              style={columnStyle(column)}
              className={cx(
                cell,
                'px-4 py-1 text-xs font-semibold whitespace-nowrap text-deva-ink-soft',
                columnClasses(column),
              )}
            >
              {/* Con la barra encima los nombres no se ven ni se tocan, pero siguen dando el ancho y el nombre. */}
              <div data-covered={bar ? '' : undefined} className={bar ? 'pointer-events-none opacity-0' : undefined}>
                {sortable ? (
                  <button
                    type="button"
                    aria-label={column.headerLabel}
                    tabIndex={bar ? -1 : undefined}
                    onClick={() => onSort(nextSort(column, sort))}
                    className={cx(
                      'group inline-flex cursor-pointer items-center align-middle gap-1 rounded font-semibold hover:text-deva-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-deva-action',
                      alignOf(column) === 'end' && 'flex-row-reverse',
                      direction && 'text-deva-ink',
                    )}
                  >
                    {column.header}
                    <ArrowLeftIcon
                      className={cx(
                        'size-3.5 shrink-0 transition-[rotate,opacity] duration-150 motion-reduce:transition-none',
                        direction === 'desc' ? '-rotate-90' : 'rotate-90',
                        !direction && 'opacity-0 group-hover:opacity-60 group-focus-visible:opacity-60',
                      )}
                    />
                  </button>
                ) : (
                  column.header
                )}
              </div>
            </th>
          );
        })}
        {chevron && <th aria-hidden className={cx(cell, 'w-12')} />}
      </tr>
    </thead>
  );
}
