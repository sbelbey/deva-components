/** Contrato de `DataTable`: paginado, estados, tamaño, totales, filas que se abren y título. */
import '@testing-library/jest-dom/vitest';
import { describe, expect, it, vi } from 'vitest';
import { fireEvent, render, screen, within } from '@testing-library/react';
import { useState } from 'react';
import { DataTable, type DataTableColumn, type DataTableProps } from '../src/ui';
import { bodyRows, COLUMNS, key, ORDERS, rowIds, rowName, rowOf, sortButton, type Order } from './support/tabla';

const many = (count: number): Order[] =>
  Array.from({ length: count }, (_, index) => ({
    id: `r${index + 1}`,
    number: `Orden ${index + 1}`,
    patient: `Paciente ${((index * 7919) % count) + 1}`,
    total: index,
    date: null,
    urgent: false,
  }));

const props = (extra: Partial<DataTableProps<Order>> = {}): DataTableProps<Order> => ({
  label: 'Órdenes',
  columns: COLUMNS,
  rows: ORDERS,
  rowKey: key,
  ...extra,
});
const table = (extra: Partial<DataTableProps<Order>> = {}) => render(<DataTable<Order> {...props(extra)} />);

const next = () => screen.getByRole('button', { name: 'Página siguiente' });
const previous = () => screen.getByRole('button', { name: 'Página anterior' });
const first = () => rowIds()[0];

