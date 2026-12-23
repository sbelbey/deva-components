import '@testing-library/jest-dom/vitest';
import { useState } from 'react';
import { act, fireEvent, render, screen, within } from '@testing-library/react';
import { afterEach, beforeEach, vi } from 'vitest';
import {
  CalendarIcon,
  EventCalendar,
  type CalendarCategory,
  type CalendarEvent,
  type CalendarView,
  type EventCalendarProps,
} from '../src/ui';
import { eventsByDay } from '../src/ui/components/calendar/calendarEvents';

const CATEGORIES: CalendarCategory[] = [
  { id: 'holiday', label: 'Feriados', singular: 'Feriado', tone: 'pink', icon: <CalendarIcon /> },
  { id: 'shift', label: 'Guardias', singular: 'Guardia', tone: 'blue' },
  { id: 'leave', label: 'Licencias', singular: 'Licencia', tone: 'amber' },
];

let seq = 0;
const event = (date: string, title: string, category = 'shift', extra: Partial<CalendarEvent> = {}): CalendarEvent => ({
  id: `e${(seq += 1)}`,
  date,
  title,
  category,
  ...extra,
});

type HarnessProps = Partial<EventCalendarProps<CalendarEvent>> & {
  initialDate?: string;
  initialView?: CalendarView;
  onDate?: (date: string) => void;
  onView?: (view: CalendarView) => void;
};

function Harness({ initialDate = '2026-12-14', initialView = 'month', onDate, onView, ...props }: HarnessProps) {
  const [date, setDate] = useState(initialDate);
  const [view, setView] = useState<CalendarView>(initialView);
  return (
    <EventCalendar
      events={[]}
      categories={CATEGORIES}
      {...props}
      date={date}
      view={view}
      onDateChange={(next) => {
        onDate?.(next);
        setDate(next);
      }}
      onViewChange={(next) => {
        onView?.(next);
        setView(next);
      }}
    />
  );
}

const fakeNow = (y: number, m: number, d: number) => vi.setSystemTime(new Date(y, m - 1, d, 12));
beforeEach(() => {
  vi.useFakeTimers({ toFake: ['Date'] });
  fakeNow(2026, 12, 14);
});
afterEach(() => void vi.useRealTimers());

const cells = () => screen.getAllByRole('gridcell');
const dates = () => cells().map((node) => node.getAttribute('data-date'));
const cell = (date: string) => {
  const found = document.querySelector<HTMLElement>(`[role="gridcell"][data-date="${date}"]`);
  if (!found) throw new Error(`No está el día ${date}`);
  return found;
};
const chips = (date: string) => Array.from(cell(date).querySelectorAll<HTMLElement>('[data-event]'));
const chipTitles = (date: string) => chips(date).map((node) => node.getAttribute('title'));
const title = () => screen.getByRole('heading', { level: 2 }).textContent;
const tabStops = () =>
  cells()
    .filter((node) => node.tabIndex === 0)
    .map((node) => node.getAttribute('data-date'));
const press = (key: string, init: object = {}) => fireEvent.keyDown(document.activeElement!, { key, ...init });
const focused = () => document.activeElement?.getAttribute('data-date');
const focusCell = (date: string) => act(() => cell(date).focus());

