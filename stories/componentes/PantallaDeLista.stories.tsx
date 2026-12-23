import { useState } from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';
import {
  Badge,
  Button,
  Cell,
  DataTable,
  DatePicker,
  DetailDrawer,
  DetailList,
  DetailSection,
  Dialog,
  DownloadIcon,
  FilterBar,
  FilterToolbar,
  ListPage,
  Menu,
  SearchField,
  SegmentedControl,
  Select,
  StatCard,
  StatGrid,
  Switch,
  Tabs,
  TextField,
  WarnIcon,
  type DataTableColumn,
} from '../../src/ui';

/** Datos inventados; ninguno corresponde a una persona, un laboratorio ni una obra social reales. */
interface Patient {
  id: string;
  file: number;
  name: string;
  dni: string;
  insurance: string;
  phone?: string;
  interned: boolean;
}

const NAMES = [
  'ACOSTA MARÍA BELÉN',
  'AGUIRRE VALENTINA',
  'ÁLVAREZ JUAN CRUZ',
  'AYALA BRENDA',
  'BENÍTEZ CARLOS RUBÉN',
  'CÁCERES LUCÍA',
  'DUARTE NAHUEL',
  'ESCOBAR MIRTA',
  'FERNÁNDEZ OSCAR',
  'GODOY ROMINA',
  'IBARRA SERGIO',
  'LEDESMA CARLA',
];
const INSURANCES = ['Obra social Norte', 'Mutual del Centro', 'Particular'];

const PATIENTS: Patient[] = Array.from({ length: 48 }, (_, i) => ({
  id: String(i + 1),
  file: 1201 + i,
  name: NAMES[i % NAMES.length],
  dni: `${30 + (i % 15)}.${String(100 + ((i * 37) % 900))}.${String(200 + ((i * 53) % 700))}`,
  insurance: INSURANCES[i % INSURANCES.length],
  phone: i % 3 === 0 ? undefined : `362 4${String(100000 + i * 731).slice(0, 6)}`,
  interned: i % 7 === 2,
}));

const PATIENT_COLUMNS: DataTableColumn<Patient>[] = [
  { key: 'file', header: 'Ficha', cell: (p) => p.file, sortValue: (p) => p.file, width: 90 },
  {
    key: 'name',
    header: 'Paciente',
    cell: (p) => <Cell primary={p.name} secondary={`DNI ${p.dni}`} />,
    sortValue: (p) => p.name,
  },
  { key: 'insurance', header: 'Obra social', cell: (p) => p.insurance, sortValue: (p) => p.insurance },
  { key: 'phone', header: 'Teléfono', cell: (p) => p.phone ?? '—' },
  {
    key: 'state',
    header: 'Estado',
    cell: (p) => (p.interned ? <Badge tone="warn">Internado</Badge> : 'Ambulatorio'),
  },
];

/** La barra de arriba de la aplicación: la ficha va debajo. */
const AppBar = () => (
  <div className="sticky top-0 z-10 flex h-15 items-center bg-deva-bar px-6 font-deva font-bold text-deva-on-bar">
    DEVA
  </div>
);

