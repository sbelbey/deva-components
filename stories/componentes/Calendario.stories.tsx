import { useState } from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';
import {
  BellIcon,
  Button,
  CalendarIcon,
  CATEGORY_TONES,
  chartColor,
  chartVars,
  ClockIcon,
  EditIcon,
  EventCalendar,
  EventList,
  eventsOnDay,
  IconButton,
  PlusIcon,
  UserIcon,
  WarnIcon,
  type CalendarCategory,
  type CalendarEvent,
  type CalendarView,
  type EventCalendarProps,
} from '../../src/ui';

const meta = {
  title: 'Componentes/Calendario',
  component: EventCalendar,
  parameters: {
    layout: 'padded',
    docs: {
      description: {
        component:
          '`EventCalendar` (mes o semana) y `EventList` (lo de un día, agrupado). No sabe de guardias ni de licencias: la app le pasa los eventos y las categorías. Teclado: una sola parada de Tab; flechas entre días, RePág y AvPág cambian el período, Inicio y Fin van al lunes y al domingo, Enter o Espacio abren el día y T va a hoy. Reemplazan al `CalendarTab` y al `CalendarDayPanel` de Personal en DEVA.',
      },
    },
  },
} satisfies Meta<typeof EventCalendar>;
export default meta;
type Story = StoryObj;

const CATEGORIES: CalendarCategory[] = [
  { id: 'holiday', label: 'Feriados', singular: 'Feriado', tone: 'pink', icon: <CalendarIcon /> },
  { id: 'meeting', label: 'Reuniones', singular: 'Reunión', tone: 'violet', icon: <BellIcon /> },
  { id: 'shift', label: 'Guardias', singular: 'Guardia', tone: 'blue', icon: <ClockIcon /> },
  { id: 'vacation', label: 'Vacaciones', tone: 'teal', icon: <UserIcon /> },
  { id: 'leave', label: 'Licencias', singular: 'Licencia', tone: 'amber', icon: <WarnIcon /> },
];

let seq = 0;
const make = (date: string, category: string, title: string, extra: Partial<CalendarEvent> = {}): CalendarEvent => ({
  id: `ev-${(seq += 1)}`,
  date,
  category,
  title,
  ...extra,
});

const PEOPLE = ['Marta Quiroga', 'Julián Ferreyra', 'Rocío Ledesma', 'Tomás Ibarra'];
const SHIFT_DAYS = [5, 6, 12, 13, 19, 20, 24, 25, 26, 27, 31];

const EVENTS: CalendarEvent[] = [
  make('2026-12-08', 'holiday', 'Inmaculada Concepción'),
  make('2026-12-25', 'holiday', 'Navidad'),
  make('2027-01-01', 'holiday', 'Año Nuevo'),
  ...SHIFT_DAYS.map((d, i) =>
    make(`2026-12-${String(d).padStart(2, '0')}`, 'shift', PEOPLE[i % 4], { detail: 'De 8 a 20' }),
  ),
  make('2026-12-25', 'shift', PEOPLE[0], { detail: 'De 20 a 8' }),
  make('2026-12-25', 'shift', PEOPLE[2], { detail: 'Pasiva' }),
  make('2026-12-14', 'vacation', 'Rocío Ledesma', { end: '2026-12-18', detail: '5 días' }),
  make('2026-12-28', 'vacation', 'Julián Ferreyra', { end: '2027-01-08', detail: '10 días hábiles' }),
  make('2026-12-10', 'leave', 'Tomás Ibarra', { detail: 'Examen' }),
  make('2026-12-22', 'leave', 'María de los Ángeles Fernández Etchegaray', {
    end: '2026-12-23',
    detail: 'Trámite familiar fuera de la provincia, con certificado pendiente de presentación',
    pending: true,
  }),
  make('2026-12-03', 'meeting', 'Control de calidad mensual', { detail: 'Sala 2, 13 h' }),
  make('2026-12-22', 'meeting', 'Cierre de año con todo el equipo del laboratorio central', { detail: '12:30' }),
  make('2026-12-25', 'meeting', 'Brindis'),
];

