import { useId, useState, type ElementType, type HTMLAttributes, type ReactNode } from 'react';
import { chartColor, chartVars } from '../charts/palette';
import { Button } from '../primitives/Button';
import { Card } from '../primitives/Card';
import { cx } from '../primitives/cx';
import { Skeleton, SkeletonGroup } from '../primitives/Skeleton';
import { ToggleGroup } from '../primitives/ToggleGroup';
import { DataTable } from './DataTable/DataTable';
import type { DataTableColumn } from './DataTable/types';
import { EmptyState } from './EmptyState';
import { ErrorState } from './ErrorState';

export interface ChartSeries {
  key: string;
  label: string;
}

export interface ChartTable<R> {
  columns: readonly DataTableColumn<R>[];
  rows: readonly R[];
  /** Por defecto, el lugar de la fila. */
  rowKey?: (row: R) => string;
}

// `any`: las columnas y las filas son de quien usa la tarjeta.
export interface ChartCardProps<R = any> extends Omit<HTMLAttributes<HTMLElement>, 'title' | 'onClick' | 'hidden'> {
  title: string;
  /** Qué se mide y en qué período. */
  description?: ReactNode;
  /** Botones a la derecha del título. */
  actions?: ReactNode;
  /** Con dos o más, la tarjeta dibuja la leyenda. El color sale del lugar en esta lista. */
  series?: readonly ChartSeries[];
  /** Series apagadas. */
  hidden?: readonly string[];
  /** Con esto la leyenda apaga y prende series. */
  onToggleSeries?: (key: string) => void;
  /** Forma de la marca de color de la leyenda. */
  legendMark?: 'line' | 'rect';
  /** Leyenda propia, en lugar de la automática. */
  legend?: ReactNode;
  /** Los mismos datos del dibujo: suma «Ver como tabla». */
  table?: ChartTable<R>;
  loading?: boolean;
  error?: string;
  onRetry?: () => void;
  /** Si no hay nada que dibujar, el texto que se ve en su lugar. */
  empty?: string;
  /** Alto del dibujo (y de la tabla). `auto`: lo que mida el contenido. */
  height?: number | 'auto';
  footnote?: ReactNode;
  /** Nivel del encabezado del título (3 por defecto). */
  headingLevel?: 1 | 2 | 3 | 4 | 5 | 6;
}

const MARKS = { line: 'h-0.5 w-3 rounded-full', rect: 'size-2.5 rounded-sm' } as const;

/** La tarjeta de un gráfico: título, leyenda, «Ver como tabla», carga, error y vacío. No dibuja: recibe el dibujo. */
export function ChartCard<R>({
  title,
  description,
  actions,
  series,
  hidden = [],
  onToggleSeries,
  legendMark = 'rect',
  legend,
  table,
  loading = false,
  error,
  onRetry,
  empty,
  height = 280,
  footnote,
  headingLevel = 3,
  className,
  children,
  ...rest
}: ChartCardProps<R>) {
  const titleId = useId();
  const [asTable, setAsTable] = useState(false);
  const Heading = `h${headingLevel}` as ElementType;
  const drawing = Boolean(children);
  const waiting = loading && !drawing;
  const blocked = Boolean(error) || Boolean(empty) || waiting;
  const showTable = asTable && Boolean(table) && !blocked;

  const mark = (index: number) => (
    <span
      aria-hidden="true"
      data-series-mark={legendMark}
      style={{ backgroundColor: chartColor(index) }}
      className={cx('inline-block shrink-0', MARKS[legendMark])}
    />
  );

  const automatic = () => {
    if (!series || series.length < 2) return null;
    if (!onToggleSeries) {
      return (
        <ul aria-label="Leyenda" className="mt-3 flex flex-wrap gap-x-4 gap-y-1 text-xs text-deva-ink-soft">
          {series.map((item, index) => (
            <li key={item.key} className="inline-flex items-center gap-1.5">
              {mark(index)}
              {item.label}
            </li>
          ))}
        </ul>
      );
    }
    const shown = series.map((item) => item.key).filter((key) => !hidden.includes(key));
    return (
      <ToggleGroup
        label="Series"
        hideLabel
        size="sm"
        className="mt-3"
        value={shown}
        options={series.map((item, index) => ({ value: item.key, label: item.label, adornment: mark(index) }))}
        onChange={(next) => {
          const changed = series.find((item) => next.includes(item.key) !== shown.includes(item.key));
          if (changed) onToggleSeries(changed.key);
        }}
      />
    );
  };

  const body = () => {
    if (error) {
      return (
        <div className="flex h-full flex-col justify-center">
          <ErrorState size="sm" message={error} onRetry={onRetry} retrying={loading} />
        </div>
      );
    }
    if (waiting) {
      return (
        <SkeletonGroup className="h-full">
          <Skeleton variant="rect" height={height === 'auto' ? 120 : '100%'} />
        </SkeletonGroup>
      );
    }
    if (empty) {
      return (
        <div className="flex h-full flex-col justify-center">
          <EmptyState size="sm" title={empty} headingLevel={6} />
        </div>
      );
    }
    if (showTable && table) {
      return (
        <DataTable
          label={title}
          columns={table.columns}
          rows={table.rows}
          rowKey={table.rowKey ?? ((row) => String(table.rows.indexOf(row)))}
          density="compact"
          minWidth={table.columns.length * 104}
          // Los 2 px son el borde de la tabla.
          maxHeight={height === 'auto' ? undefined : height - 2}
        />
      );
    }
    return children;
  };

  return (
    <Card {...rest} as="section" aria-labelledby={titleId} className={cx(chartVars, 'min-w-0', className)}>
      <div className="flex flex-wrap items-start justify-between gap-x-3 gap-y-2">
        <div className="min-w-0">
          <Heading id={titleId} className="text-base font-semibold tracking-[-0.01em] text-deva-ink">
            {title}
          </Heading>
          {description && <p className="mt-0.5 text-sm text-deva-ink-soft">{description}</p>}
        </div>
        {(actions || table) && (
          <div className="flex flex-wrap items-center gap-2">
            {actions}
            {table && (
              <Button variant="quiet" size="sm" disabled={blocked} onClick={() => setAsTable(!showTable)}>
                {/* Los dos textos en el mismo lugar: el botón no cambia de ancho ni mueve la cabecera. */}
                <span className="grid">
                  {['Ver como tabla', 'Ver gráfico'].map((text, i) => {
                    const off = showTable !== (i === 1);
                    return (
                      <span
                        key={text}
                        aria-hidden={off || undefined}
                        className={cx('col-start-1 row-start-1', off && 'invisible')}
                      >
                        {text}
                      </span>
                    );
                  })}
                </span>
              </Button>
            )}
          </div>
        )}
      </div>
      {legend ?? automatic()}
      <div
        data-chart-body=""
        aria-busy={loading || undefined}
        style={{ height }}
        className={cx(
          'relative mt-3 transition-opacity duration-150 motion-reduce:transition-none',
          loading && !waiting && !error && 'opacity-60',
        )}
      >
        {body()}
      </div>
      {footnote && <p className="mt-2 text-xs text-deva-ink-soft">{footnote}</p>}
    </Card>
  );
}
