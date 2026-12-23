/** Contrato de `DataTable`: clic en la fila, teclado, estado de la fila y `RowActions`. */
import '@testing-library/jest-dom/vitest';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { act, fireEvent, render, screen } from '@testing-library/react';
import { useLayoutEffect, useRef } from 'react';
import { createPortal } from 'react-dom';
import { DataTable, RowActions, type DataTableColumn, type DataTableProps } from '../src/ui';
import { bodyRows, COLUMNS, key, ORDERS, rowIds, rowName, rowOf, type Order } from './support/tabla';

const props = (extra: Partial<DataTableProps<Order>> = {}): DataTableProps<Order> => ({
  label: 'Órdenes',
  columns: COLUMNS,
  rows: ORDERS,
  rowKey: key,
  onRowClick: () => undefined,
  ...extra,
});
const table = (extra: Partial<DataTableProps<Order>> = {}) => render(<DataTable<Order> {...props(extra)} />);

const focus = (element: HTMLElement) => act(() => element.focus());
const press = (name: string, init: object = {}) => fireEvent.keyDown(document.activeElement!, { key: name, ...init });
const tabStops = () => bodyRows().map((row) => row.getAttribute('tabindex'));

afterEach(() => window.getSelection()?.removeAllRanges());
afterEach(() => vi.restoreAllMocks());

/** El navegador suelta el foco de lo que se muda de lugar; jsdom no. */
function loseFocusWhenMoved() {
  for (const method of ['insertBefore', 'appendChild'] as const) {
    const original = Node.prototype[method] as (this: Node, ...args: Node[]) => Node;
    vi.spyOn(Node.prototype, method).mockImplementation(function (this: Node, ...args: Node[]) {
      const active = document.activeElement as HTMLElement | null;
      if (active && active !== document.body && args[0].contains(active)) active.blur();
      return original.apply(this, args) as never;
    });
  }
}

/** Una columna con todo lo que puede haber adentro de una fila. */
const controls: DataTableColumn<Order> = {
  key: 'controls',
  header: 'Controles',
  cell: (o) =>
    o.id === 'a' ? (
      <>
        <button type="button">
          <span>botón</span>
        </button>
        <a href="#x">link</a>
        <input aria-label="campo" />
        <select aria-label="lista">
          <option>uno</option>
        </select>
        <textarea aria-label="área" />
        <label>etiqueta</label>
        <span role="button">rol botón</span>
        <span role="menuitem">rol menú</span>
        <span role="checkbox" aria-checked="false">
          rol casilla
        </span>
        <span role="switch" aria-checked="false">
          rol interruptor
        </span>
        <span tabIndex={-1}>con tabindex</span>
        <span contentEditable suppressContentEditableWarning>
          editable
        </span>
        <span data-no-row-click>
          <b>marcado aparte</b>
        </span>
        <span>texto suelto</span>
        {createPortal(<div>menú colgado del body</div>, document.body)}
      </>
    ) : null,
};

