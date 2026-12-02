import { useState } from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { Menu } from '../../src/ui';
import type { MenuEntry } from '../../src/ui';

const meta = {
  title: 'Componentes/Menú',
  component: Menu,
  parameters: {
    layout: 'padded',
    docs: {
      description: {
        component:
          '`Menu` es el menú desplegable de acciones de la familia DEVA (el Menu de MUI de DEVA y el DropdownMenu de Radix/shadcn de Nexus). La lista cuelga del body en una posición fija. Abre con clic, Enter, Espacio o ArrowDown (ArrowUp abre en la última acción); flechas, Inicio/Fin y escribir letras mueven el foco saltando separadores y acciones deshabilitadas; Enter, Espacio o un clic ejecutan y cierran; Escape cierra y devuelve el foco al botón; Tab y un clic afuera cierran.',
      },
    },
  },
} satisfies Meta<typeof Menu>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Acciones: Story = {
  args: { trigger: 'Más', items: [] },
  parameters: {
    docs: { description: { story: 'Acciones con separador, una deshabilitada y una destructiva (`tone: "danger"`).' } },
  },
  render: (args) => {
    const [last, setLast] = useState('ninguna');
    const items: MenuEntry[] = [
      { id: 'edit', label: 'Editar', onSelect: () => setLast('Editar') },
      { id: 'copy', label: 'Copiar enlace', onSelect: () => setLast('Copiar enlace') },
      { id: 'archive', label: 'Archivar', onSelect: () => setLast('Archivar'), disabled: true },
      'separator',
      { id: 'remove', label: 'Eliminar', onSelect: () => setLast('Eliminar'), tone: 'danger' },
    ];
    return (
      <div className="space-y-3 pt-3 pb-48">
        <Menu {...args} trigger="Más acciones" items={items} />
        <p className="text-sm text-deva-ink-soft">Última acción: {last}</p>
      </div>
    );
  },
};

export const AlineadoAlFinal: Story = {
  args: { trigger: 'Más', items: [] },
  parameters: {
    docs: {
      description: {
        story:
          'Con `align="end"` la lista se alinea al borde derecho del botón (por ejemplo en la última columna de una tabla).',
      },
    },
  },
  render: (args) => (
    <div className="flex justify-end pt-3 pb-48">
      <Menu
        {...args}
        align="end"
        trigger="⋯"
        triggerLabel="Acciones de la fila"
        items={[
          { id: 'open', label: 'Abrir', onSelect: () => undefined },
          { id: 'print', label: 'Imprimir', onSelect: () => undefined },
        ]}
      />
    </div>
  ),
};
