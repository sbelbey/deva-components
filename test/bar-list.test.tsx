/**
 * Contrato de `BarList`: ranking en renglones (nombre, barra y número), sin recharts.
 */
import '@testing-library/jest-dom/vitest';
import { describe, expect, it, vi } from 'vitest';
import { fireEvent, render, screen, within } from '@testing-library/react';
import { BarList, chartVars } from '../src/ui';

const items = [
  { id: 'a', label: 'Obra A', value: 12500, detail: '40 órdenes' },
  { id: 'b', label: 'Obra B', value: 6250 },
  { id: 'c', label: 'Obra C', value: 0 },
];

const rows = () => within(screen.getByRole('list', { name: 'Ranking' })).getAllByRole('listitem');
const bar = (row: HTMLElement) => row.querySelector<HTMLElement>('[data-bar]');

describe('BarList', () => {
  it('es una lista con nombre, detalle y número con formato argentino, en el orden recibido', () => {
    render(<BarList label="Ranking" items={items} />);
    const [first, second] = rows();
    expect(rows()).toHaveLength(3);
    expect(first).toHaveTextContent('Obra A');
    expect(first).toHaveTextContent('40 órdenes');
    expect(within(first).getByText('12.500')).toHaveClass('tabular-nums');
    expect(second).toHaveTextContent('6.250');
  });

  it('usa el formato que se le pasa', () => {
    render(<BarList label="Ranking" items={items} format={(value) => `$ ${value}`} />);
    expect(rows()[0]).toHaveTextContent('$ 12500');
  });

  it('la barra es decorativa, proporcional al mayor, y 0 no dibuja barra', () => {
    render(<BarList label="Ranking" items={items} />);
    const [first, second, third] = rows();
    expect(bar(first)!.style.width).toBe('100%');
    expect(bar(second)!.style.width).toBe('50%');
    expect(bar(third)).toBeNull();
    expect(bar(first)!.closest('[aria-hidden="true"]')).not.toBeNull();
    expect(bar(first)).toHaveClass('min-w-0.5');
  });

  it('con max la escala es la pedida y no se pasa del 100 %', () => {
    render(<BarList label="Ranking" items={items} max={10000} />);
    const [first, second] = rows();
    expect(bar(first)!.style.width).toBe('100%');
    expect(bar(second)!.style.width).toBe('62.5%');
  });

  it('con todo en cero no dibuja barras ni rompe', () => {
    render(<BarList label="Ranking" items={[{ id: 'a', label: 'A', value: 0 }]} />);
    expect(rows()[0]).toHaveTextContent('0');
    expect(bar(rows()[0])).toBeNull();
  });

  it('todas las barras son del mismo color, azul salvo que se pida otro', () => {
    const { container, rerender } = render(<BarList label="Ranking" items={items} />);
    expect(container.firstElementChild!.className).toContain(chartVars);
    for (const row of rows().slice(0, 2)) expect(bar(row)).toHaveClass('bg-(--deva-chart-1)');
    rerender(<BarList label="Ranking" items={items} color="teal" />);
    expect(bar(rows()[0])).toHaveClass('bg-(--deva-chart-3)');
  });

  it('sin onSelect ni href no hay nada para apretar', () => {
    render(<BarList label="Ranking" items={items} />);
    expect(screen.queryByRole('button')).not.toBeInTheDocument();
    expect(screen.queryByRole('link')).not.toBeInTheDocument();
  });

  it('con onSelect el renglón entero es un botón', () => {
    const onSelect = vi.fn();
    render(<BarList label="Ranking" items={items} onSelect={onSelect} />);
    const button = within(rows()[1]).getByRole('button', { name: /Obra B/ });
    expect(button).toHaveTextContent('6.250');
    fireEvent.click(button);
    expect(onSelect).toHaveBeenCalledExactlyOnceWith(items[1]);
  });

  it('con href el renglón es un link', () => {
    const onSelect = vi.fn();
    const linked = [{ ...items[0], href: '#obra-a' }];
    render(<BarList label="Ranking" items={linked} onSelect={onSelect} />);
    const link = screen.getByRole('link', { name: /Obra A/ });
    expect(link).toHaveAttribute('href', '#obra-a');
    expect(screen.queryByRole('button')).not.toBeInTheDocument();
    fireEvent.click(link);
    expect(onSelect).toHaveBeenCalledOnce();
  });

  it('con limit muestra los primeros y el botón para ver el resto', () => {
    render(<BarList label="Ranking" items={items} limit={1} />);
    expect(rows()).toHaveLength(1);
    const more = screen.getByRole('button', { name: 'Ver los 2 restantes' });
    expect(more).toHaveAttribute('aria-expanded', 'false');
    fireEvent.click(more);
    expect(rows()).toHaveLength(3);
    const less = screen.getByRole('button', { name: 'Ver menos' });
    expect(less).toHaveAttribute('aria-expanded', 'true');
    fireEvent.click(less);
    expect(rows()).toHaveLength(1);
  });

  it('con un solo restante habla en singular, y sin restantes no hay botón', () => {
    const { rerender } = render(<BarList label="Ranking" items={items} limit={2} />);
    expect(screen.getByRole('button', { name: 'Ver el restante' })).toBeInTheDocument();
    rerender(<BarList label="Ranking" items={items} limit={3} />);
    expect(screen.queryByRole('button')).not.toBeInTheDocument();
  });

  it('la escala no cambia al ver el resto', () => {
    const unsorted = [items[1], items[0]];
    render(<BarList label="Ranking" items={unsorted} limit={1} />);
    expect(bar(rows()[0])!.style.width).toBe('50%');
  });

  it('sin renglones muestra el texto de vacío', () => {
    const { rerender } = render(<BarList label="Ranking" items={[]} />);
    expect(screen.getByText('No hay datos para mostrar')).toBeInTheDocument();
    expect(screen.queryByRole('list')).not.toBeInTheDocument();
    rerender(<BarList label="Ranking" items={[]} empty="Sin obras sociales" />);
    expect(screen.getByText('Sin obras sociales')).toBeInTheDocument();
  });
});
