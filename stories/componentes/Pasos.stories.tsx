import type { Meta, StoryObj } from '@storybook/react-vite';
import { CheckCircleIcon, EditIcon, PrintIcon, Stepper, UserIcon } from '../../src/ui';

const meta = {
  title: 'Componentes/Pasos',
  component: Stepper,
  parameters: {
    layout: 'padded',
    docs: {
      description: {
        component:
          '`Stepper` muestra en qué paso de una tarea se está; no se navega con él. En menos de 480 px queda «Paso 2 de 4» con una barra. Reemplaza al `Stepper` de MUI de Nueva orden y de BIOSIES.',
      },
    },
  },
  args: { label: 'Pasos', steps: [], active: 0 },
} satisfies Meta<typeof Stepper>;
export default meta;
type Story = StoryObj<typeof meta>;

const orden = [
  { id: 'p', label: 'Datos del paciente' },
  { id: 'o', label: 'Datos de la orden' },
  { id: 'a', label: 'Confirmar y autorizar' },
  { id: 'r', label: 'Resumen de la orden' },
];
const iconos = [<UserIcon key="u" />, <EditIcon key="e" />, <CheckCircleIcon key="c" />, <PrintIcon key="p" />];

export const Variantes: Story = {
  render: () => (
    <div className="space-y-6">
      <Stepper label="Segundo paso" steps={orden} active={1} />
      <Stepper label="Todos hechos" steps={orden} active={4} />
      <Stepper
        label="Con error y detalle"
        steps={[
          { id: 'a', label: 'Elegir', description: '12 internaciones' },
          { id: 'b', label: 'Revisar', error: true, description: 'Falta un número' },
          { id: 'c', label: 'Enviar' },
        ]}
        active={2}
      />
      <div className="max-w-xs space-y-4">
        <Stepper label="Angosto" steps={orden} active={1} />
        <Stepper label="Angosto con error" steps={[orden[0], { ...orden[1], error: true }]} active={1} />
      </div>
    </div>
  ),
};

export const NuevaOrden: Story = {
  render: () => (
    <Stepper
      label="Pasos de la orden"
      steps={orden.map((step, index) => ({ ...step, icon: iconos[index] }))}
      active={2}
    />
  ),
};
