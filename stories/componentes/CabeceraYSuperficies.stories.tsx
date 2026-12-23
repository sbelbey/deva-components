import type { Meta, StoryObj } from '@storybook/react-vite';
import { Alert, Badge, Button, ErrorState, PageHeader, Section, TextField } from '../../src/ui';

const meta = {
  title: 'Componentes/Cabecera y superficies',
  component: PageHeader,
  parameters: {
    layout: 'padded',
    docs: {
      description: {
        component:
          '`PageHeader` es la cabecera de las pantallas (`ListPage` la usa por dentro), `Section` la superficie de un formulario o bloque y `ErrorState` el «no se pudo cargar» con «Reintentar». Reemplazan a `PageHeader`, `ListSection` y `ListErrorState` de DEVA. El `ListNotice` de DEVA es `Alert variant="outline"` con título y acción.',
      },
    },
  },
  args: { title: 'Pacientes' },
} satisfies Meta<typeof PageHeader>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Cabeceras: Story = {
  render: () => (
    <div>
      <PageHeader
        title="Centro de Mando"
        subtitle="Órdenes del laboratorio"
        actions={
          <>
            <Button variant="outline">Imprimir listado</Button>
            <Button>Nueva orden</Button>
          </>
        }
      />
      <PageHeader
        title="Cargar resultados"
        size="sm"
        backLink={{ href: '#', label: 'Volver a Órdenes' }}
        titleAdornment={<Badge tone="danger">Urgente</Badge>}
        subtitle="Orden 245 · ACOSTA MARÍA BELÉN"
      />
      <Section title="Cargar resultados usa la cabecera chica">Lo que sigue va pegado.</Section>
    </div>
  ),
};

export const Superficies: Story = {
  render: () => (
    <div className="space-y-4">
      <Section
        title="Por número de protocolo"
        description="Enter imprime"
        actions={<Button size="sm">Imprimir</Button>}
      >
        <TextField label="Protocolo" size="sm" wrapperClassName="w-64" />
      </Section>
      <Section padding="sm">Sin título y con relleno chico.</Section>
      <Section title="Sin relleno" padding="none">
        <div className="border-t border-deva-line px-6 py-3 text-sm">Contenido de borde a borde.</div>
      </Section>
    </div>
  ),
};

export const ErrorYAvisos: Story = {
  render: () => (
    <div className="space-y-4">
      <ErrorState message="No se pudo cargar la lista de pacientes." onRetry={() => {}} />
      <ErrorState message="No se pudo cargar la lista de pacientes." onRetry={() => {}} retrying />
      <ErrorState message="No se pudo cargar la ficha." size="sm" />
      <Alert
        tone="warn"
        variant="outline"
        role="alert"
        title="No se puede imprimir"
        action={
          <Button size="sm" variant="outline" tone="warn">
            Ver la orden
          </Button>
        }
      >
        La orden 245 debe orden médica.
      </Alert>
    </div>
  ),
};
