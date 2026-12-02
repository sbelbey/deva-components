import type { Meta, StoryObj } from '@storybook/react-vite';
import { Button, EmptyState, SearchIcon } from '../../src/ui';

const meta = {
  title: 'Componentes/Estado vacío',
  component: EmptyState,
  parameters: {
    layout: 'padded',
    docs: {
      description: {
        component:
          'Pantalla o sección sin datos: ícono, título, explicación y la acción para salir de ahí. Es contenido fijo de la página (no un aviso): no lleva `role="status"`. El título es un encabezado y su nivel se elige con `headingLevel` (3 por defecto).',
      },
    },
  },
} satisfies Meta<typeof EmptyState>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Completo: Story = {
  args: {
    icon: <SearchIcon />,
    title: 'No encontramos pacientes',
    description: 'Probá con otro nombre o DNI, o cargá el paciente nuevo.',
    action: <Button>Nuevo paciente</Button>,
  },
};

export const Compacto: Story = {
  args: {
    size: 'sm',
    title: 'Sin órdenes',
    description: 'Todavía no hay órdenes para esta fecha.',
  },
  parameters: {
    docs: { description: { story: 'Versión `sm`, para paneles y tablas chicas.' } },
  },
};

export const SoloTitulo: Story = {
  args: { title: 'Nada por acá', headingLevel: 2 },
};
