import type { Meta, StoryObj } from '@storybook/react-vite';
import { useEffect, useRef, type ReactNode } from 'react';
import { BarList, Button, ChartCard, DownloadIcon } from '../../src/ui';
import { BarChart, LineChart } from '../../src/ui/charts';

const meta = {
  title: 'Componentes/Gráficos',
  component: ChartCard,
  parameters: {
    layout: 'padded',
    docs: {
      description: {
        component:
          '`ChartCard` es la tarjeta de un gráfico (título, leyenda, «Ver como tabla», carga, error y vacío); `BarList`, un ranking en renglones. Los dos van en `deva-components/ui`. `LineChart` y `BarChart` van en `deva-components/charts` y necesitan `recharts`. Reemplazan las líneas y barras de Estadísticas y Facturación de DEVA y del portal, y las barras hechas con `div` de Nexus. Los gráficos de resultados (hemograma, evolución de un análisis) siguen siendo de cada app.',
      },
    },
  },
  args: { title: 'Gráfico' },
} satisfies Meta<typeof ChartCard>;
export default meta;
type Story = StoryObj<typeof meta>;

const MONTHS = ['Ene', 'Feb', 'Mar', 'Abr', 'May', 'Jun', 'Jul', 'Ago', 'Sep', 'Oct', 'Nov', 'Dic'];
const monthly = [820, 910, 1040, 980, 1120, 1210, 1180, 1290, 1350, 1410, 1380, 640].map((orders, i) => ({
  month: MONTHS[i],
  orders,
}));

const doctors = [
  { key: 'a', label: 'Dra. Acosta' },
  { key: 'b', label: 'Dr. Benítez' },
  { key: 'c', label: 'Dra. Cardozo' },
  { key: 'd', label: 'Dr. Duarte' },
  { key: 'e', label: 'Dra. Escobar' },
];
const evolution = MONTHS.slice(0, 8).map((month, i) => ({
  month,
  a: 62 + i * 6,
  b: 48 + ((i * 17) % 23),
  c: i === 3 ? null : 40 - i * 2,
  d: 22 + ((i * 11) % 9),
  e: 8 + i * 3,
}));

const weekdays = ['Lunes', 'Martes', 'Miércoles', 'Jueves', 'Viernes', 'Sábado', 'Domingo'].map((day, i) => ({
  day,
  orders: [212, 187, 176, 190, 164, 71, 0][i],
}));

const shipments = MONTHS.slice(0, 6).map((month, i) => ({
  month,
  sent: [120, 134, 150, 142, 170, 88][i],
  pending: [8, 12, 6, 19, 10, 41][i],
  rejected: [3, 2, 5, 4, 2, 6][i],
}));
const shipmentSeries = [
  { key: 'sent', label: 'Enviadas' },
  { key: 'pending', label: 'Pendientes' },
  { key: 'rejected', label: 'Rechazadas' },
];

const insurers = [
  { id: '1', label: 'Obra Social del Litoral', value: 4820000, detail: '612 órdenes' },
  { id: '2', label: 'Mutual Docente del Norte', value: 3150000, detail: '388 órdenes' },
  { id: '3', label: 'Particular', value: 2480000, detail: '290 órdenes' },
  { id: '4', label: 'Obra Social del Personal de la Construcción y Afines', value: 1210000, detail: '141 órdenes' },
  { id: '5', label: 'Caja Profesional', value: 640000, detail: '77 órdenes' },
  { id: '6', label: 'Sindicato del Transporte', value: 190000, detail: '21 órdenes' },
  { id: '7', label: 'Sin movimiento', value: 0, detail: '0 órdenes' },
];
const money = (value: number) => `$ ${new Intl.NumberFormat('es-AR').format(value)}`;
const shortMoney = (value: number) => `$ ${new Intl.NumberFormat('es-AR').format(value / 1_000_000)} M`;

const grid = 'grid gap-4 [grid-template-columns:repeat(auto-fit,minmax(min(100%,30rem),1fr))]';

export const OrdenesPorMes: Story = {
  render: () => (
    <LineChart
      title="Órdenes por mes"
      description="2026, sin las anuladas"
      data={monthly}
      x="month"
      xLabel="Mes"
      series={[{ key: 'orders', label: 'Órdenes' }]}
      partialLast="Mes en curso"
      actions={
        <Button variant="outline" tone="neutral" size="sm" startIcon={<DownloadIcon />}>
          Exportar
        </Button>
      }
      footnote="El mes en curso cuenta hasta hoy."
    />
  ),
};

export const EvolucionPorMedico: Story = {
  render: () => (
    <div className="space-y-4">
      <LineChart
        title="Evolución por médico"
        description="Órdenes derivadas, enero a agosto. La leyenda apaga y prende"
        data={evolution}
        x="month"
        series={doctors}
        height={320}
      />
      <LineChart
        title="Dos médicos"
        description="Con lugar, el nombre va al final de cada línea"
        data={evolution}
        x="month"
        series={[doctors[0], doctors[4]]}
      />
    </div>
  ),
};

