import { cx } from '../primitives/cx';
import { ChevronRightIcon } from '../primitives/icons';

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
  pageCount: number;
  onChange: (page: number) => void;
  /** Páginas vecinas de la actual a cada lado. */
  siblingCount?: number;
  /** Páginas que se muestran siempre en cada punta. */
  boundaryCount?: number;
  /** Con `pageSize` y `total` se muestra el resumen «1–25 de 130». */
  pageSize?: number;
  total?: number;
  /** Apaga todos los botones (mientras carga). */
  disabled?: boolean;
  /** Clases del `nav`. */
  className?: string;
}

const buttonBase =
  'inline-flex h-9 min-w-9 items-center justify-center rounded-full px-2 text-sm font-medium transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-deva-action disabled:cursor-not-allowed disabled:opacity-40';

/**
 * Paginador como el Pagination de MUI que usa DEVA y el de shadcn de Nexus: anterior, números con elipsis y
 * siguiente, dentro de un `nav` «Paginación». La página actual lleva `aria-current="page"`. Tocar la página actual
 * no avisa. Con `pageSize` y `total` suma el resumen «1–25 de 130».
 */
export function Pagination({
  page,
  pageCount,
  onChange,
  siblingCount = 1,
  boundaryCount = 1,
  pageSize,
  total,
  disabled = false,
  className,
}: PaginationProps) {
  const items = pageItems(pageCount, page, siblingCount, boundaryCount);
  const showSummary = pageSize !== undefined && total !== undefined;
  const from = (page - 1) * (pageSize ?? 0) + 1;
  const to = Math.min(page * (pageSize ?? 0), total ?? 0);

  return (
    <div className="flex flex-wrap items-center justify-between gap-3 font-deva">
      {showSummary && (
        <p aria-live="polite" className="text-sm text-deva-ink-soft">
          {total === 0 ? '0 de 0' : `${formatNumber(from)}–${formatNumber(to)} de ${formatNumber(total)}`}
        </p>
      )}
      <nav aria-label="Paginación" className={className}>
        <ul className="flex flex-wrap items-center gap-1">
          <li>
            <button
              type="button"
              aria-label="Página anterior"
              disabled={disabled || page <= 1}
              onClick={() => onChange(page - 1)}
              className={cx(buttonBase, 'text-deva-ink hover:bg-deva-surface-2')}
            >
              <ChevronRightIcon className="size-4 rotate-180" />
            </button>
          </li>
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
          <li>
            <button
              type="button"
              aria-label="Página siguiente"
              disabled={disabled || page >= pageCount}
              onClick={() => onChange(page + 1)}
              className={cx(buttonBase, 'text-deva-ink hover:bg-deva-surface-2')}
            >
              <ChevronRightIcon className="size-4" />
            </button>
          </li>
        </ul>
      </nav>
    </div>
  );
}
