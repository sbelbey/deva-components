import type { ReactNode } from 'react';
import { cx } from '../primitives/cx';
import { IconButton } from '../primitives/IconButton';
import { ChevronLeftIcon, ChevronRightIcon, FirstPageIcon, LastPageIcon } from '../primitives/icons';
import { Select } from './Select';

export type PageItem = number | 'start-ellipsis' | 'end-ellipsis';

const range = (start: number, end: number) => Array.from({ length: Math.max(end - start + 1, 0) }, (_, i) => start + i);

/**
 * Las páginas que se muestran, con el algoritmo de `usePagination` de MUI: siempre las `boundaryCount` de cada
 * punta, `siblingCount` vecinas de la actual y una elipsis donde faltan páginas (o la página misma si faltaba una
 * sola, así la cantidad de botones no cambia al moverse).
 */
export function pageItems(count: number, page: number, siblingCount = 1, boundaryCount = 1): PageItem[] {
  const startPages = range(1, Math.min(boundaryCount, count));
  const endPages = range(Math.max(count - boundaryCount + 1, boundaryCount + 1), count);

  const siblingsStart = Math.max(
    Math.min(page - siblingCount, count - boundaryCount - siblingCount * 2 - 1),
    boundaryCount + 2,
  );
  const siblingsEnd = Math.min(
    Math.max(page + siblingCount, boundaryCount + siblingCount * 2 + 2),
    endPages.length > 0 ? endPages[0] - 2 : count - 1,
  );

  const items: PageItem[] = [...startPages];
  if (siblingsStart > boundaryCount + 2) items.push('start-ellipsis');
  else if (boundaryCount + 1 < count - boundaryCount) items.push(boundaryCount + 1);
  items.push(...range(siblingsStart, siblingsEnd));
  if (siblingsEnd < count - boundaryCount - 1) items.push('end-ellipsis');
  else if (count - boundaryCount > boundaryCount) items.push(count - boundaryCount);
  items.push(...endPages);
  return items;
}

/** Miles con punto, como se escribe en Argentina. */
const formatNumber = (value: number) => String(value).replace(/\B(?=(\d{3})+(?!\d))/g, '.');

export interface PaginationProps {
  /** Página actual, desde 1. Controlado. */
  page: number;
  /** Sin esto sale de `total` y `pageSize`. */
  pageCount?: number;
  onChange: (page: number) => void;
  /** `pages`: con los números. `simple`: sólo flechas y resumen, como las tablas de DEVA. */
  variant?: 'pages' | 'simple';
  /** Botones «Primera página» y «Última página». */
  showFirstLast?: boolean;
  /** Páginas vecinas de la actual a cada lado. */
  siblingCount?: number;
  /** Páginas que se muestran siempre en cada punta. */
  boundaryCount?: number;
  /** Con `pageSize` y `total` se muestra el resumen «1–25 de 130». */
  pageSize?: number;
  /** `-1`: no se sabe cuántos hay («1–25 de más de 25», sin números ni «Última»). */
  total?: number;
  /** Sin `total` ni `pageCount`: si hay una página siguiente. */
  hasNext?: boolean;
  /** Con dos o más (y `onPageSizeChange`) se puede elegir cuántas filas se ven. */
  pageSizeOptions?: readonly number[];
  onPageSizeChange?: (size: number) => void;
  /** Apaga todos los botones (mientras carga). */
  disabled?: boolean;
  /** Clases del `nav`. */
  className?: string;
}

const buttonBase =
  'inline-flex h-9 min-w-9 items-center justify-center rounded-full px-2 text-sm font-medium transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-deva-action disabled:cursor-not-allowed disabled:opacity-40';

/**
 * Paginador de la familia DEVA: el de MUI y shadcn (con números) y el pie de las tablas (`simple`), dentro de un
 * `nav` «Paginación». La página actual lleva `aria-current="page"` y tocarla no avisa. El resumen se anuncia al
 * cambiar.
 */
