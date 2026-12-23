/** Contrato de `DataTable`: selección. */
import '@testing-library/jest-dom/vitest';
import { describe, expect, it, vi } from 'vitest';
import { act, fireEvent, render, screen } from '@testing-library/react';
import { useState } from 'react';
import { DataTable, type DataTableProps, type DataTableSelection } from '../src/ui';
import {
  bodyRows,
  COLUMNS,
  header,
  key,
  ORDERS,
  rowIds,
  rowName,
  rowOf,
  sortButton,
  type Order,
} from './support/tabla';

type Extra = Partial<DataTableProps<Order>> & {
  initial?: string[];
  onChange?: (ids: string[]) => void;
  selection_?: Partial<DataTableSelection<Order>>;
};

function Harness({ initial = [], onChange, selection_, ...extra }: Extra) {
  const [selected, setSelected] = useState<string[]>(initial);
  return (
    <DataTable<Order>
      label="Órdenes"
      columns={COLUMNS}
      rows={ORDERS}
      rowKey={key}
      {...extra}
      selection={{
        selected,
        onChange: (ids) => {
          setSelected(ids);
          onChange?.(ids);
        },
        label: (o) => o.number.toLowerCase(),
        ...selection_,
      }}
    />
  );
}

const box = (name: string) => screen.getByRole('checkbox', { name });
const all = () => box('Marcar todas');
const marked = () =>
  screen
    .getAllByRole('checkbox')
    .slice(1)
    .filter((b) => (b as HTMLInputElement).checked)
    .map((b) => b.getAttribute('aria-label')!.replace('Marcar orden ', ''));

