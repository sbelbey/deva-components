/** Contrato de `Pagination`: lo que suma para las listas y tablas de DEVA. */
import '@testing-library/jest-dom/vitest';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import { Pagination } from '../src/ui';

afterEach(cleanup);

const button = (name: string) => screen.getByRole('button', { name });
const pageButtons = () => screen.queryAllByRole('button', { name: /^(Ir a la página|Página \d)/ });

describe('paginado de tabla (`variant="simple"`)', () => {
  it('en castellano: «Filas», el tramo y las flechas, sin números', () => {
    render(
      <Pagination
        variant="simple"
        page={1}
        pageSize={50}
        total={120}
        pageSizeOptions={[50, 100]}
        onChange={vi.fn()}
        onPageSizeChange={vi.fn()}
      />,
    );
    expect(screen.getByText('Filas')).toBeInTheDocument();
    expect(screen.getByText('1–50 de 120')).toBeInTheDocument();
    expect(button('Página siguiente')).toBeEnabled();
    expect(pageButtons()).toHaveLength(0);
  });

  it('sin `pageCount` lo saca del total y del tamaño', () => {
    const onChange = vi.fn();
    const { rerender } = render(<Pagination variant="simple" page={2} pageSize={50} total={120} onChange={onChange} />);
    fireEvent.click(button('Página siguiente'));
    expect(onChange).toHaveBeenLastCalledWith(3);
    fireEvent.click(button('Página anterior'));
    expect(onChange).toHaveBeenLastCalledWith(1);
    rerender(<Pagination variant="simple" page={3} pageSize={50} total={120} onChange={onChange} />);
    expect(button('Página siguiente')).toBeDisabled();
    expect(screen.getByText('101–120 de 120')).toBeInTheDocument();
    rerender(<Pagination variant="simple" page={1} pageSize={50} total={120} onChange={onChange} />);
    expect(button('Página anterior')).toBeDisabled();
  });
});

describe('«Primera página» y «Última página»', () => {
  it('sólo con `showFirstLast`', () => {
    render(<Pagination page={3} pageCount={9} onChange={vi.fn()} />);
    expect(screen.queryByRole('button', { name: 'Primera página' })).toBeNull();
    expect(screen.queryByRole('button', { name: 'Última página' })).toBeNull();
  });

  it.each(['pages', 'simple'] as const)('%s: van a las puntas y se apagan estando ahí', (variant) => {
    const onChange = vi.fn();
    const at = (page: number) => (
      <Pagination variant={variant} showFirstLast page={page} pageCount={9} onChange={onChange} />
    );
    const { rerender } = render(at(3));
    fireEvent.click(button('Primera página'));
    expect(onChange).toHaveBeenLastCalledWith(1);
    fireEvent.click(button('Última página'));
    expect(onChange).toHaveBeenLastCalledWith(9);
    const names = screen.getAllByRole('button').map((node) => node.getAttribute('aria-label'));
    expect(names[0]).toBe('Primera página');
    expect(names[1]).toBe('Página anterior');
    expect(names.slice(-2)).toEqual(['Página siguiente', 'Última página']);
    rerender(at(1));
    expect(button('Primera página')).toBeDisabled();
    expect(button('Última página')).toBeEnabled();
    rerender(at(9));
    expect(button('Primera página')).toBeEnabled();
    expect(button('Última página')).toBeDisabled();
  });

  it('`disabled` también las apaga, igual que las flechas y «Filas»', () => {
    for (const variant of ['pages', 'simple'] as const) {
      render(
        <Pagination
          variant={variant}
          showFirstLast
          disabled
          page={3}
          pageSize={10}
          total={90}
          pageSizeOptions={[10, 20]}
          onChange={vi.fn()}
          onPageSizeChange={vi.fn()}
        />,
      );
      for (const node of screen.getAllByRole('button')) expect(node).toBeDisabled();
      expect(screen.getByRole('combobox')).toBeDisabled();
      cleanup();
    }
  });
});

describe('«Filas»', () => {
  const sized = (props: Partial<React.ComponentProps<typeof Pagination>> = {}) => (
    <Pagination
      page={1}
      pageSize={25}
      total={130}
      pageSizeOptions={[100, 50]}
      onChange={vi.fn()}
      onPageSizeChange={vi.fn()}
      {...props}
    />
  );

  it('es una lista baja con las opciones ordenadas y el tamaño actual, y avisa el elegido como número', () => {
    const onPageSizeChange = vi.fn();
    const onChange = vi.fn();
    render(sized({ onPageSizeChange, onChange }));
    const select = screen.getByRole('combobox', { name: /^Filas por página/ });
    expect(select).toHaveTextContent('25');
    expect(select).toHaveClass('h-10');
    fireEvent.click(select);
    expect(screen.getAllByRole('option').map((o) => o.textContent)).toEqual(['25', '50', '100']);
    fireEvent.click(screen.getByRole('option', { name: '100' }));
    expect(onPageSizeChange).toHaveBeenCalledWith(100);
    expect(onChange).not.toHaveBeenCalled();
  });

  it.each([
    ['sin opciones', { pageSizeOptions: undefined }],
    ['con una sola', { pageSizeOptions: [25] }],
    ['sin quien la escuche', { onPageSizeChange: undefined }],
    ['sin `pageSize`', { pageSize: undefined }],
  ])('%s no hay lista', (_, props) => {
    render(sized({ pageCount: 6, ...props }));
    expect(screen.queryByRole('combobox')).toBeNull();
    expect(screen.queryByText('Filas')).toBeNull();
  });
});

