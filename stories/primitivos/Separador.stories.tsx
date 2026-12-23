import type { Meta, StoryObj } from '@storybook/react-vite';
import { Divider, TextField } from '../../src/ui';

const meta = {
  title: 'Primitivos/Separador',
  component: Divider,
  parameters: {
    docs: {
      description: {
        component:
          'Línea divisoria; reemplaza a `Divider` de MUI y, con `headingLevel`, a `FormTitle` de DEVA. Sola es un separador; con texto el texto se lee (no lleva rol de separador, que lo escondería). No trae márgenes propios.',
      },
    },
  },
} satisfies Meta<typeof Divider>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Variantes: Story = {
  render: () => (
    <div className="flex max-w-xl flex-col gap-6">
      <Divider />
      <Divider>o bien</Divider>
      <Divider align="start">Muestras</Divider>
      <Divider headingLevel={2}>Datos del paciente</Divider>
      <Divider headingLevel={3} align="start">
        Obra social
      </Divider>
      <div className="flex items-center gap-3 text-sm text-deva-ink">
        <span>Orden 245</span>
        <Divider orientation="vertical" />
        <span>Guardia</span>
        <Divider orientation="vertical" />
        <span>14/12</span>
      </div>
    </div>
  ),
};

/** El título de sección de un formulario de DEVA. */
export const TituloDeFormulario: Story = {
  render: () => (
    <div className="flex max-w-xl flex-col gap-4">
      <Divider headingLevel={2}>Datos del paciente</Divider>
      <TextField label="Apellido y nombre" />
      <Divider headingLevel={2}>Datos del médico solicitante y del diagnóstico presuntivo de la orden</Divider>
      <TextField label="Médico" />
    </div>
  ),
};
