import { useState } from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { Button, ConfirmDialog, Dialog, TextField } from '../../src/ui';

const meta = {
  title: 'Componentes/Diálogos',
  parameters: {
    layout: 'padded',
    docs: {
      description: {
        component:
          '`Dialog` es el diálogo modal de la familia DEVA, igual al de MUI que usa DEVA: el foco entra y no se escapa, Escape y el clic en el fondo piden cerrar (con el motivo), el scroll de la página queda trabado, el foco vuelve a donde estaba y con varios apilados responde sólo el de arriba. `ConfirmDialog` es la confirmación del portal de pedidos: el foco arranca en «Volver» y, mientras procesa, no se puede cerrar.',
      },
    },
  },
} satisfies Meta;
export default meta;
type Story = StoryObj<typeof meta>;

export const Formulario: Story = {
  render: () => {
    const [open, setOpen] = useState(false);
    const [name, setName] = useState('');
    return (
      <>
        <Button onClick={() => setOpen(true)}>Nuevo médico</Button>
        <Dialog
          open={open}
          title="Nuevo médico"
          description="Cargá los datos para poder elegirlo en las órdenes."
          onClose={() => setOpen(false)}
          footer={
            <>
              <Button variant="quiet" onClick={() => setOpen(false)}>
                Cancelar
              </Button>
              <Button onClick={() => setOpen(false)}>Guardar</Button>
            </>
          }
        >
          <div className="space-y-4 pt-3 pb-2">
            <TextField label="Apellido y nombre" value={name} onChange={(event) => setName(event.target.value)} />
            <TextField label="Matrícula" />
          </div>
        </Dialog>
      </>
    );
  },
};

export const Confirmacion: Story = {
  render: () => {
    const [open, setOpen] = useState(false);
    const [busy, setBusy] = useState(false);
    return (
      <>
        <Button tone="danger" onClick={() => setOpen(true)}>
          Borrar ronda
        </Button>
        <ConfirmDialog
          open={open}
          title="¿Borrar la ronda?"
          confirmLabel="Borrar"
          busy={busy}
          onClose={() => setOpen(false)}
          onConfirm={() => {
            setBusy(true);
            setTimeout(() => {
              setBusy(false);
              setOpen(false);
            }, 1500);
          }}
        >
          Se pierden los pacientes cargados. No se puede deshacer.
        </ConfirmDialog>
      </>
    );
  },
};

export const ContenidoAlto: Story = {
  render: () => {
    const [open, setOpen] = useState(false);
    return (
      <>
        <Button onClick={() => setOpen(true)}>Ver listado</Button>
        <Dialog open={open} title="Listado de internados" size="lg" onClose={() => setOpen(false)}>
          <ul className="space-y-2 pb-3">
            {Array.from({ length: 40 }, (_, i) => (
              <li key={i} className="rounded-deva bg-deva-surface-2 px-3 py-2">
                Paciente de prueba {i + 1}
              </li>
            ))}
          </ul>
        </Dialog>
      </>
    );
  },
};