describe('paginado', () => {
  it('pagina lo que recibe y dice qué tramo se ve', () => {
    table({ rows: many(60), pagination: { pageSize: 25 } });
    expect(bodyRows()).toHaveLength(25);
    expect(screen.getByText('1–25 de 60')).toBeInTheDocument();
    expect(previous()).toBeDisabled();
    fireEvent.click(next());
    expect(screen.getByText('26–50 de 60')).toBeInTheDocument();
    expect(first()).toBe('r26');
    fireEvent.click(next());
    expect(screen.getByText('51–60 de 60')).toBeInTheDocument();
    expect(bodyRows()).toHaveLength(10);
    expect(next()).toBeDisabled();
    fireEvent.click(previous());
    expect(first()).toBe('r26');
  });

  it('los miles van con punto', () => {
    table({ rows: many(1200), pagination: { pageSize: 25 } });
    expect(screen.getByText('1–25 de 1.200')).toBeInTheDocument();
  });

  it('con una sola página los botones están apagados y sin filas no hay pie', () => {
    const { rerender } = table({ pagination: { pageSize: 25, pageSizeOptions: [25, 50] } });
    expect(previous()).toBeDisabled();
    expect(next()).toBeDisabled();
    rerender(<DataTable<Order> {...props({ rows: [], pagination: { pageSize: 25, pageSizeOptions: [25, 50] } })} />);
    expect(screen.queryByRole('button', { name: 'Página siguiente' })).toBeNull();
    expect(screen.queryByText(/de 0/)).toBeNull();
    expect(screen.queryByRole('combobox')).toBeNull();
  });

  it('las filas por página se eligen y vuelven a la primera', () => {
    table({ rows: many(60), pagination: { pageSize: 10, pageSizeOptions: [10, 50] } });
    fireEvent.click(next());
    const select = screen.getByRole('combobox', { name: /^Filas por página/ });
    expect(select).toHaveTextContent('10');
    fireEvent.click(select);
    fireEvent.click(screen.getByRole('option', { name: '50' }));
    expect(screen.getByText('1–50 de 60')).toBeInTheDocument();
    expect(bodyRows()).toHaveLength(50);
  });

  it('sin opciones de tamaño no hay lista; si el tamaño no está entre ellas, se suma', () => {
    const { unmount } = table({ pagination: { pageSize: 2 } });
    expect(screen.queryByRole('combobox')).toBeNull();
    unmount();
    table({ pagination: { pageSize: 3, pageSizeOptions: [50, 2] } });
    fireEvent.click(screen.getByRole('combobox'));
    expect(screen.getAllByRole('option').map((o) => o.textContent)).toEqual(['2', '3', '50']);
  });

  it('si cambia el `pageSize` que llega, manda el nuevo', () => {
    const { rerender } = table({ rows: many(60), pagination: { pageSize: 10, pageSizeOptions: [10, 25] } });
    rerender(
      <DataTable<Order> {...props({ rows: many(60), pagination: { pageSize: 25, pageSizeOptions: [10, 25] } })} />,
    );
    expect(screen.getByText('1–25 de 60')).toBeInTheDocument();
  });

  it('el tamaño elegido deja de valer cuando llega otro `pageSize`', () => {
    const paged = (pageSize: number) =>
      props({ rows: many(60), pagination: { pageSize, pageSizeOptions: [10, 25, 50] } });
    const { rerender } = render(<DataTable<Order> {...paged(10)} />);
    fireEvent.click(screen.getByRole('combobox'));
    fireEvent.click(screen.getByRole('option', { name: '50' }));
    rerender(<DataTable<Order> {...paged(25)} />);
    expect(screen.getByText('1–25 de 60')).toBeInTheDocument();
  });

  it('con una sola opción de tamaño no hay lista', () => {
    table({ pagination: { pageSize: 25, pageSizeOptions: [25] } });
    expect(screen.queryByRole('combobox')).toBeNull();
  });

  it('cuando la última página queda justa, «siguiente» se apaga', () => {
    table({ rows: many(50), pagination: { pageSize: 25 } });
    fireEvent.click(next());
    expect(next()).toBeDisabled();
  });

  it('controlado: si ya está en la primera, cambiar el orden no avisa; una página de más muestra la última', () => {
    const onPageChange = vi.fn();
    const { rerender } = table({ rows: many(15), pagination: { pageSize: 10, page: 1, onPageChange } });
    fireEvent.click(sortButton('Total'));
    expect(onPageChange).not.toHaveBeenCalled();
    rerender(<DataTable<Order> {...props({ rows: many(15), pagination: { pageSize: 10, page: 9, onPageChange } })} />);
    expect(bodyRows()).toHaveLength(5);
    expect(screen.getByText('11–15 de 15')).toBeInTheDocument();
  });

  it('vuelve a la primera página al cambiar el orden, no cuando cambian las filas', () => {
    const onPageChange = vi.fn();
    const { rerender } = table({ rows: many(60), pagination: { pageSize: 10, onPageChange } });
    fireEvent.click(next());
    rerender(<DataTable<Order> {...props({ rows: many(61), pagination: { pageSize: 10, onPageChange } })} />);
    expect(screen.getByText('11–20 de 61')).toBeInTheDocument();
    fireEvent.click(sortButton('Total'));
    expect(screen.getByText('1–10 de 61')).toBeInTheDocument();
    expect(onPageChange).toHaveBeenLastCalledWith(1);
    fireEvent.click(next());
    fireEvent.click(sortButton('Total'));
    expect(screen.getByText('1–10 de 61')).toBeInTheDocument();
  });

  it('si quedan menos filas va a la última que exista, y ahí se queda', () => {
    const paged = (count: number) => props({ rows: many(count), pagination: { pageSize: 10 } });
    const { rerender } = render(<DataTable<Order> {...paged(60)} />);
    for (let i = 0; i < 5; i++) fireEvent.click(next());
    rerender(<DataTable<Order> {...paged(35)} />);
    expect(screen.getByText('31–35 de 35')).toBeInTheDocument();
    rerender(<DataTable<Order> {...paged(60)} />);
    expect(screen.getByText('31–40 de 60')).toBeInTheDocument();
  });

  it('controlado: muestra la página que le pasan, avisa la que se pide y la corrige si no existe', () => {
    const onPageChange = vi.fn();
    const paged = (page: number, count = 60) =>
      props({ rows: many(count), pagination: { pageSize: 10, page, onPageChange } });
    const { rerender } = render(<DataTable<Order> {...paged(3)} />);
    expect(screen.getByText('21–30 de 60')).toBeInTheDocument();
    expect(onPageChange).not.toHaveBeenCalled();
    fireEvent.click(next());
    expect(onPageChange).toHaveBeenLastCalledWith(4);
    expect(screen.getByText('21–30 de 60')).toBeInTheDocument();
    fireEvent.click(previous());
    expect(onPageChange).toHaveBeenLastCalledWith(2);
    onPageChange.mockClear();
    rerender(<DataTable<Order> {...paged(3, 0)} />);
    expect(onPageChange).not.toHaveBeenCalled();
    rerender(<DataTable<Order> {...paged(3, 15)} />);
    expect(screen.getByText('11–15 de 15')).toBeInTheDocument();
    expect(onPageChange).toHaveBeenLastCalledWith(2);
  });

  it('`footer` sigue siendo para el paginado del servidor', () => {
    table({ footer: 'pie del servidor' });
    expect(screen.getByText('pie del servidor')).toBeInTheDocument();
    expect(screen.queryByRole('button', { name: 'Página siguiente' })).toBeNull();
  });
});

