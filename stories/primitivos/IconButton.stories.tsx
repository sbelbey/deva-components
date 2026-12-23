import { useState } from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';
import {
  ArrowLeftIcon,
  EditIcon,
  FilterIcon,
  IconButton,
  MoreIcon,
  PrintIcon,
  RefreshIcon,
  TrashIcon,
} from '../../src/ui';

const meta = {
  title: 'Primitivos/IconButton',
  component: IconButton,
  args: { label: 'Editar orden 245', icon: <EditIcon /> },
  parameters: {
    docs: {
      description: {
        component:
          'Botón redondo de un solo ícono; reemplaza a `IconButton` de MUI (con su `Tooltip`) en DEVA. `label` es obligatorio: es el nombre accesible y el texto del globito. Un clic sigue subiendo a la fila o tarjeta que lo contiene salvo que quien lo usa frene el evento.',
      },
    },
  },
} satisfies Meta<typeof IconButton>;
export default meta;
type Story = StoryObj<typeof meta>;

const row = 'flex flex-wrap items-center gap-3';
const tones = ['neutral', 'action', 'danger', 'inherit'] as const;

export const TamanosTonosYVariantes: Story = {
  render: () => (
    <div className="flex flex-col gap-3 text-deva-ink">
      <div className={row}>
        <IconButton size="sm" label="Chico" icon={<EditIcon />} />
        <IconButton label="Mediano" icon={<EditIcon />} />
        <IconButton size="lg" label="Grande" icon={<EditIcon />} />
      </div>
      {(['quiet', 'outline', 'solid'] as const).map((variant) => (
        <div key={variant} className={row}>
          {tones.map((tone) => (
            <IconButton key={tone} variant={variant} tone={tone} label={`${variant} ${tone}`} icon={<PrintIcon />} />
          ))}
          <span className="text-sm text-deva-ink-soft">{variant}</span>
        </div>
      ))}
    </div>
  ),
};

export const Estados: Story = {
  render: () => (
    <div className={row}>
      <IconButton label="Filtrar" pressed={false} icon={<FilterIcon />} />
      <IconButton label="Filtrar (encendido)" pressed icon={<FilterIcon />} />
      <IconButton variant="outline" label="Filtrar con borde (encendido)" pressed icon={<FilterIcon />} />
      <IconButton label="Deshabilitado" disabled icon={<PrintIcon />} />
      <IconButton variant="solid" tone="action" label="Deshabilitado lleno" disabled icon={<PrintIcon />} />
      <IconButton label="Actualizar" loading icon={<RefreshIcon />} />
      <IconButton variant="solid" tone="action" label="Actualizando" loading icon={<RefreshIcon />} />
    </div>
  ),
};

export const DosEstados: Story = {
  render: () => {
    const [on, setOn] = useState(false);
    return <IconButton label="Mostrar sólo pendientes" pressed={on} onClick={() => setOn(!on)} icon={<FilterIcon />} />;
  },
};

export const SobreLaBarra: Story = {
  render: () => (
    <div className="flex w-fit items-center gap-2 rounded-deva bg-deva-bar p-2 text-deva-on-bar">
      <IconButton tone="inherit" label="Volver" icon={<ArrowLeftIcon />} />
      <IconButton tone="inherit" variant="outline" label="Actualizar" icon={<RefreshIcon />} />
      <IconButton tone="inherit" label="Más opciones" icon={<MoreIcon />} />
    </div>
  ),
};

/** Acciones de una fila de órdenes. */
export const AccionesDeUnaFila: Story = {
  render: () => (
    <ul className="max-w-lg divide-y divide-deva-line rounded-deva border border-deva-line bg-deva-surface text-sm text-deva-ink">
      {['245 · Pérez, Ana', '246 · Gómez, Luis'].map((order) => (
        <li key={order} className="flex items-center gap-1 py-1 pr-2 pl-4">
          <span className="flex-1">{order}</span>
          <IconButton size="sm" label={`Reimprimir etiquetas de ${order}`} tooltip="Reimprimir" icon={<PrintIcon />} />
          <IconButton size="sm" label={`Editar ${order}`} tooltip="Editar" icon={<EditIcon />} />
          <IconButton size="sm" tone="danger" label={`Eliminar ${order}`} tooltip="Eliminar" icon={<TrashIcon />} />
        </li>
      ))}
    </ul>
  ),
};
