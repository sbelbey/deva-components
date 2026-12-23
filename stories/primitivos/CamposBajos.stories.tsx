import { useState } from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';
import {
  DatePicker,
  DoctorAutocomplete,
  InsuranceAutocomplete,
  InsuranceMultiAutocomplete,
  PasswordInput,
  Select,
  Textarea,
  TextField,
} from '../../src/ui';
import { doctors, insurances } from '../_demo/mock-data';

const meta = {
  title: 'Primitivos/Campos bajos',
  parameters: {
    layout: 'fullscreen',
    docs: {
      description: {
        component:
          'Los campos en `size="sm"` (40 px) con la etiqueta a la vista, para los filtros de DEVA («Desde», «Hasta», «Obra social», «Médico», «Buscar»). `hideLabel` la deja sólo para lectores de pantalla (celdas de tabla y buscadores). `required` pone el asterisco, y `helperText` con `error` se ven y se anuncian igual en todos.',
      },
    },
  },
} satisfies Meta;
export default meta;
type Story = StoryObj<typeof meta>;

const STATES = [
  { value: 'pending', label: 'Pendientes' },
  { value: 'done', label: 'Terminadas' },
];

function Filters({ filled }: { filled: boolean }) {
  const [from, setFrom] = useState(filled ? '2026-11-01' : '');
  const [to, setTo] = useState(filled ? '2026-11-30' : '');
  const [insurance, setInsurance] = useState<string | null>(filled ? (insurances[0]?.id ?? null) : null);
  const [doctor, setDoctor] = useState<string | null>(filled ? (doctors[0]?.id ?? null) : null);
  const [state, setState] = useState(filled ? 'pending' : '');
  const [search, setSearch] = useState(filled ? 'Acosta' : '');
  return (
    <div className="flex flex-wrap items-end gap-3">
      <DatePicker size="sm" label="Desde" value={from} onChange={setFrom} outputFormat="date" className="w-44" />
      <DatePicker size="sm" label="Hasta" value={to} onChange={setTo} outputFormat="date" className="w-44" />
      <InsuranceAutocomplete
        size="sm"
        label="Obra social"
        insurances={insurances}
        value={insurance}
        onChange={setInsurance}
        className="max-w-60"
      />
      <DoctorAutocomplete
        size="sm"
        label="Médico"
        doctors={doctors}
        value={doctor}
        onChange={setDoctor}
        className="max-w-60"
      />
      <Select
        size="sm"
        label="Estado"
        options={STATES}
        value={state}
        onChange={setState}
        emptyOption="Todos"
        className="w-40"
      />
      <TextField size="sm" label="Buscar" value={search} onChange={(event) => setSearch(event.target.value)} />
    </div>
  );
}

export const FiltrosVacios: Story = {
  render: () => (
    <div className="bg-deva-bg p-6">
      <Filters filled={false} />
    </div>
  ),
};

export const FiltrosConValor: Story = {
  render: () => (
    <div className="bg-deva-bg p-6">
      <Filters filled />
    </div>
  ),
};

export const ErrorDeshabilitadoYSinEtiqueta: Story = {
  render: () => (
    <div className="space-y-5 bg-deva-bg p-6">
      <div className="flex flex-wrap items-start gap-3">
        <TextField size="sm" label="Protocolo" required error helperText="Falta el número" wrapperClassName="w-52" />
        <DatePicker
          size="sm"
          label="Desde"
          value="2026-11-01"
          onChange={() => undefined}
          error
          helperText="Posterior a «Hasta»"
          className="w-52"
        />
        <Select
          size="sm"
          label="Estado"
          options={STATES}
          value="done"
          onChange={() => undefined}
          disabled
          className="w-52"
        />
        <TextField size="sm" label="Buscar" value="Acosta" readOnly disabled wrapperClassName="w-52" />
        <PasswordInput size="sm" label="Clave" required wrapperClassName="w-52" />
      </div>
      <div className="flex flex-wrap items-start gap-3">
        <TextField size="sm" hideLabel label="Buscar paciente" placeholder="Apellido o DNI" wrapperClassName="w-52" />
        <Select
          size="sm"
          hideLabel
          label="Estado"
          options={STATES}
          value=""
          onChange={() => undefined}
          placeholder="Estado"
          className="w-52"
        />
        <InsuranceMultiAutocomplete
          size="sm"
          label="Obras sociales"
          insurances={insurances}
          value={[insurances[0]?.id ?? '']}
          onChange={() => undefined}
          className="w-80"
        />
        <Textarea
          size="sm"
          rows={1}
          label="Nota"
          value="En ayunas"
          onChange={() => undefined}
          wrapperClassName="w-52"
        />
        <PasswordInput aria-label="Clave" placeholder="Contraseña" wrapperClassName="w-52" />
      </div>
      <div className="flex flex-wrap items-start gap-3">
        <TextField label="Apellido" required helperText="Como figura en el DNI" wrapperClassName="w-60" />
        <InsuranceMultiAutocomplete
          label="Obras sociales"
          insurances={insurances}
          value={insurances.slice(0, 3).map((item) => item.id)}
          onChange={() => undefined}
          className="max-w-md"
        />
        <fieldset disabled className="w-72">
          <InsuranceMultiAutocomplete
            label="Sin permiso"
            insurances={insurances}
            value={[insurances[0]?.id ?? '']}
            onChange={() => undefined}
          />
        </fieldset>
      </div>
    </div>
  ),
};