describe('clic en la fila', () => {
  it('un clic, Enter o Espacio en algo interactivo de adentro no abre la fila', () => {
    const onRowClick = vi.fn();
    table({ onRowClick, columns: [...COLUMNS, controls] });
    const targets = [
      screen.getByText('botón'),
      screen.getByRole('button', { name: 'botón' }),
      screen.getByText('link'),
      screen.getByRole('textbox', { name: 'campo' }),
      screen.getByRole('combobox', { name: 'lista' }),
      screen.getByRole('textbox', { name: 'área' }),
      screen.getByText('etiqueta'),
      screen.getByText('rol botón'),
      screen.getByText('rol menú'),
      screen.getByText('rol casilla'),
      screen.getByText('rol interruptor'),
      screen.getByText('con tabindex'),
      screen.getByText('editable'),
      screen.getByText('marcado aparte'),
      screen.getByText('menú colgado del body'),
    ];
    for (const target of targets) {
      fireEvent.click(target);
      fireEvent.keyDown(target, { key: 'Enter' });
      fireEvent.keyDown(target, { key: ' ' });
      expect(onRowClick, target.textContent || target.getAttribute('aria-label')!).not.toHaveBeenCalled();
    }
    fireEvent.click(screen.getByText('texto suelto'));
    expect(onRowClick).toHaveBeenCalledTimes(1);
  });

  it('seleccionar texto de la fila para copiarlo no la abre; lo seleccionado en otro lado no molesta', () => {
    const onRowClick = vi.fn();
    table({ onRowClick });
    const select = (node: Node) => {
      const range = document.createRange();
      range.selectNodeContents(node);
      window.getSelection()!.removeAllRanges();
      window.getSelection()!.addRange(range);
    };
    select(screen.getByText('Pérez Ana'));
    fireEvent.click(screen.getByText('Pérez Ana'));
    expect(onRowClick).not.toHaveBeenCalled();
    select(screen.getByText('Zárate Luis'));
    fireEvent.click(screen.getByText('Pérez Ana'));
    expect(onRowClick).toHaveBeenCalledTimes(1);
    window.getSelection()!.collapse(screen.getByText('Pérez Ana').firstChild, 0);
    fireEvent.click(screen.getByText('Pérez Ana'));
    expect(onRowClick).toHaveBeenCalledTimes(2);
  });

  it('un clic común sobre texto que ya estaba seleccionado la abre: el navegador todavía no la soltó', () => {
    const onRowClick = vi.fn();
    table({ onRowClick });
    const name = screen.getByText('Pérez Ana');
    const select = (end: number) => window.getSelection()!.setBaseAndExtent(name.firstChild!, 0, name.firstChild!, end);
    select(5);
    fireEvent.mouseDown(name);
    fireEvent.click(name);
    expect(onRowClick).toHaveBeenCalledTimes(1);
    // Lo que se selecciona entre apretar y soltar sí es seleccionar.
    fireEvent.mouseDown(name);
    select(3);
    fireEvent.click(name);
    expect(onRowClick).toHaveBeenCalledTimes(1);
    // Y lo anotado al apretar no vale para el gesto siguiente.
    select(5);
    fireEvent.click(name);
    expect(onRowClick).toHaveBeenCalledTimes(1);
  });

  it('si al soltar ya no queda nada seleccionado, abre', () => {
    const onRowClick = vi.fn();
    table({ onRowClick });
    const name = screen.getByText('Pérez Ana');
    window.getSelection()!.setBaseAndExtent(name.firstChild!, 0, name.firstChild!, 5);
    fireEvent.mouseDown(name);
    window.getSelection()!.collapse(name.firstChild, 2);
    fireEvent.click(name);
    expect(onRowClick).toHaveBeenCalledTimes(1);
  });

  it('una selección que empieza en otra fila y termina en ésta tampoco la abre', () => {
    const onRowClick = vi.fn();
    table({ onRowClick });
    const from = screen.getByText('Álvarez Juan').firstChild!;
    const to = screen.getByText('Pérez Ana').firstChild!;
    window.getSelection()!.setBaseAndExtent(from, 2, to, 1);
    fireEvent.click(screen.getByText('Pérez Ana'));
    window.getSelection()!.setBaseAndExtent(to, 1, from, 2);
    fireEvent.click(screen.getByText('Pérez Ana'));
    expect(onRowClick).not.toHaveBeenCalled();
  });
});

