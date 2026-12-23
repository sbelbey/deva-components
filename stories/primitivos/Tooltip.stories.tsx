import type { Meta, StoryObj } from '@storybook/react-vite';
import { Button, IconButton, PrintIcon, Tooltip } from '../../src/ui';

const meta = {
  title: 'Primitivos/Tooltip',
  component: Tooltip,
  args: { content: 'Reimprimir etiquetas', children: <Button variant="outline">Reimprimir</Button> },
  parameters: {
    docs: {
      description: {
        component:
          'Globito de ayuda sobre un botón u otro control; reemplaza a `Tooltip` de MUI en DEVA. Aparece a los 300 ms con el mouse, al instante con el teclado y se cierra con Escape o al apretar el botón. **Con el dedo no aparece: nada imprescindible va en un globito.** Para un texto subrayado con ayuda que también ande en el celular está `Tip`.',
      },
    },
  },
} satisfies Meta<typeof Tooltip>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Basico: Story = {
  render: (args) => (
    <div className="p-16">
      <Tooltip {...args} />
    </div>
  ),
};

export const CuatroPosiciones: Story = {
  render: () => (
    <div className="grid w-fit grid-cols-2 gap-x-48 gap-y-20 px-40 py-16">
      {(['bottom', 'top', 'left', 'right'] as const).map((placement) => (
        <Tooltip key={placement} open placement={placement} content={`Globito ${placement}`}>
          <Button variant="outline">{placement}</Button>
        </Tooltip>
      ))}
    </div>
  ),
};

export const TextoLargo: Story = {
  render: () => (
    <div className="px-64 py-8">
      <Tooltip
        open
        content={
          'No se puede liberar todavía: faltan validar Glucemia, Urea y el Hemograma completo de la orden 245.\nPedíselo al bioquímico de guardia.'
        }
      >
        <Button variant="outline">Liberar</Button>
      </Tooltip>
    </div>
  ),
};

export const BotonDeshabilitado: Story = {
  render: () => (
    <div className="p-16">
      <Tooltip open content="Falta validar la orden">
        <Button disabled>Imprimir</Button>
      </Tooltip>
    </div>
  ),
};

/** Pegado a los bordes: se da vuelta y se corre para no salirse. */
export const CercaDelBorde: Story = {
  parameters: { layout: 'fullscreen' },
  render: () => (
    <div className="relative h-screen">
      <Tooltip open className="absolute top-1 left-1" content="Reimprimir las etiquetas de la orden">
        <IconButton tooltip={false} label="Reimprimir las etiquetas de la orden" icon={<PrintIcon />} />
      </Tooltip>
      <Tooltip open placement="top" className="absolute top-1 left-1/2" content="Pedí arriba y sale abajo">
        <Button variant="outline">Arriba</Button>
      </Tooltip>
    </div>
  ),
};
