import { useState } from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { Button, Sheet, TextField, type SheetProps } from '../../src/ui';

const meta = {
  title: 'Componentes/Panel lateral',
  parameters: {
    layout: 'padded',
    docs: {
      description: {
        component:
          '`Sheet` es el panel lateral de la familia DEVA (el Drawer de MUI de DEVA y el Sheet de shadcn de Nexus). Tiene el mismo contrato de accesibilidad que `Dialog`: el foco entra y no se escapa, Escape y el clic en el fondo piden cerrar (con el motivo), el scroll de la página queda trabado, el foco vuelve a donde estaba y con varios apilados responde sólo el de arriba. Se ancla a la derecha, a la izquierda o abajo (`side`) en tres tamaños (`size`), y `dismissible={false}` lo deja abierto mientras guarda.',
      },
    },
  },
} satisfies Meta;
export default meta;
type Story = StoryObj<typeof meta>;

function Demo({
  side,
  size,
  label,
}: {
  side: NonNullable<SheetProps['side']>;
  size?: SheetProps['size'];
  label: string;
}) {
  const [open, setOpen] = useState(false);
  return (
    <>
      <Button onClick={() => setOpen(true)}>{label}</Button>
      <Sheet
        open={open}
        side={side}
        size={size}
        title="Filtros"
        description="Elegí qué órdenes ver."
        onClose={() => setOpen(false)}
        footer={
          <>
            <Button variant="quiet" onClick={() => setOpen(false)}>
              Cancelar
            </Button>
            <Button onClick={() => setOpen(false)}>Aplicar</Button>
          </>
        }
      >
        <div className="space-y-4 pt-3 pb-2">
          <TextField label="Paciente" />
          <TextField label="Obra social" />
        </div>
      </Sheet>
    </>
  );
}

export const Derecha: Story = { render: () => <Demo side="right" label="Abrir a la derecha" /> };
export const Izquierda: Story = { render: () => <Demo side="left" label="Abrir a la izquierda" /> };
export const Abajo: Story = { render: () => <Demo side="bottom" label="Abrir abajo" /> };
export const Ancho: Story = { render: () => <Demo side="right" size="lg" label="Abrir ancho" /> };

export const ContenidoAlto: Story = {
  render: () => {
    const [open, setOpen] = useState(false);
    return (
      <>
        <Button onClick={() => setOpen(true)}>Ver historial</Button>
        <Sheet open={open} title="Historial del paciente" onClose={() => setOpen(false)}>
          <ul className="space-y-2 pb-3">
            {Array.from({ length: 40 }, (_, i) => (
              <li key={i} className="rounded-deva bg-deva-surface-2 px-3 py-2">
                Orden de prueba {i + 1}
              </li>
            ))}
          </ul>
        </Sheet>
      </>
    );
  },
};

export const MientrasGuarda: Story = {
  render: () => {
    const [open, setOpen] = useState(false);
    const [saving, setSaving] = useState(false);
    return (
      <>
        <Button onClick={() => setOpen(true)}>Editar (no se cierra mientras guarda)</Button>
        <Sheet
          open={open}
          title="Editar paciente"
          dismissible={!saving}
          onClose={() => setOpen(false)}
          footer={
            <Button
              loading={saving}
              loadingLabel="Guardando"
              onClick={() => {
                setSaving(true);
                setTimeout(() => {
                  setSaving(false);
                  setOpen(false);
                }, 1500);
              }}
            >
              Guardar
            </Button>
          }
        >
          <div className="pt-3 pb-2">
            <TextField label="Apellido y nombre" />
          </div>
        </Sheet>
      </>
    );
  },
};
