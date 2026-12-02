import { useState } from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { Checkbox, Switch, Textarea } from '../../src/ui';

const meta = {
  title: 'Primitivos/Controles de formulario',
  parameters: {
    layout: 'padded',
    docs: {
      description: {
        component:
          'Interruptor, casilla y área de texto. Los tres son controlados (muestran lo que les pasan y avisan el valor nuevo) y se apoyan en el control nativo, así que Espacio los cambia, entran en los formularios y los lectores de pantalla los anuncian bien.',
      },
    },
  },
  decorators: [
    (Story) => (
      <div className="max-w-md space-y-5 pt-3">
        <Story />
      </div>
    ),
  ],
} satisfies Meta;
export default meta;
type Story = StoryObj<typeof meta>;

export const Interruptor: Story = {
  render: () => {
    const [on, setOn] = useState(true);
    return (
      <>
        <Switch label="Avisos activos" description="Te avisamos de los resultados y los rechazos." checked={on} onChange={setOn} />
        <Switch label="Deshabilitado" checked={false} onChange={() => undefined} disabled />
      </>
    );
  },
};

export const Casilla: Story = {
  render: () => {
    const [items, setItems] = useState([true, false, false]);
    const all = items.every(Boolean);
    const some = items.some(Boolean);
    return (
      <>
        <Checkbox label="Todos los estudios" checked={all} indeterminate={some && !all} onChange={(next) => setItems(items.map(() => next))} />
        <div className="ml-7 space-y-2">
          {['Hemograma', 'Glucemia', 'Creatinina'].map((name, index) => (
            <Checkbox
              key={name}
              label={name}
              checked={items[index]}
              onChange={(next) => setItems(items.map((value, i) => (i === index ? next : value)))}
            />
          ))}
        </div>
        <Checkbox label="Acepto" checked={false} onChange={() => undefined} error helperText="Tenés que aceptar para seguir" />
      </>
    );
  },
};

export const AreaDeTexto: Story = {
  render: () => {
    const [text, setText] = useState('');
    return (
      <>
        <Textarea label="Observaciones" value={text} onChange={setText} maxLength={200} showCount />
        <Textarea label="Crece con el texto" value={text} onChange={setText} autoGrow rows={2} maxRows={5} />
        <Textarea label="Con error" value="" onChange={() => undefined} error helperText="Es obligatorio" />
      </>
    );
  },
};
