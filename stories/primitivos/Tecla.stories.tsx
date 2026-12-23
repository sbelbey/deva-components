import type { Meta, StoryObj } from '@storybook/react-vite';
import { Button, Kbd, PrintIcon } from '../../src/ui';

const meta = {
  title: 'Primitivos/Tecla',
  component: Kbd,
  args: { children: 'F12' },
  parameters: {
    docs: {
      description: {
        component:
          'La tecla de un atajo; reemplaza a `KeyHint` de DEVA. Hereda el color del texto. En un botón va en `endIcon`, que es decorativo: el nombre del botón sigue siendo la acción («Imprimir», no «Imprimir F12»).',
      },
    },
  },
} satisfies Meta<typeof Kbd>;
export default meta;
type Story = StoryObj<typeof meta>;

export const EnBotonesYTexto: Story = {
  render: () => (
    <div className="flex flex-col items-start gap-5 text-sm text-deva-ink">
      <div className="flex items-center gap-3">
        <Button startIcon={<PrintIcon />} endIcon={<Kbd>F12</Kbd>}>
          Imprimir
        </Button>
        <Button variant="outline" endIcon={<Kbd>F10</Kbd>}>
          Guardar
        </Button>
        <Button variant="quiet" endIcon={<Kbd keys={['Ctrl', 'K']} />}>
          Buscar
        </Button>
        <Button tone="danger" size="sm" endIcon={<Kbd>Supr</Kbd>}>
          Borrar
        </Button>
      </div>
      <p>
        Para abrir el buscador apretá <Kbd keys={['Ctrl', 'K']} />, y <Kbd>Esc</Kbd> para salir.
      </p>
    </div>
  ),
};
