/**
 * Contrato del paginador de la familia DEVA: Pagination de MUI (DEVA), el de shadcn (Nexus) y el del portal.
 * Escrito contra lo que esos garantizan: la lista de páginas con elipsis (el algoritmo de MUI), el nombre del
 * nav, aria-current y los extremos deshabilitados.
 */
import '@testing-library/jest-dom/vitest';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { cleanup, fireEvent, render, screen, within } from '@testing-library/react';
import { Pagination } from '../src/ui';
import { pageItems } from '../src/ui/components/Pagination';

afterEach(cleanup);

const S = 'start-ellipsis';
const E = 'end-ellipsis';

describe('pageItems (el algoritmo de MUI)', () => {
  it.each([
    [10, 1, 1, 1, [1, 2, 3, 4, 5, E, 10]],
    [10, 3, 1, 1, [1, 2, 3, 4, 5, E, 10]],
    [10, 4, 1, 1, [1, 2, 3, 4, 5, E, 10]],
    [10, 5, 1, 1, [1, S, 4, 5, 6, E, 10]],
    [10, 6, 1, 1, [1, S, 5, 6, 7, E, 10]],
    [10, 7, 1, 1, [1, S, 6, 7, 8, 9, 10]],
    [10, 10, 1, 1, [1, S, 6, 7, 8, 9, 10]],
    [7, 4, 1, 1, [1, 2, 3, 4, 5, 6, 7]],
    [5, 3, 1, 1, [1, 2, 3, 4, 5]],
    [3, 2, 1, 1, [1, 2, 3]],
    [2, 1, 1, 1, [1, 2]],
    [1, 1, 1, 1, [1]],
    [0, 1, 1, 1, []],
    [10, 5, 0, 1, [1, S, 5, E, 10]],
    [20, 10, 2, 1, [1, S, 8, 9, 10, 11, 12, E, 20]],
    [20, 10, 1, 2, [1, 2, S, 9, 10, 11, E, 19, 20]],
    [20, 1, 1, 2, [1, 2, 3, 4, 5, 6, E, 19, 20]],
    [20, 10, 1, 0, [S, 9, 10, 11, E]],
  ])('%i páginas, en la %i (siblings %i, bordes %i) → %j', (count, page, sibling, boundary, expected) => {
    expect(pageItems(count, page, sibling, boundary)).toEqual(expected);
  });

  it('siempre tiene la misma cantidad de elementos al moverse (no salta la tabla)', () => {
    for (let page = 1; page <= 30; page += 1) expect(pageItems(30, page, 1, 1)).toHaveLength(7);
  });
});