describe('acomodo', () => {
  it('el pie de tabla va todo a la derecha; con números, resumen a un lado y páginas al otro', () => {
    const { container, rerender } = render(<Pagination variant="simple" page={1} pageCount={3} onChange={vi.fn()} />);
    expect(container.firstChild).toHaveClass('justify-end');
    expect(container.firstChild).not.toHaveClass('justify-between');
    rerender(<Pagination page={1} pageCount={3} onChange={vi.fn()} />);
    expect(container.firstChild).toHaveClass('justify-between');
    expect(container.firstChild).not.toHaveClass('justify-end');
  });

  it('el tamaño que ya está entre las opciones no se repite', () => {
    render(
      <Pagination
        page={1}
        pageSize={25}
        total={90}
        pageSizeOptions={[25, 50]}
        onChange={vi.fn()}
        onPageSizeChange={vi.fn()}
      />,
    );
    fireEvent.click(screen.getByRole('combobox'));
    expect(screen.getAllByRole('option').map((o) => o.textContent)).toEqual(['25', '50']);
  });
});

describe('total desconocido', () => {
  it('con `total={-1}`: «1–25 de más de 25», sin números ni «Última»', () => {
    const onChange = vi.fn();
    render(<Pagination showFirstLast page={1} pageSize={25} total={-1} onChange={onChange} />);
    expect(screen.getByText('1–25 de más de 25')).toBeInTheDocument();
    expect(pageButtons()).toHaveLength(0);
    expect(screen.queryByRole('button', { name: 'Última página' })).toBeNull();
    expect(button('Primera página')).toBeDisabled();
    fireEvent.click(button('Página siguiente'));
    expect(onChange).toHaveBeenCalledWith(2);
  });

  it('`total={-1}` manda aunque venga `pageCount`', () => {
    render(<Pagination page={2} pageCount={9} pageSize={25} total={-1} onChange={vi.fn()} />);
    expect(pageButtons()).toHaveLength(0);
    expect(screen.getByText('26–50 de más de 50')).toBeInTheDocument();
  });

  it('sin `pageCount` y con `hasNext` también; con miles con punto', () => {
    const { rerender } = render(<Pagination page={50} pageSize={25} hasNext onChange={vi.fn()} />);
    expect(screen.getByText('1.226–1.250 de más de 1.250')).toBeInTheDocument();
    expect(pageButtons()).toHaveLength(0);
    expect(button('Página siguiente')).toBeEnabled();
    // Con total conocido, manda el total.
    rerender(<Pagination page={2} pageSize={25} total={60} hasNext onChange={vi.fn()} />);
    expect(screen.getByText('26–50 de 60')).toBeInTheDocument();
  });

  it('en la última (`hasNext={false}`) se apaga «siguiente» y no promete que hay más', () => {
    render(<Pagination page={3} pageSize={25} total={-1} hasNext={false} onChange={vi.fn()} />);
    expect(button('Página siguiente')).toBeDisabled();
    expect(screen.getByText('51–75')).toBeInTheDocument();
  });

  it('con `pageCount` hay total aunque venga `hasNext`', () => {
    render(<Pagination page={1} pageCount={3} hasNext onChange={vi.fn()} />);
    expect(pageButtons()).toHaveLength(3);
  });

  it('sin `total`, sin `pageCount` y sin `hasNext` no hay a dónde ir', () => {
    render(<Pagination page={1} pageSize={25} onChange={vi.fn()} />);
    expect(button('Página siguiente')).toBeDisabled();
  });

  it('sin `pageSize` no hay resumen', () => {
    const { container } = render(<Pagination page={2} hasNext onChange={vi.fn()} />);
    expect(container.textContent).not.toMatch(/\d/);
    expect(button('Página anterior')).toBeEnabled();
  });
});

describe('resumen', () => {
  it('`total={0}`: «Sin resultados», con las flechas apagadas', () => {
    render(<Pagination page={1} pageSize={25} total={0} onChange={vi.fn()} />);
    expect(screen.getByText('Sin resultados')).toHaveAttribute('aria-live', 'polite');
    expect(button('Página siguiente')).toBeDisabled();
    expect(button('Página anterior')).toBeDisabled();
  });

  it('en `simple` se anuncia al cambiar, sin volver a crearse', () => {
    const { rerender } = render(<Pagination variant="simple" page={1} pageSize={25} total={60} onChange={vi.fn()} />);
    const summary = screen.getByText('1–25 de 60');
    expect(summary).toHaveAttribute('aria-live', 'polite');
    rerender(<Pagination variant="simple" page={2} pageSize={25} total={60} onChange={vi.fn()} />);
    expect(summary).toHaveTextContent('26–50 de 60');
  });

  it.each(['pages', 'simple'] as const)('%s: `className` va en el `nav`', (variant) => {
    render(<Pagination variant={variant} page={1} pageCount={3} onChange={vi.fn()} className="mt-6" />);
    expect(screen.getByRole('navigation', { name: 'Paginación' })).toHaveClass('mt-6');
  });
});