function PatientsScreen() {
  const [query, setQuery] = useState('');
  const [state, setState] = useState<'all' | 'interned'>('all');
  const [insurance, setInsurance] = useState('');
  const [open, setOpen] = useState<string | null>('3');
  const [editing, setEditing] = useState(false);
  const [sorted, setSorted] = useState<readonly Patient[]>(PATIENTS);
  const [pageSize, setPageSize] = useState(10);
  const rows = PATIENTS.filter(
    (p) =>
      p.name.toLowerCase().includes(query.toLowerCase()) &&
      (state === 'all' || p.interned) &&
      (!insurance || p.insurance === insurance),
  );
  const patient = PATIENTS.find((p) => p.id === open);
  const index = sorted.findIndex((p) => p.id === open);
  const go = (to: number) => (sorted[to] ? () => setOpen(sorted[to].id) : undefined);

  return (
    <>
      <AppBar />
      <ListPage title="Pacientes" subtitle="48 fichas cargadas" actions={<Button>Nuevo paciente</Button>}>
        <FilterToolbar
          search={<SearchField label="Buscar paciente" value={query} onChange={setQuery} className="w-80" />}
          primaryFilter={
            <SegmentedControl
              label="Estado"
              value={state}
              onChange={(value) => setState(value as 'all' | 'interned')}
              options={[
                { value: 'all', label: 'Todos' },
                { value: 'interned', label: 'Internados' },
              ]}
            />
          }
          activeMoreFilters={insurance ? 1 : 0}
          onClearMoreFilters={() => setInsurance('')}
          moreFilters={
            <Select
              label="Obra social"
              size="sm"
              className="w-60"
              emptyOption="Todas"
              value={insurance}
              onChange={setInsurance}
              options={INSURANCES.map((name) => ({ value: name, label: name }))}
            />
          }
        />
        <DataTable
          label="Pacientes"
          columns={PATIENT_COLUMNS}
          rows={rows}
          rowKey={(p) => p.id}
          rowLabel={(p) => `Ficha ${p.file}, ${p.name}`}
          isRowActive={(p) => p.id === open}
          onRowClick={(p) => setOpen(p.id)}
          onSortedRowsChange={setSorted}
          pagination={{ pageSize, pageSizeOptions: [10, 25, 50], onPageSizeChange: setPageSize }}
        />
      </ListPage>
      <DetailDrawer
        variant="persistent"
        topOffset={60}
        open={Boolean(patient)}
        onClose={() => setOpen(null)}
        contentKey={open ?? ''}
        title={patient?.name}
        subtitle={patient && `Ficha ${patient.file}`}
        titleAdornment={patient?.interned && <Badge tone="warn">Internado</Badge>}
        onPrevious={go(index - 1)}
        onNext={go(index + 1)}
        actions={
          <>
            <Button variant="quiet" tone="action" size="sm">
              Historia clínica
            </Button>
            <Button variant="quiet" tone="action" size="sm" onClick={() => setEditing(true)}>
              Editar
            </Button>
            <Menu
              renderTrigger={(props) => (
                <Button {...props} variant="quiet" tone="action" size="sm">
                  Más
                </Button>
              )}
              items={[
                { id: 'merge', label: 'Unificar…', onSelect: () => {} },
                { id: 'print', label: 'Imprimir ficha', onSelect: () => {} },
              ]}
            />
          </>
        }
        footer={<Button size="sm">Nueva orden</Button>}
      >
        {patient && (
          <>
            <DetailList
              items={[
                { label: 'DNI', value: patient.dni },
                { label: 'Obra social', value: patient.insurance },
                { label: 'Teléfono', value: patient.phone },
                { label: 'Afiliado' },
                { label: 'Comentario', value: 'Prefiere que le avisen por la tarde.', wide: true },
              ]}
            />
            <DetailSection
              title="Internaciones"
              action={
                <Button variant="quiet" tone="action" size="sm">
                  Nueva
                </Button>
              }
            >
              <p>Sin internaciones</p>
            </DetailSection>
            <DetailSection title="Últimas órdenes">
              <ul className="m-0 list-none space-y-2 p-0">
                {Array.from({ length: 14 }, (_, i) => (
                  <li key={i} className="flex justify-between">
                    <span>Orden {245 - i}</span>
                    <span className="text-deva-ink-soft tabular-nums">{String(28 - i).padStart(2, '0')}/10/2026</span>
                  </li>
                ))}
              </ul>
            </DetailSection>
          </>
        )}
      </DetailDrawer>
      <Dialog open={editing} title="Editar paciente" onClose={() => setEditing(false)}>
        <TextField label="Nombre" defaultValue={patient?.name} />
      </Dialog>
    </>
  );
}

function StatisticsScreen() {
  const [tab, setTab] = useState('production');
  const [from, setFrom] = useState('2026-11-01');
  const [to, setTo] = useState('2026-11-30');
  const [insurance, setInsurance] = useState('');
  const [consulted, setConsulted] = useState(0);
  const inverted = Boolean(from && to && from > to);
  const changed = [from !== '2026-11-01', to !== '2026-11-30', insurance !== ''].filter(Boolean).length;
  return (
    <ListPage title="Estadísticas" subtitle={`Consultas hechas: ${consulted}`}>
      <Tabs
        label="Vistas"
        value={tab}
        onChange={setTab}
        className="mb-4"
        tabs={[
          { id: 'production', label: 'Producción' },
          { id: 'derivations', label: 'Derivaciones', count: 3 },
          { id: 'cash', label: 'Caja', count: 0 },
        ]}
      />
      <FilterBar
        aria-label="Consulta de estadísticas"
        onSubmit={() => !inverted && setConsulted((n) => n + 1)}
        changedFilters={changed}
        onClear={() => {
          setFrom('2026-11-01');
          setTo('2026-11-30');
          setInsurance('');
        }}
        primaryAction={
          <Button type="submit" size="sm">
            Consultar
          </Button>
        }
        actions={
          <Button variant="outline" size="sm" startIcon={<DownloadIcon />}>
            Exportar (CSV)
          </Button>
        }
      >
        <DatePicker label="Desde" size="sm" className="w-44" outputFormat="date" value={from} onChange={setFrom} />
        <DatePicker
          label="Hasta"
          size="sm"
          className="w-44"
          outputFormat="date"
          value={to}
          onChange={setTo}
          error={inverted}
          helperText={inverted ? 'Es anterior a «Desde»' : undefined}
        />
        <Select
          label="Obra social"
          size="sm"
          className="w-56"
          emptyOption="Todas"
          value={insurance}
          onChange={setInsurance}
          options={INSURANCES.map((name) => ({ value: name, label: name }))}
        />
        <TextField label="U.B." size="sm" wrapperClassName="w-24" />
      </FilterBar>
      <StatGrid minWidth={240}>
        <StatCard title="Órdenes" value="1.240" variations={[{ value: 8 }]} />
        <StatCard title="Determinaciones" value="9.815" variations={[{ value: -3 }]} />
        <StatCard title="Pacientes" value="873" />
        <StatCard title="Pendientes de entregar" value="17" tone="warn" icon={<WarnIcon />} />
      </StatGrid>
    </ListPage>
  );
}

