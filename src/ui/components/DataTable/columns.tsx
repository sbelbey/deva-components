import type { CSSProperties, ReactNode } from 'react';
import { cx } from '../../primitives/cx';
import type { DataTableColumn, DataTableDensity } from './types';

const ALIGN = { start: 'text-left', center: 'text-center', end: 'text-right' } as const;

export const alignOf = <T,>(column: DataTableColumn<T>) => column.align ?? (column.numeric ? 'end' : undefined);

/** Alineación, cifras y las clases propias de la columna: iguales en cabecera, celdas y pie. */
export function columnClasses<T>(column: DataTableColumn<T>) {
  const align = alignOf(column);
  return cx(align && ALIGN[align], column.numeric && 'tabular-nums', column.className);
}

/** El alto de la celda es un mínimo: en una tabla crece con el contenido. */
export const CELL_HEIGHT: Record<DataTableDensity, string> = { normal: 'h-14', compact: 'h-10' };
export const CELL_PADDING: Record<DataTableDensity, string> = { normal: 'px-4 py-2', compact: 'px-4 py-1.5' };

export const columnStyle = <T,>(column: DataTableColumn<T>): CSSProperties => ({ width: column.width });

// El relleno de los costados de la celda.
const inner = (value: number | undefined) => (value === undefined ? undefined : Math.max(value - 32, 0));
const NO_WRAP_WIDTH = 320;

/** Una tabla ignora el mínimo y el máximo de las celdas: se ponen en una caja adentro. */
export function cellContent<T>(column: DataTableColumn<T>, content: ReactNode) {
  const { noWrap, minWidth, maxWidth, width } = column;
  if (!noWrap && minWidth === undefined && maxWidth === undefined) return content;
  const limit = maxWidth ?? (noWrap ? (typeof width === 'number' ? width : NO_WRAP_WIDTH) : undefined);
  return (
    <div
      ref={
        noWrap
          ? (element) => {
              if (element) element.title = element.textContent ?? '';
            }
          : undefined
      }
      style={{ minWidth: inner(minWidth), maxWidth: inner(limit) }}
      className={noWrap ? 'truncate *:truncate' : undefined}
    >
      {content}
    </div>
  );
}