export const PorDiaDeLaSemana: Story = {
  render: () => (
    <div className={grid}>
      <BarChart
        title="Por día de la semana"
        description="Órdenes del último mes"
        data={weekdays}
        x="day"
        xLabel="Día"
        series={[{ key: 'orders', label: 'Órdenes' }]}
      />
      <BarChart
        title="El día de más trabajo"
        description="El mismo dato, destacando el lunes"
        data={weekdays}
        x="day"
        series={[{ key: 'orders', label: 'Órdenes' }]}
        highlight={(row) => row.day === 'Lunes'}
      />
    </div>
  ),
};

export const PendientesContraEnviadas: Story = {
  render: () => (
    <div className={grid}>
      <BarChart title="Derivaciones: agrupadas" data={shipments} x="month" series={shipmentSeries} />
      <BarChart title="Derivaciones: apiladas" data={shipments} x="month" series={shipmentSeries} stacked />
      <BarChart
        title="Órdenes por obra social"
        description="Barras acostadas, para nombres largos"
        data={insurers.slice(0, 6).map((item) => ({ name: item.label, orders: Math.round(item.value / 7900) }))}
        x="name"
        series={[{ key: 'orders', label: 'Órdenes' }]}
        layout="horizontal"
      />
      <BarChart
        title="Diferencia contra el año pasado"
        description="Puede haber valores negativos"
        data={MONTHS.slice(0, 6).map((month, i) => ({ month, diff: [120, -80, 45, -150, 0, 210][i] }))}
        x="month"
        series={[{ key: 'diff', label: 'Diferencia' }]}
      />
    </div>
  ),
};

export const RankingDeObrasSociales: Story = {
  render: () => (
    <div className={grid}>
      <ChartCard
        title="Obras sociales que más facturan"
        description="Noviembre 2026"
        height="auto"
        table={{
          rows: insurers,
          columns: [
            { key: 'name', header: 'Obra social', cell: (row) => row.label },
            { key: 'value', header: 'Importe', numeric: true, cell: (row) => money(row.value) },
          ],
        }}
      >
        <BarList
          label="Obras sociales por importe"
          items={insurers}
          format={money}
          limit={5}
          onSelect={() => undefined}
        />
      </ChartCard>
      <ChartCard title="Importe por mes" description="Con importes, el eje se escribe corto">
        <BarList
          label="Importe por mes"
          color="teal"
          items={MONTHS.slice(0, 5).map((month, i) => ({
            id: month,
            label: month,
            value: [4.2, 3.9, 5.1, 4.8, 2.2][i] * 1_000_000,
          }))}
          format={shortMoney}
        />
      </ChartCard>
    </div>
  ),
};

export const VacioCargandoYError: Story = {
  render: () => (
    <div className={grid}>
      <LineChart
        title="Vacío"
        data={[]}
        x="month"
        series={[{ key: 'orders', label: 'Órdenes' }]}
        empty="No hay órdenes en el período"
      />
      <LineChart title="Cargando" data={[]} x="month" series={[{ key: 'orders', label: 'Órdenes' }]} loading />
      <BarChart
        title="Error"
        data={[]}
        x="day"
        series={[{ key: 'orders', label: 'Órdenes' }]}
        error="No se pudieron cargar las estadísticas."
        onRetry={() => undefined}
      />
      <LineChart
        title="Volviendo a pedir"
        data={monthly}
        x="month"
        series={[{ key: 'orders', label: 'Órdenes' }]}
        loading
      />
      <LineChart
        title="Todo en cero"
        data={monthly.map(({ month }) => ({ month, orders: 0 }))}
        x="month"
        series={[{ key: 'orders', label: 'Órdenes' }]}
      />
      <LineChart
        title="Un solo dato"
        data={monthly.slice(0, 1)}
        x="month"
        series={[{ key: 'orders', label: 'Órdenes' }]}
      />
    </div>
  ),
};

/** Aprieta «Ver como tabla» al aparecer, para que la historia se vea ya en la tabla. */
function AsTable({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const done = useRef(false);
  useEffect(() => {
    if (done.current) return;
    done.current = true;
    const buttons = Array.from(ref.current?.querySelectorAll('button') ?? []);
    // El botón lleva los dos textos en el mismo lugar: el que se ve es el primero.
    buttons.find((button) => button.textContent?.startsWith('Ver como tabla'))?.click();
  }, []);
  return <div ref={ref}>{children}</div>;
}

export const TablaALaVista: Story = {
  render: () => (
    <AsTable>
      <LineChart
        title="Evolución por médico"
        data={evolution}
        x="month"
        xLabel="Mes"
        series={doctors}
        partialLast="Mes en curso"
      />
    </AsTable>
  ),
};
