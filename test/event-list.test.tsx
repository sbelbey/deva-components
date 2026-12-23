import '@testing-library/jest-dom/vitest';
import { fireEvent, render, screen, within } from '@testing-library/react';
import { vi } from 'vitest';
import { EventList, eventsOnDay, type CalendarCategory, type CalendarEvent } from '../src/ui';

const CATEGORIES: CalendarCategory[] = [
  { id: 'holiday', label: 'Feriados', tone: 'pink' },
  { id: 'shift', label: 'Guardias', tone: 'blue', icon: <svg data-testid="icono" /> },
];

const events: CalendarEvent[] = [
  { id: '1', date: '2026-12-25', title: 'Ana Ruiz', category: 'shift', detail: 'Noche' },
  { id: '2', date: '2026-12-25', title: 'Navidad', category: 'holiday' },
  { id: '3', date: '2026-12-25', title: 'Leo Sosa', category: 'shift', pending: true },
  { id: '4', date: '2026-12-25', title: 'Suelto', category: 'otra' },
];

const rows = (group: string) =>
  within(screen.getByRole('group', { name: group }))
    .getAllByRole('listitem')
    .map((node) => node.textContent);

describe('EventList', () => {
  it('agrupa por categoría, en el orden de las categorías, con lo desconocido en «Otros»', () => {
    render(<EventList events={events} categories={CATEGORIES} />);
    expect(screen.getByRole('list', { name: 'Eventos del día' })).toHaveClass('m-0');
    expect(screen.getAllByRole('group').map((node) => node.querySelector('div')!.textContent)).toEqual([
      'Feriados',
      'Guardias',
      'Otros',
    ]);
    expect(rows('Feriados')).toEqual(['Navidad']);
    expect(rows('Guardias')).toEqual(['Ana RuizNoche', 'Leo SosaPendiente de aprobar']);
    expect(rows('Otros')).toEqual(['Suelto']);
  });

  it('una categoría sin nada ese día no deja un título vacío', () => {
    render(<EventList events={[events[0]]} categories={CATEGORIES} />);
    expect(screen.getAllByRole('group')).toHaveLength(1);
    expect(screen.queryByText('Feriados')).toBeNull();
    expect(screen.queryByText('Otros')).toBeNull();
  });

  it('el pendiente con detalle dice las dos cosas', () => {
    render(<EventList events={[{ ...events[0], pending: true }]} categories={CATEGORIES} />);
    expect(rows('Guardias')).toEqual(['Ana RuizNochePendiente de aprobar']);
  });

  it('cada fila lleva la marca de color de su categoría, con su ícono', () => {
    render(<EventList events={events} categories={CATEGORIES} label="25 de diciembre" />);
    const list = screen.getByRole('list', { name: '25 de diciembre' });
    expect(Array.from(list.querySelectorAll('[data-swatch]')).map((n) => n.getAttribute('data-swatch'))).toEqual([
      'pink',
      'blue',
      'blue',
      'other',
    ]);
    expect(screen.getAllByTestId('icono')).toHaveLength(2);
  });

  it('las acciones son de cada evento y van al lado de la fila', () => {
    const onEdit = vi.fn();
    render(
      <EventList
        events={events}
        categories={CATEGORIES}
        renderActions={(item) => (
          <button type="button" onClick={() => onEdit(item.id)}>
            Editar {item.title}
          </button>
        )}
      />,
    );
    fireEvent.click(screen.getByRole('button', { name: 'Editar Leo Sosa' }));
    expect(onEdit).toHaveBeenCalledWith('3');
    expect(screen.getAllByRole('button')).toHaveLength(4);
  });

  it('sin eventos muestra el estado vacío, con los textos y la acción que se le pasen', () => {
    const { unmount } = render(<EventList events={[]} categories={CATEGORIES} />);
    expect(screen.getByRole('heading', { name: 'No hay nada cargado este día' })).toHaveProperty('tagName', 'H3');
    expect(screen.queryByRole('list')).toBeNull();
    unmount();
    render(
      <EventList
        events={[]}
        categories={CATEGORIES}
        emptyTitle="Día libre"
        emptyDescription="No hay guardias."
        emptyAction={<button type="button">Asignar</button>}
      />,
    );
    expect(screen.getByRole('heading', { name: 'Día libre' })).toHaveProperty('tagName', 'H3');
    expect(screen.getByText('No hay guardias.')).toHaveProperty('tagName', 'P');
    expect(screen.getByRole('button', { name: 'Asignar' })).toBeEnabled();
  });

  it('suma la clase de la app y define los colores', () => {
    render(<EventList events={events} categories={CATEGORIES} className="mt-2" data-testid="lista" />);
    expect(screen.getByTestId('lista')).toHaveClass('mt-2', '[--deva-chart-1:#1E73BE]');
  });
});

describe('eventsOnDay', () => {
  const list: CalendarEvent[] = [
    { id: 'a', date: '2026-12-30', end: '2027-01-02', title: 'Receso', category: 'x' },
    { id: 'b', date: '2026-12-31', title: 'Brindis', category: 'x' },
    { id: 'c', date: '2026-12-31', end: '2026-12-01', title: 'Al revés', category: 'x' },
  ];
  const ids = (day: string) => eventsOnDay(list, day).map((item) => item.id);

  it('trae los de ese día y los que lo abarcan, con las dos puntas incluidas', () => {
    expect(ids('2026-12-29')).toEqual([]);
    expect(ids('2026-12-30')).toEqual(['a']);
    expect(ids('2026-12-31')).toEqual(['a', 'b', 'c']);
    expect(ids('2027-01-02')).toEqual(['a']);
    expect(ids('2027-01-03')).toEqual([]);
  });
});