describe('selección', () => {
  it('cada casilla dice qué fila marca, en la primera columna', () => {
    render(<Harness />);
    expect(screen.getAllByRole('checkbox').map((b) => b.getAttribute('aria-label'))).toEqual([
      'Marcar todas',
      'Marcar orden 10',
      'Marcar orden 9',
      'Marcar orden 100',
      'Marcar orden 2',
    ]);
    expect(rowOf('Orden 10').querySelector('td input')).toBe(box('Marcar orden 10'));
  });

  it('sin `label` usa `rowLabel` y, sin ninguno, el número de fila que se ve', () => {
    const { rerender } = render(<Harness selection_={{ label: undefined }} rowLabel={rowName} />);
    expect(box('Marcar orden 10, Pérez Ana')).toBeInTheDocument();
    rerender(<Harness selection_={{ label: undefined }} pagination={{ pageSize: 2, page: 2 }} />);
    expect(box('Marcar fila 3')).toBeInTheDocument();
    expect(box('Marcar fila 4')).toBeInTheDocument();
  });

  it('marcar y desmarcar una fila avisa los ids, sin abrirla', () => {
    const onChange = vi.fn();
    const onRowClick = vi.fn();
    render(<Harness onChange={onChange} onRowClick={onRowClick} />);
    fireEvent.click(box('Marcar orden 9'));
    expect(onChange).toHaveBeenLastCalledWith(['b']);
    fireEvent.click(box('Marcar orden 10'));
    expect(onChange).toHaveBeenLastCalledWith(['b', 'a']);
    fireEvent.click(box('Marcar orden 9'));
    expect(onChange).toHaveBeenLastCalledWith(['a']);
    // El margen de la casilla tampoco abre la fila.
    fireEvent.click(box('Marcar orden 9').closest('td')!);
    expect(onRowClick).not.toHaveBeenCalled();
  });

  it('la de la cabecera marca y desmarca todas las filas, no sólo la página, y queda a medias', () => {
    const onChange = vi.fn();
    render(<Harness onChange={onChange} pagination={{ pageSize: 2 }} />);
    expect(all()).not.toBeChecked();
    expect(all()).not.toBePartiallyChecked();
    fireEvent.click(box('Marcar orden 9'));
    expect(all()).toBePartiallyChecked();
    expect(all()).not.toBeChecked();
    fireEvent.click(all());
    expect(onChange).toHaveBeenLastCalledWith(['b', 'a', 'c', 'd']);
    expect(all()).toBeChecked();
    expect(all()).not.toBePartiallyChecked();
    fireEvent.click(all());
    expect(onChange).toHaveBeenLastCalledWith([]);
  });

  it('conserva los ids que no están en las filas', () => {
    const onChange = vi.fn();
    render(<Harness initial={['z']} onChange={onChange} />);
    expect(all()).not.toBePartiallyChecked();
    fireEvent.click(all());
    expect(onChange).toHaveBeenLastCalledWith(['z', 'a', 'b', 'c', 'd']);
    fireEvent.click(box('Marcar orden 10'));
    expect(onChange).toHaveBeenLastCalledWith(['z', 'b', 'c', 'd']);
    fireEvent.click(all());
    fireEvent.click(all());
    expect(onChange).toHaveBeenLastCalledWith(['z']);
  });

  it('las que no se pueden marcar quedan apagadas, fuera de «todas», y dicen por qué', () => {
    const onChange = vi.fn();
    render(
      <Harness
        onChange={onChange}
        selection_={{ isRowSelectable: (o) => o.id !== 'b', selectableReason: () => 'Ya está facturada' }}
      />,
    );
    expect(box('Marcar orden 9')).toBeDisabled();
    expect(box('Marcar orden 10')).toBeEnabled();
    expect(rowOf('Orden 9')).toHaveTextContent('Ya está facturada');
    expect(rowOf('Orden 10')).not.toHaveTextContent('Ya está facturada');
    fireEvent.click(all());
    expect(onChange).toHaveBeenLastCalledWith(['a', 'c', 'd']);
    expect(all()).toBeChecked();
    expect(all()).not.toBePartiallyChecked();
  });

  it('el motivo aparece como globito al pasar el mouse', async () => {
    vi.useFakeTimers();
    render(<Harness selection_={{ isRowSelectable: () => false, selectableReason: (o) => `Motivo ${o.id}` }} />);
    fireEvent.pointerEnter(box('Marcar orden 10').closest('[data-reason]')!.firstElementChild!);
    act(() => void vi.advanceTimersByTime(400));
    expect(screen.getByRole('tooltip')).toHaveTextContent('Motivo a');
    vi.useRealTimers();
  });

  it('si ninguna se puede marcar, la de la cabecera queda apagada', () => {
    render(<Harness selection_={{ isRowSelectable: () => false }} />);
    expect(all()).toBeDisabled();
    expect(all()).not.toBeChecked();
  });

  it('Mayús+clic marca el tramo desde la última tocada, en el orden que se ve', () => {
    render(<Harness />);
    fireEvent.click(sortButton('Número'));
    expect(rowIds()).toEqual(['d', 'b', 'a', 'c']);
    fireEvent.click(box('Marcar orden 2'));
    fireEvent.click(box('Marcar orden 10'), { shiftKey: true });
    expect(marked()).toEqual(['2', '9', '10']);
    // La última tocada pasa a ser la «orden 10»: ahora hacia atrás, desmarcando.
    fireEvent.click(box('Marcar orden 9'), { shiftKey: true });
    expect(marked()).toEqual(['2']);
    // Un clic sin Mayús después de uno con Mayús marca sólo esa.
    fireEvent.click(box('Marcar orden 100'));
    expect(marked()).toEqual(['2', '100']);
  });

  it('Mayús+clic sobre el dibujo de la casilla también marca el tramo', () => {
    render(<Harness />);
    fireEvent.click(box('Marcar orden 10'));
    const drawing = box('Marcar orden 100').nextElementSibling as HTMLElement;
    fireEvent.mouseDown(drawing, { shiftKey: true });
    fireEvent.click(drawing, { shiftKey: true });
    expect(marked()).toEqual(['10', '9', '100']);
  });

  it('el Mayús se gasta en el cambio que lo usó', () => {
    render(<Harness />);
    fireEvent.click(box('Marcar orden 10'));
    fireEvent.click(box('Marcar orden 100'), { shiftKey: true });
    fireEvent.click(box('Marcar orden 10'), { shiftKey: true });
    expect(marked()).toEqual([]);
    fireEvent.click(box('Marcar orden 10'));
    expect(marked()).toEqual(['10']);
    // Sin apretar antes (un lector de pantalla), la casilla que usó Mayús ya no lo recuerda: marca sólo la suya.
    fireEvent.click(box('Marcar orden 100'));
    expect(marked()).toEqual(['10', '100']);
  });

  it('Mayús en un gesto anterior no contagia al siguiente', () => {
    render(<Harness />);
    fireEvent.click(box('Marcar orden 10'));
    fireEvent.click(box('Marcar orden 100').closest('td')!, { shiftKey: true });
    fireEvent.mouseDown(box('Marcar orden 100'));
    fireEvent.click(box('Marcar orden 100'));
    expect(marked()).toEqual(['10', '100']);
  });

  it('el tramo saltea las que no se pueden marcar', () => {
    render(<Harness selection_={{ isRowSelectable: (o) => o.id !== 'b' }} />);
    fireEvent.click(box('Marcar orden 10'));
    fireEvent.click(box('Marcar orden 100'), { shiftKey: true });
    expect(marked()).toEqual(['10', '100']);
  });

  it('Espacio en la fila la marca, con Mayús marca el tramo, y no desplaza la página', () => {
    const onRowClick = vi.fn();
    render(<Harness onRowClick={onRowClick} selection_={{ isRowSelectable: (o) => o.id !== 'd' }} />);
    act(() => bodyRows()[0].focus());
    expect(fireEvent.keyDown(bodyRows()[0], { key: ' ' })).toBe(false);
    expect(marked()).toEqual(['10']);
    fireEvent.keyDown(bodyRows()[2], { key: ' ', shiftKey: true });
    expect(marked()).toEqual(['10', '9', '100']);
    fireEvent.keyDown(bodyRows()[0], { key: ' ' });
    expect(marked()).toEqual(['9', '100']);
    fireEvent.keyDown(bodyRows()[3], { key: ' ' });
    expect(marked()).toEqual(['9', '100']);
    expect(onRowClick).not.toHaveBeenCalled();
  });
});

