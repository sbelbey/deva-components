import { useState } from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { MonthField, MonthRangeField, type MonthFieldProps } from '../../src/ui';

const meta = {
  title: 'Primitivos/Mes',
  component: MonthField,
  parameters: {
    layout: 'padded',
    docs: {
      description: {
        component:
          'Mes `AAAA-MM`, a la vista con su nombre («diciembre de 2026»). El mes se escribe con números o con su primera letra, y se elige en una grilla de doce. `MonthRangeField` son dos, con su error común. Reemplazan a los `<input type="month">` del navegador de Estadísticas y Personal en DEVA.',
      },
    },
  },
} satisfies Meta<typeof MonthField>;
export default meta;
type Story = StoryObj;

function One({ initial = '', ...props }: { initial?: string } & Partial<MonthFieldProps>) {
  const [value, setValue] = useState(initial);
  return <MonthField label="Mes" value={value} onChange={setValue} {...props} />;
}

function Trends({ from, to }: { from: string; to: string }) {
  const [value, setValue] = useState({ from, to });
  return <MonthRangeField label="Tendencia por mes" value={value} onChange={setValue} maxMonths={12} disableFuture />;
}

export const Estados: Story = {
  render: () => (
    <div className="grid max-w-2xl grid-cols-2 items-start gap-4 pt-2">
      <One />
      <One initial="2026-09" clearable />
      <One initial="2026-12" size="sm" label="Bajo" />
      <One size="sm" hideLabel label="Sin etiqueta" />
      <One initial="2026-12" disabled label="Deshabilitado" />
      <One required error helperText="Falta el mes" />
    </div>
  ),
};

export const GrillaAbierta: Story = {
  render: () => (
    <div className="min-h-[20rem] max-w-64 pt-2">
      <One initial="2026-03" minMonth="2026-02" disableFuture />
    </div>
  ),
  play: async ({ canvasElement }) => {
    canvasElement.querySelector<HTMLElement>('[aria-haspopup="dialog"]')?.click();
  },
};

/** Caso real: tendencias de Estadísticas, hasta 12 meses. */
export const Tendencias: Story = {
  render: () => (
    <div className="flex max-w-xl flex-col gap-6 pt-2">
      <Trends from="2026-01" to="2026-12" />
      <Trends from="2025-10" to="2026-11" />
    </div>
  ),
};
