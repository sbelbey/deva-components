/**
 * Contrato de `ChartCard`: la tarjeta de un gráfico (título, leyenda, «Ver como tabla», carga, error y vacío).
 */
import '@testing-library/jest-dom/vitest';
import { describe, expect, it, vi } from 'vitest';
import { fireEvent, render, screen, within } from '@testing-library/react';
import { ChartCard, chartColor } from '../src/ui';

const series = [
  { key: 'sent', label: 'Enviadas' },
  { key: 'pending', label: 'Pendientes' },
  { key: 'void', label: 'Anuladas' },
];

const table = {
  columns: [
    { key: 'month', header: 'Mes', cell: (row: { month: string; orders: number }) => row.month },
    { key: 'orders', header: 'Órdenes', numeric: true, cell: (row: { month: string; orders: number }) => row.orders },
  ],
  rows: [
    { month: 'Marzo', orders: 12 },
    { month: 'Abril', orders: 20 },
  ],
};

const body = (container: HTMLElement) => container.querySelector<HTMLElement>('[data-chart-body]')!;
const marks = (container: HTMLElement) =>
  Array.from(container.querySelectorAll<HTMLElement>('[data-series-mark]')).map((mark) => mark.style.backgroundColor);

describe('ChartCard', () => {
  it('es una sección con el nombre del título, con descripción, acciones, dibujo y nota', () => {
    render(
      <ChartCard
        title="Órdenes"
        description="Por mes, 2026"
        actions={<button>Exportar</button>}
        footnote="Sin anuladas"
      >
        <p>dibujo</p>
      </ChartCard>,
    );
    const card = screen.getByRole('region', { name: 'Órdenes' });
    expect(within(card).getByRole('heading', { level: 3, name: 'Órdenes' })).toBeInTheDocument();
    for (const text of ['Por mes, 2026', 'dibujo', 'Sin anuladas'])
      expect(within(card).getByText(text)).toBeInTheDocument();
    expect(within(card).getByRole('button', { name: 'Exportar' })).toBeInTheDocument();
    expect(within(card).queryByRole('button', { name: 'Ver como tabla' })).not.toBeInTheDocument();
  });

  it('deja elegir el nivel del título y pasa el resto de los atributos', () => {
    render(<ChartCard title="Órdenes" headingLevel={2} data-testid="tarjeta" className="mt-4" />);
    expect(screen.getByRole('heading', { level: 2, name: 'Órdenes' })).toBeInTheDocument();
    expect(screen.getByTestId('tarjeta')).toHaveClass('mt-4');
  });

  it('mide 280 px de alto salvo que se pida otro', () => {
    const { container, rerender } = render(<ChartCard title="x">a</ChartCard>);
    expect(body(container).style.height).toBe('280px');
    rerender(
      <ChartCard title="x" height={200}>
        a
      </ChartCard>,
    );
    expect(body(container).style.height).toBe('200px');
    rerender(
      <ChartCard title="x" height="auto">
        a
      </ChartCard>,
    );
    expect(body(container).style.height).toBe('auto');
  });

  it('con una sola serie no hay leyenda', () => {
    render(<ChartCard title="x" series={[series[0]]} />);
    expect(screen.queryByRole('list', { name: 'Leyenda' })).not.toBeInTheDocument();
    expect(screen.queryByText('Enviadas')).not.toBeInTheDocument();
  });

  it('con dos o más muestra la leyenda, con el color en la marca y por su lugar', () => {
    const { container } = render(<ChartCard title="x" series={series} />);
    const legend = screen.getByRole('list', { name: 'Leyenda' });
    expect(
      within(legend)
        .getAllByRole('listitem')
        .map((item) => item.textContent),
    ).toEqual(['Enviadas', 'Pendientes', 'Anuladas']);
    expect(marks(container)).toEqual([chartColor(0), chartColor(1), chartColor(2)]);
    expect(legend).toHaveClass('text-deva-ink-soft');
    expect(within(legend).queryByRole('button')).not.toBeInTheDocument();
  });

  it('la marca de la leyenda puede ser una línea o un cuadrado', () => {
    const { container, rerender } = render(<ChartCard title="x" series={series} />);
    expect(container.querySelector('[data-series-mark]')).toHaveAttribute('data-series-mark', 'rect');
    rerender(<ChartCard title="x" series={series} legendMark="line" />);
    expect(container.querySelector('[data-series-mark]')).toHaveAttribute('data-series-mark', 'line');
  });

  it('acepta una leyenda propia', () => {
    render(<ChartCard title="x" series={series} legend={<p>mi leyenda</p>} />);
    expect(screen.getByText('mi leyenda')).toBeInTheDocument();
    expect(screen.queryByRole('list', { name: 'Leyenda' })).not.toBeInTheDocument();
  });

  it('con onToggleSeries la leyenda apaga series y las que quedan no cambian de color', () => {
    const onToggle = vi.fn();
    const { container, rerender } = render(<ChartCard title="x" series={series} onToggleSeries={onToggle} />);
    const group = screen.getByRole('group', { name: 'Series' });
    fireEvent.click(within(group).getByRole('button', { name: 'Enviadas' }));
    expect(onToggle).toHaveBeenCalledExactlyOnceWith('sent');
    rerender(<ChartCard title="x" series={series} onToggleSeries={onToggle} hidden={['sent']} />);
    expect(screen.getByRole('button', { name: 'Enviadas' })).toHaveAttribute('aria-pressed', 'false');
    expect(screen.getByRole('button', { name: 'Pendientes' })).toHaveAttribute('aria-pressed', 'true');
    expect(marks(container)).toEqual([chartColor(0), chartColor(1), chartColor(2)]);
    fireEvent.click(screen.getByRole('button', { name: 'Enviadas' }));
    expect(onToggle).toHaveBeenLastCalledWith('sent');
    fireEvent.click(screen.getByRole('button', { name: 'Anuladas' }));
    expect(onToggle).toHaveBeenLastCalledWith('void');
  });

  it('no deja apagar la última serie', () => {
    const onToggle = vi.fn();
    render(<ChartCard title="x" series={series} hidden={['sent', 'void']} onToggleSeries={onToggle} />);
    fireEvent.click(screen.getByRole('button', { name: 'Pendientes' }));
    expect(onToggle).not.toHaveBeenCalled();
  });

  it('«Ver como tabla» cambia el dibujo por los datos, sin cambiar de alto, y vuelve', () => {
    const { container } = render(
      <ChartCard title="Órdenes" table={table}>
        <p>dibujo</p>
      </ChartCard>,
    );
    expect(screen.queryByRole('table')).not.toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: 'Ver como tabla' }));
    const grid = screen.getByRole('table', { name: 'Órdenes' });
    expect(within(grid).getByRole('cell', { name: 'Marzo' })).toBeInTheDocument();
    expect(within(grid).getByRole('cell', { name: '20' })).toBeInTheDocument();
    expect(screen.queryByText('dibujo')).not.toBeInTheDocument();
    expect(body(container).style.height).toBe('280px');
    // La tabla scrollea adentro, sin pasarse del alto de la tarjeta.
    expect((grid.parentElement as HTMLElement).style.maxHeight).toBe('278px');
    fireEvent.click(screen.getByRole('button', { name: 'Ver gráfico' }));
    expect(screen.getByText('dibujo')).toBeInTheDocument();
    expect(screen.queryByRole('table')).not.toBeInTheDocument();
  });

  it('cargando sin dibujo muestra el lugar reservado y apaga «Ver como tabla»', () => {
    const { container } = render(<ChartCard title="x" table={table} loading />);
    expect(screen.getByRole('status')).toHaveTextContent('Cargando');
    expect(container.querySelector('[data-variant="rect"]')).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Ver como tabla' })).toBeDisabled();
  });

  it('volviendo a pedir, mantiene el dibujo atenuado', () => {
    const { container } = render(
      <ChartCard title="x" table={table} loading>
        <p>dibujo</p>
      </ChartCard>,
    );
    expect(screen.getByText('dibujo')).toBeInTheDocument();
    expect(body(container)).toHaveClass('opacity-60');
    expect(body(container)).toHaveAttribute('aria-busy', 'true');
    expect(screen.queryByRole('status')).not.toBeInTheDocument();
  });

  it('con error muestra el motivo y «Reintentar», en lugar del dibujo', () => {
    const onRetry = vi.fn();
    const { rerender } = render(
      <ChartCard title="x" table={table} error="No se pudo cargar" onRetry={onRetry} empty="Nada">
        <p>dibujo</p>
      </ChartCard>,
    );
    expect(screen.getByRole('alert')).toHaveTextContent('No se pudo cargar');
    expect(screen.queryByText('dibujo')).not.toBeInTheDocument();
    expect(screen.queryByText('Nada')).not.toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Ver como tabla' })).toBeDisabled();
    fireEvent.click(screen.getByRole('button', { name: 'Reintentar' }));
    expect(onRetry).toHaveBeenCalledOnce();
    rerender(<ChartCard title="x" error="No se pudo cargar" onRetry={onRetry} loading />);
    expect(screen.getByRole('button', { name: /Reintent/ })).toBeDisabled();
  });

  it('vacío muestra el texto en lugar del dibujo', () => {
    render(
      <ChartCard title="x" table={table} empty="No hay órdenes en el período">
        <p>dibujo</p>
      </ChartCard>,
    );
    expect(screen.getByText('No hay órdenes en el período')).toBeInTheDocument();
    expect(screen.queryByText('dibujo')).not.toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Ver como tabla' })).toBeDisabled();
  });

  it('si los datos se vacían con la tabla a la vista, se ve el vacío', () => {
    const { rerender } = render(<ChartCard title="x" table={table} />);
    fireEvent.click(screen.getByRole('button', { name: 'Ver como tabla' }));
    rerender(<ChartCard title="x" table={table} empty="Nada" />);
    expect(screen.getByText('Nada')).toBeInTheDocument();
    expect(screen.queryByRole('table')).not.toBeInTheDocument();
  });

  it('el botón de la tabla mide lo mismo con los dos textos: si no, la cabecera salta en angosto', () => {
    render(<ChartCard title="x" table={table} />);
    const button = screen.getByRole('button', { name: 'Ver como tabla' });
    expect(button).toHaveTextContent('Ver como tabla');
    expect(button).toHaveTextContent('Ver gráfico');
    fireEvent.click(button);
    expect(button).toHaveAccessibleName('Ver gráfico');
    expect(button).toHaveTextContent('Ver como tabla');
  });

  it('con error y sin texto de vacío también se apaga la tabla, y el botón vuelve a «Ver como tabla»', () => {
    const { rerender } = render(<ChartCard title="x" table={table} />);
    fireEvent.click(screen.getByRole('button', { name: 'Ver como tabla' }));
    rerender(<ChartCard title="x" table={table} error="Falló" />);
    expect(screen.getByRole('button', { name: 'Ver como tabla' })).toBeDisabled();
  });

  it('la tabla angosta scrollea de costado: cada columna tiene su lugar', () => {
    render(<ChartCard title="x" table={table} />);
    fireEvent.click(screen.getByRole('button', { name: 'Ver como tabla' }));
    expect(screen.getByRole('table').style.minWidth).toBe('208px');
  });
});
