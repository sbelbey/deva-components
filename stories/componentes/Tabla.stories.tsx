import { useState } from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';
import {
  Badge,
  Button,
  Cell,
  DataTable,
  EditableCell,
  EditIcon,
  EyeIcon,
  IconButton,
  PrintIcon,
  RowActions,
  Sheet,
  StatusDot,
  WarnIcon,
  type DataTableColumn,
} from '../../src/ui';

/** Datos inventados; ninguno corresponde a una persona, un laboratorio ni una obra social reales. */
interface Order {
  id: string;
  number: number;
  patient: string;
  dni: string;
  doctor: string;
  date: Date;
  done: number;
  total: number;
  state: 'ready' | 'pending' | 'late' | 'cancelled';
}

const PEOPLE = [
  'ACOSTA MARÍA BELÉN',
  'AGUIRRE VALENTINA',
  'ÁLVAREZ JUAN CRUZ',
  'AYALA BRENDA',
  'BENÍTEZ CARLOS RUBÉN',
  'CÁCERES LUCÍA',
  'DUARTE NAHUEL',
  'ESCOBAR MIRTA',
];
const DOCTORS = ['Dra. Romero', 'Dr. Ibarra', 'Dra. Sosa'];
const STATES = ['ready', 'pending', 'late', 'ready', 'cancelled', 'ready', 'pending', 'ready'] as const;

const makeOrders = (count: number): Order[] =>
  Array.from({ length: count }, (_, i) => ({
    id: String(i + 1),
    number: 245 - i,
    patient: PEOPLE[i % PEOPLE.length],
    dni: `${30 + (i % 15)}.${String(100 + ((i * 37) % 900))}.${String(200 + ((i * 53) % 700))}`,
    doctor: DOCTORS[i % DOCTORS.length],
    date: new Date(2026, 9, 28 - (i % 20)),
    done: (i * 3) % 7,
    total: 6,
    state: STATES[i % STATES.length],
  }));

const ORDERS = makeOrders(8);
const day = (date: Date) => date.toLocaleDateString('es-AR', { day: '2-digit', month: '2-digit', year: 'numeric' });
const money = (value: number) => `$ ${value.toLocaleString('es-AR', { minimumFractionDigits: 2 })}`;

const STATE = {
  ready: <StatusDot tone="ok">Lista</StatusDot>,
  pending: <StatusDot tone="muted">En proceso</StatusDot>,
  late: (
    <span className="inline-flex items-center gap-1 text-sm font-medium text-deva-warn">
      <WarnIcon className="size-4" /> Muestra pospuesta
    </span>
  ),
  cancelled: <Badge tone="danger">Anulada</Badge>,
} as const;

const actions = (name: string) => (
  <RowActions>
    <IconButton size="sm" label={`Imprimir la ${name}`} icon={<PrintIcon />} />
    <IconButton size="sm" label={`Editar la ${name}`} icon={<EditIcon />} disabled={name.endsWith('241')} />
  </RowActions>
);

const ORDER_COLUMNS: DataTableColumn<Order>[] = [
  {
    key: 'order',
    header: 'Orden',
    cell: (o) => <Cell primary={o.number} secondary={day(o.date)} />,
    sortValue: (o) => o.number,
    sortFirst: 'desc',
  },
  {
    key: 'patient',
    header: 'Paciente',
    cell: (o) => <Cell primary={o.patient} secondary={`DNI ${o.dni}`} />,
    sortValue: (o) => o.patient,
  },
  {
    key: 'doctor',
    header: 'Médico',
    cell: (o) => <span className="text-sm">{o.doctor}</span>,
    sortValue: (o) => o.doctor,
  },
  { key: 'done', header: 'Cargados', numeric: true, cell: (o) => `${o.done}/${o.total}`, sortValue: (o) => o.done },
  { key: 'state', header: 'Estado', cell: (o) => STATE[o.state] },
  { key: 'actions', header: '', headerLabel: 'Acciones', width: 110, cell: (o) => actions(`orden ${o.number}`) },
];

const orderName = (o: Order) => `Orden ${o.number}, ${o.patient}`;
const tone = (o: Order) => (o.state === 'late' ? 'warn' : o.state === 'cancelled' ? 'muted' : null);