describe('barra de selección', () => {
  it('con algo marcado dice cuántas, muestra las acciones y deja desmarcar todo', () => {
    const onChange = vi.fn();
    const bar = vi.fn((ids: readonly string[]) => <button type="button">{`Imprimir ${ids.join(',')}`}</button>);
    render(<Harness onChange={onChange} selectionBar={bar} />);
    expect(screen.queryByText(/Selección/)).toBeNull();
    expect(screen.queryByRole('button', { name: 'Desmarcar todo' })).toBeNull();
    fireEvent.click(box('Marcar orden 9'));
    expect(screen.getByText('Selección: 1')).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Imprimir b' })).toBeInTheDocument();
    fireEvent.click(box('Marcar orden 10'));
    expect(screen.getByText('Selección: 2')).toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: 'Desmarcar todo' }));
    expect(onChange).toHaveBeenLastCalledWith([]);
    expect(screen.queryByText(/Selección/)).toBeNull();
  });

  it('cuenta también las marcadas de otras páginas y acepta acciones fijas', () => {
    render(<Harness initial={['z', 'y', 'x']} selectionBar={<span>acciones</span>} />);
    expect(screen.getByText('Selección: 3')).toBeInTheDocument();
    expect(screen.getByText('acciones')).toBeInTheDocument();
  });

  it('tapa la cabecera sin sacarla: los nombres de columna siguen y sus botones salen del Tab', () => {
    render(<Harness />);
    expect(sortButton('Paciente')).not.toHaveAttribute('tabindex');
    fireEvent.click(box('Marcar orden 9'));
    expect(header('Paciente')).toBeInTheDocument();
    expect(sortButton('Paciente')).toHaveAttribute('tabindex', '-1');
    expect(sortButton('Paciente').closest('[data-covered]')).not.toBeNull();
    expect(screen.getByText('Selección: 1').closest('[data-covered]')).toBeNull();
    fireEvent.click(box('Marcar orden 9'));
    expect(sortButton('Paciente').closest('[data-covered]')).toBeNull();
  });

  it('sin selección no hay casillas ni barra', () => {
    render(
      <DataTable label="Órdenes" columns={COLUMNS} rows={ORDERS} rowKey={key} selectionBar={<span>acciones</span>} />,
    );
    expect(screen.queryByRole('checkbox')).toBeNull();
    expect(screen.queryByText('acciones')).toBeNull();
  });
});
