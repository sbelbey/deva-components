import type { HTMLAttributes } from 'react';
import { cx } from '../primitives/cx';

export interface StatGridProps extends HTMLAttributes<HTMLDivElement> {
  /** Nombre del conjunto («Caja del día»). */
  label?: string;
  /** Ancho mínimo de cada tarjeta, en px. */
  minWidth?: number;
}

/** Grilla que acomoda sola las tarjetas de números según el ancho disponible. */
export function StatGrid({ label, minWidth = 150, className, style, ...props }: StatGridProps) {
  return (
    <div
      role={label ? 'group' : undefined}
      aria-label={label}
      // `min()`: en un contenedor más angosto que el mínimo no se sale.
      style={{ gridTemplateColumns: `repeat(auto-fit, minmax(min(${minWidth}px, 100%), 1fr))`, ...style }}
      className={cx('grid gap-4', className)}
      {...props}
    />
  );
}
