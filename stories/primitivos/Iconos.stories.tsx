import type { Meta, StoryObj } from '@storybook/react-vite';
import type { ComponentType } from 'react';
import * as ui from '../../src/ui';

const meta = {
  title: 'Primitivos/Íconos',
  parameters: {
    docs: {
      description: {
        component:
          'Íconos de la familia DEVA (24×24, trazo de 2, color del texto). Son decorativos (`aria-hidden`): el nombre lo pone el botón o el texto que acompañan. Reemplazan a los de `@mui/icons-material` en DEVA.',
      },
    },
  },
} satisfies Meta;
export default meta;
type Story = StoryObj<typeof meta>;

const icons = Object.entries(ui)
  .filter(([name]) => /^[A-Z][A-Za-z]*Icon$/.test(name))
  .sort(([a], [b]) => a.localeCompare(b)) as Array<[string, ComponentType]>;

export const Todos: Story = {
  render: () => (
    <ul className="grid grid-cols-[repeat(auto-fill,minmax(9rem,1fr))] gap-2">
      {icons.map(([name, Icon]) => (
        <li
          key={name}
          className="flex flex-col items-center gap-2 rounded-deva border border-deva-line bg-deva-surface p-3 text-xs text-deva-ink"
        >
          <Icon />
          {name}
        </li>
      ))}
    </ul>
  ),
};
