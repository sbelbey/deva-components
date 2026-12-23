/** Contrato de `DataTable`: columnas y orden. */
import '@testing-library/jest-dom/vitest';
import { describe, expect, it, vi } from 'vitest';
import { fireEvent, render, screen, within } from '@testing-library/react';
import { DataTable, type DataTableColumn, type DataTableProps, type DataTableSort } from '../src/ui';
import { bodyRows, COLUMNS, header, key, ORDERS, rowIds, rowOf, sortButton, type Order } from './support/tabla';

const props = (extra: Partial<DataTableProps<Order>> = {}): DataTableProps<Order> => ({
  label: 'Órdenes',
  columns: COLUMNS,
  rows: ORDERS,
  rowKey: key,
  ...extra,
});
const table = (extra: Partial<DataTableProps<Order>> = {}) => render(<DataTable<Order> {...props(extra)} />);

describe('columnas', () => {
  it('alinea igual la cabecera, las celdas y el pie; `numeric` es al final con cifras parejas', () => {
    table({
      columns: [
        { key: 'n', header: 'Número', cell: (o) => o.number, align: 'center', footer: 'Total' },
        { key: 't', header: 'Importe', cell: (o) => o.total, numeric: true, footer: () => 'suma' },
        { key: 'p', header: 'Paciente', cell: (o) => o.patient, align: 'end' },
        { key: 'x', header: 'Inicio', cell: () => 'x', align: 'start' },
      ],
    });
    const cells = (row: HTMLElement) => Array.from(row.querySelectorAll('th, td'));
    const rows = screen.getAllByRole('row');
    for (const row of [rows[0], rows[1], rows[rows.length - 1]]) {
      const [n, t, p, x] = cells(row);
      expect(n).toHaveClass('text-center');
      expect(t).toHaveClass('text-right', 'tabular-nums');
      expect(p).toHaveClass('text-right');
      expect(p).not.toHaveClass('tabular-nums');
      expect(x).toHaveClass('text-left');
    }
  });

  it('las columnas ocultas no se dibujan', () => {
    table({ columns: [COLUMNS[0], { ...COLUMNS[1], hidden: true }] });
    expect(screen.getAllByRole('columnheader')).toHaveLength(1);
    expect(screen.queryByText('Pérez Ana')).toBeNull();
    expect(bodyRows()[0].querySelectorAll('td')).toHaveLength(1);
  });

  it('ancho, mínimo y máximo se respetan en la cabecera y en las celdas', () => {
    table({
      columns: [
        { key: 'n', header: 'Número', cell: (o) => o.number, width: 120 },
        { key: 'p', header: 'Paciente', cell: (o) => o.patient, minWidth: 200, maxWidth: 260 },
        { key: 'x', header: 'Otra', cell: () => 'x', width: '20%' },
      ],
    });
    expect(header('Número')).toHaveStyle({ width: '120px' });
    expect(header('Otra')).toHaveStyle({ width: '20%' });
    const [first, second] = Array.from(bodyRows()[0].querySelectorAll('td'));
    expect(first).toHaveStyle({ width: '120px' });
    // El mínimo y el máximo son de la celda entera: adentro se descuenta el relleno de los costados.
    expect(second.firstElementChild).toHaveStyle({ minWidth: '168px', maxWidth: '228px' });
  });

  it('`noWrap` deja una línea con puntos y el texto entero en `title`', () => {
    const { rerender } = table({
      columns: [{ key: 'p', header: 'Paciente', cell: (o) => <span>{o.patient}</span>, noWrap: true, width: 200 }],
    });
    const box = () => bodyRows()[0].querySelector('td')!.firstElementChild as HTMLElement;
    expect(box()).toHaveClass('truncate');
    expect(box()).toHaveAttribute('title', 'Pérez Ana');
    expect(box()).toHaveStyle({ maxWidth: '168px' });
    rerender(
      <DataTable<Order>
        {...props({ rows: [ORDERS[1]] })}
        columns={[{ key: 'p', header: 'P', cell: (o) => o.patient, noWrap: true }]}
      />,
    );
    expect(box()).toHaveAttribute('title', 'Álvarez Juan');
    expect(box()).toHaveStyle({ maxWidth: '288px' });
  });

  it('las clases de la columna van en la cabecera y en las celdas', () => {
    table({ columns: [{ ...COLUMNS[0], className: 'w-64' }] });
    expect(header('Número')).toHaveClass('w-64');
    expect(bodyRows()[0].querySelector('td')).toHaveClass('w-64');
  });

  it('sólo con mínimo (o sólo con máximo) también se respeta, sin recortar', () => {
    table({
      columns: [
        { key: 'a', header: 'A', cell: () => 'a', minWidth: 100 },
        { key: 'b', header: 'B', cell: () => 'b', maxWidth: 100 },
      ],
    });
    const [a, b] = Array.from(bodyRows()[0].querySelectorAll('td'));
    expect(a.firstElementChild).toHaveStyle({ minWidth: '68px' });
    expect(b.firstElementChild).toHaveStyle({ maxWidth: '68px' });
    for (const cell of [a, b]) expect(cell.firstElementChild).not.toHaveClass('truncate');
  });

  it('un encabezado que no es texto toma el nombre de `headerLabel`', () => {
    table({
      columns: [{ ...COLUMNS[0], header: <span aria-hidden>#</span>, headerLabel: 'Número de orden' }],
    });
    expect(screen.getByRole('columnheader', { name: 'Número de orden' })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Número de orden' })).toBeInTheDocument();
  });

  it('un encabezado que no es texto y no se ordena también toma `headerLabel`', () => {
    table({ columns: [{ ...COLUMNS[3], header: <span aria-hidden>…</span>, headerLabel: 'Observaciones' }] });
    expect(screen.getByRole('columnheader', { name: 'Observaciones' })).toBeInTheDocument();
  });
});

describe('cabecera', () => {
  const selection = (selected: string[]) => ({ selected, onChange: vi.fn() });

  it('cada encabezado es de columna, también el de la columna de apertura, que tiene nombre', () => {
    table({ renderExpanded: () => null, onRowClick: vi.fn(), selection: selection([]) });
    expect(screen.getByRole('columnheader', { name: 'Detalle' })).toBeInTheDocument();
    for (const cell of screen.getAllByRole('columnheader')) expect(cell).toHaveAttribute('scope', 'col');
    // La de la flecha no se anuncia: cinco del contenido más casillas y apertura.
    expect(screen.getAllByRole('columnheader')).toHaveLength(6);
    expect(screen.getByRole('table').querySelectorAll('thead th')).toHaveLength(7);
  });

  it('con la barra de selección encima, los nombres de columna no se ven ni reciben el mouse', () => {
    const { rerender } = table({ selection: selection([]) });
    const cover = () => sortButton('Paciente').parentElement!;
    expect(cover()).not.toHaveClass('opacity-0');
    rerender(<DataTable<Order> {...props({ selection: selection(['a']) })} />);
    expect(cover()).toHaveClass('opacity-0', 'pointer-events-none');
  });

  it('la flecha apunta arriba o abajo según el orden, y sin orden queda escondida', () => {
    table();
    const arrow = () => sortButton('Número').querySelector('svg')!;
    expect(arrow()).toHaveClass('opacity-0');
    fireEvent.click(sortButton('Número'));
    expect(arrow()).toHaveClass('rotate-90');
    expect(arrow()).not.toHaveClass('opacity-0');
    fireEvent.click(sortButton('Número'));
    expect(arrow()).toHaveClass('-rotate-90');
    expect(arrow()).not.toHaveClass('rotate-90');
  });

  it('en las columnas alineadas al final la flecha va antes del texto, que queda alineado con los datos', () => {
    table();
    expect(sortButton('Total')).toHaveClass('flex-row-reverse');
    expect(sortButton('Número')).not.toHaveClass('flex-row-reverse');
  });
});

describe('orden', () => {
  it('sólo las columnas con `sortValue` tienen botón y `aria-sort`', () => {
    table();
    expect(header('Número')).toHaveAttribute('aria-sort', 'none');
    expect(sortButton('Número')).toHaveAccessibleName('Número');
    expect(header('Notas')).not.toHaveAttribute('aria-sort');
    expect(within(header('Notas')).queryByRole('button')).toBeNull();
  });

  it('cada clic pasa de ascendente a descendente y a sin orden', () => {
    table();
    fireEvent.click(sortButton('Número'));
    expect(header('Número')).toHaveAttribute('aria-sort', 'ascending');
    expect(rowIds()).toEqual(['d', 'b', 'a', 'c']);
    fireEvent.click(sortButton('Número'));
    expect(header('Número')).toHaveAttribute('aria-sort', 'descending');
    expect(rowIds()).toEqual(['c', 'a', 'b', 'd']);
    fireEvent.click(sortButton('Número'));
    expect(header('Número')).toHaveAttribute('aria-sort', 'none');
    expect(rowIds()).toEqual(['a', 'b', 'c', 'd']);
  });

  it('con `sortFirst: desc` el ciclo va al revés', () => {
    table({ columns: [{ ...COLUMNS[0], sortFirst: 'desc' }] });
    fireEvent.click(sortButton('Número'));
    expect(header('Número')).toHaveAttribute('aria-sort', 'descending');
    fireEvent.click(sortButton('Número'));
    expect(header('Número')).toHaveAttribute('aria-sort', 'ascending');
    fireEvent.click(sortButton('Número'));
    expect(header('Número')).toHaveAttribute('aria-sort', 'none');
  });

  it('pasar a otra columna empieza de nuevo y deja la anterior sin orden', () => {
    table();
    fireEvent.click(sortButton('Número'));
    fireEvent.click(sortButton('Paciente'));
    expect(header('Número')).toHaveAttribute('aria-sort', 'none');
    expect(header('Paciente')).toHaveAttribute('aria-sort', 'ascending');
    // Sin distinguir mayúsculas ni acentos: Álvarez, benítez, Pérez, Zárate.
    expect(rowIds()).toEqual(['b', 'c', 'a', 'd']);
  });

  it('los números van por su valor y lo vacío queda al final en los dos sentidos', () => {
    table();
    fireEvent.click(sortButton('Total'));
    expect(rowIds()).toEqual(['d', 'a', 'b', 'c']);
    fireEvent.click(sortButton('Total'));
    expect(rowIds()).toEqual(['b', 'a', 'd', 'c']);
  });

  const only = (values: unknown[], direction: 'asc' | 'desc') => {
    const rows = values.map((value, index) => ({ id: String(index), value }));
    const view = render(
      <DataTable
        label="Valores"
        rows={rows}
        rowKey={(r) => r.id}
        sort={{ key: 'v', direction }}
        columns={[{ key: 'v', header: 'Valor', cell: (r) => r.id, sortValue: (r) => r.value as string }]}
      />,
    );
    const ids = rowIds().join('');
    view.unmount();
    return ids;
  };

  it('`null`, `undefined`, texto vacío, `NaN` y fecha inválida van al final', () => {
    const empties = [null, undefined, '', NaN, new Date('x')];
    expect(only([...empties, 2, 1], 'asc')).toBe('6501234');
    expect(only([...empties, 2, 1], 'desc')).toBe('5601234');
  });

  it('fechas y sí/no van por su valor', () => {
    expect(only([new Date(2026, 0, 3), new Date(2025, 0, 1), new Date(2026, 0, 1)], 'asc')).toBe('120');
    expect(only([true, false, true, false], 'asc')).toBe('1302');
    expect(only([true, false, true, false], 'desc')).toBe('0213');
    expect(only([10, 9, 100], 'asc')).toBe('102');
    expect(only([-1, -10, 0], 'asc')).toBe('102');
  });

  it('a igual valor queda el orden que venía, en los dos sentidos', () => {
    expect(only(['b', 'a', 'b', 'a'], 'asc')).toBe('1302');
    expect(only(['b', 'a', 'b', 'a'], 'desc')).toBe('0213');
    expect(only(['Ana', 'ána', 'ANA'], 'asc')).toBe('012');
  });

  it('una columna que mezcla números y texto se ordena como texto, con los números bien', () => {
    expect(only(['b', 10, 9], 'asc')).toBe('210');
  });

  it('un orden por una columna que no está o no se ordena no cambia nada', () => {
    const { rerender } = table({ sort: { key: 'no-existe', direction: 'asc' } });
    expect(rowIds()).toEqual(['a', 'b', 'c', 'd']);
    rerender(<DataTable<Order> {...props({ sort: { key: 'notes', direction: 'asc' } })} />);
    expect(rowIds()).toEqual(['a', 'b', 'c', 'd']);
  });

  it('avisa cuando se agregan filas, cuando una suma un dato y no cuando son los mismos valores sueltos', () => {
    const onSortedRowsChange = vi.fn();
    const view = <T,>(rows: T[]) => (
      <DataTable
        label="Valores"
        rows={rows}
        rowKey={(r) => String((r as { id?: string }).id ?? r)}
        onSortedRowsChange={onSortedRowsChange}
        columns={[{ key: 'v', header: 'Valor', cell: () => 'x' }]}
      />
    );
    const { rerender } = render(view(['uno', 'dos']));
    rerender(view(['uno', 'dos']));
    expect(onSortedRowsChange).toHaveBeenCalledTimes(1);
    rerender(view(['uno', 'dos', 'tres']));
    expect(onSortedRowsChange).toHaveBeenCalledTimes(2);
    rerender(view([{ id: '1' }]));
    rerender(view([{ id: '1', note: undefined }]));
    expect(onSortedRowsChange).toHaveBeenCalledTimes(4);
  });

  it('no modifica el arreglo que recibe', () => {
    const rows = [...ORDERS];
    table({ rows, defaultSort: { key: 'total', direction: 'asc' } });
    expect(rowIds()).toEqual(['d', 'a', 'b', 'c']);
    expect(rows).toEqual(ORDERS);
  });

  it('`defaultSort` es sólo el orden inicial', () => {
    table({ defaultSort: { key: 'number', direction: 'desc' } });
    expect(header('Número')).toHaveAttribute('aria-sort', 'descending');
    fireEvent.click(sortButton('Número'));
    expect(header('Número')).toHaveAttribute('aria-sort', 'none');
  });

  it('controlado: avisa lo que se pide y muestra lo que le pasan', () => {
    const onSortChange = vi.fn();
    const sort: DataTableSort = { key: 'number', direction: 'asc' };
    const { rerender } = table({ sort, onSortChange });
    fireEvent.click(sortButton('Número'));
    expect(onSortChange).toHaveBeenLastCalledWith({ key: 'number', direction: 'desc' });
    expect(header('Número')).toHaveAttribute('aria-sort', 'ascending');
    rerender(<DataTable<Order> {...props({ sort: { key: 'number', direction: 'desc' }, onSortChange })} />);
    fireEvent.click(sortButton('Número'));
    expect(onSortChange).toHaveBeenLastCalledWith(null);
    rerender(<DataTable<Order> {...props({ sort: null, onSortChange })} />);
    expect(header('Número')).toHaveAttribute('aria-sort', 'none');
    expect(rowIds()).toEqual(['a', 'b', 'c', 'd']);
  });

  it('controlado sin orden (`null`) manda sobre el inicial', () => {
    table({ sort: null, defaultSort: { key: 'number', direction: 'asc' } });
    expect(header('Número')).toHaveAttribute('aria-sort', 'none');
    expect(rowIds()).toEqual(['a', 'b', 'c', 'd']);
  });

  it('avisa las filas en el orden que se ve (todas, no sólo la página) y sólo cuando cambian', () => {
    const onSortedRowsChange = vi.fn();
    const ids = () => (onSortedRowsChange.mock.lastCall![0] as Order[]).map((o) => o.id).join('');
    const extra = { onSortedRowsChange, pagination: { pageSize: 2 } };
    const { rerender } = table(extra);
    expect(onSortedRowsChange).toHaveBeenCalledTimes(1);
    expect(ids()).toBe('abcd');
    fireEvent.click(sortButton('Número'));
    expect(onSortedRowsChange).toHaveBeenCalledTimes(2);
    expect(ids()).toBe('dbac');
    // Mismo contenido en otro arreglo (incluso con objetos copiados): no avisa.
    rerender(<DataTable<Order> {...props({ ...extra, rows: ORDERS.map((o) => ({ ...o })) })} />);
    fireEvent.click(screen.getByRole('button', { name: 'Página siguiente' }));
    expect(onSortedRowsChange).toHaveBeenCalledTimes(2);
    // Cambió un dato de una fila.
    rerender(
      <DataTable<Order>
        {...props({ ...extra, rows: ORDERS.map((o) => (o.id === 'a' ? { ...o, patient: 'X' } : o)) })}
      />,
    );
    expect(onSortedRowsChange).toHaveBeenCalledTimes(3);
    rerender(<DataTable<Order> {...props({ ...extra, rows: ORDERS.slice(0, 1) })} />);
    expect(onSortedRowsChange).toHaveBeenCalledTimes(4);
    expect(ids()).toBe('a');
  });

  it('una columna oculta puede ser la del orden', () => {
    const columns: DataTableColumn<Order>[] = [COLUMNS[0], { ...COLUMNS[2], hidden: true }];
    table({ columns, defaultSort: { key: 'total', direction: 'asc' } });
    expect(rowIds()).toEqual(['d', 'a', 'b', 'c']);
    expect(rowOf('Orden 2')).toBe(bodyRows()[0]);
  });
});