describe('EventCalendar: grilla del mes', () => {
  it('muestra 6 semanas de lunes a domingo, con roles de grilla', () => {
    render(<Harness />);
    const grid = screen.getByRole('grid', { name: 'Diciembre de 2026' });
    const headers = within(grid).getAllByRole('columnheader');
    expect(headers.map((node) => node.getAttribute('aria-label'))).toEqual([
      'lunes',
      'martes',
      'miércoles',
      'jueves',
      'viernes',
      'sábado',
      'domingo',
    ]);
    expect(headers.map((node) => node.textContent)).toEqual(['Lun', 'Mar', 'Mié', 'Jue', 'Vie', 'Sáb', 'Dom']);
    expect(within(grid).getAllByRole('row')).toHaveLength(7);
    expect(cells()).toHaveLength(42);
    expect(dates()[0]).toBe('2026-11-30');
    expect(dates()[41]).toBe('2027-01-10');
  });

  it('los días de otro mes quedan marcados como tales y hoy con aria-current', () => {
    render(<Harness />);
    expect(cell('2026-11-30')).toHaveAttribute('data-outside', 'true');
    expect(cell('2026-12-01')).toHaveAttribute('data-outside', 'false');
    expect(cell('2027-01-01')).toHaveAttribute('data-outside', 'true');
    expect(cell('2026-12-14')).toHaveAttribute('aria-current', 'date');
    expect(document.querySelectorAll('[aria-current="date"]')).toHaveLength(1);
  });

  it('un mes que empieza en domingo arranca el lunes anterior (noviembre de 2026)', () => {
    render(<Harness initialDate="2026-11-10" />);
    expect(dates()[0]).toBe('2026-10-26');
    expect(dates()[6]).toBe('2026-11-01');
    expect(cells()).toHaveLength(42);
  });

  it('febrero de 28 días que empieza en lunes: arranca ese día y completa 6 semanas (2027)', () => {
    render(<Harness initialDate="2027-02-10" />);
    expect(title()).toBe('Febrero de 2027');
    expect(dates()[0]).toBe('2027-02-01');
    expect(dates()[27]).toBe('2027-02-28');
    expect(dates()[41]).toBe('2027-03-14');
  });

  it('de diciembre a enero y de vuelta, cambiando de año', () => {
    const onDate = vi.fn();
    render(<Harness onDate={onDate} />);
    fireEvent.click(screen.getByRole('button', { name: 'Mes siguiente' }));
    expect(onDate).toHaveBeenLastCalledWith('2027-01-14');
    expect(title()).toBe('Enero de 2027');
    expect(dates()[0]).toBe('2026-12-28');
    fireEvent.click(screen.getByRole('button', { name: 'Mes anterior' }));
    expect(onDate).toHaveBeenLastCalledWith('2026-12-14');
    expect(title()).toBe('Diciembre de 2026');
  });

  it('del 31 de enero al mes siguiente cae en el último de febrero', () => {
    const onDate = vi.fn();
    render(<Harness initialDate="2027-01-31" onDate={onDate} />);
    fireEvent.click(screen.getByRole('button', { name: 'Mes siguiente' }));
    expect(onDate).toHaveBeenLastCalledWith('2027-02-28');
  });

  it('el título se anuncia solo al cambiar de período', () => {
    render(<Harness />);
    expect(screen.getByRole('heading', { level: 2 })).toHaveAttribute('aria-live', 'polite');
  });

  it('Hoy vuelve a la fecha de hoy', () => {
    const onDate = vi.fn();
    render(<Harness initialDate="2026-03-05" onDate={onDate} />);
    fireEvent.click(screen.getByRole('button', { name: 'Hoy' }));
    expect(onDate).toHaveBeenLastCalledWith('2026-12-14');
  });

  it('si cambia el día con la app abierta, «hoy» se corrige al volver el foco a la ventana', () => {
    render(<Harness />);
    fakeNow(2026, 12, 15);
    expect(cell('2026-12-14')).toHaveAttribute('aria-current', 'date');
    fireEvent.focus(window);
    expect(cell('2026-12-15')).toHaveAttribute('aria-current', 'date');
    expect(cell('2026-12-14')).not.toHaveAttribute('aria-current');
  });

  it('y también cuando la pestaña vuelve a verse', () => {
    render(<Harness />);
    fakeNow(2026, 12, 15);
    fireEvent(document, new Event('visibilitychange'));
    expect(cell('2026-12-15')).toHaveAttribute('aria-current', 'date');
  });

  it('una fecha de referencia que no es YYYY-MM-DD muestra el mes de hoy', () => {
    render(<Harness initialDate="cualquiera" />);
    expect(title()).toBe('Diciembre de 2026');
  });

  it('una referencia con hora no se lee por sus partes UTC: muestra el mes de hoy', () => {
    render(<Harness initialDate="2027-03-01T03:00:00.000Z" />);
    expect(title()).toBe('Diciembre de 2026');
  });

  it('suma la clase y los atributos de la app al contenedor, con las variables de color', () => {
    render(<Harness className="mt-4" data-testid="cal" />);
    const root = screen.getByTestId('cal');
    expect(root).toHaveClass('mt-4', '[--deva-chart-1:#1E73BE]');
  });
});

