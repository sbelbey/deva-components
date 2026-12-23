import type { Meta, StoryObj } from '@storybook/react-vite';
import { Avatar, Card, CardContent, EditIcon, IconButton, TrashIcon } from '../../src/ui';

// Una «foto» inventada: un PNG transparente dejaría ver el color de atrás.
const photo = `data:image/svg+xml,${encodeURIComponent(
  '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48"><rect width="48" height="48" fill="#c9b8a6"/><circle cx="24" cy="19" r="9" fill="#6b4f3f"/><path d="M6 48c2-12 10-16 18-16s16 4 18 16z" fill="#3f4f6b"/></svg>',
)}`;

const meta = {
  title: 'Primitivos/Avatar',
  component: Avatar,
  args: { name: 'Ana Gómez' },
  parameters: {
    docs: {
      description: {
        component:
          'Foto o iniciales de una persona; reemplaza a `Avatar` de MUI en las tarjetas del equipo de DEVA. El color sale del nombre (siempre el mismo) y no usa colores de estado. Si el nombre ya está escrito al lado, usá `decorative`.',
      },
    },
  },
} satisfies Meta<typeof Avatar>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Variantes: Story = {
  render: () => (
    <div className="flex flex-col gap-5">
      {(['sm', 'md', 'lg'] as const).map((size) => (
        <div key={size} className="flex items-center gap-3">
          {['Ana Gómez', 'María del Carmen Pérez', 'Ramiro', 'Lucía Ñandú', 'Pedro Sosa', 'Julia Ríos', ''].map(
            (name) => (
              <Avatar key={name} name={name} size={size} />
            ),
          )}
          <Avatar name="Con foto" src={photo} size={size} />
          <Avatar name="Foto Rota" src="no-existe.png" size={size} />
        </div>
      ))}
    </div>
  ),
};

/** Tarjetas de personas del equipo. */
export const TarjetaDelEquipo: Story = {
  render: () => (
    <div className="flex gap-4">
      {[
        ['María del Carmen Pérez', 'Bioquímica · MP 412'],
        ['Ramiro', 'Administrativo'],
      ].map(([name, role]) => (
        <Card key={name} className="w-52">
          <CardContent>
            <div className="flex flex-col items-center gap-3 text-center">
              <Avatar name={name} size="lg" decorative />
              <div className="text-base font-semibold">{name}</div>
              <div className="text-sm text-deva-ink-soft">{role}</div>
              <div className="flex gap-2">
                <IconButton label={`Editar a ${name}`} icon={<EditIcon />} />
                <IconButton label={`Eliminar a ${name}`} icon={<TrashIcon />} />
              </div>
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  ),
};
