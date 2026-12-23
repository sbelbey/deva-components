import type { Meta, StoryObj } from '@storybook/react-vite';
import { BellIcon, CounterBadge, IconButton, PrintIcon } from '../../src/ui';

const meta = {
  title: 'Primitivos/Contador',
  component: CounterBadge,
  args: { count: 3 },
  parameters: {
    docs: {
      description: {
        component:
          'Cuenta de pendientes; reemplaza a `Badge` de MUI en DEVA. Con hijos va montada en la esquina; suelta es una pastilla para un menú o una pestaña. El 0 no se muestra (salvo `showZero`). Si el botón de adentro ya dice el número, usá `decorative`.',
      },
    },
  },
} satisfies Meta<typeof CounterBadge>;
export default meta;
type Story = StoryObj<typeof meta>;

const bell = (count: number) => (
  <CounterBadge count={count} decorative>
    <IconButton label={`Comunicados: ${count} sin leer`} icon={<BellIcon />} tooltip={false} />
  </CounterBadge>
);

export const Variantes: Story = {
  render: () => (
    <div className="flex flex-col gap-6 text-sm text-deva-ink">
      <div className="flex items-center gap-4">
        {(['danger', 'action', 'warn', 'neutral'] as const).map((tone) => (
          <span key={tone} className="flex items-center gap-2">
            {tone} <CounterBadge count={1} tone={tone} />
            <CounterBadge count={12} tone={tone} />
            <CounterBadge count={120} tone={tone} />
            <CounterBadge count={1} dot tone={tone} />
          </span>
        ))}
      </div>
      <div className="flex items-center gap-8">
        {bell(1)}
        {bell(12)}
        {bell(120)}
        <CounterBadge count={1} dot label="Hay novedades">
          <IconButton label="Imprimir" icon={<PrintIcon />} />
        </CounterBadge>
        <CounterBadge count={4}>
          <BellIcon />
        </CounterBadge>
        <CounterBadge count={0}>
          <IconButton label="Sin pendientes" icon={<BellIcon />} />
        </CounterBadge>
      </div>
    </div>
  ),
};

/** La campanita sobre la barra azul, con 3 comunicados sin leer. */
export const CampanitaEnLaBarra: Story = {
  render: () => (
    <div className="flex max-w-xl items-center justify-end gap-3 rounded-deva bg-deva-bar px-4 py-2 text-deva-on-bar">
      <span className="mr-auto font-deva font-semibold">DEVA</span>
      <CounterBadge count={3} decorative>
        <IconButton tone="inherit" label="Comunicados: 3 sin leer" icon={<BellIcon />} tooltip={false} />
      </CounterBadge>
    </div>
  ),
};