function OrdersDemo() {
  const [open, setOpen] = useState<string | null>('3');
  const [visibleSheet, setVisibleSheet] = useState(false);
  const order = ORDERS.find((o) => o.id === open);
  return (
    <>
      <DataTable
        label="Órdenes"
        columns={ORDER_COLUMNS}
        rows={ORDERS}
        rowKey={(o) => o.id}
        rowLabel={orderName}
        isRowActive={(o) => o.id === open}
        rowTone={tone}
        onRowClick={(o) => {
          setOpen(o.id);
          setVisibleSheet(true);
        }}
        defaultSort={{ key: 'order', direction: 'desc' }}
        pagination={{ pageSize: 25, pageSizeOptions: [25, 50, 100] }}
      />
      <Sheet open={visibleSheet} onClose={() => setVisibleSheet(false)} title={order ? orderName(order) : ''}>
        <p className="text-sm text-deva-ink-soft">Acá va la ficha de la orden.</p>
      </Sheet>
    </>
  );
}

interface Analysis {
  id: string;
  code: string;
  name: string;
  short: string;
  priority: number | null;
  compound: number;
}

const CATALOG: Analysis[] = [
  { id: '1', code: '1001', name: 'Glucemia', short: 'GLU', priority: 1, compound: 0 },
  { id: '2', code: '1002', name: 'Uremia', short: 'URE', priority: 2, compound: 0 },
  { id: '3', code: '1010', name: 'Hemograma completo', short: 'HEM', priority: 3, compound: 14 },
  { id: '4', code: '1022', name: 'Perfil lipídico', short: 'LIP', priority: null, compound: 4 },
  { id: '5', code: '1035', name: 'Creatininemia', short: 'CRE', priority: 4, compound: 0 },
  {
    id: '6',
    code: '1050',
    name: 'Anticuerpos antiperoxidasa tiroidea por quimioluminiscencia de micropartículas',
    short: 'ATPO',
    priority: 12,
    compound: 0,
  },
];

function CatalogDemo() {
  const [rows, setRows] = useState(CATALOG);
  const [selected, setSelected] = useState<string[]>(['2', '3']);
  const save = (id: string, priority: number | null) =>
    new Promise<void>((resolve, reject) => {
      setTimeout(() => {
        // Para ver el error: cualquier número mayor que 99.
        if (priority !== null && priority > 99) return reject(new Error('El servidor no aceptó ese orden'));
        setRows((all) => all.map((row) => (row.id === id ? { ...row, priority } : row)));
        resolve();
      }, 1200);
    });
  const columns: DataTableColumn<Analysis>[] = [
    { key: 'code', header: 'Código', width: 100, cell: (a) => a.code, sortValue: (a) => a.code },
    {
      key: 'name',
      header: 'Análisis',
      noWrap: true,
      maxWidth: 340,
      cell: (a) => <Cell primary={a.name} secondary={a.short} />,
      sortValue: (a) => a.name,
    },
    {
      key: 'kind',
      header: 'Tipo',
      cell: (a) => <span className="text-sm">{a.compound ? `Compuesto · ${a.compound} sub-ítems` : 'Simple'}</span>,
    },
    {
      key: 'priority',
      header: 'Orden de impresión',
      numeric: true,
      width: 180,
      sortValue: (a) => a.priority,
      cell: (a) => (
        <EditableCell
          label={`Orden de impresión de ${a.name}`}
          type="number"
          decimals={0}
          value={a.priority}
          validate={(value) => (value === 0 ? 'Empieza en 1' : null)}
          onSave={(value) => save(a.id, value)}
        />
      ),
    },
    {
      key: 'actions',
      header: '',
      headerLabel: 'Acciones',
      width: 100,
      cell: (a) => (
        <RowActions>
          <IconButton size="sm" label={`Ver más de ${a.name}`} icon={<EyeIcon />} />
          <IconButton size="sm" label={`Editar ${a.name}`} icon={<EditIcon />} />
        </RowActions>
      ),
    },
  ];
  return (
    <DataTable
      label="Catálogo de análisis"
      columns={columns}
      rows={rows}
      rowKey={(a) => a.id}
      onRowClick={() => undefined}
      selection={{
        selected,
        onChange: setSelected,
        label: (a) => a.name,
        isRowSelectable: (a) => a.id !== '4',
        selectableReason: () => 'No tiene orden de impresión',
      }}
      selectionBar={(ids) => (
        <Button variant="outline" size="sm" startIcon={<PrintIcon />} onClick={() => console.log(ids)}>
          Imprimir etiquetas
        </Button>
      )}
      pagination={{ pageSize: 25, pageSizeOptions: [25, 50] }}
    />
  );
}

