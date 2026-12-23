/**
 * Contrato de `LineChart` (`deva-components/charts`): lo que se lee, el globito, el teclado y la tabla.
 */
import '@testing-library/jest-dom/vitest';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { fireEvent, render, screen, within } from '@testing-library/react';
import { LineChart } from '../src/ui/charts';
import { chartColor } from '../src/ui';
import { axis, mockWidth, plot, tooltip, tooltipRows } from './support/chartSize';

afterEach(() => void vi.unstubAllGlobals());

const data = [
  { month: 'Ene', orders: 100, sent: 40 },
  { month: 'Feb', orders: 120, sent: 130 },
  { month: 'Mar', orders: 1500, sent: 60 },
];
const orders = [{ key: 'orders', label: 'Órdenes' }];
const both = [...orders, { key: 'sent', label: 'Enviadas' }];

const app = () => screen.getByRole('application');
const key = (name: string) => fireEvent.keyDown(app(), { key: name });
const status = () => screen.getByRole('status');
const curves = () => Array.from(document.querySelectorAll<SVGPathElement>('.recharts-line-curve'));
const dots = () => document.querySelectorAll('[data-dot]');
const endLabels = () => Array.from(document.querySelectorAll('[data-end-label]')).map((label) => label.textContent);

describe('LineChart', () => {
  it('es una tarjeta con nombre y un gráfico que recibe el foco', () => {
    render(<LineChart title="Órdenes por mes" description="2026" data={data} x="month" series={orders} />);
    expect(screen.getByRole('region', { name: 'Órdenes por mes' })).toHaveTextContent('2026');
    expect(app()).toHaveAccessibleName('Órdenes por mes: gráfico');
    expect(app()).toHaveAccessibleDescription(/flechas/);
    expect(app()).toHaveAttribute('tabindex', '0');
    expect(axis('x')).toEqual(['Ene', 'Feb', 'Mar']);
  });

  it('formatea el eje en argentino y arranca en 0', () => {
    render(<LineChart title="x" data={data} x="month" series={orders} />);
    expect(axis('y')).toEqual(['0', '500', '1.000', '1.500']);
  });

  it('usa xFormat y yFormat', () => {
    render(
      <LineChart
        title="x"
        data={data}
        x="month"
        series={orders}
        xFormat={(month) => `${month}-26`}
        yFormat={(value) => `$${value}`}
      />,
    );
    expect(axis('x')[0]).toBe('Ene-26');
    expect(axis('y')[0]).toBe('$0');
  });

  it('con yDomain respeta los límites pedidos', () => {
    render(<LineChart title="x" data={data} x="month" series={orders} yDomain={[100, 1600]} />);
    expect(axis('y')[0]).toBe('100');
    expect(axis('y').at(-1)).toBe('1.600');
  });

  it('todo en cero: el eje no se rompe', () => {
    render(
      <LineChart
        title="x"
        data={[
          { m: 'a', v: 0 },
          { m: 'b', v: 0 },
        ]}
        x="m"
        series={[{ key: 'v', label: 'V' }]}
      />,
    );
    expect(axis('y')).toEqual(['0', '1']);
    expect(document.body.innerHTML).not.toContain('NaN');
  });

  it('un solo dato: se ve el punto', () => {
    render(<LineChart title="x" data={data.slice(0, 1)} x="month" series={orders} />);
    expect(dots()).toHaveLength(1);
  });

  it('puntos hasta 24 datos; con más, sólo la línea y los datos sueltos', () => {
    const many = (count: number) => Array.from({ length: count }, (_, i) => ({ m: `d${i}`, v: i + 1 }));
    const series = [{ key: 'v', label: 'V' }];
    const { rerender } = render(<LineChart title="x" data={many(24)} x="m" series={series} />);
    expect(dots()).toHaveLength(24);
    rerender(<LineChart title="x" data={many(25)} x="m" series={series} />);
    expect(dots()).toHaveLength(0);
    const gaps = many(30).map((row, i) => ({ ...row, v: i === 4 || i === 6 ? null : row.v }));
    rerender(<LineChart title="x" data={gaps} x="m" series={series} />);
    expect(dots()).toHaveLength(1);
  });

  it('null corta la línea y no baja a cero', () => {
    const rows = [
      { m: 'a', v: 5 },
      { m: 'b', v: 6 },
      { m: 'c', v: null },
      { m: 'd', v: 7 },
      { m: 'e', v: 8 },
    ];
    render(<LineChart title="x" data={rows} x="m" series={[{ key: 'v', label: 'V' }]} />);
    expect(curves()[0].getAttribute('d')!.match(/M/g)).toHaveLength(2);
    expect(dots()).toHaveLength(4);
    key('End');
    key('ArrowLeft');
    key('ArrowLeft');
    expect(tooltipRows()).toEqual(['Sin dato V']);
    expect(status()).toHaveTextContent('c: V Sin dato');
  });

  it('las flechas recorren los puntos con el globito y el texto para lectores', () => {
    render(<LineChart title="x" data={data} x="month" series={orders} />);
    expect(tooltip()).toBeNull();
    key('ArrowRight');
    expect(tooltip()).toHaveTextContent('Ene');
    expect(tooltipRows()).toEqual(['100 Órdenes']);
    expect(status()).toHaveTextContent('Ene: Órdenes 100');
    key('ArrowRight');
    expect(status()).toHaveTextContent('Feb: Órdenes 120');
    key('ArrowRight');
    key('ArrowRight');
    expect(status()).toHaveTextContent('Mar: Órdenes 1.500');
    key('Home');
    expect(status()).toHaveTextContent('Ene');
    key('ArrowLeft');
    expect(status()).toHaveTextContent('Ene');
    key('End');
    expect(status()).toHaveTextContent('Mar');
    key('Escape');
    expect(tooltip()).toBeNull();
    expect(status()).toBeEmptyDOMElement();
    key('ArrowLeft');
    expect(status()).toHaveTextContent('Mar');
    fireEvent.blur(app());
    expect(tooltip()).toBeNull();
  });

  it('las flechas no mueven la página y las otras teclas pasan de largo', () => {
    render(<LineChart title="x" data={data} x="month" series={orders} />);
    expect(fireEvent.keyDown(app(), { key: 'ArrowRight' })).toBe(false);
    expect(fireEvent.keyDown(app(), { key: 'ArrowDown' })).toBe(true);
    expect(fireEvent.keyDown(app(), { key: 'Tab' })).toBe(true);
    expect(fireEvent.keyDown(app(), { key: 'ArrowRight', ctrlKey: true })).toBe(true);
  });

  it('el mouse marca el punto más cercano, con todas las series de mayor a menor', () => {
    render(<LineChart title="x" data={data} x="month" series={both} />);
    fireEvent.pointerMove(plot(), { clientX: 320, pointerType: 'mouse' });
    expect(tooltip()).toHaveTextContent('Feb');
    expect(tooltipRows()).toEqual(['130 Enviadas', '120 Órdenes']);
    expect(document.querySelector('[data-chart-guide]')).toBeInTheDocument();
    expect(status()).toBeEmptyDOMElement();
    fireEvent.pointerMove(plot(), { clientX: 0, pointerType: 'mouse' });
    expect(tooltipRows()).toEqual(['100 Órdenes', '40 Enviadas']);
    fireEvent.pointerMove(plot(), { clientX: 599, pointerType: 'mouse' });
    expect(tooltip()).toHaveTextContent('Mar');
    fireEvent.pointerLeave(plot(), { pointerType: 'mouse' });
    expect(tooltip()).toBeNull();
    expect(document.querySelector('[data-chart-guide]')).toBeNull();
  });

  it('con el dedo el globito queda al levantarlo', () => {
    render(<LineChart title="x" data={data} x="month" series={orders} />);
    fireEvent.pointerDown(plot(), { clientX: 0, pointerType: 'touch' });
    fireEvent.pointerLeave(plot(), { pointerType: 'touch' });
    expect(tooltip()).toHaveTextContent('Ene');
  });

  it('el globito no se sale: a la derecha del punto en la primera mitad y a la izquierda en la segunda', () => {
    mockWidth(390);
    render(<LineChart title="x" data={data} x="month" series={orders} />);
    key('Home');
    expect(tooltip()!.style.left).not.toBe('');
    expect(tooltip()!.style.right).toBe('');
    key('End');
    expect(tooltip()!.style.right).not.toBe('');
    expect(tooltip()!.style.left).toBe('');
  });

  it('partialLast: último tramo punteado, punto hueco y su texto', () => {
    render(<LineChart title="x" data={data} x="month" series={orders} partialLast="Mes en curso" />);
    expect(screen.getByText('Mes en curso')).toBeInTheDocument();
    const dashed = curves().filter((curve) => curve.getAttribute('stroke-dasharray'));
    expect(dashed).toHaveLength(1);
    expect(dots()).toHaveLength(3);
    expect(document.querySelectorAll('[data-dot="hueco"]')).toHaveLength(1);
    key('End');
    expect(tooltip()).toHaveTextContent('Mar · Mes en curso');
    expect(status()).toHaveTextContent('Mar (Mes en curso): Órdenes 1.500');
    key('ArrowLeft');
    expect(tooltip()).not.toHaveTextContent('Mes en curso');
    fireEvent.click(screen.getByRole('button', { name: 'Ver como tabla' }));
    expect(screen.getByRole('cell', { name: 'Mar (Mes en curso)' })).toBeInTheDocument();
  });

  it('sin partialLast no hay tramo punteado ni punto hueco', () => {
    render(<LineChart title="x" data={data} x="month" series={orders} />);
    expect(curves()).toHaveLength(1);
    expect(curves()[0]).not.toHaveAttribute('stroke-dasharray');
    expect(document.querySelectorAll('[data-dot="hueco"]')).toHaveLength(0);
  });

  it('la tabla trae los mismos datos, con el nombre de la primera columna que se pida', () => {
    render(<LineChart title="Órdenes" data={data} x="month" xLabel="Mes" series={both} />);
    fireEvent.click(screen.getByRole('button', { name: 'Ver como tabla' }));
    const grid = screen.getByRole('table', { name: 'Órdenes' });
    expect(
      within(grid)
        .getAllByRole('columnheader')
        .map((cell) => cell.textContent),
    ).toEqual(['Mes', 'Órdenes', 'Enviadas']);
    expect(within(grid).getByRole('cell', { name: '1.500' })).toBeInTheDocument();
    expect(within(grid).getAllByRole('row')).toHaveLength(4);
  });

  it('en la tabla lo que no tiene dato va con raya, y la primera columna es «Período»', () => {
    render(
      <LineChart
        title="x"
        data={[
          { m: 'a', v: null },
          { m: 'b', v: 1 },
        ]}
        x="m"
        series={[{ key: 'v', label: 'V' }]}
      />,
    );
    fireEvent.click(screen.getByRole('button', { name: 'Ver como tabla' }));
    expect(screen.getByRole('cell', { name: '—' })).toBeInTheDocument();
    expect(screen.getByRole('columnheader', { name: 'Período' })).toBeInTheDocument();
  });

  it('la leyenda apaga una serie sin cambiar los colores de las otras, del dibujo, el globito y la tabla', () => {
    const onToggle = vi.fn();
    render(<LineChart title="x" data={data} x="month" series={both} onToggleSeries={onToggle} />);
    expect(curves().map((curve) => curve.getAttribute('stroke'))).toEqual([chartColor(0), chartColor(1)]);
    fireEvent.click(screen.getByRole('button', { name: 'Órdenes' }));
    expect(onToggle).toHaveBeenCalledExactlyOnceWith('orders');
    expect(curves().map((curve) => curve.getAttribute('stroke'))).toEqual([chartColor(1)]);
    expect(axis('y').at(-1)).not.toBe('1.500');
    key('Home');
    expect(tooltipRows()).toEqual(['40 Enviadas']);
    fireEvent.click(screen.getByRole('button', { name: 'Ver como tabla' }));
    expect(screen.queryByRole('columnheader', { name: 'Órdenes' })).not.toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: 'Órdenes' }));
    expect(screen.getByRole('columnheader', { name: 'Órdenes' })).toBeInTheDocument();
  });

  it('con hidden las series apagadas las maneja la app', () => {
    render(<LineChart title="x" data={data} x="month" series={both} hidden={['sent']} />);
    expect(curves()).toHaveLength(1);
    fireEvent.click(screen.getByRole('button', { name: 'Enviadas' }));
    expect(curves()).toHaveLength(1);
  });

  it('con dos a cuatro series separadas escribe el nombre al final de cada línea', () => {
    render(
      <LineChart
        title="x"
        data={[
          { m: 'a', p: 10, q: 90 },
          { m: 'b', p: 20, q: 100 },
        ]}
        x="m"
        series={[
          { key: 'p', label: 'Pe' },
          { key: 'q', label: 'Cu' },
        ]}
      />,
    );
    expect(endLabels()).toEqual(['Pe', 'Cu']);
  });

  it('si los finales se enciman, queda sólo la leyenda', () => {
    render(
      <LineChart
        title="x"
        data={[
          { m: 'a', p: 10, q: 90 },
          { m: 'b', p: 50, q: 51 },
        ]}
        x="m"
        series={[
          { key: 'p', label: 'Pe' },
          { key: 'q', label: 'Cu' },
        ]}
      />,
    );
    expect(endLabels()).toEqual([]);
  });

  it('con una serie, con cinco, sin dato al final o sin lugar no hay nombres al final', () => {
    const five = ['a', 'b', 'c', 'd', 'e'].map((key) => ({ key, label: key.toUpperCase() }));
    const rows = [{ m: '1', a: 10, b: 30, c: 50, d: 70, e: 90 }];
    const { rerender } = render(<LineChart title="x" data={rows} x="m" series={five.slice(0, 1)} />);
    expect(endLabels()).toEqual([]);
    rerender(<LineChart title="x" data={rows} x="m" series={five.slice(0, 4)} />);
    expect(endLabels()).toEqual(['A', 'B', 'C', 'D']);
    rerender(<LineChart title="x" data={rows} x="m" series={five} />);
    expect(endLabels()).toEqual([]);
    rerender(<LineChart title="x" data={[...rows, { ...rows[0], a: null }]} x="m" series={five.slice(0, 2)} />);
    expect(endLabels()).toEqual([]);
    mockWidth(390);
    render(<LineChart title="y" data={rows} x="m" series={five.slice(0, 2)} />);
    expect(endLabels()).toEqual([]);
  });

  it('en angosto saltea etiquetas, siempre con la primera y la última', () => {
    mockWidth(320);
    const months = Array.from({ length: 24 }, (_, i) => ({ m: `Mes ${i + 1}`, v: i }));
    render(<LineChart title="x" data={months} x="m" series={[{ key: 'v', label: 'V' }]} />);
    const labels = axis('x');
    expect(labels.length).toBeLessThan(8);
    expect(labels[0]).toBe('Mes 1');
    expect(labels.at(-1)).toBe('Mes 24');
  });

  it('acepta seis series y rechaza la séptima con un aviso', () => {
    const many = (count: number) => Array.from({ length: count }, (_, i) => ({ key: `s${i}`, label: `S${i}` }));
    const rows = [{ m: 'a', ...Object.fromEntries(many(7).map((s, i) => [s.key, i])) }];
    const { rerender } = render(<LineChart title="x" data={rows} x="m" series={many(6)} />);
    expect(app()).toBeInTheDocument();
    rerender(<LineChart title="x" data={rows} x="m" series={many(7)} />);
    expect(screen.queryByRole('application')).not.toBeInTheDocument();
    expect(screen.getByRole('alert')).toHaveTextContent('hasta 6 series');
    expect(screen.queryByRole('button', { name: 'Ver como tabla' })).not.toBeInTheDocument();
    expect(screen.queryByRole('group', { name: 'Series' })).not.toBeInTheDocument();
  });

  it('sin datos, o con todo sin dato, muestra el texto de vacío', () => {
    const { rerender } = render(<LineChart title="x" data={[]} x="m" series={orders} />);
    expect(screen.getByText('No hay datos para mostrar')).toBeInTheDocument();
    expect(screen.queryByRole('application')).not.toBeInTheDocument();
    rerender(<LineChart title="x" data={[{ m: 'a', orders: null }]} x="m" series={orders} empty="Sin órdenes" />);
    expect(screen.getByText('Sin órdenes')).toBeInTheDocument();
  });

  it('cargando: lugar reservado sin datos, y el dibujo anterior atenuado con datos', () => {
    const { rerender } = render(<LineChart title="x" data={[]} x="month" series={orders} loading />);
    expect(screen.getByRole('status')).toHaveTextContent('Cargando');
    expect(screen.queryByText('No hay datos para mostrar')).not.toBeInTheDocument();
    rerender(<LineChart title="x" data={data} x="month" series={orders} loading />);
    expect(app()).toBeInTheDocument();
  });

  it('pasa el error y «Reintentar» a la tarjeta', () => {
    const onRetry = vi.fn();
    render(<LineChart title="x" data={data} x="month" series={orders} error="Falló" onRetry={onRetry} />);
    fireEvent.click(screen.getByRole('button', { name: 'Reintentar' }));
    expect(onRetry).toHaveBeenCalledOnce();
  });

  it('si los datos se achican no queda un globito colgado', () => {
    const { rerender } = render(<LineChart title="x" data={data} x="month" series={orders} />);
    key('End');
    rerender(<LineChart title="x" data={data.slice(0, 1)} x="month" series={orders} />);
    expect(tooltip()).toBeNull();
  });

  it('los números del eje tienen lugar, también los negativos', () => {
    render(
      <LineChart
        title="x"
        data={[
          { m: 'a', v: -200 },
          { m: 'b', v: 100 },
        ]}
        x="m"
        series={[{ key: 'v', label: 'V' }]}
      />,
    );
    for (const tick of Array.from(document.querySelectorAll('[data-tick="y"]'))) {
      expect(Number(tick.getAttribute('x'))).toBeGreaterThanOrEqual(tick.textContent!.length * 7.6);
    }
  });

  it('yFormat vale también en el globito, el lector y la tabla', () => {
    render(<LineChart title="x" data={data} x="month" series={orders} yFormat={(value) => `$${value}`} />);
    key('Home');
    expect(tooltipRows()).toEqual(['$100 Órdenes']);
    expect(status()).toHaveTextContent('$100');
    fireEvent.click(screen.getByRole('button', { name: 'Ver como tabla' }));
    const cell = screen.getByRole('cell', { name: '$120' });
    // Los números van al final y con cifras de igual ancho.
    expect(cell).toHaveClass('tabular-nums');
  });

  it('Escape cierra el globito sin cerrar lo que envuelve al gráfico; sin globito, sigue de largo', () => {
    const outside = vi.fn();
    render(
      <div onKeyDown={(event) => event.key === 'Escape' && outside()}>
        <LineChart title="x" data={data} x="month" series={orders} />
      </div>,
    );
    key('Home');
    key('Escape');
    expect(outside).not.toHaveBeenCalled();
    key('Escape');
    expect(outside).toHaveBeenCalledOnce();
  });

  it('sin poder medir, dibuja a 600 px; midiendo, al ancho del contenedor', () => {
    const surface = () => document.querySelector('.recharts-surface')!.getAttribute('width');
    const { unmount } = render(<LineChart title="x" data={data} x="month" series={orders} />);
    expect(surface()).toBe('600');
    unmount();
    mockWidth(410);
    render(<LineChart title="x" data={data} x="month" series={orders} />);
    expect(surface()).toBe('410');
  });

  const attr = (element: Element, name: string) => element.getAttribute(name);
  const guide = () => document.querySelector<HTMLElement>('[data-chart-guide]')!;

  it('con yDomain no quedan marcas pegadas a los límites', () => {
    render(<LineChart title="x" data={data} x="month" series={orders} yDomain={[100, 1600]} />);
    expect(axis('y')).toEqual(['100', '500', '1.000', '1.600']);
  });

  it('arranca en 0 aunque los datos estén lejos', () => {
    render(
      <LineChart
        title="x"
        data={[
          { m: 'a', v: 900 },
          { m: 'b', v: 1000 },
        ]}
        x="m"
        series={[{ key: 'v', label: 'V' }]}
      />,
    );
    expect(axis('y')[0]).toBe('0');
  });

  it('una primera etiqueta larga tiene lugar a la izquierda', () => {
    const rows = [
      { m: 'Septiembre de 2026', v: 1 },
      { m: 'b', v: 2 },
    ];
    render(<LineChart title="x" data={rows} x="m" series={[{ key: 'v', label: 'V' }]} />);
    const first = document.querySelector('[data-tick="x"]')!;
    expect(Number(attr(first, 'x'))).toBeGreaterThanOrEqual(('Septiembre de 2026'.length * 7) / 2);
  });

  it('un nombre demasiado largo o una serie sin último dato dejan sólo la leyenda', () => {
    const series = [
      { key: 'p', label: 'Pe' },
      { key: 'q', label: 'Cu' },
    ];
    const { rerender } = render(
      <LineChart
        title="x"
        data={[
          { m: 'a', p: 50, q: 10 },
          { m: 'b', p: null, q: 10 },
        ]}
        x="m"
        series={series}
      />,
    );
    expect(endLabels()).toEqual([]);
    const long = [series[0], { key: 'q', label: 'Sanatorio y Clínica del Norte' }];
    rerender(
      <LineChart
        title="x"
        data={[
          { m: 'a', p: 10, q: 90 },
          { m: 'b', p: 20, q: 100 },
        ]}
        x="m"
        series={long}
      />,
    );
    expect(endLabels()).toEqual([]);
  });

  it('cada nombre del final queda a la altura de su línea', () => {
    render(
      <LineChart
        title="x"
        data={[
          { m: 'a', p: 10, q: 90 },
          { m: 'b', p: 20, q: 100 },
        ]}
        x="m"
        series={[
          { key: 'p', label: 'Pe' },
          { key: 'q', label: 'Cu' },
        ]}
      />,
    );
    const labels = Array.from(document.querySelectorAll<HTMLElement>('[data-end-label]'));
    const last = Array.from(dots()).filter((_, i) => i % 2 === 1);
    labels.forEach((label, i) => expect(parseFloat(label.style.top) + 8).toBeCloseTo(Number(attr(last[i], 'cy')), 5));
  });

  it('la guía cae sobre el punto, también con un solo dato', () => {
    const { rerender } = render(<LineChart title="x" data={data} x="month" series={orders} />);
    key('End');
    expect(parseFloat(guide().style.left)).toBeCloseTo(Number(attr(dots()[2], 'cx')), 5);
    rerender(<LineChart title="x" data={data.slice(0, 1)} x="month" series={orders} />);
    key('Home');
    expect(parseFloat(guide().style.left)).toBeCloseTo(Number(attr(dots()[0], 'cx')), 5);
  });

  it('el mouse elige el punto más cercano, no el de la izquierda', () => {
    render(<LineChart title="x" data={data} x="month" series={orders} />);
    const [first, second] = Array.from(dots()).map((dot) => Number(attr(dot, 'cx')));
    fireEvent.pointerMove(plot(), { clientX: first + (second - first) * 0.7, pointerType: 'mouse' });
    expect(tooltip()).toHaveTextContent('Feb');
  });

  it('líneas de 2 px; puntos llenos con aro del fondo y el último, hueco con aro del color', () => {
    render(<LineChart title="x" data={data} x="month" series={orders} partialLast="Mes en curso" />);
    for (const curve of curves()) expect(curve).toHaveAttribute('stroke-width', '2');
    const [full, , hollow] = Array.from(dots());
    expect([attr(full, 'r'), attr(full, 'stroke-width')]).toEqual(['5', '2']);
    expect([attr(full, 'fill'), attr(full, 'stroke')]).toEqual([chartColor(0), 'var(--deva-surface)']);
    expect([attr(hollow, 'fill'), attr(hollow, 'stroke')]).toEqual(['var(--deva-surface)', chartColor(0)]);
  });

  it('el tramo lleno termina en el anteúltimo y el punteado sólo une los dos últimos', () => {
    render(<LineChart title="x" data={data} x="month" series={orders} partialLast="Mes en curso" />);
    const [solid, dashed] = curves().map((curve) => attr(curve, 'd')!);
    expect(solid.match(/L/g)).toHaveLength(1);
    expect(dashed.match(/L/g)).toHaveLength(1);
  });

  it('mide 280 px (o lo pedido), contando el renglón del mes en curso', () => {
    const body = () => document.querySelector<HTMLElement>('[data-chart-body]')!.style.height;
    const { rerender } = render(<LineChart title="x" data={data} x="month" series={orders} />);
    expect([body(), plot().style.height]).toEqual(['280px', '280px']);
    rerender(<LineChart title="x" data={data} x="month" series={orders} partialLast="Mes en curso" height={320} />);
    expect([body(), plot().style.height]).toEqual(['320px', '300px']);
  });

  it('la leyenda marca cada serie con una línea', () => {
    render(<LineChart title="x" data={data} x="month" series={both} />);
    expect(document.querySelector('[data-series-mark]')).toHaveAttribute('data-series-mark', 'line');
  });
});
