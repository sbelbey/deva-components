import { useState } from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { CalendarIcon, PrintIcon, TabPanel, Tabs } from '../../src/ui';

const TABS = [
  { id: 'datos', label: 'Datos' },
  { id: 'estudios', label: 'Estudios', badge: 3 },
  { id: 'facturas', label: 'Facturas', disabled: true },
  { id: 'historial', label: 'Historial' },
];

const meta = {
  title: 'Componentes/Pestañas',
  component: Tabs,
  parameters: {
    layout: 'padded',
    docs: {
      description: {
        component:
          '`Tabs` sigue el patrón de pestañas de WAI-ARIA, el mismo de MUI (DEVA) y Radix (Nexus): `tablist`, `tab` y `tabpanel` enlazados, una sola pestaña en el orden del Tab, y flechas, Inicio y Fin que saltean las deshabilitadas. Por defecto las flechas eligen la pestaña (`activation="auto"`); con `activation="manual"` sólo mueven el foco y se elige con Enter o Espacio. Los paneles se pasan con `renderPanel` o con hijos `TabPanel`.',
      },
    },
  },
} satisfies Meta<typeof Tabs>;
export default meta;
type Story = StoryObj<typeof meta>;

export const ConRenderPanel: Story = {
  args: { label: 'Paciente', tabs: TABS, value: 'datos', onChange: () => undefined },
  parameters: {
    docs: {
      description: {
        story:
          'Con `renderPanel` se dibuja el contenido de la pestaña elegida. La insignia muestra una cantidad (también el cero).',
      },
    },
  },
  render: (args) => {
    const [value, setValue] = useState('datos');
    return (
      <Tabs
        {...args}
        value={value}
        onChange={setValue}
        renderPanel={(tab) => <p className="text-sm">Contenido de {tab.label}</p>}
      />
    );
  },
};

export const ConTabPanel: Story = {
  args: { label: 'Paciente', tabs: TABS, value: 'datos', onChange: () => undefined },
  parameters: {
    docs: { description: { story: 'Los paneles como hijos: sólo se dibuja el de la pestaña elegida.' } },
  },
  render: (args) => {
    const [value, setValue] = useState('estudios');
    return (
      <Tabs {...args} value={value} onChange={setValue}>
        <TabPanel value="datos">Apellido, nombre y documento.</TabPanel>
        <TabPanel value="estudios">Estudios pedidos y resultados.</TabPanel>
        <TabPanel value="historial">Cambios hechos sobre la ficha.</TabPanel>
      </Tabs>
    );
  },
};

export const ActivacionManual: Story = {
  args: { label: 'Paciente', tabs: TABS, value: 'datos', onChange: () => undefined },
  parameters: {
    docs: {
      description: {
        story: 'Con `activation="manual"` las flechas sólo mueven el foco; Enter o Espacio eligen la pestaña.',
      },
    },
  },
  render: (args) => {
    const [value, setValue] = useState('datos');
    return (
      <Tabs
        {...args}
        activation="manual"
        value={value}
        onChange={setValue}
        renderPanel={(tab) => <p className="text-sm">Contenido de {tab.label}</p>}
      />
    );
  },
};

export const Vertical: Story = {
  args: { label: 'Configuración', tabs: TABS, value: 'datos', onChange: () => undefined },
  parameters: {
    docs: {
      description: {
        story: 'Con `orientation="vertical"` la lista va en columna y se recorre con ArrowUp y ArrowDown.',
      },
    },
  },
  render: (args) => {
    const [value, setValue] = useState('datos');
    return (
      <Tabs
        {...args}
        orientation="vertical"
        value={value}
        onChange={setValue}
        renderPanel={(tab) => <p className="text-sm">Contenido de {tab.label}</p>}
      />
    );
  },
};

export const SinPaneles: Story = {
  parameters: {
    docs: {
      description: {
        story:
          'Sin `renderPanel` ni `TabPanel`: las pestañas sólo cambian qué se lista (el `ListTabs` de DEVA). Cada una admite un ícono y un contador, que con 0 no se ve.',
      },
    },
  },
  args: { label: 'Vistas', tabs: [], value: 'daily', onChange: () => undefined },
  render: () => {
    const [value, setValue] = useState('daily');
    return (
      <Tabs
        label="Vistas"
        value={value}
        onChange={setValue}
        tabs={[
          { id: 'daily', label: 'Del día', icon: <PrintIcon />, count: 3 },
          { id: 'date', label: 'Por fecha', icon: <CalendarIcon />, count: 0 },
          { id: 'range', label: 'Por rango' },
        ]}
      />
    );
  },
};
