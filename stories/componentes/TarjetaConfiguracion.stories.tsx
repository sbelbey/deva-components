import { useState } from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { Badge, Button, LockIcon, SettingsCard, Switch, TextField, UserIcon } from '../../src/ui';

const meta = {
  title: 'Componentes/Tarjeta de configuración',
  component: SettingsCard,
  parameters: {
    layout: 'padded',
    docs: {
      description: {
        component:
          '`SettingsCard`: una sección de Configuraciones con ícono, título y el lápiz para editar. Al editar el foco pasa al primer campo y al terminar vuelve al lápiz. Reemplaza a `SettingsCard` de DEVA.',
      },
    },
  },
  args: { title: 'Datos del laboratorio' },
} satisfies Meta<typeof SettingsCard>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Variantes: Story = {
  render: () => (
    <div className="max-w-2xl space-y-4">
      <SettingsCard
        icon={<UserIcon />}
        title="Datos del laboratorio"
        description="Salen en el encabezado de los informes."
        onStartEdit={() => undefined}
      >
        <p className="m-0 text-sm">Laboratorio Central · CUIT 30-00000000-0</p>
      </SettingsCard>
      <SettingsCard icon={<LockIcon />} title="Seguridad" actions={<Badge tone="success">Activada</Badge>}>
        <p className="m-0 text-sm">Panel siempre editable, sin lápiz.</p>
      </SettingsCard>
      <SettingsCard title="Sin ícono" description="Sólo título y contenido.">
        <Switch label="Avisar por WhatsApp" checked onChange={() => undefined} />
      </SettingsCard>
    </div>
  ),
};

export const EditarYGuardar: Story = {
  render: () => {
    const [editing, setEditing] = useState(false);
    const [name, setName] = useState('Laboratorio Central');
    return (
      <div className="max-w-2xl">
        <SettingsCard
          icon={<UserIcon />}
          title="Datos del laboratorio"
          editing={editing}
          onStartEdit={() => setEditing(true)}
        >
          <div className="space-y-4">
            <TextField
              label="Nombre"
              value={name}
              onChange={(event) => setName(event.target.value)}
              disabled={!editing}
            />
            {editing && (
              <div className="flex justify-end">
                <Button onClick={() => setEditing(false)}>Guardar</Button>
              </div>
            )}
          </div>
        </SettingsCard>
      </div>
    );
  },
};