describe('EventCalendar: eventos', () => {
  it('cada evento dice su categoría (en el globito y para lectores) y el detalle', () => {
    render(
      <Harness
        events={[
          event('2026-12-25', 'Navidad', 'holiday'),
          event('2026-12-24', 'Ana Ruiz', 'shift', { detail: 'Noche' }),
        ]}
      />,
    );
    const [holiday] = chips('2026-12-25');
    expect(holiday).toHaveAttribute('title', 'Feriado: Navidad');
    expect(holiday).toHaveTextContent('Feriado: Navidad');
    // Con ícono, el nombre de la categoría queda sólo para lectores.
    expect(within(holiday).getByText('Feriado:')).toHaveClass('sr-only');
    expect(holiday.querySelector('svg')).not.toBeNull();
    const [shift] = chips('2026-12-24');
    expect(shift).toHaveAttribute('title', 'Guardia: Ana Ruiz · Noche');
    // Sin ícono, el nombre se ve.
    expect(within(shift).getByText('Guardia:')).not.toHaveClass('sr-only');
  });

  it('sin nombre en singular usa el de la categoría', () => {
    render(
      <Harness
        categories={[{ id: 'meet', label: 'Reuniones', tone: 'teal' }]}
        events={[event('2026-12-10', 'Equipo', 'meet')]}
      />,
    );
    expect(chipTitles('2026-12-10')).toEqual(['Reuniones: Equipo']);
  });

  it('un evento de una categoría que no está se muestra igual, sólo con su título', () => {
    render(<Harness events={[event('2026-12-10', 'Suelto', 'otra')]} />);
    expect(chipTitles('2026-12-10')).toEqual(['Suelto']);
  });

  it('el pendiente lleva franja rayada y dice «(pendiente)»', () => {
    render(
      <Harness
        events={[event('2026-12-10', 'Luz', 'leave', { pending: true }), event('2026-12-11', 'Paz', 'leave')]}
      />,
    );
    const [pending] = chips('2026-12-10');
    expect(pending).toHaveAttribute('data-pending', 'true');
    expect(pending).toHaveTextContent('Licencia: Luz (pendiente)');
    expect(pending.querySelector('[data-stripe]')).not.toBeNull();
    const [approved] = chips('2026-12-11');
    expect(approved).toHaveAttribute('data-pending', 'false');
    expect(approved).not.toHaveTextContent('pendiente');
    expect(approved.querySelector('[data-stripe]')).toBeNull();
  });

  it('el nombre del día dice la fecha, la cantidad, los pendientes y qué hay', () => {
    render(
      <Harness
        events={[
          event('2026-12-10', 'Luz', 'leave', { pending: true }),
          event('2026-12-10', 'Ana', 'shift'),
          event('2026-12-11', 'Sol', 'shift'),
          event('2026-12-12', 'Uno', 'leave', { pending: true }),
          event('2026-12-12', 'Dos', 'leave', { pending: true }),
        ]}
      />,
    );
    expect(cell('2026-12-09')).toHaveAccessibleName('Miércoles 9 de diciembre de 2026');
    expect(cell('2026-12-10')).toHaveAccessibleName(
      'Jueves 10 de diciembre de 2026, 2 eventos, 1 pendiente: Guardia: Ana; Licencia: Luz (pendiente)',
    );
    expect(cell('2026-12-11')).toHaveAccessibleName('Viernes 11 de diciembre de 2026, 1 evento: Guardia: Sol');
    expect(cell('2026-12-12')).toHaveAccessibleName(/, 2 eventos, 2 pendientes:/);
  });

  it('dentro de un día van en el orden de las categorías, y a igual categoría en el que vinieron', () => {
    render(
      <Harness
        events={[
          event('2026-12-10', 'Zoe', 'shift'),
          event('2026-12-10', 'Suelto', 'otra'),
          event('2026-12-10', 'Ana', 'shift'),
          event('2026-12-10', 'Navidad', 'holiday'),
        ]}
        maxPerDay={10}
      />,
    );
    expect(chipTitles('2026-12-10')).toEqual(['Feriado: Navidad', 'Guardia: Zoe', 'Guardia: Ana', 'Suelto']);
  });

  it('un evento con fin ocupa cada día, aunque cruce de mes y de año', () => {
    render(<Harness events={[event('2026-12-30', 'Receso', 'leave', { end: '2027-01-02' })]} />);
    for (const date of ['2026-12-30', '2026-12-31', '2027-01-01', '2027-01-02']) {
      expect(chipTitles(date)).toEqual(['Licencia: Receso']);
    }
    expect(chips('2026-12-29')).toHaveLength(0);
    expect(chips('2027-01-03')).toHaveLength(0);
  });

  it('uno que empezó antes de lo que se ve también aparece', () => {
    render(<Harness events={[event('2026-10-01', 'Largo', 'leave', { end: '2026-12-01' })]} />);
    expect(chips('2026-11-30')).toHaveLength(1);
    expect(chips('2026-12-01')).toHaveLength(1);
    expect(chips('2026-12-02')).toHaveLength(0);
  });

  it('un fin anterior al comienzo se toma como un solo día, y una fecha mal escrita no se muestra', () => {
    render(
      <Harness
        events={[
          event('2026-12-10', 'Al revés', 'leave', { end: '2026-12-01' }),
          event('2026-12-11T03:00:00.000Z', 'Con hora', 'leave'),
        ]}
      />,
    );
    expect(chips('2026-12-10')).toHaveLength(1);
    expect(chips('2026-12-01')).toHaveLength(0);
    expect(chips('2026-12-11')).toHaveLength(0);
  });

  it('en el mes muestra hasta 3 por día y «+N más»', () => {
    render(<Harness events={['A', 'B', 'C', 'D', 'E'].map((t) => event('2026-12-10', t))} />);
    expect(chips('2026-12-10')).toHaveLength(3);
    expect(within(cell('2026-12-10')).getByText('+2 más')).toBeInTheDocument();
  });

  it('con tres justos no dice «más», y maxPerDay se puede cambiar', () => {
    const three = ['A', 'B', 'C'].map((t) => event('2026-12-10', t));
    const { unmount } = render(<Harness events={three} />);
    expect(cell('2026-12-10').textContent).not.toContain('más');
    unmount();
    render(<Harness events={three} maxPerDay={1} />);
    expect(chips('2026-12-10')).toHaveLength(1);
    expect(cell('2026-12-10').textContent).toContain('+2 más');
  });

  it('collapse junta lo de cada día; el nombre del día sigue diciendo todo', () => {
    const collapse = (list: CalendarEvent[]) =>
      list.length < 2 ? list : [{ ...list[0], id: 'juntas', title: `${list.length} guardias` }];
    render(<Harness collapse={collapse} events={[event('2026-12-10', 'Ana'), event('2026-12-10', 'Zoe')]} />);
    expect(chipTitles('2026-12-10')).toEqual(['Guardia: 2 guardias']);
    expect(cell('2026-12-10')).toHaveAccessibleName(/2 eventos: Guardia: Ana; Guardia: Zoe$/);
  });

  it('renderEvent cambia el dibujo y recibe la categoría, la vista y el día', () => {
    render(
      <Harness
        events={[event('2026-12-10', 'Ana')]}
        renderEvent={(item, info) => (
          <b data-testid="mio">{`${item.title}|${info.category?.id}|${info.view}|${info.date}`}</b>
        )}
      />,
    );
    expect(screen.getByTestId('mio')).toHaveTextContent('Ana|shift|month|2026-12-10');
    expect(chips('2026-12-10')).toHaveLength(0);
  });

  it('en angosto cada día muestra puntos de color (uno por categoría) y la cantidad', () => {
    render(
      <Harness
        events={[event('2026-12-10', 'Ana'), event('2026-12-10', 'Zoe'), event('2026-12-10', 'Navidad', 'holiday')]}
      />,
    );
    const compact = cell('2026-12-10').querySelector<HTMLElement>('[data-compact]')!;
    expect(compact).toHaveAttribute('aria-hidden', 'true');
    expect(Array.from(compact.querySelectorAll('[data-dot]')).map((node) => node.getAttribute('data-dot'))).toEqual([
      'pink',
      'blue',
    ]);
    expect(compact.textContent).toBe('3');
    expect(cell('2026-12-09').querySelector('[data-compact]')).toBeNull();
  });

  it('de un evento de siglos sólo se anotan los días que se ven', () => {
    const days = eventsByDay(
      [event('0100-01-01', 'Siempre', 'shift', { end: '2999-12-31' })],
      '2026-12-01',
      '2026-12-03',
    );
    expect([...days.keys()]).toEqual(['2026-12-01', '2026-12-02', '2026-12-03']);
  });

  it('la cantidad compacta cuenta todos, no sólo los que entran', () => {
    render(<Harness events={['A', 'B', 'C', 'D', 'E'].map((t) => event('2026-12-10', t))} />);
    expect(cell('2026-12-10').querySelector('[data-compact]')!.textContent).toBe('5');
  });

  it('en la semana no hay versión de puntos: los eventos se ven siempre', () => {
    render(<Harness initialView="week" initialDate="2026-12-10" events={[event('2026-12-10', 'Ana')]} />);
    expect(cell('2026-12-10').querySelector('[data-compact]')).toBeNull();
  });

  it('200 eventos en un mes se dibujan sin demora', () => {
    const events = Array.from({ length: 200 }, (_, i) =>
      event(`2026-12-${String((i % 28) + 1).padStart(2, '0')}`, `Turno ${i}`),
    );
    const start = performance.now();
    render(<Harness events={events} />);
    expect(performance.now() - start).toBeLessThan(3000);
    expect(chips('2026-12-01')).toHaveLength(3);
    expect(cell('2026-12-01').textContent).toContain('+5 más');
  });
});