describe('teclado', () => {
  it('las filas son una sola parada de Tab', () => {
    table();
    expect(tabStops()).toEqual(['0', '-1', '-1', '-1']);
  });

  it('flechas, Inicio y Fin mueven el foco entre filas sin salirse', () => {
    table();
    const rows = bodyRows();
    focus(rows[0]);
    const steps: Array<[string, number]> = [
      ['ArrowUp', 0],
      ['ArrowDown', 1],
      ['ArrowDown', 2],
      ['ArrowUp', 1],
      ['End', 3],
      ['ArrowDown', 3],
      ['Home', 0],
    ];
    for (const [name, index] of steps) {
      expect(press(name), `${name} no debe desplazar la página`).toBe(false);
      expect(rows[index], name).toHaveFocus();
      expect(tabStops()[index], name).toBe('0');
      expect(tabStops().filter((stop) => stop === '0')).toHaveLength(1);
    }
  });

  it('con Ctrl, Alt o Meta las teclas quedan para el navegador', () => {
    const onRowClick = vi.fn();
    table({ onRowClick });
    const rows = bodyRows();
    focus(rows[0]);
    for (const modifier of ['ctrlKey', 'altKey', 'metaKey']) {
      expect(press('ArrowDown', { [modifier]: true })).toBe(true);
      expect(rows[0]).toHaveFocus();
      press('Enter', { [modifier]: true });
    }
    expect(onRowClick).not.toHaveBeenCalled();
  });

  it('Enter no sigue de largo y, sin selección, Espacio queda para el navegador', () => {
    table();
    focus(bodyRows()[0]);
    expect(press('Enter')).toBe(false);
    expect(press(' ')).toBe(true);
  });

  it('con `onRowClick` cada fila lleva la flecha al final', () => {
    table();
    for (const row of bodyRows()) expect(row.querySelector('td:last-child svg')).not.toBeNull();
  });

  it('Enter abre y Espacio no abre', () => {
    const onRowClick = vi.fn();
    table({ onRowClick });
    focus(bodyRows()[1]);
    press('Enter');
    expect(onRowClick).toHaveBeenLastCalledWith(ORDERS[1]);
    press(' ');
    expect(onRowClick).toHaveBeenCalledTimes(1);
  });

  it('las flechas dentro de un campo de la fila no mueven las filas', () => {
    table({ columns: [...COLUMNS, controls] });
    const input = screen.getByRole('textbox', { name: 'campo' });
    focus(input);
    expect(press('ArrowDown')).toBe(true);
    expect(input).toHaveFocus();
  });

  it('volver con Tab cae en la última fila usada, aunque se haya enfocado un botón de adentro', () => {
    table({ columns: [...COLUMNS, controls] });
    focus(bodyRows()[2]);
    expect(tabStops()).toEqual(['-1', '-1', '0', '-1']);
    focus(screen.getByRole('button', { name: 'botón' }));
    expect(tabStops()).toEqual(['0', '-1', '-1', '-1']);
  });

  it('la parada de Tab arranca en la fila abierta', () => {
    table({ isRowActive: (o) => o.id === 'c' });
    expect(tabStops()).toEqual(['-1', '-1', '0', '-1']);
  });

  it('sin `onRowClick` las filas no son paradas de Tab ni responden a las flechas', () => {
    table({ onRowClick: undefined, columns: [...COLUMNS, controls], isRowActive: (o) => o.id === 'b' });
    expect(tabStops()).toEqual([null, null, null, null]);
  });

  it('una fila que desaparece estando enfocada pasa el foco a la vecina', () => {
    const { rerender } = table();
    focus(bodyRows()[1]);
    rerender(<DataTable<Order> {...props({ rows: ORDERS.filter((o) => o.id !== 'b') })} />);
    expect(rowOf('Orden 100')).toHaveFocus();
    expect(tabStops()).toEqual(['-1', '0', '-1']);
    focus(bodyRows()[2]);
    rerender(<DataTable<Order> {...props({ rows: [ORDERS[0]] })} />);
    expect(rowOf('Orden 10')).toHaveFocus();
  });

  it('si desaparece la fila cuyo botón tenía el foco, también pasa a la vecina', () => {
    const { rerender } = table({ columns: [...COLUMNS, controls] });
    focus(screen.getByRole('button', { name: 'botón' }));
    rerender(<DataTable<Order> {...props({ columns: [...COLUMNS, controls], rows: ORDERS.slice(1) })} />);
    expect(rowOf('Orden 9')).toHaveFocus();
  });

  it('sin filas navegables el foco va al primer control de la vecina', () => {
    const columns: DataTableColumn<Order>[] = [
      ...COLUMNS,
      { key: 'e', header: 'Acciones', cell: (o) => <button type="button">{`Borrar ${o.number}`}</button> },
    ];
    const { rerender } = table({ columns, onRowClick: undefined });
    focus(screen.getByRole('button', { name: 'Borrar Orden 9' }));
    rerender(
      <DataTable<Order> {...props({ columns, onRowClick: undefined, rows: ORDERS.filter((o) => o.id !== 'b') })} />,
    );
    expect(screen.getByRole('button', { name: 'Borrar Orden 100' })).toHaveFocus();
  });

  it('si la fila enfocada se muda, el foco vuelve al mismo control de adentro', () => {
    const columns: DataTableColumn<Order>[] = [
      ...COLUMNS,
      { key: 'e', header: 'Acciones', cell: (o) => <button type="button">{`Borrar ${o.number}`}</button> },
    ];
    const [a, b, c, d] = ORDERS;
    const { rerender } = table({ columns });
    focus(screen.getByRole('button', { name: 'Borrar Orden 9' }));
    loseFocusWhenMoved();
    rerender(<DataTable<Order> {...props({ columns, rows: [a, c, d, b] })} />);
    expect(rowIds()).toEqual(['a', 'c', 'd', 'b']);
    expect(screen.getByRole('button', { name: 'Borrar Orden 9' })).toHaveFocus();
  });

  it('la vecina es la del lugar donde estaba la fila la última vez, no donde se enfocó', () => {
    const [a, b, c, d] = ORDERS;
    const { rerender } = table();
    focus(bodyRows()[3]);
    rerender(<DataTable<Order> {...props({ rows: [d, a, b, c] })} />);
    expect(rowOf('Orden 2')).toHaveFocus();
    rerender(<DataTable<Order> {...props({ rows: [a, b, c] })} />);
    expect(rowOf('Orden 10')).toHaveFocus();
  });

  it('si en el mismo cambio otra cosa toma el foco, no se lo saca', () => {
    function Grab({ now }: { now: boolean }) {
      const ref = useRef<HTMLInputElement>(null);
      useLayoutEffect(() => {
        if (now) ref.current!.focus();
      }, [now]);
      return <input ref={ref} aria-label="buscador" />;
    }
    const view = (now: boolean) => (
      <>
        <Grab now={now} />
        <DataTable<Order> {...props()} />
      </>
    );
    const { rerender } = render(view(false));
    focus(bodyRows()[1]);
    rerender(view(true));
    expect(screen.getByRole('textbox', { name: 'buscador' })).toHaveFocus();
  });

  it('si la fila sigue pero el control enfocado ya no está, el foco queda en la fila', () => {
    const columns = (withButton: boolean): DataTableColumn<Order>[] => [
      ...COLUMNS,
      { key: 'e', header: 'Acciones', cell: () => (withButton ? <button type="button">Cobrar</button> : 'Cobrada') },
    ];
    const { rerender } = table({ columns: columns(true), rows: [ORDERS[0], ORDERS[1]] });
    focus(screen.getAllByRole('button', { name: 'Cobrar' })[1]);
    rerender(<DataTable<Order> {...props({ columns: columns(false), rows: [ORDERS[0], ORDERS[1]] })} />);
    expect(rowOf('Orden 9')).toHaveFocus();
  });

  it('si al cerrarse algo en el mismo cambio devuelve el foco a otro lado, no se lo saca', () => {
    function Closing() {
      // Como un diálogo: al desmontarse devuelve el foco (React no avisa lo que pasa en ese momento).
      useLayoutEffect(() => () => document.getElementById('volver')!.focus(), []);
      return null;
    }
    const view = (open: boolean) => (
      <>
        <input id="volver" aria-label="buscador" />
        {open && <Closing />}
        <DataTable<Order> {...props({ rows: open ? ORDERS : ORDERS.filter((o) => o.id !== 'b') })} />
      </>
    );
    const { rerender } = render(view(true));
    focus(bodyRows()[1]);
    rerender(view(false));
    expect(screen.getByRole('textbox', { name: 'buscador' })).toHaveFocus();
  });

  it('enfocar algo que cuelga del body (un menú de la fila) no cambia la parada de Tab', () => {
    const columns: DataTableColumn<Order>[] = [
      ...COLUMNS,
      {
        key: 'm',
        header: 'Menú',
        cell: (o) => createPortal(<button type="button">{`Menú ${o.number}`}</button>, document.body),
      },
    ];
    table({ columns });
    focus(screen.getByRole('button', { name: 'Menú Orden 100' }));
    expect(tabStops()).toEqual(['0', '-1', '-1', '-1']);
  });

  it('si la última usada ya no está, la parada de Tab vuelve a la primera', () => {
    const { rerender } = table();
    focus(bodyRows()[1]);
    act(() => bodyRows()[1].blur());
    rerender(<DataTable<Order> {...props({ rows: ORDERS.filter((o) => o.id !== 'b') })} />);
    expect(tabStops()).toEqual(['0', '-1', '-1']);
  });

  it('no se roba el foco que la persona ya puso en otro lado', () => {
    const { rerender } = render(
      <>
        <button type="button">afuera</button>
        <DataTable<Order> {...props()} />
      </>,
    );
    focus(bodyRows()[1]);
    focus(screen.getByRole('button', { name: 'afuera' }));
    act(() => screen.getByRole('button', { name: 'afuera' }).blur());
    rerender(
      <>
        <button type="button">afuera</button>
        <DataTable<Order> {...props({ rows: ORDERS.slice(2) })} />
      </>,
    );
    expect(document.body).toHaveFocus();
  });
});

