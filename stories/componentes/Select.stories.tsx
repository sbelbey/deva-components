import { useState } from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { Select } from '../../src/ui';

const PAISES = [
  { value: 'ar', label: 'Argentina' },
  { value: 'br', label: 'Brasil' },
  { value: 'bo', label: 'Bolivia', disabled: true },
  { value: 'cl', label: 'Chile' },
  { value: 'py', label: 'Paraguay' },
  { value: 'uy', label: 'Uruguay' },
];

const meta = {
  title: 'Componentes/Select',
  component: Select,
  parameters: {
    layout: 'padded',
    docs: {
      description: {
        component:
          '`Select` es el campo de selección de la familia DEVA (el Select de MUI de DEVA y el de Radix/shadcn de Nexus): un botón con etiqueta flotante, como `TextField`, y una lista en un portal fijo que ninguna tabla ni diálogo recorta. El valor es el **id** de la opción. Teclado: Enter, Espacio y las flechas abren; flechas, Inicio/Fin y RePág/AvPág mueven (saltean las deshabilitadas); escribir una letra busca; Enter elige; Escape cierra sin cerrar el diálogo de afuera; Tab cierra.',
      },
    },
  },
} satisfies Meta<typeof Select>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Basico: Story = {
  args: { label: 'País', options: PAISES, value: '', onChange: () => undefined },
  parameters: {
    docs: {
      description: { story: 'Controlado: el padre guarda el id elegido. Probá el teclado y escribir «u» o «c».' },
    },
  },
  render: (args) => {
    const [value, setValue] = useState('ar');
    return (
      <div className="w-72 pt-3 pb-48">
        <Select {...args} value={value} onChange={setValue} />
      </div>
    );
  },
};

export const ConPlaceholderYOpcionVacia: Story = {
  args: { label: 'Obra social', options: PAISES, value: '', onChange: () => undefined },
  parameters: {
    docs: {
      description: {
        story:
          'Con `placeholder` se ve un texto mientras no hay nada elegido. Con `emptyOption` se suma una primera opción «sin valor» (por ejemplo «Todos») que devuelve `""`.',
      },
    },
  },
  render: () => {
    const [a, setA] = useState('');
    const [b, setB] = useState('');
    return (
      <div className="flex w-72 flex-col gap-4 pt-3 pb-64">
        <Select label="País" placeholder="Elegí un país" options={PAISES} value={a} onChange={setA} />
        <Select label="País" emptyOption="Todos" options={PAISES} value={b} onChange={setB} />
      </div>
    );
  },
};

export const ErrorYAyuda: Story = {
  args: { label: 'País', options: PAISES, value: '', onChange: () => undefined },
  parameters: {
    docs: {
      description: {
        story: '`error` pinta el borde y el texto de ayuda con el color de peligro; `disabled` apaga el campo.',
      },
    },
  },
  render: () => (
    <div className="flex w-72 flex-col gap-4 pt-3">
      <Select label="País" options={PAISES} value="" onChange={() => undefined} error helperText="Elegí un país" />
      <Select
        label="País"
        options={PAISES}
        value="cl"
        onChange={() => undefined}
        helperText="Donde se hizo el estudio"
      />
      <Select label="País" options={PAISES} value="uy" onChange={() => undefined} disabled />
    </div>
  ),
};

export const Compacto: Story = {
  args: { label: 'Estado', options: PAISES, value: '', onChange: () => undefined },
  parameters: {
    docs: {
      description: {
        story:
          'Versión baja para filtros y tablas: la etiqueta queda sólo para lectores de pantalla y se ve el placeholder.',
      },
    },
  },
  render: () => {
    const [value, setValue] = useState('');
    return (
      <div className="w-56 pt-3 pb-64">
        <Select
          compact
          label="Estado"
          placeholder="Todos los estados"
          options={PAISES}
          value={value}
          onChange={setValue}
        />
      </div>
    );
  },
};