export function Pagination({
  page,
  pageCount,
  onChange,
  variant = 'pages',
  showFirstLast = false,
  siblingCount = 1,
  boundaryCount = 1,
  pageSize,
  total,
  hasNext,
  pageSizeOptions = [],
  onPageSizeChange,
  disabled = false,
  className,
}: PaginationProps) {
  const simple = variant === 'simple';
  const unknown = total === -1 || (total === undefined && pageCount === undefined && hasNext !== undefined);
  const count = unknown ? 0 : (pageCount ?? (total !== undefined && pageSize ? Math.ceil(total / pageSize) : 0));
  const first = page <= 1;
  const last = unknown ? hasNext === false : page >= count;
  const items = simple ? [] : pageItems(count, page, siblingCount, boundaryCount);

  let summary: string | undefined;
  if (total === 0) summary = 'Sin resultados';
  else if (pageSize !== undefined && (unknown || total !== undefined)) {
    const from = formatNumber((page - 1) * pageSize + 1);
    const to = formatNumber(unknown ? page * pageSize : Math.min(page * pageSize, total!));
    if (!unknown) summary = `${from}–${to} de ${formatNumber(total!)}`;
    // Sin una página siguiente no se puede prometer que hay más.
    else summary = hasNext === false ? `${from}–${to}` : `${from}–${to} de más de ${to}`;
  }

  const sizes =
    onPageSizeChange && pageSize !== undefined && pageSizeOptions.length > 1
      ? [...new Set([...pageSizeOptions, pageSize])].sort((a, b) => a - b)
      : [];

  const arrow = (label: string, icon: ReactNode, off: boolean, target: number) => (
    <li>
      {simple ? (
        <IconButton size="sm" label={label} icon={icon} disabled={disabled || off} onClick={() => onChange(target)} />
      ) : (
        <button
          type="button"
          aria-label={label}
          disabled={disabled || off}
          onClick={() => onChange(target)}
          className={cx(buttonBase, 'text-deva-ink hover:bg-deva-surface-2 [&>svg]:size-4')}
        >
          {icon}
        </button>
      )}
    </li>
  );

  return (
    <div
      className={cx(
        'flex flex-wrap items-center gap-y-2 font-deva',
        simple ? 'justify-end gap-x-6' : 'justify-between gap-x-3',
      )}
    >
      {(sizes.length > 0 || summary !== undefined) && (
        <div
          className={cx(
            'flex flex-wrap items-center gap-y-2 text-sm text-deva-ink-soft',
            simple ? 'gap-x-6' : 'gap-x-4',
          )}
        >
          {sizes.length > 0 && (
            <div className="flex items-center gap-2">
              <span aria-hidden="true">Filas</span>
              <Select
                label="Filas por página"
                hideLabel
                size="sm"
                className="w-20"
                disabled={disabled}
                value={String(pageSize)}
                options={sizes.map((size) => ({ value: String(size), label: String(size) }))}
                onChange={(value) => onPageSizeChange!(Number(value))}
              />
            </div>
          )}
          {summary !== undefined && (
            <p aria-live="polite" className="tabular-nums">
              {summary}
            </p>
          )}
        </div>
      )}
      <nav aria-label="Paginación" className={className}>
        <ul className="flex flex-wrap items-center gap-1">
          {showFirstLast && arrow('Primera página', <FirstPageIcon />, first, 1)}
          {arrow('Página anterior', <ChevronLeftIcon />, first, page - 1)}
          {items.map((item) =>
            typeof item === 'number' ? (
              <li key={item}>
                <button
                  type="button"
                  aria-label={item === page ? `Página ${item}` : `Ir a la página ${item}`}
                  aria-current={item === page ? 'page' : undefined}
                  disabled={disabled}
                  onClick={() => {
                    if (item !== page) onChange(item);
                  }}
                  className={cx(
                    buttonBase,
                    item === page ? 'bg-deva-action text-deva-on-action' : 'text-deva-ink hover:bg-deva-surface-2',
                  )}
                >
                  {item}
                </button>
              </li>
            ) : (
              <li key={item} className="inline-flex h-9 min-w-9 items-center justify-center text-deva-ink-soft">
                …
              </li>
            ),
          )}
          {arrow('Página siguiente', <ChevronRightIcon />, last, page + 1)}
          {showFirstLast && !unknown && arrow('Última página', <LastPageIcon />, last, count)}
        </ul>
      </nav>
    </div>
  );
}
