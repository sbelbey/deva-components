/**
 * Contrato de `BarChart` (`deva-components/charts`): columnas o barras horizontales, agrupadas o apiladas.
 */
import '@testing-library/jest-dom/vitest';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { fireEvent, render, screen } from '@testing-library/react';
import { BarChart } from '../src/ui/charts';
import { chartColor } from '../src/ui';
import { axis, mockWidth, plot, tooltip, tooltipRows } from './support/chartSize';

afterEach(() => void vi.unstubAllGlobals());

const data = [
  { day: 'Lunes', orders: 120, sent: 100 },
  { day: 'Martes', orders: 150, sent: 0 },
  { day: 'Miércoles', orders: 0, sent: 40 },
];
const orders = [{ key: 'orders', label: 'Órdenes' }];
const both = [...orders, { key: 'sent', label: 'Enviadas' }];

const app = () => screen.getByRole('application');
const key = (name: string) => fireEvent.keyDown(app(), { key: name });
const bars = () => Array.from(document.querySelectorAll<SVGPathElement>('path[data-bar]'));
const num = (bar: Element, name: string) => Number(bar.getAttribute(`data-${name}`));
const values = () => Array.from(document.querySelectorAll('[data-value]')).map((text) => text.textContent);
const many = (count: number) => Array.from({ length: count }, (_, i) => ({ day: `d${i}`, orders: i + 1 }));