interface Balance {
  id: string;
  insurance: string;
  orders: number;
  billed: number;
  paid: number;
}

const BALANCES: Balance[] = [
  { id: '1', insurance: 'Mutual del Litoral', orders: 214, billed: 1845300.5, paid: 1500000 },
  { id: '2', insurance: 'Obra Social Ferroviaria', orders: 37, billed: 265000, paid: 265000 },
  { id: '3', insurance: 'Salud Norte', orders: 96, billed: 720450.25, paid: 180000 },
  { id: '4', insurance: 'Particular', orders: 58, billed: 402000, paid: 402000 },
];

const sum = (rows: readonly Balance[], get: (b: Balance) => number) => rows.reduce((total, b) => total + get(b), 0);

const BALANCE_COLUMNS: DataTableColumn<Balance>[] = [
  {
    key: 'insurance',
    header: 'Obra social',
    cell: (b) => <span className="text-sm font-semibold">{b.insurance}</span>,
    sortValue: (b) => b.insurance,
    footer: 'Total',
  },
  {
    key: 'orders',
    header: 'Órdenes',
    numeric: true,
    cell: (b) => b.orders,
    sortValue: (b) => b.orders,
    footer: (rows) => sum(rows, (b) => b.orders),
  },
  {
    key: 'billed',
    header: 'Facturado',
    numeric: true,
    cell: (b) => money(b.billed),
    sortValue: (b) => b.billed,
    footer: (rows) => money(sum(rows, (b) => b.billed)),
  },
  {
    key: 'balance',
    header: 'Saldo',
    numeric: true,
    cell: (b) => money(b.billed - b.paid),
    sortValue: (b) => b.billed - b.paid,
    footer: (rows) => money(sum(rows, (b) => b.billed - b.paid)),
  },
];

const meta = {
  title: 'Componentes/Tabla',
  parameters: {
    docs: {
      description: {
        component:
          '`DataTable` reemplaza las grillas (`DataGrid` de MUI) y las tablas de DEVA: columnas con alineación y ancho, orden en español, fila que abre la ficha (los botones de adentro y seleccionar texto no la abren), teclado, selección con Mayús, paginado, carga, error, totales y filas que se abren. `RowActions` son los botones de la derecha y `EditableCell` reemplaza a `processRowUpdate`: si guardar falla, vuelve al valor anterior y dice por qué. El paginado del servidor sigue yendo en `footer` con `Pagination`.',
      },
    },
  },
} satisfies Meta;
export default meta;
type Story = StoryObj<typeof meta>;

/** La orden 243 está abierta en la ficha; la pospuesta lleva ícono y texto además del fondo. */
export const Ordenes: Story = { name: 'Órdenes con ficha abierta y estados', render: () => <OrdersDemo /> };

/** Arranca con dos marcadas. Doble clic (o Enter) en el orden de impresión; un número mayor que 99 falla. */
export const Catalogo: Story = { name: 'Catálogo con selección y edición', render: () => <CatalogDemo /> };

export const Saldos: Story = {
  name: 'Saldos por obra social con totales',
  render: () => (
    <DataTable
      label="Saldos por obra social"
      caption="Saldos al 31 de octubre"
      columns={BALANCE_COLUMNS}
      rows={BALANCES}
      rowKey={(b) => b.id}
      minWidth={560}
      defaultSort={{ key: 'balance', direction: 'desc' }}
      rowTone={(b) => (b.billed === b.paid ? 'ok' : null)}
    />
  ),
};

