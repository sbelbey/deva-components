import { useState, type ReactNode } from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { DatePicker, InsuranceMultiAutocomplete, Select, Textarea, TextField, UserIcon } from '../../src/ui';
import { insurances } from '../_demo/mock-data';

const meta = {
  title: 'Primitivos/Etiqueta flotante',
  parameters: {
    layout: 'fullscreen',
    docs: {
      description: {
        component:
          'La etiqueta de `TextField`, `Textarea`, `Select`, `DatePicker` y `MultiCombobox` (reemplaza a la del «outlined» de MUI de DEVA). Al subir queda partida por el borde y no deja mancha, tanto sobre el fondo de la página como sobre una tarjeta. Un campo deshabilitado se atenúa entero, etiqueta incluida; el texto de ayuda no.',
      },
    },
  },
} satisfies Meta;
export default meta;
type Story = StoryObj<typeof meta>;

const OPTIONS = [
  { value: 'a', label: 'Sangre entera' },
  { value: 'b', label: 'Suero' },
];

type State = 'vacio' | 'valor' | 'error' | 'deshabilitado';

function Fields({ state }: { state: State }) {
  const filled = state !== 'vacio';
  const error = state === 'error';
  const disabled = state === 'deshabilitado';
  const helper = error ? 'Revisá este dato' : disabled ? 'No se puede cambiar' : undefined;
  const [text, setText] = useState(filled ? 'Acosta' : '');
  const [note, setNote] = useState(filled ? 'En ayunas' : '');
  const [sample, setSample] = useState(filled ? 'a' : '');
  const [date, setDate] = useState(filled ? '2026-11-09' : '');
  const [ids, setIds] = useState<string[]>(filled ? ['o1'] : []);
  return (
    <div className="grid grid-cols-5 items-start gap-3">
      <TextField
        label="Apellido"
        value={text}
        onChange={(event) => setText(event.target.value)}
        startIcon={state === 'vacio' ? <UserIcon /> : undefined}
        helper={helper}
        helperTone={error ? 'error' : 'default'}
        disabled={disabled}
      />
      <Textarea
        label="Indicaciones"
        value={note}
        onChange={setNote}
        rows={2}
        error={error}
        helperText={helper}
        disabled={disabled}
      />
      <Select
        label="Muestra"
        options={OPTIONS}
        value={sample}
        onChange={setSample}
        error={error}
        helperText={helper}
        disabled={disabled}
      />
      <DatePicker
        label="Retiro"
        outputFormat="date"
        value={date}
        onChange={setDate}
        error={error}
        helperText={helper}
        disabled={disabled}
      />
      <InsuranceMultiAutocomplete
        label="Obras sociales"
        insurances={insurances}
        value={ids}
        onChange={setIds}
        error={error}
        helperText={helper}
        disabled={disabled}
      />
    </div>
  );
}

function Surface({ title, className, children }: { title: string; className: string; children: ReactNode }) {
  return (
    <section className={className}>
      <h3 className="mb-3 text-sm font-semibold text-deva-ink">{title}</h3>
      <div className="space-y-4">{children}</div>
    </section>
  );
}

function All() {
  const rows = (
    <>
      <Fields state="vacio" />
      <Fields state="valor" />
      <Fields state="error" />
      <Fields state="deshabilitado" />
      <fieldset disabled>
        <legend className="mb-3 text-xs text-deva-ink-soft">Dentro de un fieldset deshabilitado</legend>
        <Fields state="valor" />
      </fieldset>
    </>
  );
  return (
    <div className="space-y-4 font-deva">
      <Surface title="Sobre el fondo de la página" className="p-4">
        {rows}
      </Surface>
      <Surface title="Sobre una tarjeta" className="mx-2 rounded-deva bg-deva-surface p-4 shadow-deva-sm">
        {rows}
      </Surface>
    </div>
  );
}

export const EnElBorde: Story = { render: () => <All /> };
