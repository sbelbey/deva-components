import { useState } from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { DatePicker, Dialog, MonthField, TimeField, UserIcon } from '../../src/ui';

const meta = {
  title: 'Primitivos/Selector de fecha',
  component: DatePicker,
  parameters: {
    layout: 'padded',
    docs: {
      description: {
        component:
          'Selector de fecha `DD-MM-AAAA`, igual al de DEVA. Se **escribe por partes** (día, mes, año): al teclear los dígitos se completa la parte y pasa a la siguiente; las flechas arriba y abajo suben y bajan la parte; izquierda y derecha cambian de parte; Retroceso la vacía. También se **elige en un calendario** (semana desde el lunes). Sólo avisa con `onChange` cuando la fecha está completa y existe, o `""` al vaciar todo: una fecha a medias no se avisa. Por defecto avisa la medianoche local en ISO, como DEVA; con `outputFormat="date"` avisa `AAAA-MM-DD`.',
      },
    },
  },
  decorators: [
    (Story) => (
      <div className="max-w-xs pt-4">
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof DatePicker>;
export default meta;
type Story = StoryObj<typeof meta>;

function Demo(props: Partial<React.ComponentProps<typeof DatePicker>>) {
  const [value, setValue] = useState('');
  return (
    <>
      <DatePicker label="Fecha de retiro" value={value} onChange={setValue} {...props} />
      <pre className="mt-3 overflow-auto rounded-deva bg-deva-surface-2 p-3 text-xs text-deva-ink">{`valor: ${value || '—'}`}</pre>
    </>
  );
}

/** Probá escribir 09112026 sin tocar nada más, o usar las flechas sobre cada parte. */
export const Basico: Story = {
  args: { label: '', value: '', onChange: () => undefined },
  render: () => <Demo outputFormat="date" />,
};

/** Arranca con la fecha de hoy si está vacío, como la fecha de retiro de una orden. */
export const HoyPorDefecto: Story = {
  args: { label: '', value: '', onChange: () => undefined },
  render: () => <Demo autoDefaultToday outputFormat="date" />,
};

/** Los días futuros no se pueden elegir en el calendario (escribirlos sí se acepta: lo valida el formulario). */
export const SinFuturo: Story = {
  args: { label: '', value: '', onChange: () => undefined },
  render: () => <Demo disableFuture label="Fecha de nacimiento" outputFormat="date" />,
};

export const SinPasado: Story = {
  args: { label: '', value: '', onChange: () => undefined },
  render: () => <Demo disablePast label="Fecha de entrega" outputFormat="date" />,
};

export const ConIcono: Story = {
  args: { label: '', value: '', onChange: () => undefined },
  render: () => <Demo startIcon={<UserIcon />} label="Fecha de nacimiento" outputFormat="date" />,
};

export const ConError: Story = {
  args: { label: '', value: '', onChange: () => undefined },
  render: () => <Demo error helperText="La fecha es obligatoria" outputFormat="date" />,
};

export const Deshabilitado: Story = {
  args: { label: '', value: '', onChange: () => undefined },
  render: () => <Demo disabled outputFormat="date" />,
};

/** La versión baja, para tablas y filtros. */
export const VersionBaja: Story = {
  args: { label: '', value: '', onChange: () => undefined },
  render: () => <Demo compact label="Internado desde" outputFormat="date" />,
};

const none = { label: '', value: '', onChange: () => undefined };

/** Enfoca el campo y sale, para que se vea el motivo. */
const visitAndLeave = async ({ canvasElement }: { canvasElement: HTMLElement }) => {
  const part = canvasElement.querySelector<HTMLElement>('[role="spinbutton"]');
  part?.focus();
  part?.blur();
};

const openPicker = async ({ canvasElement }: { canvasElement: HTMLElement }) => {
  canvasElement.querySelector<HTMLElement>('[aria-haspopup="dialog"]')?.click();
};

const HOLIDAYS = [
  { date: '2026-12-08', name: 'Inmaculada Concepción' },
  { date: '2026-12-25', name: 'Navidad' },
];

function Limits() {
  const [value, setValue] = useState('2026-12-15');
  return (
    <DatePicker
      label="Fecha del turno"
      value={value}
      onChange={setValue}
      outputFormat="date"
      minDate="2026-12-10"
      maxDate="2027-01-20"
      isDateDisabled={(date) => new Date(`${date}T12:00:00`).getDay() === 0}
      clearable
    />
  );
}

/** Con `minDate`, `maxDate` y `isDateDisabled` (acá, los domingos). `clearable` suma el botón de borrar. */
export const ConLimites: Story = {
  args: none,
  render: () => (
    <div className="min-h-[30rem]">
      <Limits />
    </div>
  ),
  play: openPicker,
};

function Holidays() {
  const [value, setValue] = useState('2026-12-22');
  return (
    <DatePicker
      label="Fecha de la licencia"
      value={value}
      onChange={setValue}
      outputFormat="date"
      holidays={HOLIDAYS}
    />
  );
}

/** Caso real: licencia de Personal. Los feriados llevan un punto y se listan abajo; se pueden elegir igual. */
export const Feriados: Story = {
  args: none,
  render: () => (
    <div className="min-h-[34rem]">
      <Holidays />
    </div>
  ),
  play: openPicker,
};

/** La fecha fuera de rango se avisa igual; el motivo aparece al salir del campo, no mientras se escribe. */
export const ErrorAlSalir: Story = {
  args: none,
  render: () => (
    <DatePicker
      label="Fecha de nacimiento"
      value="2099-01-01"
      onChange={() => undefined}
      outputFormat="date"
      disableFuture
    />
  ),
  play: visitAndLeave,
};

function InDialog() {
  const [open, setOpen] = useState(true);
  const [value, setValue] = useState('2026-12-22');
  return (
    <div className="min-h-[34rem]">
      <Dialog open={open} onClose={() => setOpen(false)} title="Nuevo turno">
        <DatePicker label="Fecha del turno" value={value} onChange={setValue} outputFormat="date" />
      </Dialog>
    </div>
  );
}

/** Dentro de un diálogo, Escape cierra primero el calendario. */
export const EnUnDialogo: Story = { args: none, render: () => <InDialog /> };

/** Un `<fieldset disabled>` apaga también las partes: no reciben foco ni teclas. */
export const BloqueDeshabilitado: Story = {
  args: none,
  render: () => (
    <fieldset disabled className="flex flex-col gap-4 border-0 p-0">
      <DatePicker label="Fecha" value="2026-12-22" onChange={() => undefined} clearable />
      <TimeField label="Hora" value="08:30" onChange={() => undefined} clearable />
      <button type="button">Después</button>
    </fieldset>
  ),
};

/** Escribe en cada campo como lo haría una persona y sale, para ver el motivo. */
const writeAndLeave =
  (keys: string[][]) =>
  async ({ canvasElement }: { canvasElement: HTMLElement }) => {
    const pause = () => new Promise((done) => setTimeout(done, 20));
    const fields = canvasElement.querySelectorAll<HTMLElement>('[role="group"]');
    for (const [index, list] of keys.entries()) {
      fields[index].querySelector<HTMLElement>('[role="spinbutton"]')?.focus();
      for (const key of list) {
        await pause();
        document.activeElement?.dispatchEvent(new KeyboardEvent('keydown', { key, bubbles: true }));
      }
      await pause();
      (document.activeElement as HTMLElement).blur();
      await pause();
    }
  };

/**
 * Lo que se ve al salir cuando lo escrito no sirve. El motivo ocupa el lugar de la ayuda; al corregir, la ayuda
 * vuelve. La app no recibe datos a medias: este error es la señal.
 */
export const AlSalirSinTerminar: Story = {
  args: none,
  render: () => (
    <div className="flex max-w-xs flex-col gap-3">
      <DatePicker
        label="Fecha del turno"
        value="2099-01-01"
        onChange={() => undefined}
        helperText="La que figura en el pedido"
        disableFuture
      />
      <DatePicker label="Fecha de retiro" value="2026-12-22" onChange={() => undefined} />
      <DatePicker label="Fecha de la muestra" value="" onChange={() => undefined} />
      <TimeField label="Hora" value="" onChange={() => undefined} />
      <MonthField label="Mes" value="" onChange={() => undefined} />
    </div>
  ),
  play: writeAndLeave([[], ['Backspace'], [...'31022026'], [...'08'], [...'12']]),
};
