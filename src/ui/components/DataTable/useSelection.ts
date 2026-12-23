import { useRef } from 'react';
import type { DataTableSelection } from './types';

/** Qué se puede marcar y cómo cambia lo marcado. `rows`: todas, en el orden que se ve. */
export function useSelection<T>(
  selection: DataTableSelection<T> | undefined,
  rows: readonly T[],
  rowKey: (row: T) => string,
) {
  // La última casilla tocada: desde ahí marca Mayús.
  const anchor = useRef<string | null>(null);
  const selected = selection?.selected ?? [];
  const marked = new Set(selected);
  const canSelect = (row: T) => selection?.isRowSelectable?.(row) ?? true;
  const selectable = selection ? rows.filter(canSelect) : [];
  const count = selectable.filter((row) => marked.has(rowKey(row))).length;

  const set = (keys: string[], checked: boolean) => {
    const changed = new Set(keys);
    selection?.onChange(
      checked ? [...selected, ...keys.filter((key) => !marked.has(key))] : selected.filter((key) => !changed.has(key)),
    );
  };

  return {
    selected,
    isSelected: (key: string) => marked.has(key),
    canSelect,
    anySelectable: selectable.length > 0,
    all: selectable.length > 0 && count === selectable.length,
    some: count > 0 && count < selectable.length,
    toggleAll: (checked: boolean) => set(selectable.map(rowKey), checked),
    toggle(key: string, checked: boolean, range: boolean) {
      let keys = [key];
      const order = rows.map(rowKey);
      const from = range && anchor.current !== null ? order.indexOf(anchor.current) : -1;
      if (from >= 0) {
        const to = order.indexOf(key);
        keys = rows
          .slice(Math.min(from, to), Math.max(from, to) + 1)
          .filter(canSelect)
          .map(rowKey);
      }
      anchor.current = key;
      set(keys, checked);
    },
  };
}