describe('EventCalendar: semana', () => {
  it('muestra lunes a domingo, todos los eventos, y el título con las dos puntas', () => {
    render(
      <Harness
        initialView="week"
        initialDate="2026-12-23"
        events={['A', 'B', 'C', 'D'].map((t) => event('2026-12-23', t))}
      />,
    );
    expect(title()).toBe('21/12 al 27/12/2026');
    expect(dates()).toEqual([21, 22, 23, 24, 25, 26, 27].map((d) => `2026-12-${d}`));
    expect(chips('2026-12-23')).toHaveLength(4);
    expect(cell('2026-12-23').textContent).not.toContain('más');
  });

  it('anterior y siguiente mueven siete días, también de año', () => {
    const onDate = vi.fn();
    render(<Harness initialView="week" initialDate="2026-12-31" onDate={onDate} />);
    expect(title()).toBe('28/12 al 03/01/2027');
    fireEvent.click(screen.getByRole('button', { name: 'Semana siguiente' }));
    expect(onDate).toHaveBeenLastCalledWith('2027-01-07');
    expect(title()).toBe('04/01 al 10/01/2027');
    fireEvent.click(screen.getByRole('button', { name: 'Semana anterior' }));
    expect(onDate).toHaveBeenLastCalledWith('2026-12-31');
  });

  it('en la semana ningún día queda marcado como de otro mes', () => {
    render(<Harness initialView="week" initialDate="2026-12-31" />);
    expect(cells().filter((node) => node.dataset.outside === 'true')).toHaveLength(0);
  });

  it('el selector Mes / Semana cambia de vista', () => {
    const onView = vi.fn();
    render(<Harness onView={onView} />);
    const group = screen.getByRole('group', { name: 'Vista' });
    expect(within(group).getByRole('button', { name: 'Mes' })).toHaveAttribute('aria-pressed', 'true');
    fireEvent.click(within(group).getByRole('button', { name: 'Semana' }));
    expect(onView).toHaveBeenLastCalledWith('week');
    expect(cells()).toHaveLength(7);
    fireEvent.click(within(group).getByRole('button', { name: 'Mes' }));
    expect(onView).toHaveBeenLastCalledWith('month');
    expect(cells()).toHaveLength(42);
  });

  it('desde el mes actual va a la semana de hoy', () => {
    fakeNow(2026, 12, 17);
    render(<Harness initialDate="2026-12-02" />);
    fireEvent.click(screen.getByRole('button', { name: 'Semana' }));
    expect(title()).toBe('14/12 al 20/12/2026');
  });

  it('si la referencia ya es hoy no avisa un cambio de fecha', () => {
    const onDate = vi.fn();
    render(<Harness onDate={onDate} />);
    fireEvent.click(screen.getByRole('button', { name: 'Semana' }));
    expect(title()).toBe('14/12 al 20/12/2026');
    expect(onDate).not.toHaveBeenCalled();
  });

  it('desde otro mes, a la semana del día de referencia (no al 1)', () => {
    const onDate = vi.fn();
    render(<Harness initialDate="2027-02-10" onDate={onDate} />);
    fireEvent.click(screen.getByRole('button', { name: 'Semana' }));
    expect(title()).toBe('08/02 al 14/02/2027');
    expect(onDate).not.toHaveBeenCalled();
  });

  it('el mismo mes de otro año no es el mes actual', () => {
    render(<Harness initialDate="2025-12-02" />);
    fireEvent.click(screen.getByRole('button', { name: 'Semana' }));
    expect(title()).toBe('01/12 al 07/12/2025');
  });
});

