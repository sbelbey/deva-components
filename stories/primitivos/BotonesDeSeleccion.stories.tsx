import { useState } from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { ClockIcon, SegmentedControl, ToggleButton, ToggleGroup, UserIcon, WarnIcon } from '../../src/ui';

const meta = {
  title: 'Primitivos/Botones de selección',
  parameters: {
    layout: 'padded',
    docs: {
      description: {
        component:
          'Reemplazan a los `ToggleButton` de MUI de DEVA. `SegmentedControl`: una sola opción, en una barra continua (también el `ToggleButtons` de Nueva orden). `ToggleGroup`: varias a la vez, botones sueltos con tilde. `ToggleButton`: un solo botón de dos estados («Urgente», «Con alertas»).',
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

const STATES = [
  { value: 'active', label: 'Activos', icon: <UserIcon /> },
  { value: 'off', label: 'De baja', icon: <ClockIcon />, disabled: true },
  { value: 'all', label: 'Todos' },
];

const CONDITIONS = [
  { value: 'OUTPATIENT', label: 'Ambulatorios', icon: <UserIcon /> },
  { value: 'INPATIENT', label: 'Internados', icon: <ClockIcon /> },
  { value: 'ICU', label: 'UTI' },
];

export const UnaSola: Story = {
  render: () => {
    const [value, setValue] = useState('active');
    const props = { options: STATES, value, onChange: setValue };
    return (
      <>
        <SegmentedControl label="Estado" {...props} />
        <div>
          <SegmentedControl label="Estado, alto" size="md" {...props} />
        </div>
        <SegmentedControl
          label="Estado, a lo ancho"
          size="md"
          fullWidth
          helperText="Todas del mismo ancho"
          {...props}
        />
        <SegmentedControl label="Estado, con error" size="md" fullWidth error="Elegí el estado" {...props} />
        <SegmentedControl label="Estado, deshabilitado" disabled {...props} />
      </>
    );
  },
};

export const Varias: Story = {
  render: () => {
    const [value, setValue] = useState<string[]>(['OUTPATIENT', 'ICU']);
    const [one, setOne] = useState<string[]>(['INPATIENT']);
    const props = { options: CONDITIONS, value, onChange: setValue };
    return (
      <>
        <ToggleGroup label="Condición" {...props} />
        <ToggleGroup label="Chicos" size="sm" {...props} />
        <ToggleGroup label="A lo ancho" fullWidth {...props} />
        <ToggleGroup label="Queda una: no se puede apagar" options={CONDITIONS} value={one} onChange={setOne} />
        <ToggleGroup
          label="Con ayuda y error"
          allowEmpty
          options={CONDITIONS}
          value={[]}
          onChange={() => undefined}
          helperText="Marcá las que correspondan"
          error="Falta la condición"
        />
        <ToggleGroup label="Deshabilitado" disabled {...props} />
      </>
    );
  },
};

export const Suelto: Story = {
  render: () => {
    const [urgent, setUrgent] = useState(true);
    const [alerts, setAlerts] = useState(false);
    return (
      <>
        <div className="flex flex-wrap items-center gap-3">
          <ToggleButton pressed={urgent} onChange={setUrgent} icon={<ClockIcon />}>
            Urgente
          </ToggleButton>
          <ToggleButton pressed={alerts} onChange={setAlerts} icon={<WarnIcon />} size="sm">
            Con alertas
          </ToggleButton>
          <ToggleButton pressed={alerts} onChange={setAlerts}>
            Sin ícono
          </ToggleButton>
          <ToggleButton pressed={!alerts} onChange={() => setAlerts(!alerts)}>
            Sin ícono
          </ToggleButton>
          <ToggleButton pressed onChange={() => undefined} disabled>
            Deshabilitado
          </ToggleButton>
        </div>
        <div className="w-56 space-y-2">
          <ToggleButton pressed={urgent} onChange={setUrgent} fullWidth>
            Imprimir también los resultados anteriores del paciente
          </ToggleButton>
          <ToggleButton pressed={alerts} onChange={setAlerts} fullWidth>
            Imprimir también los resultados anteriores del paciente
          </ToggleButton>
        </div>
      </>
    );
  },
};
