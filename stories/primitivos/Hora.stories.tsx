import { useState } from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { ClockIcon, TimeField, TimeRangeField, type TimeFieldProps, type TimeRangeFieldProps } from '../../src/ui';

const meta = {
  title: 'Primitivos/Hora',
  component: TimeField,
  parameters: {
    layout: 'padded',
    docs: {
      description: {
        component:
          'Hora `HH:mm` de 24 horas. Se escribe por partes como la fecha (`:` pasa a los minutos, las flechas suben y bajan, se puede pegar «8:30» u «0830») y también se elige en un reloj de dos columnas. `TimeRangeField` son dos horas «Desde» y «Hasta», con la regla de turnos (`allowOvernight`) o de eventos. Reemplazan a los `<input type="time">` del navegador de Personal y sincronización en DEVA.',
      },
    },
  },
} satisfies Meta<typeof TimeField>;
export default meta;
type Story = StoryObj;

function One({ initial = '', ...props }: { initial?: string } & Partial<TimeFieldProps>) {
  const [value, setValue] = useState(initial);
  return <TimeField label="Hora" value={value} onChange={setValue} {...props} />;
}

function Two({
  initial = { start: '', end: '' },
  ...props
}: { initial?: { start: string; end: string } } & Partial<TimeRangeFieldProps>) {
  const [value, setValue] = useState(initial);
  return <TimeRangeField label="Horario" value={value} onChange={setValue} {...props} />;
}

export const Estados: Story = {
  render: () => (
    <div className="grid max-w-2xl grid-cols-2 items-start gap-4 pt-2">
      <One />
      <One initial="08:30" clearable startIcon={<ClockIcon />} />
      <One initial="08:30" size="sm" label="Baja" />
      <One size="sm" hideLabel label="Sin etiqueta" />
      <One initial="08:30" disabled label="Deshabilitada" />
      <One required error helperText="Falta la hora" />
    </div>
  ),
};

/** El reloj abierto: lo elegido queda a la vista en el centro. */
export const RelojAbierto: Story = {
  render: () => (
    <div className="min-h-[22rem] max-w-48 pt-2">
      <One initial="14:35" />
    </div>
  ),
  play: async ({ canvasElement }) => {
    canvasElement.querySelector<HTMLElement>('[aria-haspopup="dialog"]')?.click();
  },
};

/** Casos reales: turno de noche de Personal y un evento con final optativo. */
export const TurnoYEvento: Story = {
  render: () => (
    <div className="flex max-w-lg flex-col gap-6 pt-2">
      <Two label="Turno de noche" initial={{ start: '22:00', end: '06:00' }} allowOvernight showDuration />
      <Two label="Evento" initial={{ start: '08:00', end: '12:30' }} showDuration required endRequired={false} />
      <Two label="Al revés" initial={{ start: '12:00', end: '08:00' }} showDuration />
    </div>
  ),
};

/** En angosto, uno abajo del otro. */
export const HorarioAngosto: Story = {
  render: () => (
    <div className="max-w-60 pt-2">
      <Two initial={{ start: '08:00', end: '16:00' }} showDuration />
    </div>
  ),
};