describe('EventCalendar: teclado', () => {
  it('hay una sola parada de Tab: hoy', () => {
    render(<Harness />);
    expect(tabStops()).toEqual(['2026-12-14']);
  });

  it('sin hoy a la vista la parada es el día de referencia, y el elegido manda sobre los dos', () => {
    const { unmount } = render(<Harness initialDate="2027-02-10" />);
    expect(tabStops()).toEqual(['2027-02-10']);
    unmount();
    render(<Harness selectedDay="2026-12-03" />);
    expect(tabStops()).toEqual(['2026-12-03']);
  });

  it('ni hoy ni el elegido de otro mes se quedan con la parada', () => {
    fakeNow(2026, 12, 1);
    render(<Harness initialDate="2026-11-10" selectedDay="2026-12-03" />);
    expect(tabStops()).toEqual(['2026-11-10']);
  });

  it('la parada sigue al día que recibe el foco (por ejemplo, con un clic)', () => {
    render(<Harness />);
    focusCell('2026-12-20');
    expect(tabStops()).toEqual(['2026-12-20']);
  });

  it('si la app cambia la fecha desde afuera, sigue habiendo una parada', () => {
    const props = {
      view: 'month' as const,
      events: [],
      categories: CATEGORIES,
      onViewChange: vi.fn(),
      onDateChange: vi.fn(),
    };
    const { rerender } = render(<EventCalendar {...props} date="2026-12-14" />);
    focusCell('2026-12-20');
    rerender(<EventCalendar {...props} date="2027-03-10" />);
    expect(tabStops()).toEqual(['2027-03-10']);
  });

  it('si la app tarda en cambiar la fecha, el foco llega al día cuando aparece', () => {
    const onDateChange = vi.fn();
    const props = { view: 'month' as const, events: [], categories: CATEGORIES, onViewChange: vi.fn(), onDateChange };
    const { rerender } = render(<EventCalendar {...props} date="2026-12-14" />);
    focusCell('2026-12-14');
    press('PageDown');
    expect(onDateChange).toHaveBeenLastCalledWith('2027-01-14');
    rerender(<EventCalendar {...props} date="2027-01-14" />);
    expect(focused()).toBe('2027-01-14');
  });

  it('las flechas recorren los días y mueven la parada', () => {
    const onDate = vi.fn();
    render(<Harness onDate={onDate} />);
    focusCell('2026-12-14');
    expect(press('ArrowRight')).toBe(false);
    expect(focused()).toBe('2026-12-15');
    press('ArrowDown');
    expect(focused()).toBe('2026-12-22');
    press('ArrowLeft');
    expect(focused()).toBe('2026-12-21');
    press('ArrowUp');
    expect(focused()).toBe('2026-12-14');
    press('ArrowRight');
    expect(tabStops()).toEqual(['2026-12-15']);
    expect(onDate).not.toHaveBeenCalled();
  });

  it('pasarse del mes con las flechas cambia de mes y el foco sigue en el día', () => {
    const onDate = vi.fn();
    render(<Harness onDate={onDate} />);
    focusCell('2026-12-31');
    press('ArrowRight');
    expect(onDate).toHaveBeenLastCalledWith('2027-01-01');
    expect(title()).toBe('Enero de 2027');
    expect(focused()).toBe('2027-01-01');
    expect(tabStops()).toEqual(['2027-01-01']);
    press('ArrowLeft');
    expect(title()).toBe('Diciembre de 2026');
    expect(focused()).toBe('2026-12-31');
  });

  it('RePág y AvPág cambian de mes conservando el día', () => {
    render(<Harness initialDate="2027-01-31" />);
    focusCell('2027-01-31');
    press('PageDown');
    expect(title()).toBe('Febrero de 2027');
    expect(focused()).toBe('2027-02-28');
    press('PageUp');
    expect(title()).toBe('Enero de 2027');
    expect(focused()).toBe('2027-01-28');
  });

  it('Inicio y Fin van al lunes y al domingo', () => {
    render(<Harness />);
    focusCell('2026-12-16');
    press('Home');
    expect(focused()).toBe('2026-12-14');
    press('End');
    expect(focused()).toBe('2026-12-20');
  });

  it('T va a hoy, también en mayúscula y desde otro mes', () => {
    render(<Harness initialDate="2027-03-10" />);
    focusCell('2027-03-10');
    press('t');
    expect(title()).toBe('Diciembre de 2026');
    expect(focused()).toBe('2026-12-14');
    press('ArrowRight');
    press('T');
    expect(focused()).toBe('2026-12-14');
  });

  it('en la semana: flechas cambian de semana al pasarse y AvPág salta siete días', () => {
    const onDate = vi.fn();
    render(<Harness initialView="week" initialDate="2026-12-23" onDate={onDate} />);
    focusCell('2026-12-27');
    press('ArrowRight');
    expect(title()).toBe('28/12 al 03/01/2027');
    expect(focused()).toBe('2026-12-28');
    press('PageDown');
    expect(focused()).toBe('2027-01-04');
    press('PageUp');
    expect(focused()).toBe('2026-12-28');
    press('ArrowDown');
    expect(focused()).toBe('2027-01-04');
  });

  it('en la semana angosta los días van uno abajo del otro: arriba y abajo pasan de día', () => {
    const width = vi.spyOn(HTMLElement.prototype, 'clientWidth', 'get').mockReturnValue(380);
    render(<Harness initialView="week" initialDate="2026-12-23" />);
    focusCell('2026-12-23');
    press('ArrowDown');
    expect(focused()).toBe('2026-12-24');
    press('ArrowUp');
    expect(focused()).toBe('2026-12-23');
    width.mockReturnValue(900);
    press('ArrowDown');
    expect(focused()).toBe('2026-12-30');
    width.mockRestore();
  });

  it('en el mes angosto arriba y abajo siguen siendo una semana', () => {
    const width = vi.spyOn(HTMLElement.prototype, 'clientWidth', 'get').mockReturnValue(380);
    render(<Harness />);
    focusCell('2026-12-14');
    press('ArrowDown');
    expect(focused()).toBe('2026-12-21');
    width.mockRestore();
  });

  it('Enter y Espacio abren el día, sin desplazar la página; el clic también', () => {
    const onSelectDay = vi.fn();
    render(<Harness onSelectDay={onSelectDay} />);
    focusCell('2026-12-14');
    expect(press('Enter')).toBe(false);
    expect(onSelectDay).toHaveBeenLastCalledWith('2026-12-14');
    press('ArrowRight');
    expect(press(' ')).toBe(false);
    expect(onSelectDay).toHaveBeenLastCalledWith('2026-12-15');
    fireEvent.click(cell('2027-01-02'));
    expect(onSelectDay).toHaveBeenLastCalledWith('2027-01-02');
    expect(title()).toBe('Diciembre de 2026');
    expect(onSelectDay).toHaveBeenCalledTimes(3);
  });

  it('las teclas con Ctrl, Alt o Meta y las que no son de la grilla se dejan pasar', () => {
    render(<Harness />);
    focusCell('2026-12-14');
    for (const init of [{ ctrlKey: true }, { altKey: true }, { metaKey: true }]) {
      expect(press('ArrowRight', init)).toBe(true);
      expect(press('t', init)).toBe(true);
    }
    expect(press('a')).toBe(true);
    expect(press('Tab')).toBe(true);
    expect(focused()).toBe('2026-12-14');
  });

  it('después de usar los botones, un cambio de período no roba el foco', () => {
    render(<Harness />);
    focusCell('2026-12-31');
    const next = screen.getByRole('button', { name: 'Mes siguiente' });
    act(() => next.focus());
    fireEvent.click(next);
    expect(next).toHaveFocus();
    expect(tabStops()).toEqual(['2027-01-14']);
  });

  it('marca el día elegido', () => {
    render(<Harness selectedDay="2026-12-03" />);
    expect(cell('2026-12-03')).toHaveAttribute('aria-selected', 'true');
    expect(cell('2026-12-04')).toHaveAttribute('aria-selected', 'false');
  });
});

