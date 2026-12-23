import type { Meta, StoryObj } from '@storybook/react-vite';
import {
  CalendarIcon,
  CheckCircleIcon,
  ClockIcon,
  ErrorIcon,
  StatCard,
  StatGrid,
  Variation,
  WarnIcon,
} from '../../src/ui';

const meta = {
  title: 'Componentes/Indicadores',
  component: StatCard,
  parameters: {
    layout: 'padded',
    docs: {
      description: {
        component:
          '`StatCard` muestra un número con su nombre, `Variation` cuánto subió o bajó (con `invert` cuando subir es malo) y `StatGrid` las acomoda solas. Reemplazan a `StatCard`, `Variation` y las tarjetas de Caja de DEVA, y a `StatTile` de Nexus.',
      },
    },
  },
  args: { title: 'Órdenes', value: '1.240' },
} satisfies Meta<typeof StatCard>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Variantes: Story = {
  render: () => (
    <div className="space-y-4">
      <StatGrid minWidth={220}>
        <StatCard
          title="Con ícono"
          value="128"
          icon={<CheckCircleIcon />}
          tone="ok"
          hint="al 21/12"
          footnote="Sobre órdenes cargadas"
        />
        <StatCard title="Por vencer" value="6" icon={<ClockIcon />} tone="warn" />
        <StatCard title="Vencidas" value="2" icon={<ErrorIcon />} tone="danger" />
        <StatCard title="Sin asignar" value={0} icon={<WarnIcon />} tone="neutral" />
        <StatCard title="Turnos" value="14" icon={<CalendarIcon />} size="sm" onClick={() => undefined} />
        <StatCard title="Cargando" value="" hint="x" variations={[{ value: 1 }]} loading />
        <StatCard title="Con error" value="" error="No se pudo calcular" />
        <StatCard title="Sin dato" value={null} />
      </StatGrid>
      <div className="flex flex-wrap gap-5">
        <Variation value={12.5} />
        <Variation value={-3} />
        <Variation value={4} invert />
        <Variation value={-1.5} unit="pts" />
        <Variation value={0} />
        <Variation value={null} />
      </div>
    </div>
  ),
};

export const TendenciasDelMes: Story = {
  render: () => (
    <StatGrid label="Tendencias del mes" minWidth={220}>
      <StatCard
        title="Órdenes"
        value="1.240"
        variations={[
          { value: 12.5, label: 'vs. mes anterior' },
          { value: -4.2, label: 'vs. hace un año' },
        ]}
      />
      <StatCard title="Pacientes" value="987" variations={[{ value: 3.1, label: 'vs. mes anterior' }]} />
      <StatCard
        title="Órdenes anuladas"
        value="18"
        variations={[{ value: 20, label: 'vs. mes anterior', invert: true }]}
      />
      <StatCard
        title="Con obra social"
        value="78 %"
        variations={[{ value: -2, unit: 'pts', label: 'vs. mes anterior' }]}
        footnote="Sobre el total de órdenes"
      />
    </StatGrid>
  ),
};

export const CajaDelDia: Story = {
  render: () => (
    <StatGrid label="Caja del día">
      <StatCard title="Total del día" value="$ 482.350" size="sm" highlighted />
      <StatCard title="Efectivo" value="$ 210.000" size="sm" />
      <StatCard title="Transferencia" value="$ 152.350" size="sm" />
      <StatCard title="Mercado Pago" value="$ 120.000" size="sm" />
      <StatCard title="Egresos" value="$ 8.500" size="sm" />
    </StatGrid>
  ),
};
