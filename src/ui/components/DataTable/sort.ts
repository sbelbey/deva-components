import type { DataTableColumn, DataTableSort } from './types';

// Sin distinguir mayúsculas ni acentos, y «Orden 9» antes que «Orden 10».
const collator = new Intl.Collator('es', { sensitivity: 'base', numeric: true });

const isEmpty = (value: unknown) =>
  value === null ||
  value === undefined ||
  value === '' ||
  Number.isNaN(value) ||
  (value instanceof Date && Number.isNaN(value.getTime()));

const isText = (value: unknown) => typeof value === 'string';

function compare(a: unknown, b: unknown) {
  if (isText(a) || isText(b)) return collator.compare(String(a), String(b));
  return Number(a) - Number(b);
}

/** Copia ordenada. Lo vacío va al final en los dos sentidos y, a igual valor, queda el orden que venía. */
export function sortRows<T>(
  rows: readonly T[],
  columns: readonly DataTableColumn<T>[],
  sort: DataTableSort | null,
): readonly T[] {
  const get = sort && columns.find((column) => column.key === sort.key)?.sortValue;
  if (!sort || !get) return rows;
  const sign = sort.direction === 'asc' ? 1 : -1;
  return rows
    .map((row, index) => ({ row, index, value: get(row) }))
    .sort((a, b) => {
      const emptyA = isEmpty(a.value);
      const emptyB = isEmpty(b.value);
      if (emptyA || emptyB) return Number(emptyA) - Number(emptyB) || a.index - b.index;
      return compare(a.value, b.value) * sign || a.index - b.index;
    })
    .map((entry) => entry.row);
}

/** Primer sentido → el otro → sin orden. */
export function nextSort<T>(column: DataTableColumn<T>, sort: DataTableSort | null): DataTableSort | null {
  const first = column.sortFirst ?? 'asc';
  if (sort?.key !== column.key) return { key: column.key, direction: first };
  if (sort.direction !== first) return null;
  return { key: column.key, direction: first === 'asc' ? 'desc' : 'asc' };
}

function shallowEqual(a: unknown, b: unknown) {
  if (Object.is(a, b)) return true;
  if (!a || !b || typeof a !== 'object' || typeof b !== 'object') return false;
  const keys = Object.keys(a);
  return (
    keys.length === Object.keys(b).length &&
    keys.every((key) => Object.is((a as Record<string, unknown>)[key], (b as Record<string, unknown>)[key]))
  );
}

/**
 * Si son las mismas filas en el mismo orden. Se compara lo que tienen y no sólo el objeto: una pantalla que arma las
 * filas en cada dibujo y guarda lo que le avisan quedaría en un bucle.
 */
export function sameRows<T>(a: readonly T[], b: readonly T[]) {
  return a.length === b.length && a.every((row, index) => shallowEqual(row, b[index]));
}