export const Larga: Story = {
  name: 'Larga, con alto máximo',
  render: () => (
    <DataTable
      label="Órdenes del mes"
      columns={[
        { ...ORDER_COLUMNS[0], footer: 'Total' },
        ...ORDER_COLUMNS.slice(1, 3),
        { ...ORDER_COLUMNS[3], footer: (rows) => rows.length },
      ]}
      rows={makeOrders(60)}
      rowKey={(o) => o.id}
      rowLabel={orderName}
      onRowClick={() => undefined}
      maxHeight={420}
      minWidth={900}
    />
  ),
};

export const Cargando: Story = {
  name: 'Cargando, con y sin filas',
  render: () => (
    <div className="grid gap-4">
      <DataTable label="Cargando de cero" columns={ORDER_COLUMNS.slice(0, 5)} rows={[]} rowKey={(o) => o.id} loading />
      <DataTable
        label="Actualizando"
        columns={ORDER_COLUMNS.slice(0, 5)}
        rows={ORDERS.slice(0, 3)}
        rowKey={(o) => o.id}
        loading
      />
    </div>
  ),
};

export const ConError: Story = {
  name: 'Con error',
  render: () => (
    <div className="grid gap-4">
      <DataTable
        label="Sin datos"
        columns={ORDER_COLUMNS.slice(0, 5)}
        rows={[]}
        rowKey={(o) => o.id}
        error="No se pudieron cargar las órdenes. Revisá la conexión."
        onRetry={() => undefined}
      />
      <DataTable
        label="Con datos viejos"
        columns={ORDER_COLUMNS.slice(0, 5)}
        rows={ORDERS.slice(0, 2)}
        rowKey={(o) => o.id}
        error="No se pudo actualizar: estás viendo lo último que llegó."
        onRetry={() => undefined}
      />
    </div>
  ),
};

export const FilasQueSeAbren: Story = {
  name: 'Filas que se abren',
  render: function Render() {
    const [expanded, setExpanded] = useState<string[]>(['2']);
    return (
      <DataTable
        label="Órdenes con detalle"
        columns={ORDER_COLUMNS.slice(0, 5)}
        rows={ORDERS.slice(0, 4)}
        rowKey={(o) => o.id}
        rowLabel={orderName}
        onRowClick={() => undefined}
        expanded={expanded}
        onExpandedChange={setExpanded}
        renderExpanded={(o) => (
          <ul className="text-sm text-deva-ink-soft">
            <li>Glucemia · 0,92 g/l</li>
            <li>Uremia · 0,31 g/l</li>
            <li>Médico: {o.doctor}</li>
          </ul>
        )}
      />
    );
  },
};

export const Compacta: Story = {
  render: () => (
    <DataTable
      label="Saldos, compacta"
      density="compact"
      columns={BALANCE_COLUMNS}
      rows={BALANCES}
      rowKey={(b) => b.id}
      minWidth={560}
      selection={{ selected: [], onChange: () => undefined, label: (b) => b.insurance }}
      renderExpanded={() => null}
    />
  ),
};

function CompactEdit() {
  const [rows, setRows] = useState(CATALOG);
  return (
    <DataTable
      label="Orden de impresión"
      density="compact"
      rows={rows}
      rowKey={(a) => a.id}
      columns={[
        { key: 'name', header: 'Análisis', cell: (a) => a.name },
        {
          key: 'priority',
          header: 'Orden de impresión',
          numeric: true,
          cell: (a) => (
            <EditableCell
              type="number"
              decimals={0}
              label={`Orden de impresión de ${a.name}`}
              value={a.priority}
              validate={(value) => (value !== null && value > 99 ? 'Hasta 99' : null)}
              onSave={(priority) => setRows((all) => all.map((r) => (r.id === a.id ? { ...r, priority } : r)))}
            />
          ),
        },
        { key: 'code', header: 'Código', numeric: true, cell: (a) => a.code },
      ]}
    />
  );
}

export const CompactaConEdicion: Story = { name: 'Compacta con edición', render: () => <CompactEdit /> };

export const Vacia: Story = {
  name: 'Vacía',
  render: () => (
    <DataTable
      label="Órdenes"
      columns={ORDER_COLUMNS.slice(0, 5)}
      rows={[]}
      rowKey={(o) => o.id}
      selection={{ selected: [], onChange: () => undefined }}
      pagination={{ pageSize: 25 }}
    />
  ),
};
