import { useRef, useState } from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';
import {
  BellIcon,
  Button,
  CounterBadge,
  Dialog,
  Divider,
  IconButton,
  Popover,
  Select,
  TextField,
  usePopover,
} from '../../src/ui';

const meta = {
  title: 'Primitivos/Ventanita',
  component: Popover,
  parameters: {
    docs: {
      description: {
        component:
          'Ventanita anclada a un botón con cualquier contenido; reemplaza a `Popover` de MUI (la campanita de comunicados de DEVA). Se usa con `usePopover()`. No es modal: se cierra con Escape, con un clic afuera o al salir con Tab, y el foco vuelve al botón. Para una lista de acciones está `Menu`; para elegir un valor, `Select`.',
      },
    },
  },
} satisfies Meta<typeof Popover>;
export default meta;
type Story = StoryObj;

const news = [
  { title: 'Nuevos aranceles desde enero', meta: '12/12 · Colegio de Bioquímicos', unread: true },
  { title: 'Suspensión de una obra social por falta de pago de tres períodos', meta: '10/12 · Colegio', unread: true },
  { title: 'Capacitación sobre autorizaciones', meta: '02/12 · DEVA', unread: true },
];

function Bell() {
  const menu = usePopover({ defaultOpen: true });
  return (
    <div className="flex h-[26rem] items-start justify-end">
      <div className="flex w-full items-center justify-end rounded-deva bg-deva-bar px-4 py-2 text-deva-on-bar">
        <CounterBadge count={3} decorative>
          <IconButton
            tone="inherit"
            label="Comunicados: 3 sin leer"
            icon={<BellIcon />}
            tooltip={false}
            {...menu.triggerProps}
          />
        </CounterBadge>
      </div>
      <Popover {...menu.popoverProps} label="Comunicados" width={380} align="end">
        <div className="flex items-center justify-between px-4 py-3">
          <h2 className="text-base font-bold">Comunicados</h2>
          <span className="text-deva-ink-soft">3 sin leer</span>
        </div>
        <Divider />
        <ul>
          {news.map((item) => (
            <li key={item.title}>
              <button
                type="button"
                onClick={() => menu.setOpen(false)}
                className="flex w-full items-start gap-3 px-4 py-2.5 text-left hover:bg-deva-surface-2 focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-deva-brand"
              >
                <span className="min-w-0 flex-1">
                  <span className="block truncate font-bold">{item.title}</span>
                  <span className="block truncate text-xs text-deva-ink-soft">{item.meta}</span>
                </span>
                {item.unread && (
                  <span role="img" aria-label="Sin leer" className="mt-1.5 size-2 rounded-full bg-deva-action" />
                )}
              </button>
            </li>
          ))}
        </ul>
        <Divider />
        <div className="p-2">
          <Button variant="quiet" tone="action" fullWidth onClick={() => menu.setOpen(false)}>
            Ver todos los comunicados
          </Button>
        </div>
      </Popover>
    </div>
  );
}

export const CampanitaAbierta: Story = { render: () => <Bell /> };

const sedes = [
  { value: 'central', label: 'Central' },
  { value: 'oeste', label: 'Oeste' },
];

function Form() {
  const menu = usePopover({ defaultOpen: true });
  const [sede, setSede] = useState('central');
  return (
    <>
      <Button variant="outline" {...menu.triggerProps}>
        Enviar a otra sede
      </Button>
      <Popover {...menu.popoverProps} label="Enviar a otra sede" width={300}>
        <form
          className="flex flex-col gap-3 p-4"
          onSubmit={(event) => {
            event.preventDefault();
            menu.setOpen(false);
          }}
        >
          <Select label="Sede" options={sedes} value={sede} onChange={setSede} />
          <TextField label="Observación" />
          <Button type="submit" size="sm">
            Enviar
          </Button>
        </form>
      </Popover>
    </>
  );
}

export const ConFormulario: Story = {
  render: () => (
    <div className="h-96">
      <Form />
    </div>
  ),
};

export const AdentroDeUnDialogo: Story = {
  render: () => (
    <div className="h-[30rem]">
      <Dialog open onClose={() => {}} title="Orden 245" description="La ventanita queda por encima del diálogo.">
        <div className="pb-48">
          <Form />
        </div>
      </Dialog>
    </div>
  ),
};

// Controladas y sin cerrarse: si no, el foco de una cerraría a las otras.
function Fixed({ side, align }: { side: 'top' | 'bottom' | 'left' | 'right'; align: 'start' | 'center' | 'end' }) {
  const ref = useRef<HTMLButtonElement>(null);
  return (
    <>
      <Button ref={ref} variant="outline" className="w-36">
        {side} {align}
      </Button>
      <Popover open onClose={() => {}} anchorRef={ref} label={`${side} ${align}`} side={side} align={align}>
        <p className="px-3 py-2">Ventanita {side}</p>
      </Popover>
    </>
  );
}

export const CuatroPosiciones: Story = {
  render: () => (
    <div className="grid grid-cols-2 justify-items-center gap-x-10 gap-y-24 px-10 py-16">
      <Fixed side="bottom" align="start" />
      <Fixed side="top" align="end" />
      <Fixed side="left" align="center" />
      <Fixed side="right" align="center" />
    </div>
  ),
};

/** Con más contenido que lugar, scrollea adentro. */
export const ConScroll: Story = {
  render: function Render() {
    const menu = usePopover({ defaultOpen: true });
    return (
      <>
        <Button variant="outline" {...menu.triggerProps}>
          Historial
        </Button>
        <Popover {...menu.popoverProps} label="Historial" initialFocus="panel">
          <ul className="px-4 py-2">
            {Array.from({ length: 40 }, (_, i) => (
              <li key={i} className="py-1">
                Orden {245 + i} entregada al paciente
              </li>
            ))}
          </ul>
        </Popover>
      </>
    );
  },
};
