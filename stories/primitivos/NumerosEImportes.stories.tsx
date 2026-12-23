import { useState } from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { MoneyField, NumberField } from '../../src/ui';

const meta = {
  title: 'Primitivos/Números e importes',
  parameters: {
    layout: 'padded',
    docs: {
      description: {
        component:
          '`NumberField` reemplaza a los `TextField type="number"` de DEVA: coma decimal, punto de miles, no deja escribir lo que no es un número y la rueda del mouse no cambia el valor. `MoneyField` es el importe en pesos (pagos, coseguro, valor de la UB). Se escribe «1500,5» y al salir se ve «1.500,50».',
      },
    },
  },
  decorators: [
    (Story) => (
      <div className="max-w-xl space-y-5 pt-3">
        <Story />
      </div>
    ),
  ],
} satisfies Meta;
export default meta;
type Story = StoryObj<typeof meta>;

export const Variantes: Story = {
  render: () => {
    const [empty, setEmpty] = useState<number | null>(null);
    const [amount, setAmount] = useState<number | null>(1234567.5);
    const [wrong, setWrong] = useState<number | null>(90);
    return (
      <div className="grid grid-cols-2 items-start gap-4">
        <NumberField label="Cantidad" value={empty} onChange={setEmpty} />
        <MoneyField value={amount} onChange={setAmount} />
        <NumberField label="Demora" value={empty} onChange={setEmpty} suffix="min" />
        <MoneyField value={empty} onChange={setEmpty} />
        <NumberField label="Demora" value={wrong} onChange={setWrong} min={0} max={60} suffix="min" />
        <NumberField label="Antigüedad" value={3} onChange={() => undefined} suffix="bioquímico" required />
        <NumberField label="Cantidad" size="sm" value={12} onChange={setEmpty} suffix="días" />
        <MoneyField size="sm" value={amount} onChange={setAmount} />
        <NumberField label="Deshabilitado" value={15} onChange={() => undefined} suffix="%" disabled />
        <NumberField
          label="En una tabla"
          hideLabel
          size="sm"
          align="end"
          value={1500.5}
          minDecimals={2}
          onChange={() => undefined}
        />
      </div>
    );
  },
};

export const CasosDeDeva: Story = {
  render: () => {
    const [copay, setCopay] = useState<number | null>(3500);
    const [unit, setUnit] = useState<number | null>(1785.16);
    const [delay, setDelay] = useState<number | null>(15);
    const [cva, setCva] = useState<number | null>(4.5);
    return (
      <div className="w-80 space-y-5">
        <MoneyField label="Importe del coseguro" value={copay} onChange={setCopay} helperText="0 es «sin coseguro»" />
        <MoneyField label="Valor de la UB" value={unit} onChange={setUnit} />
        <NumberField
          label="Demora de la Sala de extracción"
          value={delay}
          onChange={setDelay}
          decimals={0}
          min={0}
          max={60}
          step={5}
          suffix="min"
        />
        <NumberField label="CVa" value={cva} onChange={setCva} decimals={2} min={0} max={100} suffix="%" />
      </div>
    );
  },
};
