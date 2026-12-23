import { useState } from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';
import {
  Button,
  ContextMenu,
  EditIcon,
  IconButton,
  Menu,
  MoreIcon,
  PrintIcon,
  TrashIcon,
  CheckCircleIcon,
  WarnIcon,
  DownloadIcon,
} from '../../src/ui';
import type { MenuEntry } from '../../src/ui';
import { Abrir } from '../_demo/Abrir';

const meta = {
  title: 'Componentes/Menú',
  component: Menu,
  parameters: {
    layout: 'padded',
    docs: {
      description: {
        component:
          '`Menu` es el menú desplegable de acciones de la familia DEVA (el Menu de MUI de DEVA y el DropdownMenu de Radix/shadcn de Nexus). La lista cuelga del body en una posición fija. Abre con clic, Enter, Espacio o ArrowDown (ArrowUp abre en la última acción); flechas, Inicio/Fin y escribir letras mueven el foco saltando separadores y acciones deshabilitadas; Enter, Espacio o un clic ejecutan y cierran; Escape cierra y devuelve el foco al botón; Tab y un clic afuera cierran. Admite títulos de grupo, detalle, atajo, opción elegida, cabecera y un botón propio; `ContextMenu` es el mismo menú con clic derecho. Reemplaza a los `Menu` de MUI de DEVA.',
      },
    },
  },
} satisfies Meta<typeof Menu>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Acciones: Story = {
  args: { trigger: 'Más', items: [] },
  parameters: {
    docs: { description: { story: 'Acciones con separador, una deshabilitada y una destructiva (`tone: "danger"`).' } },
  },
  render: (args) => {
    const [last, setLast] = useState('ninguna');
    const items: MenuEntry[] = [
      { id: 'edit', label: 'Editar', onSelect: () => setLast('Editar') },
      { id: 'copy', label: 'Copiar enlace', onSelect: () => setLast('Copiar enlace') },
      { id: 'archive', label: 'Archivar', onSelect: () => setLast('Archivar'), disabled: true },
      'separator',
      { id: 'remove', label: 'Eliminar', onSelect: () => setLast('Eliminar'), tone: 'danger' },
    ];
    return (
      <div className="space-y-3 pt-3 pb-48">
        <Menu {...args} trigger="Más acciones" items={items} />
        <p className="text-sm text-deva-ink-soft">Última acción: {last}</p>
      </div>
    );
  },
};

export const AlineadoAlFinal: Story = {
  args: { trigger: 'Más', items: [] },
  parameters: {
    docs: {
      description: {
        story:
          'Con `align="end"` la lista se alinea al borde derecho del botón (por ejemplo en la última columna de una tabla).',
      },
    },
  },
  render: (args) => (
    <div className="flex justify-end pt-3 pb-48">
      <Menu
        {...args}
        align="end"
        trigger="⋯"
        triggerLabel="Acciones de la fila"
        items={[
          { id: 'open', label: 'Abrir', onSelect: () => undefined },
          { id: 'print', label: 'Imprimir', onSelect: () => undefined },
        ]}
      />
    </div>
  ),
};

const nada = () => undefined;

const acciones: MenuEntry[] = [
  { type: 'label', label: 'Resultados' },
  { id: 'load', label: 'Cargar resultados', icon: <EditIcon />, shortcut: 'F2', onSelect: nada },
  { id: 'validate', label: 'Validar', icon: <CheckCircleIcon />, tone: 'ok', onSelect: nada },
  {
    id: 'release',
    label: 'Liberar',
    icon: <CheckCircleIcon />,
    disabled: true,
    description: 'Faltan 3 determinaciones',
    onSelect: nada,
  },
  { type: 'label', label: 'Impresión' },
  { id: 'print', label: 'Imprimir informe', icon: <PrintIcon />, shortcut: 'Ctrl+P', onSelect: nada },
  { id: 'labels', label: 'Imprimir etiquetas', icon: <PrintIcon />, onSelect: nada },
  { id: 'pdf', label: 'Descargar PDF', icon: <DownloadIcon />, onSelect: nada },
  { type: 'label', label: 'Zona de riesgo' },
  { id: 'hold', label: 'Retener resultados', icon: <WarnIcon />, tone: 'warn', onSelect: nada },
  { id: 'cancel', label: 'Anular orden', icon: <WarnIcon />, tone: 'danger', onSelect: nada },
  { id: 'remove', label: 'Eliminar orden', icon: <TrashIcon />, tone: 'danger', onSelect: nada },
];

const cabecera = (
  <>
    <p className="m-0 font-bold">Orden 245</p>
    <p className="m-0 truncate text-xs text-deva-ink-soft">Gómez, Ramiro Nicolás</p>
  </>
);

export const AccionesDeUnaOrden: Story = {
  args: { items: [] },
  parameters: { docs: { description: { story: 'El ⋮ de la grilla de órdenes de DEVA, ya abierto.' } } },
  render: () => (
    <Abrir>
      <div className="flex min-h-[720px] items-start justify-center pt-2">
        <Menu
          width={320}
          header={cabecera}
          items={acciones}
          renderTrigger={(props) => <IconButton {...props} label="Acciones de la orden 245" icon={<MoreIcon />} />}
        />
      </div>
    </Abrir>
  ),
};

export const ElegidaYBotonPropio: Story = {
  args: { items: [] },
  parameters: {
    docs: { description: { story: 'Opciones marcables (`selected`) abiertas con un `Button` (`renderTrigger`).' } },
  },
  render: () => (
    <Abrir>
      <div className="min-h-64">
        <Menu
          renderTrigger={(props) => (
            <Button {...props} variant="outline" tone="neutral">
              Ordenar por
            </Button>
          )}
          items={[
            { id: 'n', label: 'Número de orden', selected: true, onSelect: nada },
            { id: 'p', label: 'Paciente', selected: false, onSelect: nada },
            { id: 'f', label: 'Fecha de entrega', selected: false, onSelect: nada },
          ]}
        />
      </div>
    </Abrir>
  ),
};

export const ClicDerecho: Story = {
  args: { items: [] },
  parameters: { docs: { description: { story: '`ContextMenu` sobre un link del menú lateral.' } } },
  render: () => (
    <Abrir selector="a" contextual>
      <div className="min-h-48">
        <ContextMenu
          label="Pacientes"
          items={[
            { id: 'window', label: 'Abrir en otra ventana', onSelect: nada },
            { id: 'hide', label: 'Ocultar del menú', onSelect: nada },
          ]}
        >
          <a href="#pacientes" className="inline-block rounded-deva px-3 py-2 text-sm font-medium text-deva-ink">
            Pacientes
          </a>
        </ContextMenu>
      </div>
    </Abrir>
  ),
};