interface Bill {
  id: string;
  insurance: string;
  orders: number;
  ub: number;
  amount: number;
}

const BILLS: Bill[] = [
  { id: '1', insurance: 'Obra social Norte', orders: 214, ub: 1830.5, amount: 2_196_600 },
  { id: '2', insurance: 'Mutual del Centro', orders: 96, ub: 742, amount: 912_660 },
  { id: '3', insurance: 'Mutual Ferroviaria', orders: 41, ub: 310.25, amount: 387_812.5 },
  { id: '4', insurance: 'Seguro del Litoral', orders: 12, ub: 88, amount: 110_000 },
];
const money = (value: number) => `$ ${value.toLocaleString('es-AR', { minimumFractionDigits: 2 })}`;
const sum = (rows: readonly Bill[], key: 'orders' | 'ub' | 'amount') => rows.reduce((total, r) => total + r[key], 0);

function BillingScreen() {
  const [onlyOld, setOnlyOld] = useState(false);
  const [selected, setSelected] = useState<string[]>([]);
  return (
    <ListPage title="Facturación pendiente" subtitle="Órdenes sin liquidar, por obra social">
      <FilterBar
        changedFilters={onlyOld ? 1 : 0}
        onClear={() => setOnlyOld(false)}
        actions={
          <Button variant="outline" size="sm" startIcon={<DownloadIcon />}>
            Exportar (CSV)
          </Button>
        }
      >
        <div className="flex h-10 items-center">
          <Switch label="Sólo las de más de 30 días" checked={onlyOld} onChange={setOnlyOld} />
        </div>
      </FilterBar>
      <DataTable
        label="Facturación pendiente"
        rows={BILLS}
        rowKey={(b) => b.id}
        selection={{
          selected,
          onChange: setSelected,
          label: (b) => b.insurance,
          countLabel: (n) => (n === 1 ? '1 obra social' : `${n} obras sociales`),
        }}
        selectionBar={<Button size="sm">Liquidar</Button>}
        columns={[
          { key: 'insurance', header: 'Obra social', cell: (b) => b.insurance, footer: 'Total' },
          {
            key: 'orders',
            header: 'Órdenes',
            numeric: true,
            cell: (b) => b.orders,
            footer: (rows) => sum(rows, 'orders'),
          },
          {
            key: 'ub',
            header: 'U.B.',
            numeric: true,
            cell: (b) => b.ub.toLocaleString('es-AR'),
            footer: (rows) => sum(rows, 'ub').toLocaleString('es-AR'),
          },
          {
            key: 'amount',
            header: 'Importe',
            numeric: true,
            cell: (b) => money(b.amount),
            footer: (rows) => money(sum(rows, 'amount')),
          },
        ]}
      />
    </ListPage>
  );
}

const meta = {
  title: 'Componentes/Pantalla de lista',
  parameters: {
    layout: 'fullscreen',
    docs: {
      description: {
        component:
          'Las tres pantallas que más se repiten en DEVA, armadas sólo con piezas de la librería: Pacientes (buscador, filtros plegados, tabla y ficha lateral persistente), Estadísticas (`FilterBar` como consulta) y Facturación pendiente (tabla con totales). Reemplazan al kit `components/listPage` de DEVA.',
      },
    },
  },
} satisfies Meta;
export default meta;
type Story = StoryObj<typeof meta>;

export const Pacientes: Story = { render: () => <PatientsScreen /> };
export const Estadisticas: Story = { render: () => <StatisticsScreen /> };
export const FacturacionPendiente: Story = { render: () => <BillingScreen /> };
