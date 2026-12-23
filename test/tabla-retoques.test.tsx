/** Retoques de `DataTable` y `EditableCell` (DEVA-940). */
import '@testing-library/jest-dom/vitest';
import { useState } from 'react';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { act, cleanup, fireEvent, render, screen } from '@testing-library/react';
import { DataTable, EditableCell, type DataTableProps } from '../src/ui';

afterEach(cleanup);

type Row = { id: string; n: number };
const rows: Row[] = Array.from({ length: 60 }, (_, i) => ({ id: `r${i + 1}`, n: i + 1 }));
const table = (extra: Partial<DataTableProps<Row>> = {}) => (
  <DataTable<Row>
    label="t"
    columns={[{ key: 'n', header: 'N', cell: (r) => r.n }]}
    rows={rows}
    rowKey={(r) => r.id}
    {...extra}
  />
);
const choose = (size: string) => {
  fireEvent.click(screen.getByRole('combobox'));
  fireEvent.click(screen.getByRole('option', { name: size }));
};

describe('texto del cuerpo', () => {
  it('va en 14 px: un número suelto no queda más grande que el resto', () => {
    render(table());
    expect(screen.getByRole('table').querySelector('tbody')).toHaveClass('text-sm');
  });
});

describe('alineación', () => {
  it('la casilla no queda colgada en un renglón de texto y lo que va en línea se centra', () => {
    render(table({ selection: { selected: [], onChange: () => {} } }));
    for (const box of screen.getAllByRole('checkbox').slice(0, 2)) {
      expect(box.closest('label')!.parentElement).toHaveClass('flex');
    }
    expect(screen.getAllByRole('cell')[1]).toHaveClass('*:align-middle');
  });
});

describe('barra de selección', () => {
  const selection = { selected: ['r1', 'r2', 'r3'], onChange: () => {} };

  it('por defecto no tiene género: «Selección: 3»', () => {
    render(table({ selection }));
    expect(screen.getByText('Selección: 3')).toBeInTheDocument();
  });

  it('`countLabel` pone las palabras de la app', () => {
    render(table({ selection: { ...selection, countLabel: (n) => `${n} pacientes` } }));
    expect(screen.getByText('3 pacientes')).toBeInTheDocument();
    expect(screen.queryByText(/Selección/)).toBeNull();
  });
});

describe('`pagination.onPageSizeChange`', () => {
  it('avisa el tamaño elegido', () => {
    const onPageSizeChange = vi.fn();
    render(table({ pagination: { pageSize: 10, pageSizeOptions: [10, 25], onPageSizeChange } }));
    choose('25');
    expect(onPageSizeChange).toHaveBeenCalledWith(25);
    expect(screen.getByText('1–25 de 60')).toBeInTheDocument();
  });

  it('si la app lo recuerda, manda el suyo', () => {
    function App() {
      const [size, setSize] = useState(10);
      return table({
        pagination: {
          pageSize: size,
          pageSizeOptions: [10, 25, 50],
          onPageSizeChange: (n) => setSize(n === 25 ? 50 : n),
        },
      });
    }
    render(<App />);
    choose('25');
    expect(screen.getByText('1–50 de 60')).toBeInTheDocument();
  });

  it('una elección vieja no revive cuando la app vuelve al tamaño de antes', () => {
    const at = (pageSize: number) => table({ pagination: { pageSize, pageSizeOptions: [10, 25, 50] } });
    const { rerender } = render(at(10));
    choose('50');
    rerender(at(25));
    rerender(at(10));
    expect(screen.getByText('1–10 de 60')).toBeInTheDocument();
  });

  it('el pie es la `Pagination` simple', () => {
    render(table({ pagination: { pageSize: 10, pageSizeOptions: [10, 25] } }));
    expect(screen.getByRole('navigation', { name: 'Paginación' })).toBeInTheDocument();
    expect(screen.getByText('Filas')).toBeInTheDocument();
    expect(screen.queryByRole('button', { name: /^Ir a la página/ })).toBeNull();
  });
});

describe('`EditableCell`: la fila no crece al editar', () => {
  it('el campo va fuera del flujo: el alto lo sigue dando el texto', () => {
    render(<EditableCell label="Orden" value="12" onSave={() => {}} />);
    fireEvent.doubleClick(screen.getByRole('button'));
    const input = screen.getByRole('textbox');
    const holder = input.parentElement!.parentElement!;
    expect(holder).toHaveClass('absolute', 'top-1/2', '-translate-y-1/2');
    expect(holder.parentElement).toHaveClass('relative');
    expect(holder.previousElementSibling).toHaveTextContent('12');
  });

  it('con el campo abierto el motivo deja lugar a la mitad del campo que sobresale; en reposo, no', () => {
    render(<EditableCell label="Orden" value="12" validate={() => 'No se puede'} onSave={() => {}} />);
    fireEvent.doubleClick(screen.getByRole('button'));
    fireEvent.change(screen.getByRole('textbox'), { target: { value: '13' } });
    fireEvent.keyDown(screen.getByRole('textbox'), { key: 'Enter' });
    expect(screen.getByRole('alert')).toHaveClass('mt-3');
    // Al salir del campo se descarta y el motivo queda pegado al valor.
    act(() => screen.getByRole('textbox').blur());
    expect(screen.queryByRole('textbox')).toBeNull();
    expect(screen.getByRole('alert')).toHaveClass('mt-1');
  });
});