describe('Pagination: estructura', () => {
  it('es un nav llamado «Paginación» con una lista', () => {
    render(<Pagination page={1} pageCount={5} onChange={vi.fn()} />);
    const nav = screen.getByRole('navigation', { name: 'Paginación' });
    expect(within(nav).getByRole('list')).toBeInTheDocument();
    expect(within(nav).getAllByRole('listitem').length).toBeGreaterThan(0);
  });

  it('muestra anterior, las páginas y siguiente, con nombres en español', () => {
    render(<Pagination page={2} pageCount={5} onChange={vi.fn()} />);
    expect(screen.getByRole('button', { name: 'Página anterior' })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Página siguiente' })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Ir a la página 1' })).toHaveTextContent('1');
    expect(screen.getByRole('button', { name: 'Ir a la página 5' })).toHaveTextContent('5');
  });

  it('la página actual lleva aria-current="page" y las demás no', () => {
    render(<Pagination page={3} pageCount={5} onChange={vi.fn()} />);
    const current = screen.getByRole('button', { name: 'Página 3' });
    expect(current).toHaveAttribute('aria-current', 'page');
    expect(current).toHaveClass('bg-deva-action', 'text-deva-on-action');
    expect(screen.getByRole('button', { name: 'Ir a la página 2' })).not.toHaveAttribute('aria-current');
    expect(screen.getByRole('button', { name: 'Ir a la página 2' })).toHaveClass('text-deva-ink');
    expect(screen.getAllByRole('button', { current: 'page' })).toHaveLength(1);
  });

  it('todos los botones son type="button"', () => {
    render(<Pagination page={1} pageCount={5} onChange={vi.fn()} />);
    for (const node of screen.getAllByRole('button')) expect(node).toHaveAttribute('type', 'button');
  });

  it('con muchas páginas muestra elipsis «…» que no son botones', () => {
    render(<Pagination page={5} pageCount={10} onChange={vi.fn()} />);
    const dots = screen.getAllByText('…');
    expect(dots).toHaveLength(2);
    for (const node of dots) expect(node.closest('button')).toBeNull();
    expect(screen.getAllByRole('button')).toHaveLength(7);
  });

  it('sólo muestra 3 botones de página vecinos con siblingCount=1 y más con siblingCount=2', () => {
    const { unmount } = render(<Pagination page={10} pageCount={20} onChange={vi.fn()} />);
    expect(screen.queryByRole('button', { name: 'Ir a la página 8' })).toBeNull();
    expect(screen.getByRole('button', { name: 'Ir a la página 9' })).toBeInTheDocument();
    unmount();
    render(<Pagination page={10} pageCount={20} siblingCount={2} onChange={vi.fn()} />);
    expect(screen.getByRole('button', { name: 'Ir a la página 8' })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Ir a la página 12' })).toBeInTheDocument();
  });

  it('boundaryCount cambia cuántas páginas de cada punta quedan siempre a la vista', () => {
    render(<Pagination page={10} pageCount={20} boundaryCount={2} onChange={vi.fn()} />);
    expect(screen.getByRole('button', { name: 'Ir a la página 2' })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Ir a la página 19' })).toBeInTheDocument();
  });

  it('una sola página: sin elipsis y con los dos extremos deshabilitados', () => {
    render(<Pagination page={1} pageCount={1} onChange={vi.fn()} />);
    expect(screen.getByRole('button', { name: 'Página 1' })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Página anterior' })).toBeDisabled();
    expect(screen.getByRole('button', { name: 'Página siguiente' })).toBeDisabled();
  });

  it('sin páginas, sólo quedan anterior y siguiente deshabilitados', () => {
    render(<Pagination page={1} pageCount={0} onChange={vi.fn()} />);
    expect(screen.getAllByRole('button')).toHaveLength(2);
    expect(screen.getByRole('button', { name: 'Página siguiente' })).toBeDisabled();
  });

  it('admite className del nav', () => {
    render(<Pagination page={1} pageCount={3} onChange={vi.fn()} className="mt-6" />);
    expect(screen.getByRole('navigation')).toHaveClass('mt-6');
  });
});

describe('Pagination: moverse', () => {
  it('un clic en una página avisa su número', () => {
    const onChange = vi.fn();
    render(<Pagination page={1} pageCount={5} onChange={onChange} />);
    fireEvent.click(screen.getByRole('button', { name: 'Ir a la página 4' }));
    expect(onChange).toHaveBeenCalledTimes(1);
    expect(onChange).toHaveBeenCalledWith(4);
  });

  it('un clic en la página actual no avisa', () => {
    const onChange = vi.fn();
    render(<Pagination page={3} pageCount={5} onChange={onChange} />);
    fireEvent.click(screen.getByRole('button', { name: 'Página 3' }));
    expect(onChange).not.toHaveBeenCalled();
  });

  it('siguiente y anterior avisan página + 1 y página - 1', () => {
    const onChange = vi.fn();
    render(<Pagination page={3} pageCount={5} onChange={onChange} />);
    fireEvent.click(screen.getByRole('button', { name: 'Página siguiente' }));
    expect(onChange).toHaveBeenLastCalledWith(4);
    fireEvent.click(screen.getByRole('button', { name: 'Página anterior' }));
    expect(onChange).toHaveBeenLastCalledWith(2);
  });

  it('en la primera página, anterior está deshabilitado y no avisa; siguiente anda', () => {
    const onChange = vi.fn();
    render(<Pagination page={1} pageCount={5} onChange={onChange} />);
    expect(screen.getByRole('button', { name: 'Página anterior' })).toBeDisabled();
    expect(screen.getByRole('button', { name: 'Página siguiente' })).toBeEnabled();
    fireEvent.click(screen.getByRole('button', { name: 'Página anterior' }));
    expect(onChange).not.toHaveBeenCalled();
  });

  it('en la última, siguiente está deshabilitado y no avisa; anterior anda', () => {
    const onChange = vi.fn();
    render(<Pagination page={5} pageCount={5} onChange={onChange} />);
    expect(screen.getByRole('button', { name: 'Página siguiente' })).toBeDisabled();
    expect(screen.getByRole('button', { name: 'Página anterior' })).toBeEnabled();
    fireEvent.click(screen.getByRole('button', { name: 'Página siguiente' }));
    expect(onChange).not.toHaveBeenCalled();
  });

  it('en la segunda página anterior anda, y en la anteúltima siguiente anda', () => {
    const { rerender } = render(<Pagination page={2} pageCount={5} onChange={vi.fn()} />);
    expect(screen.getByRole('button', { name: 'Página anterior' })).toBeEnabled();
    rerender(<Pagination page={4} pageCount={5} onChange={vi.fn()} />);
    expect(screen.getByRole('button', { name: 'Página siguiente' })).toBeEnabled();
  });

  it('por defecto muestra una vecina a cada lado y una página en cada punta', () => {
    render(<Pagination page={5} pageCount={10} onChange={vi.fn()} />);
    expect(screen.getAllByRole('button').map((node) => node.textContent)).toEqual(['', '1', '4', '5', '6', '10', '']);
  });

  it('con la página pasada de rango, siguiente sigue deshabilitado', () => {
    render(<Pagination page={9} pageCount={5} onChange={vi.fn()} />);
    expect(screen.getByRole('button', { name: 'Página siguiente' })).toBeDisabled();
  });

  it('es controlado: lo que muestra sale de `page`', () => {
    const { rerender } = render(<Pagination page={1} pageCount={5} onChange={vi.fn()} />);
    fireEvent.click(screen.getByRole('button', { name: 'Ir a la página 4' }));
    expect(screen.getByRole('button', { name: 'Página 1' })).toHaveAttribute('aria-current', 'page');
    rerender(<Pagination page={4} pageCount={5} onChange={vi.fn()} />);
    expect(screen.getByRole('button', { name: 'Página 4' })).toHaveAttribute('aria-current', 'page');
  });

  it('`disabled` apaga todos los botones', () => {
    const onChange = vi.fn();
    render(<Pagination page={3} pageCount={5} disabled onChange={onChange} />);
    for (const node of screen.getAllByRole('button')) expect(node).toBeDisabled();
    fireEvent.click(screen.getByRole('button', { name: 'Ir a la página 4' }));
    expect(onChange).not.toHaveBeenCalled();
  });

  it('los botones se pueden recorrer con Tab (son botones nativos, sin tabindex)', () => {
    render(<Pagination page={2} pageCount={5} onChange={vi.fn()} />);
    for (const node of screen.getAllByRole('button')) expect(node).not.toHaveAttribute('tabindex');
  });
});

describe('Pagination: resumen «1–25 de 130»', () => {
  it('con pageSize y total, muestra el rango de la página', () => {
    render(<Pagination page={1} pageCount={6} pageSize={25} total={130} onChange={vi.fn()} />);
    expect(screen.getByText('1–25 de 130')).toBeInTheDocument();
  });

  it('en una página del medio', () => {
    render(<Pagination page={3} pageCount={6} pageSize={25} total={130} onChange={vi.fn()} />);
    expect(screen.getByText('51–75 de 130')).toBeInTheDocument();
  });

  it('la última página termina en el total', () => {
    render(<Pagination page={6} pageCount={6} pageSize={25} total={130} onChange={vi.fn()} />);
    expect(screen.getByText('126–130 de 130')).toBeInTheDocument();
  });

  it('total cero: «Sin resultados»', () => {
    render(<Pagination page={1} pageCount={0} pageSize={25} total={0} onChange={vi.fn()} />);
    expect(screen.getByText('Sin resultados')).toBeInTheDocument();
  });

  it('un solo resultado: «1–1 de 1»', () => {
    render(<Pagination page={1} pageCount={1} pageSize={25} total={1} onChange={vi.fn()} />);
    expect(screen.getByText('1–1 de 1')).toBeInTheDocument();
  });

  it('los miles van con punto, como en el resto de DEVA', () => {
    render(<Pagination page={1} pageCount={52} pageSize={25} total={1300} onChange={vi.fn()} />);
    expect(screen.getByText('1–25 de 1.300')).toBeInTheDocument();
    cleanup();
    render(<Pagination page={2} pageCount={4000} pageSize={1000} total={1234567} onChange={vi.fn()} />);
    expect(screen.getByText('1.001–2.000 de 1.234.567')).toBeInTheDocument();
  });

  it('sin total o sin pageSize no hay resumen', () => {
    const { container, rerender } = render(<Pagination page={1} pageCount={6} pageSize={25} onChange={vi.fn()} />);
    expect(container.textContent).not.toMatch(/ de /);
    rerender(<Pagination page={1} pageCount={6} total={130} onChange={vi.fn()} />);
    expect(container.textContent).not.toMatch(/ de /);
  });

  it('el resumen se anuncia a lectores de pantalla como estado, fuera de la lista de páginas', () => {
    render(<Pagination page={1} pageCount={6} pageSize={25} total={130} onChange={vi.fn()} />);
    const summary = screen.getByText('1–25 de 130');
    expect(summary).toHaveAttribute('aria-live', 'polite');
    expect(screen.getByRole('navigation')).not.toContainElement(summary);
  });
});