describe('nombre y estado de la fila', () => {
  it('`rowLabel` es el nombre de la fila para lectores', () => {
    table({ rowLabel: rowName });
    expect(screen.getByRole('row', { name: 'orden 10, Pérez Ana' })).toBeInTheDocument();
  });

  it('la fila abierta queda resaltada y con `aria-current`', () => {
    table({ isRowActive: (o) => o.id === 'b' });
    expect(rowOf('Orden 9')).toHaveAttribute('aria-current', 'true');
    expect(rowOf('Orden 9')).toHaveAttribute('data-active');
    expect(rowOf('Orden 10')).not.toHaveAttribute('aria-current');
    expect(rowOf('Orden 10')).not.toHaveAttribute('data-active');
  });

  it.each([
    ['warn', 'bg-deva-warn-bg'],
    ['danger', 'bg-deva-danger-bg'],
    ['ok', 'bg-deva-ok-bg'],
    ['muted', 'bg-deva-surface-2'],
  ] as const)('`rowTone` %s pinta el fondo de la fila', (tone, className) => {
    table({ rowTone: (o) => (o.id === 'a' ? tone : null) });
    expect(rowOf('Orden 10')).toHaveAttribute('data-tone', tone);
    expect(rowOf('Orden 10')).toHaveClass(className);
    expect(rowOf('Orden 9')).not.toHaveAttribute('data-tone');
    expect(rowOf('Orden 9')).not.toHaveClass(className);
  });

  it('la fila abierta manda sobre su tono', () => {
    table({ isRowActive: (o) => o.id === 'a', rowTone: () => 'danger' });
    expect(rowOf('Orden 10')).not.toHaveClass('bg-deva-danger-bg');
    expect(rowOf('Orden 9')).toHaveClass('bg-deva-danger-bg');
  });
});

