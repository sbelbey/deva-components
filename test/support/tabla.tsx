/** Datos y ayudas compartidas por las pruebas de `DataTable`. Todo inventado. */
import { screen, within } from '@testing-library/react';
import { Cell, type DataTableColumn } from '../../src/ui';

export interface Order {
  id: string;
  number: string;
  patient: string;
  total: number | null;
  date: Date | null;
  urgent: boolean;
}

const order = (
  id: string,
  number: string,
  patient: string,
  total: number | null,
  day: number | null,
  urgent = false,
): Order => ({ id, number, patient, total, date: day === null ? null : new Date(2026, 0, day), urgent });

export const ORDERS: Order[] = [
  order('a', 'Orden 10', 'Pérez Ana', 300, 3),
  order('b', 'Orden 9', 'Álvarez Juan', 1200, 1, true),
  order('c', 'Orden 100', 'benítez Carla', null, null),
  order('d', 'Orden 2', 'Zárate Luis', 50, 2),
];

export const COLUMNS: DataTableColumn<Order>[] = [
  { key: 'number', header: 'Número', cell: (o) => o.number, sortValue: (o) => o.number },
  {
    key: 'patient',
    header: 'Paciente',
    cell: (o) => <Cell primary={o.patient} />,
    sortValue: (o) => o.patient,
  },
  { key: 'total', header: 'Total', numeric: true, cell: (o) => o.total ?? '', sortValue: (o) => o.total },
  { key: 'notes', header: 'Notas', cell: () => 'sin notas' },
];

export const key = (o: Order) => o.id;
export const rowName = (o: Order) => `${o.number.toLowerCase()}, ${o.patient}`;

/** Las filas de datos: sin la cabecera ni el pie. */
export function bodyRows(): HTMLElement[] {
  const table = screen.getByRole('table');
  return Array.from(table.querySelectorAll<HTMLElement>(':scope > tbody > tr[data-row-key]'));
}

export const rowIds = () => bodyRows().map((row) => row.getAttribute('data-row-key'));

export const rowOf = (text: string) => screen.getByText(text).closest('tr') as HTMLElement;

export const header = (name: string) => screen.getByRole('columnheader', { name: new RegExp(`^${name}`) });

export const sortButton = (name: string) => within(header(name)).getByRole('button');
