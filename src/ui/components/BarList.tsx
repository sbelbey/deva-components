import { useState, type HTMLAttributes, type ReactNode } from 'react';
import { CATEGORY_SOLID, chartVars, type CategoryTone } from '../charts/palette';
import { Button, pressableClasses } from '../primitives/Button';
import { cx } from '../primitives/cx';
import { formatLocaleNumber } from '../primitives/number';
import { EmptyState } from './EmptyState';

export interface BarListItem {
  id: string;
  label: string;
  value: number;
  /** Segunda línea, chica. */
  detail?: ReactNode;
  /** El renglón es un link. */
  href?: string;
}

export interface BarListProps<T extends BarListItem = BarListItem> extends Omit<
  HTMLAttributes<HTMLDivElement>,
  'onSelect'
> {
  /** Nombre de la lista para lectores de pantalla. */
  label: string;
  /** En el orden en que se ven: la lista no los reordena. */
  items: readonly T[];
  format?: (value: number) => string;
  /** El valor que llena la barra. Por defecto, el mayor. */
  max?: number;
  /** Cuántos se ven antes de «Ver los N restantes». */
  limit?: number;
  color?: CategoryTone;
  /** El renglón entero es un botón. */
  onSelect?: (item: T) => void;
  empty?: string;
}

const defaultFormat = (value: number) => formatLocaleNumber(value, { decimals: 2 });

/** Ranking en renglones: nombre, barra y número. Sin recharts. */
export function BarList<T extends BarListItem = BarListItem>({
  label,
  items,
  format = defaultFormat,
  max,
  limit,
  color = 'blue',
  onSelect,
  empty = 'No hay datos para mostrar',
  className,
  ...rest
}: BarListProps<T>) {
  const [all, setAll] = useState(false);
  const top = max ?? Math.max(0, ...items.map((item) => item.value));
  const extra = limit === undefined ? 0 : Math.max(0, items.length - limit);
  const shown = extra && !all ? items.slice(0, limit) : items;

  const row = (item: T) => {
    const content = (
      <>
        <span className="flex items-start justify-between gap-3">
          <span className="min-w-0 text-sm break-words text-deva-ink">
            {item.label}
            {item.detail && <span className="block text-xs text-deva-ink-soft">{item.detail}</span>}
          </span>
          <span className="shrink-0 text-sm font-semibold text-deva-ink tabular-nums">{format(item.value)}</span>
        </span>
        <span aria-hidden="true" className="mt-1 block h-2">
          {item.value > 0 && top > 0 && (
            <span
              data-bar=""
              style={{ width: `${Math.min(100, (item.value / top) * 100)}%` }}
              className={cx('block h-full min-w-0.5 rounded-r', CATEGORY_SOLID[color])}
            />
          )}
        </span>
      </>
    );
    const box = 'block w-full rounded-deva px-2 py-1.5 text-left';
    const pressable = cx(box, 'cursor-pointer hover:bg-deva-surface-2', pressableClasses(false));
    if (item.href !== undefined) {
      return (
        <a href={item.href} onClick={onSelect && (() => onSelect(item))} className={pressable}>
          {content}
        </a>
      );
    }
    if (onSelect) {
      return (
        <button type="button" onClick={() => onSelect(item)} className={pressable}>
          {content}
        </button>
      );
    }
    return <div className={box}>{content}</div>;
  };

  return (
    <div {...rest} className={cx(chartVars, 'font-deva', className)}>
      {items.length === 0 ? (
        <EmptyState size="sm" title={empty} headingLevel={6} />
      ) : (
        <ul aria-label={label} className="flex flex-col gap-1">
          {shown.map((item) => (
            <li key={item.id}>{row(item)}</li>
          ))}
        </ul>
      )}
      {extra > 0 && (
        <Button
          variant="quiet"
          tone="action"
          size="sm"
          className="mt-1"
          aria-expanded={all}
          onClick={() => setAll(!all)}
        >
          {all ? 'Ver menos' : extra === 1 ? 'Ver el restante' : `Ver los ${extra} restantes`}
        </Button>
      )}
    </div>
  );
}
