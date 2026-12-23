import type { Meta, StoryObj } from '@storybook/react-vite';
import { Accordion, AccordionGroup, TextField } from '../../src/ui';

const meta = {
  title: 'Componentes/Plegables',
  component: Accordion,
  parameters: {
    layout: 'padded',
    docs: {
      description: {
        component:
          '`Accordion` esconde lo que no hace falta siempre; `AccordionGroup` pega varios en un recuadro. Reemplaza a los `Accordion` de MUI de DEVA (BIOSIES «Sin informar», configuración avanzada de MANLAB) y a los botones que despliegan «Decididos recientes».',
      },
    },
  },
  args: { title: 'Título' },
} satisfies Meta<typeof Accordion>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Variantes: Story = {
  render: () => (
    <div className="max-w-xl space-y-4">
      <Accordion title="Sin informar (3)" description="desde el 2/12" headingLevel={3}>
        Órdenes sueltas de internaciones ya enviadas.
      </Accordion>
      <Accordion title="Abierto" defaultOpen>
        El contenido aparece con opacidad; la altura no se anima.
      </Accordion>
      <Accordion title="Apagado" disabled>
        x
      </Accordion>
      <Accordion title="Decididos recientes" variant="plain">
        x
      </Accordion>
      <AccordionGroup>
        <Accordion title="Primero" defaultOpen>
          Contenido del primero.
        </Accordion>
        <Accordion title="Segundo" description="cerrado">
          x
        </Accordion>
        <Accordion title="Tercero">x</Accordion>
      </AccordionGroup>
    </div>
  ),
};

export const ConfiguracionAvanzada: Story = {
  render: () => (
    <div className="max-w-xl">
      <Accordion title="Configuración avanzada (puerto y carpetas del FTP)" defaultOpen keepMounted>
        <div className="grid grid-cols-3 gap-3 pt-2">
          <TextField label="Puerto" defaultValue="21" />
          <TextField label="Carpeta de órdenes" defaultValue="/ordenes" />
          <TextField label="Carpeta de resultados" defaultValue="/resultados" />
        </div>
      </Accordion>
    </div>
  ),
};