function Demo({
  initialView = 'month',
  initialDate = '2026-12-14',
  filtrable = true,
  lateral = false,
  initialDay,
  ...props
}: Partial<EventCalendarProps<CalendarEvent>> & {
  initialView?: CalendarView;
  initialDate?: string;
  filtrable?: boolean;
  lateral?: boolean;
  initialDay?: string;
}) {
  const [view, setView] = useState(initialView);
  const [date, setDate] = useState(initialDate);
  const [active, setActive] = useState(CATEGORIES.map((category) => category.id));
  const [day, setDay] = useState(initialDay);
  const events = props.events ?? EVENTS;
  const calendar = (
    <EventCalendar
      categories={CATEGORIES}
      headerActions={
        <Button size="sm" startIcon={<PlusIcon />}>
          Nuevo evento
        </Button>
      }
      {...props}
      events={events}
      view={view}
      onViewChange={setView}
      date={date}
      onDateChange={setDate}
      selectedDay={day}
      onSelectDay={setDay}
      {...(filtrable ? { activeCategories: active, onActiveCategoriesChange: setActive } : {})}
    />
  );
  if (!lateral) return calendar;
  const shown = day ? eventsOnDay(events, day).filter((event) => active.includes(event.category)) : [];
  return (
    <div className="flex flex-wrap items-start gap-4">
      <div className="min-w-0 flex-[1_1_40rem]">{calendar}</div>
      <aside className="w-full rounded-deva border border-deva-line bg-deva-surface py-2 sm:w-72">
        <h3 className="px-3 pb-1 font-deva text-base font-semibold text-deva-ink">
          {day ? `Día ${day.split('-').reverse().join('-')}` : 'Elegí un día'}
        </h3>
        <EventList
          events={shown}
          categories={CATEGORIES}
          renderActions={(event) => <IconButton size="sm" label={`Editar ${event.title}`} icon={<EditIcon />} />}
          emptyAction={<Button size="sm">Cargar algo</Button>}
        />
      </aside>
    </div>
  );
}

/** Diciembre de un laboratorio: guardias, vacaciones, una licencia pendiente, feriados y reuniones. */
export const Mes: Story = { render: () => <Demo /> };

export const Semana: Story = { render: () => <Demo initialView="week" initialDate="2026-12-22" /> };

/** En el mes las guardias de un día se juntan: lo decide la app con `collapse`. Sin filtro: la leyenda sólo informa. */
export const GuardiasJuntas: Story = {
  render: () => (
    <Demo
      filtrable={false}
      collapse={(events) => {
        const shifts = events.filter((event) => event.category === 'shift');
        if (shifts.length < 2) return events;
        const merged = {
          ...shifts[0],
          title: `${shifts.length} guardias`,
          detail: shifts.map((event) => event.title).join(' · '),
        };
        return events.flatMap((event) => (event.category !== 'shift' ? [event] : event === shifts[0] ? [merged] : []));
      }}
    />
  ),
};

export const Vacio: Story = { render: () => <Demo events={[]} /> };

export const Cargando: Story = { render: () => <Demo loading /> };

export const ConError: Story = {
  render: () => <Demo error="No se pudo traer el calendario. Revisá la conexión." onRetry={() => undefined} />,
};

export const Angosto: Story = {
  render: () => (
    <div className="max-w-[360px]">
      <Demo />
    </div>
  ),
};

export const AngostoSemana: Story = {
  render: () => (
    <div className="max-w-[360px]">
      <Demo initialView="week" initialDate="2026-12-22" />
    </div>
  ),
};

export const ConElDiaAlCostado: Story = { render: () => <Demo lateral initialDay="2026-12-25" /> };

export const ListaDelDia: Story = {
  render: () => (
    <div className="grid max-w-2xl gap-4 sm:grid-cols-2">
      {['2026-12-22', '2026-12-25', '2026-12-02'].map((day) => (
        <div key={day} className="rounded-deva border border-deva-line bg-deva-surface py-2">
          <EventList
            label={`Día ${day}`}
            events={eventsOnDay(EVENTS, day)}
            categories={CATEGORIES}
            renderActions={(event) => <IconButton size="sm" label={`Editar ${event.title}`} icon={<EditIcon />} />}
            emptyAction={<Button size="sm">Cargar algo</Button>}
          />
        </div>
      ))}
    </div>
  ),
};

/** Los seis colores de categoría (y el gris de «Otros»), en el orden validado. */
export const Paleta: Story = {
  render: () => (
    <div className={`flex flex-wrap gap-3 font-deva text-sm text-deva-ink ${chartVars}`}>
      {[...CATEGORY_TONES, 'otros'].map((tone, i) => (
        <span key={tone} className="flex items-center gap-2">
          <span className="size-8 rounded-deva" style={{ background: chartColor(i) }} />
          {tone}
        </span>
      ))}
    </div>
  ),
};
