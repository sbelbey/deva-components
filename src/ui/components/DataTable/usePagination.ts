import { useEffect, useRef, useState } from 'react';
import type { DataTablePagination } from './types';

/**
 * La página que se ve. Vuelve a la primera al cambiar el orden y, si quedan menos filas, va a la última que exista.
 */
export function usePagination(pagination: DataTablePagination | undefined, total: number, sortSignature: string) {
  const [internal, setInternal] = useState(1);
  const [chosen, setChosen] = useState<{ base: number; size: number } | null>(null);
  // La app cambió el tamaño: la elección anterior ya no vale, aunque vuelva a ése.
  if (chosen && chosen.base !== pagination?.pageSize) setChosen(null);
  const size =
    chosen && chosen.base === pagination?.pageSize ? chosen.size : (pagination?.pageSize ?? Math.max(total, 1));
  const requested = pagination?.page ?? internal;
  const count = Math.max(1, Math.ceil(total / size));
  const page = Math.min(Math.max(requested, 1), count);

  const goTo = (next: number) => {
    setInternal(next);
    if (next !== requested) pagination?.onPageChange?.(next);
  };

  const lastSort = useRef(sortSignature);
  useEffect(() => {
    if (!pagination) return;
    if (lastSort.current !== sortSignature) {
      lastSort.current = sortSignature;
      goTo(1);
    } else if (total > 0 && requested > count) {
      // Sin filas no se corrige: suele ser una recarga, y se perdería la página.
      goTo(count);
    }
  });

  return {
    page,
    size,
    start: (page - 1) * size,
    goTo,
    setSize(next: number) {
      setChosen({ base: pagination!.pageSize, size: next });
      pagination!.onPageSizeChange?.(next);
      goTo(1);
    },
  };
}
