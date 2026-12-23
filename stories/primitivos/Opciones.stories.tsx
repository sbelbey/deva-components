import { useState } from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { Checkbox, FieldGroup, RadioGroup } from '../../src/ui';

const meta = {
  title: 'Primitivos/Opciones',
  parameters: {
    layout: 'padded',
    docs: {
      description: {
        component:
          '`RadioGroup`: una sola opción entre varias, todas a la vista (el `RadioGroup` de MUI de DEVA); con `variant="card"` cada una es un recuadro que se toca entero. `FieldGroup`: un título para varias casillas u otros controles (`FormControl` + `FormLabel`). Comparten título, ayuda y error.',
      },
    },
  },
  decorators: [
    (Story) => (
      <div className="max-w-2xl space-y-6">
        <Story />
      </div>
    ),
  ],
} satisfies Meta;
export default meta;
type Story = StoryObj<typeof meta>;

const TERMS = [
  { value: '1d', label: '1 día' },
  { value: '7d', label: '7 días' },
  { value: 'permanent', label: 'Sin plazo', description: 'Hasta que se la quites' },
  { value: 'year', label: '1 año', disabled: true },
];

export const Variantes: Story = {
  render: () => {
    const [term, setTerm] = useState<string | null>('7d');
    const [other, setOther] = useState<string | null>(null);
    return (
      <>
        <div className="grid grid-cols-2 gap-6">
          <RadioGroup
            label="Plazo"
            options={TERMS}
            value={term}
            onChange={setTerm}
            helperText="Se puede cambiar después"
          />
          <RadioGroup
            label="Plazo, chico"
            size="sm"
            options={TERMS}
            value={other}
            onChange={setOther}
            required
            error="Elegí un plazo"
          />
        </div>
        <RadioGroup label="En fila" orientation="horizontal" options={TERMS} value={term} onChange={setTerm} />
        <RadioGroup
          label="Deshabilitado"
          orientation="horizontal"
          options={TERMS}
          value="1d"
          onChange={() => undefined}
          disabled
        />
      </>
    );
  },
};

export const InformesDePersonal: Story = {
  render: () => {
    const [report, setReport] = useState<string | null>('monthly');
    const options = [
      { value: 'daily', label: 'Parte diario', description: 'Quién entró y quién falta hoy' },
      { value: 'monthly', label: 'Resumen del mes', description: 'Horas, llegadas tarde y ausencias de cada persona' },
      { value: 'year', label: 'Anual', description: 'Disponible a partir de enero', disabled: true },
    ];
    return (
      <>
        <RadioGroup variant="card" label="Informe" options={options} value={report} onChange={setReport} />
        <RadioGroup
          variant="card"
          orientation="horizontal"
          label="Informe, en fila"
          options={options}
          value={report}
          onChange={setReport}
        />
        <RadioGroup
          variant="card"
          label="Sin elegir"
          options={options.slice(0, 2)}
          value={null}
          onChange={setReport}
          error="Elegí un informe"
        />
      </>
    );
  },
};

export const PedirAccesoAFacturacion: Story = {
  render: () => {
    const [term, setTerm] = useState<string | null>(null);
    return (
      <div className="max-w-sm rounded-deva border border-deva-line bg-deva-surface p-5">
        <p className="mb-4 text-base font-semibold text-deva-ink">Pedir acceso a Facturación</p>
        <RadioGroup label="Plazo" required options={TERMS.slice(0, 3)} value={term} onChange={setTerm} />
      </div>
    );
  },
};

export const GrupoDeCampos: Story = {
  render: () => {
    const [marked, setMarked] = useState(['out']);
    const box = (id: string, label: string) => (
      <Checkbox
        key={id}
        label={label}
        checked={marked.includes(id)}
        onChange={(on) => setMarked(on ? [...marked, id] : marked.filter((item) => item !== id))}
      />
    );
    const boxes = [box('out', 'Ambulatorios'), box('in', 'Internados'), box('uti', 'UTI')];
    return (
      <>
        <FieldGroup label="Condición" helperText="Todas si no marcás ninguna" row>
          {boxes}
        </FieldGroup>
        <FieldGroup label="Condición" required helperText="En columna" error="Marcá al menos una">
          {boxes}
        </FieldGroup>
        <FieldGroup label="Sin permiso para cambiarlo" disabled row>
          {boxes}
        </FieldGroup>
      </>
    );
  },
};