describe('estados', () => {
  const tableElement = () => screen.getByRole('table');

  it('cargando con filas: siguen a la vista, atenuadas y con `aria-busy`', () => {
    const { rerender } = table();
    expect(tableElement()).not.toHaveAttribute('aria-busy');
    expect(tableElement().querySelector('tbody')).not.toHaveClass('opacity-60');
    rerender(<DataTable<Order> {...props({ loading: true })} />);
    expect(tableElement()).toHaveAttribute('aria-busy', 'true');
    expect(tableElement().querySelector('tbody')).toHaveClass('opacity-60');
    expect(bodyRows()).toHaveLength(4);
    expect(tableElement().querySelector('[data-skeleton]')).toBeNull();
  });

  it.each([
    ['normal', 'h-14'],
    ['compact', 'h-10'],
  ] as const)('cargando sin filas (%s): 6 renglones con el alto real y un aviso para lectores', (density, height) => {
    table({ rows: [], loading: true, density });
    const skeleton = Array.from(tableElement().querySelectorAll('tr[data-skeleton]'));
    expect(skeleton).toHaveLength(6);
    for (const row of skeleton) {
      expect(row).toHaveAttribute('aria-hidden', 'true');
      expect(row.querySelectorAll('td')).toHaveLength(4);
      expect(row.querySelector('td')).toHaveClass(height);
    }
    expect(screen.getByRole('status')).toHaveTextContent('Cargando');
    expect(screen.queryByText('No hay resultados')).toBeNull();
  });

  it('los renglones de carga van del lado de cada columna', () => {
    table({ rows: [], loading: true, columns: [COLUMNS[0], COLUMNS[2], { ...COLUMNS[3], align: 'center' }] });
    const [start, end, center] = Array.from(
      tableElement().querySelector('tr[data-skeleton]')!.querySelectorAll('td > span'),
    );
    expect(start).not.toHaveClass('ml-auto', 'mx-auto');
    expect(end).toHaveClass('ml-auto');
    expect(center).toHaveClass('mx-auto');
  });

  it('el error va dentro de la tabla con «Reintentar», sin decir «no hay resultados»', () => {
    const onRetry = vi.fn();
    const { rerender } = table({ rows: [], error: 'No se pudo cargar', onRetry });
    expect(screen.getByRole('alert')).toHaveTextContent('No se pudo cargar');
    expect(screen.queryByText('No hay resultados')).toBeNull();
    fireEvent.click(screen.getByRole('button', { name: 'Reintentar' }));
    expect(onRetry).toHaveBeenCalledTimes(1);
    rerender(<DataTable<Order> {...props({ error: 'No se pudo cargar' })} />);
    expect(screen.queryByRole('button', { name: 'Reintentar' })).toBeNull();
    expect(bodyRows()).toHaveLength(4);
    rerender(<DataTable<Order> {...props()} />);
    expect(screen.queryByRole('alert')).toBeNull();
  });

  it('mientras reintenta el botón queda bloqueado', () => {
    table({ error: 'Falló', onRetry: vi.fn(), loading: true });
    expect(screen.getByRole('button', { name: 'Reintentando' })).toBeDisabled();
  });
});