describe('RowActions', () => {
  const actions = (chevron?: boolean) => (
    <RowActions chevron={chevron}>
      <button type="button" disabled>
        uno
      </button>
    </RowActions>
  );

  it('alinea los botones al final, separados 4 px, y la flecha es opcional', () => {
    const { container, rerender } = render(actions());
    expect(container.firstChild).toHaveClass('justify-end', 'gap-1');
    expect(container.querySelector('svg')).toBeNull();
    rerender(actions(true));
    const arrow = container.querySelector('svg')!;
    expect(arrow).toHaveAttribute('aria-hidden');
  });

  it('un clic entre los botones (o en uno apagado) no abre la fila; en la flecha sí', () => {
    const onRowClick = vi.fn();
    table({ onRowClick, rows: [ORDERS[0]], columns: [{ key: 'a', header: 'Acciones', cell: () => actions(true) }] });
    fireEvent.click(screen.getByRole('button', { name: 'uno' }).parentElement!);
    expect(onRowClick).not.toHaveBeenCalled();
    fireEvent.click(bodyRows()[0].querySelector('td svg')!);
    expect(onRowClick).toHaveBeenCalledTimes(1);
  });

  it('suma `className` y pasa el resto de los atributos', () => {
    render(
      <RowActions className="w-40" data-testid="acciones">
        x
      </RowActions>,
    );
    expect(screen.getByTestId('acciones')).toHaveClass('w-40', 'justify-end');
  });
});