describe('EventCalendar: leyenda, carga y error', () => {
  const events = [
    event('2026-12-10', 'Navidad', 'holiday'),
    event('2026-12-10', 'Ana'),
    event('2026-12-10', 'Suelto', 'otra'),
  ];

  it('sin las props del filtro es sólo leyenda, con el nombre de cada categoría', () => {
    render(<Harness events={events} />);
    const legend = screen.getByRole('list', { name: 'Categorías' });
    expect(
      within(legend)
        .getAllByRole('listitem')
        .map((node) => node.textContent),
    ).toEqual(['Feriados', 'Guardias', 'Licencias']);
    expect(within(legend).queryByRole('button')).toBeNull();
    expect(legend.querySelectorAll('[data-swatch]')).toHaveLength(3);
  });

  it('con el filtro, apagar una categoría la saca de la grilla y del nombre del día', () => {
    function Filtered() {
      const [active, setActive] = useState(['holiday', 'shift', 'leave']);
      return <Harness events={events} activeCategories={active} onActiveCategoriesChange={setActive} />;
    }
    render(<Filtered />);
    const group = screen.getByRole('group', { name: 'Categorías' });
    const holidays = within(group).getByRole('button', { name: 'Feriados' });
    expect(holidays).toHaveAttribute('aria-pressed', 'true');
    // El color se sigue viendo aunque el botón esté encendido.
    expect(holidays.querySelector('[data-swatch="pink"]')).not.toBeNull();
    fireEvent.click(holidays);
    expect(holidays).toHaveAttribute('aria-pressed', 'false');
    expect(chipTitles('2026-12-10')).toEqual(['Guardia: Ana', 'Suelto']);
    expect(cell('2026-12-10')).toHaveAccessibleName(/2 eventos: Guardia: Ana; Suelto$/);
  });

  it('no deja apagar la última', () => {
    const onChange = vi.fn();
    render(<Harness activeCategories={['shift']} onActiveCategoriesChange={onChange} />);
    fireEvent.click(screen.getByRole('button', { name: 'Guardias' }));
    expect(onChange).not.toHaveBeenCalled();
  });

  it('con el filtro y sin elegidas indicadas, arrancan todas encendidas', () => {
    const onChange = vi.fn();
    render(<Harness events={events} onActiveCategoriesChange={onChange} />);
    const group = screen.getByRole('group', { name: 'Categorías' });
    for (const button of within(group).getAllByRole('button')) expect(button).toHaveAttribute('aria-pressed', 'true');
    fireEvent.click(within(group).getByRole('button', { name: 'Guardias' }));
    expect(onChange).toHaveBeenCalledWith(['holiday', 'leave']);
  });

  it('cargando: los días quedan a la vista, atenuados y ocupados, y se avisa', () => {
    render(<Harness events={events} loading />);
    const grid = screen.getByRole('grid');
    expect(grid).toHaveAttribute('aria-busy', 'true');
    expect(grid).toHaveClass('opacity-50');
    expect(cells()).toHaveLength(42);
    expect(chips('2026-12-10')).toHaveLength(3);
    expect(screen.getByRole('status')).toHaveTextContent('Cargando');
  });

  it('sin carga no dice nada', () => {
    render(<Harness />);
    expect(screen.getByRole('grid')).not.toHaveAttribute('aria-busy');
    expect(screen.getByRole('grid')).not.toHaveClass('opacity-50');
    expect(screen.getByRole('status')).toHaveTextContent('');
  });

  it('con error lo dice en lugar de la grilla y deja reintentar', () => {
    const onRetry = vi.fn();
    render(<Harness error="No hay conexión" onRetry={onRetry} />);
    expect(screen.getByRole('alert')).toHaveTextContent('No hay conexión');
    expect(screen.queryByRole('grid')).toBeNull();
    fireEvent.click(screen.getByRole('button', { name: 'Reintentar' }));
    expect(onRetry).toHaveBeenCalledTimes(1);
    expect(screen.getByRole('button', { name: 'Mes siguiente' })).toBeEnabled();
  });

  it('con error y sin onRetry no hay botón de reintentar', () => {
    render(<Harness error="No hay conexión" />);
    expect(screen.queryByRole('button', { name: 'Reintentar' })).toBeNull();
  });

  it('las acciones de la app van en el encabezado', () => {
    render(<Harness headerActions={<button type="button">Nuevo evento</button>} />);
    expect(screen.getByRole('button', { name: 'Nuevo evento' })).toBeEnabled();
  });
});