describe('tamaño', () => {
  const scroller = () => screen.getByRole('table').parentElement as HTMLElement;

  it('el ancho mínimo es 760 salvo que se diga otro', () => {
    const { rerender } = table();
    expect(screen.getByRole('table')).toHaveStyle({ minWidth: '760px' });
    rerender(<DataTable<Order> {...props({ minWidth: 320 })} />);
    expect(screen.getByRole('table')).toHaveStyle({ minWidth: '320px' });
  });

  it('con `maxHeight` scrollea adentro, con la cabecera y los totales pegados', () => {
    const columns: DataTableColumn<Order>[] = [{ ...COLUMNS[0], footer: 'Total' }];
    const { rerender } = table({ columns });
    const thead = () => screen.getByRole('table').querySelector('thead')!;
    const tfoot = () => screen.getByRole('table').querySelector('tfoot')!;
    expect(thead()).not.toHaveClass('sticky');
    expect(tfoot()).not.toHaveClass('sticky');
    rerender(<DataTable<Order> {...props({ columns, maxHeight: 300 })} />);
    expect(scroller()).toHaveStyle({ maxHeight: '300px' });
    expect(scroller()).toHaveClass('overflow-auto');
    expect(thead()).toHaveClass('sticky', 'top-0');
    expect(tfoot()).toHaveClass('sticky', 'bottom-0');
  });

  it('una sombra avisa que hay más hacia cada costado', () => {
    table();
    const element = scroller();
    const set = (scrollLeft: number, scrollWidth = 900) => {
      Object.defineProperty(element, 'clientWidth', { value: 400, configurable: true });
      Object.defineProperty(element, 'scrollWidth', { value: scrollWidth, configurable: true });
      Object.defineProperty(element, 'scrollLeft', { value: scrollLeft, configurable: true });
      fireEvent.scroll(element);
    };
    const shadow = (side: string) => element.parentElement!.querySelector(`[data-shadow="${side}"]`);
    expect(shadow('left')).toBeNull();
    expect(shadow('right')).toBeNull();
    set(0);
    expect(shadow('left')).toBeNull();
    expect(shadow('right')).not.toBeNull();
    set(200);
    expect(shadow('left')).not.toBeNull();
    expect(shadow('right')).not.toBeNull();
    set(500);
    expect(shadow('left')).not.toBeNull();
    expect(shadow('right')).toBeNull();
    set(0, 400);
    expect(shadow('left')).toBeNull();
    expect(shadow('right')).toBeNull();
  });

  it.each([
    ['normal', 'h-14'],
    ['compact', 'h-10'],
  ] as const)('densidad %s: alto mínimo de fila y cabecera de 42', (density, height) => {
    table({ density });
    expect(bodyRows()[0].querySelector('td')).toHaveClass(height);
    expect(screen.getAllByRole('columnheader')[0]).toHaveClass('h-[42px]');
    expect(bodyRows()[0].querySelector('td')).not.toHaveClass('align-top');
  });
});

describe('densidad por defecto', () => {
  it('es la normal', () => {
    table();
    expect(bodyRows()[0].querySelector('td')).toHaveClass('h-14');
  });
});

describe('totales', () => {
  const columns: DataTableColumn<Order>[] = [
    { ...COLUMNS[0], footer: 'Totales' },
    COLUMNS[1],
    { ...COLUMNS[2], footer: (rows) => rows.reduce((sum, o) => sum + (o.total ?? 0), 0) },
  ];
  const foot = () => screen.getByRole('table').querySelector('tfoot');

  it('el pie suma todas las filas, no sólo la página, y no se ordena', () => {
    table({ columns, pagination: { pageSize: 2 }, selection: { selected: [], onChange: vi.fn() } });
    const cells = () => Array.from(foot()!.querySelectorAll('td')).map((td) => td.textContent);
    expect(cells()).toEqual(['', 'Totales', '', '1550']);
    expect(foot()!.querySelector('tr')).toHaveClass('font-bold');
    fireEvent.click(sortButton('Total'));
    expect(cells()).toEqual(['', 'Totales', '', '1550']);
  });

  it('la función del pie recibe las filas en el orden que se ve', () => {
    table({
      columns: [{ ...COLUMNS[0], footer: (rows) => rows.map((o) => o.id).join('') }],
      defaultSort: { key: 'number', direction: 'asc' },
      pagination: { pageSize: 1 },
    });
    expect(foot()).toHaveTextContent('dbac');
  });

  it('sin `footer` en ninguna columna, sin filas o con la columna oculta no hay pie', () => {
    const { rerender } = table();
    expect(foot()).toBeNull();
    rerender(<DataTable<Order> {...props({ columns, rows: [] })} />);
    expect(foot()).toBeNull();
    rerender(<DataTable<Order> {...props({ columns: [{ ...columns[0], hidden: true }, columns[1]] })} />);
    expect(foot()).toBeNull();
  });
});

