import type { HTMLAttributes } from 'react';
import { cx } from '../primitives/cx';
import { ChevronRightIcon } from '../primitives/icons';

export interface RowActionsProps extends HTMLAttributes<HTMLDivElement> {
  /**
   * Flecha de «la fila se abre». `DataTable` con `onRowClick` ya la pone sola: es para las listas que no la traen.
   */
  chevron?: boolean;
}

/**
 * Los botones de una fila, alineados a la derecha. Ni los botones ni el hueco entre ellos abren la fila (un botón
 * apagado tampoco); la flecha sí.
 */
export function RowActions({ chevron = false, children, className, ...rest }: RowActionsProps) {
  return (
    <div
      {...rest}
      className={cx('flex items-center justify-end gap-1 whitespace-nowrap text-deva-ink-soft', className)}
    >
      <div data-no-row-click className="flex items-center gap-1">
        {children}
      </div>
      {chevron && <ChevronRightIcon className="size-4 shrink-0" />}
    </div>
  );
}
