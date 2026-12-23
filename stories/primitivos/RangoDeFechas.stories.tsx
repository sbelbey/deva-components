import { useState } from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { DateRangeField, type DateRangeFieldProps } from '../../src/ui';

const meta = {
  title: 'Primitivos/Rango de fechas',
  component: DateRangeField,
  parameters: {
    layout: 'padded',
    docs: {
      description: {
        component:
          '«Desde» y «Hasta», como en 14 pantallas de DEVA. Avisa cada cambio aunque el rango no sirva; para saber si consultar está `dateRangeError(desde, hasta, { maxDays })`, que da los mismos textos que la caja de DEVA. El error se ve una vez, debajo de los dos. En el calendario se sombrean los días del medio. `presets` suma atajos debajo de los campos.',
      },
    },
  },
} satisfies Meta<typeof DateRangeField>;
export default meta;
type Story = StoryObj;

function Demo({
  initial = { from: '', to: '' },
  ...props
}: { initial?: { from: string; to: string } } & Partial<DateRangeFieldProps>) {
  const [value, setValue] = useState(initial);
  return <DateRangeField label="Período" value={value} onChange={setValue} {...props} />;
}

const PRESETS = [
  { label: 'Hoy', range: () => ({ from: '2026-12-22', to: '2026-12-22' }) },
  { label: 'Esta semana', range: () => ({ from: '2026-12-21', to: '2026-12-27' }) },
  { label: 'Este mes', range: () => ({ from: '2026-12-01', to: '2026-12-31' }) },
];

export const Estados: Story = {
  render: () => (
    <div className="flex max-w-xl flex-col gap-6 pt-2">
      <Demo />
      <Demo initial={{ from: '2026-12-01', to: '2026-12-22' }} size="sm" helperText="Hasta 31 días" maxDays={31} />
      <Demo initial={{ from: '2026-12-22', to: '2026-12-01' }} />
      <Demo initial={{ from: '2026-12-01', to: '2026-12-22' }} disabled presets={PRESETS} />
    </div>
  ),
};

/** Caso real: Caja del día, con el máximo de 31 días y atajos. */
export const CajaDelDia: Story = {
  render: () => (
    <div className="max-w-xl pt-2">
      <Demo
        label="Caja"
        initial={{ from: '2026-11-01', to: '2026-12-22' }}
        maxDays={31}
        disableFuture
        size="sm"
        presets={PRESETS}
      />
    </div>
  ),
};

/** Caso real: una licencia, con feriados. El calendario sombrea lo elegido. */
export const LicenciaConFeriados: Story = {
  render: () => (
    <div className="min-h-[34rem] max-w-xl pt-2">
      <Demo
        label="Licencia"
        initial={{ from: '2026-12-21', to: '2027-01-02' }}
        holidays={[
          { date: '2026-12-08', name: 'Inmaculada Concepción' },
          { date: '2026-12-25', name: 'Navidad' },
          { date: '2027-01-01', name: 'Año Nuevo' },
        ]}
      />
    </div>
  ),
  play: async ({ canvasElement }) => {
    canvasElement.querySelector<HTMLElement>('[aria-haspopup="dialog"]')?.click();
  },
};

/** En angosto, uno abajo del otro. */
export const Angosto: Story = {
  render: () => (
    <div className="max-w-64 pt-2">
      <Demo initial={{ from: '2026-12-01', to: '2026-12-22' }} presets={PRESETS} />
    </div>
  ),
};