describe('filas que se abren', () => {
  const renderExpanded = (o: Order) => <p>Detalle de la {o.number}</p>;
  const toggle = (number: string) => screen.getByRole('button', { name: `Detalle de ${number}` });

  it('un botón al principio abre y cierra; puede haber varias abiertas y no abre la ficha', () => {
    const onRowClick = vi.fn();
    table({ renderExpanded, onRowClick, rowLabel: (o) => o.number });
    expect(rowOf('Orden 10').querySelector('td button')).toBe(toggle('Orden 10'));
    expect(toggle('Orden 10')).toHaveAttribute('aria-expanded', 'false');
    expect(toggle('Orden 10')).not.toHaveAttribute('aria-controls');
    expect(screen.queryByText('Detalle de la Orden 10')).toBeNull();
    fireEvent.click(toggle('Orden 10'));
    fireEvent.click(toggle('Orden 9'));
    expect(toggle('Orden 10')).toHaveAttribute('aria-expanded', 'true');
    const detail = screen.getByText('Detalle de la Orden 10').closest('td')!;
    expect(detail).toHaveAttribute('colspan', '6');
    expect(document.getElementById(toggle('Orden 10').getAttribute('aria-controls')!)).toContainElement(detail);
    expect(screen.getByText('Detalle de la Orden 9')).toBeInTheDocument();
    expect(rowOf('Orden 10').nextElementSibling).toContainElement(detail);
    fireEvent.click(toggle('Orden 10'));
    expect(screen.queryByText('Detalle de la Orden 10')).toBeNull();
    expect(screen.getByText('Detalle de la Orden 9')).toBeInTheDocument();
    fireEvent.click(screen.getByText('Detalle de la Orden 9'));
    expect(onRowClick).not.toHaveBeenCalled();
  });

  it('sin `rowLabel` el botón nombra la fila por su número', () => {
    table({ renderExpanded });
    expect(screen.getByRole('button', { name: 'Detalle de fila 2' })).toBeInTheDocument();
  });

  it('controlado: muestra las que le dicen y avisa el cambio', () => {
    const onExpandedChange = vi.fn();
    table({ renderExpanded, rowLabel: (o) => o.number, expanded: ['b'], onExpandedChange });
    expect(screen.getByText('Detalle de la Orden 9')).toBeInTheDocument();
    fireEvent.click(toggle('Orden 10'));
    expect(onExpandedChange).toHaveBeenLastCalledWith(['b', 'a']);
    expect(screen.queryByText('Detalle de la Orden 10')).toBeNull();
    fireEvent.click(toggle('Orden 9'));
    expect(onExpandedChange).toHaveBeenLastCalledWith([]);
  });

  it('sin `renderExpanded` no hay botón ni columna de más', () => {
    table();
    expect(screen.queryByRole('button', { name: /Detalle/ })).toBeNull();
    expect(bodyRows()[0].querySelectorAll('td')).toHaveLength(4);
  });
});

describe('título y vacío', () => {
  it('`caption` se ve arriba y `label` sigue siendo el nombre', () => {
    table({ caption: 'Órdenes de hoy' });
    expect(screen.getByRole('table', { name: 'Órdenes' })).toBeInTheDocument();
    const caption = screen.getByRole('table').querySelector('caption')!;
    expect(caption).toHaveTextContent('Órdenes de hoy');
    expect(caption).not.toHaveClass('sr-only');
  });

  it('sin `caption` no hay título', () => {
    table();
    expect(screen.getByRole('table').querySelector('caption')).toBeNull();
  });

  it('el vacío abarca también las columnas de casillas, apertura y flecha', () => {
    table({
      rows: [],
      onRowClick: vi.fn(),
      renderExpanded: () => null,
      selection: { selected: [], onChange: vi.fn() },
    });
    expect(screen.getByText('No hay resultados').closest('td')).toHaveAttribute('colspan', '7');
    expect(screen.getByRole('checkbox', { name: 'Marcar todas' })).toBeDisabled();
  });
});

describe('500 filas', () => {
  it('con orden, selección y paginado responde en menos de un segundo', () => {
    const rows = many(500);
    function Big() {
      const [selected, setSelected] = useState<string[]>([]);
      return (
        <DataTable<Order>
          label="Órdenes"
          columns={COLUMNS}
          rows={rows}
          rowKey={key}
          rowLabel={rowName}
          onRowClick={() => undefined}
          selection={{ selected, onChange: setSelected }}
          pagination={{ pageSize: 25 }}
        />
      );
    }
    // En frío se mediría además la compilación de React y Testing Library, que no es de la tabla.
    render(<DataTable<Order> {...props()} />).unmount();
    const start = performance.now();
    render(<Big />);
    const element = screen.getByRole('table');
    fireEvent.click(element.querySelectorAll('thead button')[1]);
    fireEvent.click(element.querySelector('thead input')!);
    fireEvent.click(next());
    const elapsed = performance.now() - start;
    expect(screen.getByText('26–50 de 500')).toBeInTheDocument();
    expect(screen.getByText('Selección: 500')).toBeInTheDocument();
    expect(within(element).getAllByRole('checkbox')).toHaveLength(26);
    expect(elapsed).toBeLessThan(1000);
  });
});
