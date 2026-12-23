import type { Meta, StoryObj } from '@storybook/react-vite';
import { Button, ProgressBar } from '../../src/ui';

const meta = {
  title: 'Primitivos/Progreso',
  component: ProgressBar,
  args: { label: 'Resultados cargados', value: 40 },
  parameters: {
    docs: {
      description: {
        component:
          'Barra de avance; reemplaza a `LinearProgress` de MUI en DEVA. Con `value` muestra cuánto va; sin él es indeterminada (con menos movimiento pedido no se mueve: late).',
      },
    },
  },
} satisfies Meta<typeof ProgressBar>;
export default meta;
type Story = StoryObj<typeof meta>;

export const TonosYAltos: Story = {
  render: () => (
    <div className="flex max-w-xl flex-col gap-5">
      {(['action', 'ok', 'warn', 'danger'] as const).map((tone) => (
        <ProgressBar key={tone} label={tone} showLabel tone={tone} value={60} valueText="60 %" size="md" />
      ))}
      {(['xs', 'sm', 'md'] as const).map((size) => (
        <ProgressBar key={size} label={`Alto ${size}`} showLabel size={size} value={30} />
      ))}
      <ProgressBar label="Vacía" showLabel value={0} valueText="0 %" size="md" />
      <ProgressBar label="Completa" showLabel value={100} valueText="100 %" size="md" />
      <ProgressBar label="Apenas empezada" showLabel value={2} valueText="2 %" size="md" />
      <ProgressBar label="Cargando órdenes" showLabel />
    </div>
  ),
};

/** El pie de la grilla de resultados y la descarga de una actualización. */
export const CasosDeDeva: Story = {
  render: () => (
    <div className="flex max-w-3xl flex-col gap-6">
      <div className="flex items-center justify-between gap-4 rounded-deva border border-deva-line bg-deva-surface px-4 py-3">
        <ProgressBar label="Resultados cargados" value={12} max={40} valueText="12/40 cargados" className="w-72" />
        <Button size="sm">Guardar</Button>
      </div>
      <div className="border-t border-deva-line bg-deva-surface px-4 py-2">
        <ProgressBar label="Descargando DEVA 1.5.0 · 45 %" showLabel value={45} />
      </div>
    </div>
  ),
};
