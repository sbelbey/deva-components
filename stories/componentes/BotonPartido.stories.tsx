import { useState } from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { SplitButton } from '../../src/ui';
import type { SplitButtonOption } from '../../src/ui';
import { Abrir } from '../_demo/Abrir';

const meta = {
  title: 'Componentes/Botón partido',
  component: SplitButton,
  parameters: {
    layout: 'padded',
    docs: {
      description: {
        component:
          '`SplitButton`: un botón que ejecuta la opción elegida y una flecha para elegir otra (elegirla no la ejecuta). Usalo cuando hay dos o tres formas de hacer lo mismo y una es la habitual. Reemplaza a `ButtonSelecter2` de DEVA (el «Guardar» de Nueva orden). Los atajos sólo se muestran: las teclas las maneja la app.',
      },
    },
  },
  args: { label: 'Formas de guardar', options: [] },
} satisfies Meta<typeof SplitButton>;
export default meta;
type Story = StoryObj<typeof meta>;

const nada = () => undefined;
const guardar: SplitButtonOption[] = [
  { id: 'print', label: 'Autorizar e imprimir', shortcut: 'F10', onAction: nada },
  { id: 'auth', label: 'Autorizar', shortcut: 'F9', onAction: nada },
  {
    id: 'save',
    label: 'Guardar sin autorizar',
    onAction: nada,
    disabled: true,
    disabledReason: 'La obra social exige autorización',
  },
];

export const Variantes: Story = {
  render: () => (
    <div className="space-y-4">
      {(['solid', 'outline', 'quiet'] as const).map((variant) => (
        <div key={variant} className="flex flex-wrap items-center gap-4">
          {(['sm', 'md', 'lg'] as const).map((size) => (
            <SplitButton key={size} label={`${variant} ${size}`} variant={variant} size={size} options={guardar} />
          ))}
          <SplitButton label={`${variant} peligro`} variant={variant} tone="danger" options={guardar} />
        </div>
      ))}
      <div className="flex flex-wrap items-center gap-4">
        <SplitButton label="Cargando" options={guardar} loading />
        <SplitButton label="Elegida apagada" options={guardar} value="save" />
        <SplitButton label="Apagado" options={guardar} disabled />
      </div>
    </div>
  ),
};

export const GuardarDeNuevaOrden: Story = {
  render: () => {
    const [last, setLast] = useState('ninguna');
    return (
      <Abrir>
        <div className="flex min-h-72 flex-col items-end gap-3">
          <SplitButton
            label="Formas de guardar"
            options={guardar.map((option) => ({ ...option, onAction: () => setLast(option.label) }))}
          />
          <p className="m-0 text-sm text-deva-ink-soft">Última acción: {last}</p>
        </div>
      </Abrir>
    );
  },
};
