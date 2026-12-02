import type { Meta, StoryObj } from '@storybook/react-vite';
import { Button, ToastProvider, useToast, type ToastPlacement } from '../../src/ui';

const meta = {
  title: 'Componentes/Avisos',
  parameters: {
    layout: 'padded',
    docs: {
      description: {
        component:
          '`ToastProvider` se pone una vez en la raíz y cualquier pantalla llama a `useToast().toast({ message })`. Es el aviso de la familia DEVA (el Snackbar/Alert de MUI de DEVA y Sonner de Nexus): se anuncia a lectores de pantalla sin robar el foco (los de tono `danger` como alerta), se cierra solo a los 5 segundos, se pausa mientras se lo mira con el mouse o se lo recorre con el teclado, y con el mismo `id` se actualiza en vez de duplicarse. `duration: 0` lo deja fijo hasta cerrarlo. Se ven 4 a lo sumo (`limit`): al llegar otro sale el más viejo. Escape no los cierra: no son un diálogo.',
      },
    },
  },
} satisfies Meta;
export default meta;
type Story = StoryObj<typeof meta>;

function Botonera() {
  const { toast, dismiss } = useToast();
  return (
    <div className="flex flex-wrap gap-2">
      <Button onClick={() => toast({ message: 'Se guardó la orden.' })}>Informativo</Button>
      <Button onClick={() => toast({ title: 'Listo', message: 'Resultados enviados al paciente.', tone: 'success' })}>
        Éxito
      </Button>
      <Button onClick={() => toast({ message: 'La obra social está suspendida.', tone: 'warn' })}>Advertencia</Button>
      <Button
        tone="danger"
        onClick={() => toast({ title: 'No se pudo guardar', message: 'Revisá la conexión.', tone: 'danger' })}
      >
        Error
      </Button>
      <Button
        variant="quiet"
        onClick={() =>
          toast({
            message: 'Orden borrada.',
            duration: 10000,
            action: { label: 'Deshacer', onClick: () => toast({ message: 'Orden restaurada.', tone: 'success' }) },
          })
        }
      >
        Con acción
      </Button>
      <Button variant="quiet" onClick={() => toast({ message: 'Este aviso no se cierra solo.', duration: 0 })}>
        Fijo
      </Button>
      <Button variant="quiet" onClick={() => dismiss()}>
        Cerrar todos
      </Button>
    </div>
  );
}

export const Basico: Story = {
  render: () => (
    <ToastProvider>
      <Botonera />
    </ToastProvider>
  ),
};

function Progreso() {
  const { toast } = useToast();
  return (
    <Button
      onClick={() => {
        toast({ id: 'guardar', message: 'Guardando…', duration: 0 });
        setTimeout(() => toast({ id: 'guardar', message: 'Guardado.', tone: 'success' }), 1500);
      }}
    >
      Guardar (el mismo aviso se actualiza)
    </Button>
  );
}

export const MismoIdActualiza: Story = {
  render: () => (
    <ToastProvider>
      <Progreso />
    </ToastProvider>
  ),
};

function Muchos() {
  const { toast } = useToast();
  let n = 0;
  return (
    <Button
      onClick={() => {
        n += 1;
        toast({ message: `Aviso número ${n}`, duration: 0 });
      }}
    >
      Sumar un aviso fijo (límite 3)
    </Button>
  );
}

export const LimiteEnPantalla: Story = {
  render: () => (
    <ToastProvider limit={3}>
      <Muchos />
    </ToastProvider>
  ),
};

function Ubicacion({ placement }: { placement: ToastPlacement }) {
  const { toast } = useToast();
  return <Button onClick={() => toast({ message: `Aviso ${placement}` })}>{placement}</Button>;
}

export const Ubicaciones: Story = {
  render: () => {
    const placements: ToastPlacement[] = [
      'top-left',
      'top-center',
      'top-right',
      'bottom-left',
      'bottom-center',
      'bottom-right',
    ];
    return (
      <div className="flex flex-wrap gap-2">
        {placements.map((placement) => (
          <ToastProvider key={placement} placement={placement}>
            <Ubicacion placement={placement} />
          </ToastProvider>
        ))}
      </div>
    );
  },
};
