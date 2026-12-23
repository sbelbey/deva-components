import type { HTMLAttributes, ReactNode } from 'react';
import { cx } from '../primitives/cx';

export interface DetailItem {
  label: string;
  /** Sin valor (o vacío) se ve «—». */
  value?: ReactNode;
  /** Ocupa las dos columnas (una dirección, un comentario). */
  wide?: boolean;
}

export interface DetailListProps extends HTMLAttributes<HTMLDListElement> {
  items: readonly DetailItem[];
  columns?: 1 | 2;
}

const empty = (value: ReactNode) => value === undefined || value === null || value === '' || value === false;

/** Los datos de una ficha: el nombre del dato chico y el valor debajo. */
export function DetailList({ items, columns = 2, className, ...props }: DetailListProps) {
  return (
    <dl
      {...props}
      className={cx('m-0 mb-4 grid gap-x-4 gap-y-3', columns === 2 ? 'grid-cols-2' : 'grid-cols-1', className)}
    >
      {items.map((item) => (
        <div key={item.label} className={cx('min-w-0', item.wide && 'col-span-full')}>
          <dt className="text-xs text-deva-ink-soft">{item.label}</dt>
          <dd className="m-0 text-sm break-words">{empty(item.value) ? '—' : item.value}</dd>
        </div>
      ))}
    </dl>
  );
}