describe('BarChart', () => {
  it('dibuja una barra por dato, con 0 sin barra, de hasta 24 px y puntas de 4 px del lado del dato', () => {
    render(<BarChart title="Por día" data={data} x="day" series={orders} />);
    expect(app()).toHaveAccessibleName('Por día: gráfico');
    expect(bars()).toHaveLength(2);
    for (const bar of bars()) {
      expect(num(bar, 'width')).toBe(24);
      expect(bar).toHaveAttribute('data-round', '4');
      expect(bar).toHaveAttribute('fill', chartColor(0));
    }
    expect(axis('x')).toEqual(['Lunes', 'Martes', 'Miércoles']);
  });

  it('arranca siempre en 0, aunque los datos sean grandes', () => {
    render(
      <BarChart
        title="x"
        data={[
          { day: 'a', orders: 900 },
          { day: 'b', orders: 1000 },
        ]}
        x="day"
        series={orders}
      />,
    );
    expect(axis('y')[0]).toBe('0');
    const [first, second] = bars();
    expect(num(first, 'height') / num(second, 'height')).toBeCloseTo(0.9, 2);
  });

  it('los negativos van para abajo desde el 0', () => {
    render(
      <BarChart
        title="x"
        data={[
          { day: 'a', orders: -50 },
          { day: 'b', orders: 50 },
        ]}
        x="day"
        series={orders}
      />,
    );
    const [down, up] = bars();
    expect(num(down, 'y')).toBeCloseTo(num(up, 'y') + num(up, 'height'), 5);
    expect(num(down, 'height')).toBeCloseTo(num(up, 'height'), 5);
    expect(values()).toEqual(['-50', '50']);
  });

  it('todo en cero: el eje no se rompe', () => {
    render(<BarChart title="x" data={[{ day: 'a', orders: 0 }]} x="day" series={orders} />);
    expect(axis('y')).toEqual(['0', '1']);
    expect(bars()).toHaveLength(0);
    expect(document.body.innerHTML).not.toContain('NaN');
  });

  it('escribe el valor en la punta con una serie y hasta 12 barras', () => {
    const { rerender } = render(<BarChart title="x" data={data} x="day" series={orders} />);
    expect(values()).toEqual(['120', '150', '0']);
    rerender(<BarChart title="x" data={many(12)} x="day" series={orders} />);
    expect(values()).toHaveLength(12);
    rerender(<BarChart title="x" data={many(13)} x="day" series={orders} />);
    expect(values()).toHaveLength(0);
    rerender(<BarChart title="x" data={data} x="day" series={both} />);
    expect(values()).toHaveLength(0);
  });

  it('si el valor no entra en el ancho de la columna, no lo escribe', () => {
    mockWidth(300);
    const long = Array.from({ length: 8 }, (_, i) => ({ day: `d${i}`, orders: 1_000_000 + i }));
    render(<BarChart title="x" data={long} x="day" series={orders} />);
    expect(values()).toHaveLength(0);
  });

  it('highlight pinta esa fila del color de acción y apaga el resto', () => {
    render(<BarChart title="x" data={data} x="day" series={orders} highlight={(row) => row.day === 'Martes'} />);
    expect(bars().map((bar) => bar.getAttribute('data-tone'))).toEqual(['apagada', 'destacada']);
    expect(bars().map((bar) => bar.getAttribute('fill'))).toEqual(['var(--deva-ink-soft)', 'var(--deva-action)']);
  });

  it('highlight no se aplica con varias series: mandan sus colores', () => {
    render(<BarChart title="x" data={data} x="day" series={both} highlight={() => true} />);
    expect(new Set(bars().map((bar) => bar.getAttribute('fill')))).toEqual(new Set([chartColor(0), chartColor(1)]));
    expect(bars()[0]).not.toHaveAttribute('data-tone');
  });

  it('agrupadas: una al lado de la otra con 2 px de separación', () => {
    render(<BarChart title="x" data={data.slice(0, 1)} x="day" series={both} />);
    const [first, second] = bars();
    expect(num(second, 'x') - (num(first, 'x') + num(first, 'width'))).toBe(2);
  });

  it('apiladas: en la misma columna, con 2 px entre tramos y sólo la punta de arriba redondeada', () => {
    render(<BarChart title="x" data={data} x="day" series={both} stacked />);
    const [monday, , sentMonday] = bars();
    expect(num(monday, 'x')).toBe(num(sentMonday, 'x'));
    expect(num(monday, 'y') - (num(sentMonday, 'y') + num(sentMonday, 'height'))).toBeCloseTo(2, 5);
    expect(monday).toHaveAttribute('data-round', '0');
    expect(sentMonday).toHaveAttribute('data-round', '4');
    // Martes no tiene enviadas y miércoles no tiene órdenes: su único tramo es la punta y no pierde los 2 px.
    const lone = bars().filter((bar) => bar !== monday && bar !== sentMonday);
    for (const bar of lone) expect(bar).toHaveAttribute('data-round', '4');
  });

  it('apiladas: la escala llega a la suma', () => {
    render(<BarChart title="x" data={data} x="day" series={both} stacked />);
    expect(Number(axis('y').at(-1))).toBeGreaterThanOrEqual(220);
  });

  it('horizontal: las categorías van en el eje vertical y el valor a la derecha', () => {
    render(<BarChart title="x" data={data} x="day" series={orders} layout="horizontal" />);
    expect(axis('y')).toEqual(['Lunes', 'Martes', 'Miércoles']);
    expect(axis('x')[0]).toBe('0');
    const [first, second] = bars();
    expect(num(first, 'x')).toBe(num(second, 'x'));
    expect(num(first, 'height')).toBe(24);
    expect(num(first, 'width') / num(second, 'width')).toBeCloseTo(0.8, 2);
    expect(values()).toEqual(['120', '150', '0']);
  });

  it('horizontal: se recorre con las flechas de arriba y abajo, y con el mouse por renglón', () => {
    render(<BarChart title="x" data={data} x="day" series={orders} layout="horizontal" />);
    key('ArrowDown');
    expect(screen.getByRole('status')).toHaveTextContent('Lunes: Órdenes 120');
    key('ArrowDown');
    expect(screen.getByRole('status')).toHaveTextContent('Martes');
    key('ArrowUp');
    expect(screen.getByRole('status')).toHaveTextContent('Lunes');
    key('ArrowRight');
    expect(screen.getByRole('status')).toHaveTextContent('Martes');
    fireEvent.pointerMove(plot(), { clientX: 10, clientY: 270 - 30, pointerType: 'mouse' });
    expect(tooltip()).toHaveTextContent('Miércoles');
  });

  it('horizontal: un nombre largo se corta con puntos suspensivos y se ve entero en el globito', () => {
    mockWidth(320);
    const long = 'Obra Social del Personal de la Construcción';
    render(<BarChart title="x" data={[{ day: long, orders: 3 }]} x="day" series={orders} layout="horizontal" />);
    expect(axis('y')[0]).toMatch(/^Obra.*…$/);
    key('Home');
    expect(tooltip()).toHaveTextContent(long);
  });

  it('globito de todas las series, de mayor a menor, con guía de la columna', () => {
    render(<BarChart title="x" data={data} x="day" series={both} />);
    fireEvent.pointerMove(plot(), { clientX: 599, pointerType: 'mouse' });
    expect(tooltip()).toHaveTextContent('Miércoles');
    expect(tooltipRows()).toEqual(['40 Enviadas', '0 Órdenes']);
    expect(document.querySelector('[data-chart-guide]')).toBeInTheDocument();
    fireEvent.pointerLeave(plot(), { pointerType: 'mouse' });
    expect(tooltip()).toBeNull();
  });

  it('la leyenda apaga una serie y la otra conserva su color', () => {
    render(<BarChart title="x" data={data} x="day" series={both} />);
    fireEvent.click(screen.getByRole('button', { name: 'Órdenes' }));
    expect(bars()).toHaveLength(2);
    for (const bar of bars()) expect(bar).toHaveAttribute('fill', chartColor(1));
    // Con una sola a la vista de un gráfico de varias no aparecen valores que antes no estaban.
    expect(values()).toHaveLength(0);
  });

  it('tiene tabla con la primera columna «Categoría»', () => {
    render(<BarChart title="x" data={data} x="day" series={orders} />);
    fireEvent.click(screen.getByRole('button', { name: 'Ver como tabla' }));
    expect(screen.getByRole('columnheader', { name: 'Categoría' })).toBeInTheDocument();
    expect(screen.getByRole('cell', { name: '150' })).toBeInTheDocument();
  });

  it('agrupadas hasta 3 y apiladas hasta 6', () => {
    const series = (count: number) => Array.from({ length: count }, (_, i) => ({ key: `s${i}`, label: `S${i}` }));
    const rows = [{ day: 'a', ...Object.fromEntries(series(7).map((s, i) => [s.key, i + 1])) }];
    const { rerender } = render(<BarChart title="x" data={rows} x="day" series={series(3)} />);
    expect(bars()).toHaveLength(3);
    rerender(<BarChart title="x" data={rows} x="day" series={series(4)} />);
    expect(screen.getByRole('alert')).toHaveTextContent('hasta 3 series');
    rerender(<BarChart title="x" data={rows} x="day" series={series(6)} stacked />);
    expect(bars()).toHaveLength(6);
    rerender(<BarChart title="x" data={rows} x="day" series={series(7)} stacked />);
    expect(screen.getByRole('alert')).toHaveTextContent('hasta 6 series');
  });

  it('en angosto saltea categorías, con la primera y la última', () => {
    mockWidth(320);
    render(<BarChart title="x" data={many(31)} x="day" series={orders} />);
    expect(axis('x').length).toBeLessThan(12);
    expect(axis('x')[0]).toBe('d0');
    expect(axis('x').at(-1)).toBe('d30');
  });

  it('sin datos muestra el vacío', () => {
    render(<BarChart title="x" data={[]} x="day" series={orders} empty="Sin órdenes" />);
    expect(screen.getByText('Sin órdenes')).toBeInTheDocument();
    expect(screen.queryByRole('application')).not.toBeInTheDocument();
  });

  it('la última categoría no se corta contra el borde', () => {
    mockWidth(320);
    const days = ['Lunes', 'Martes', 'Miércoles', 'Jueves', 'Viernes', 'Sábado', 'Domingo'];
    render(<BarChart title="x" data={days.map((day) => ({ day, orders: 200 }))} x="day" series={orders} />);
    const last = document.querySelectorAll('[data-tick="x"]');
    const label = last[last.length - 1];
    expect(label).toHaveTextContent('Domingo');
    expect(Number(label.getAttribute('x')) + ('Domingo'.length * 7) / 2).toBeLessThanOrEqual(317);
  });

  it('apiladas: un tramo chiquito no desaparece por la separación', () => {
    for (const layout of ['vertical', 'horizontal'] as const) {
      const { unmount } = render(
        <BarChart
          title="x"
          data={[{ day: 'a', orders: 1000, sent: 2 }]}
          x="day"
          series={both}
          layout={layout}
          stacked
        />,
      );
      expect(num(bars()[1], layout === 'vertical' ? 'height' : 'width')).toBeGreaterThanOrEqual(1);
      unmount();
    }
  });

  it.each([
    ['BarChart', -200],
    ['BarChart', -1000],
  ])('%s: los números del eje tienen lugar (%s)', (_, value) => {
    render(<BarChart title="x" data={[{ day: 'a', orders: value }]} x="day" series={orders} />);
    for (const tick of Array.from(document.querySelectorAll('[data-tick="y"]'))) {
      // Las cifras de igual ancho de Inter miden unos 7,6 px a 12 px.
      expect(Number(tick.getAttribute('x'))).toBeGreaterThanOrEqual(tick.textContent!.length * 7.6);
    }
  });

  const attr = (element: Element, name: string) => element.getAttribute(name)!;
  const guide = () => document.querySelector<HTMLElement>('[data-chart-guide]')!;
  const texts = () => Array.from(document.querySelectorAll('[data-value]'));
  const bottom = (bar: Element) => num(bar, 'y') + num(bar, 'height');

  it('apiladas en negativo: la escala llega a la suma', () => {
    render(<BarChart title="x" data={[{ day: 'a', orders: -100, sent: -100 }]} x="day" series={both} stacked />);
    expect(Number(axis('y')[0])).toBeLessThanOrEqual(-200);
  });

  it('el valor de la barra más alta tiene lugar arriba', () => {
    render(<BarChart title="x" data={[{ day: 'a', orders: 200 }]} x="day" series={orders} />);
    expect(Number(attr(texts()[0], 'y'))).toBeGreaterThanOrEqual(12);
  });

  it('el valor de un negativo va abajo de la barra, sin pisar las categorías', () => {
    render(<BarChart title="x" data={[{ day: 'a', orders: -200 }]} x="day" series={orders} />);
    const value = Number(attr(texts()[0], 'y'));
    expect(value).toBeGreaterThan(bottom(bars()[0]));
    const tick = document.querySelector('[data-tick="x"]')!;
    expect(Number(attr(tick, 'y')) + Number(attr(tick, 'dy')) - value).toBeGreaterThanOrEqual(12);
  });

  it('el valor va centrado sobre la columna, o a continuación de la barra acostada', () => {
    const { rerender } = render(<BarChart title="x" data={data} x="day" series={orders} />);
    expect(texts()[0]).toHaveAttribute('text-anchor', 'middle');
    rerender(<BarChart title="x" data={data} x="day" series={orders} layout="horizontal" />);
    expect(texts()[0]).toHaveAttribute('text-anchor', 'start');
    expect(Number(attr(texts()[0], 'x'))).toBe(num(bars()[0], 'x') + num(bars()[0], 'width') + 6);
  });

  it('las puntas redondeadas van del lado del dato', () => {
    const rows = [
      { day: 'a', orders: 50 },
      { day: 'b', orders: -50 },
    ];
    const start = (bar: Element) => attr(bar, 'd').split(/[HVa]/)[0];
    const { rerender } = render(<BarChart title="x" data={rows} x="day" series={orders} />);
    let [positive, negative] = bars();
    expect(start(positive)).toBe(`M${num(positive, 'x') + 4},${num(positive, 'y')}`);
    expect(start(negative)).toBe(`M${num(negative, 'x')},${num(negative, 'y')}`);
    expect(attr(negative, 'd')).toContain(`V${bottom(negative) - 4}`);
    rerender(<BarChart title="x" data={rows} x="day" series={orders} layout="horizontal" />);
    [positive, negative] = bars();
    expect(attr(positive, 'd')).toContain(`H${num(positive, 'x') + num(positive, 'width') - 4}a`);
    expect(start(negative)).toBe(`M${num(negative, 'x') + 4},${num(negative, 'y')}`);
  });

  it('las filas apagadas van transparentes y el globito usa el color de su barra', () => {
    render(<BarChart title="x" data={data} x="day" series={orders} highlight={(row) => row.day === 'Lunes'} />);
    const [on, off] = bars();
    expect(on).not.toHaveAttribute('fill-opacity');
    expect(off).toHaveAttribute('fill-opacity', '0.4');
    const mark = () => tooltip()!.querySelector<HTMLElement>('li span')!.style.backgroundColor;
    key('Home');
    expect(mark()).toBe('var(--deva-action)');
    key('ArrowRight');
    expect(mark()).toBe('var(--deva-ink-soft)');
  });

  it('sin dato no hay barra ni número', () => {
    render(
      <BarChart
        title="x"
        data={[
          { day: 'a', orders: null },
          { day: 'b', orders: 5 },
        ]}
        x="day"
        series={orders}
      />,
    );
    expect(bars()).toHaveLength(1);
    expect(values()).toEqual(['5']);
  });

  it('apiladas: ocupan todo el ancho de una columna, apoyadas en el 0', () => {
    const rows = many(12).map((row) => ({ ...row, sent: 5 }));
    render(<BarChart title="x" data={rows} x="day" series={both} stacked />);
    for (const bar of bars()) expect(num(bar, 'width')).toBe(24);
    const baseline = bottom(bars()[0]);
    for (const bar of bars().slice(0, 12)) expect(bottom(bar)).toBeCloseTo(baseline, 5);
    // El tramo de abajo llega hasta la línea del 0: a él no se le saca la separación.
    const zero = Array.from(document.querySelectorAll('[data-tick="y"]')).find((tick) => tick.textContent === '0')!;
    expect(baseline).toBeCloseTo(Number(attr(zero, 'y')), 5);
  });

  it('apiladas acostadas: 2 px entre tramos, sin comerse el comienzo del primero', () => {
    render(<BarChart title="x" data={data.slice(0, 1)} x="day" series={both} stacked layout="horizontal" />);
    const [first, second] = bars();
    expect(num(second, 'x') - (num(first, 'x') + num(first, 'width'))).toBeCloseTo(2, 5);
  });

  it('el mouse marca la columna en la que está, con la guía sobre ella', () => {
    render(<BarChart title="x" data={data} x="day" series={orders} />);
    key('Home');
    const width = parseFloat(guide().style.width);
    const left = parseFloat(guide().style.left);
    // La guía está centrada en su barra, y la de la siguiente empieza donde termina.
    expect(left + width / 2).toBeCloseTo(num(bars()[0], 'x') + num(bars()[0], 'width') / 2, 0);
    expect(guide()).toHaveClass('bg-deva-action/10');
    fireEvent.pointerMove(plot(), { clientX: left + width * 0.8, pointerType: 'mouse' });
    expect(tooltip()).toHaveTextContent('Lunes');
    key('ArrowRight');
    expect(parseFloat(guide().style.left)).toBeCloseTo(left + width, 5);
  });

  it('la leyenda marca cada serie con un cuadrado', () => {
    render(<BarChart title="x" data={data} x="day" series={both} />);
    expect(document.querySelector('[data-series-mark]')).toHaveAttribute('data-series-mark', 'rect');
  });
});
