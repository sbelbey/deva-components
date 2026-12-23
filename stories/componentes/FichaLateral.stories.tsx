import type { Meta, StoryObj } from '@storybook/react-vite';
import { Badge, Button, DetailDrawer, DetailList, DetailSection, ErrorState } from '../../src/ui';

const meta = {
  title: 'Componentes/Ficha lateral',
  component: DetailDrawer,
  parameters: {
    layout: 'fullscreen',
    docs: {
      description: {
        component:
          '`DetailDrawer` es la ficha de 460 px a la derecha, con `DetailSection` y `DetailList` adentro. `temporary` es un panel modal; `persistent` deja la lista de atrás usable y se cierra con Escape sólo con el foco adentro. Reemplaza a `DetailDrawer`, `DetailHeader` y `DetailSection` de DEVA. Cuándo no usarla: para un formulario largo, mejor `Dialog` o `Sheet`.',
      },
    },
  },
  args: { open: true, title: 'ACOSTA MARÍA BELÉN', onClose: () => {} },
} satisfies Meta<typeof DetailDrawer>;
export default meta;
type Story = StoryObj<typeof meta>;

const body = (
  <>
    <DetailList
      items={[
        { label: 'DNI', value: '30.100.200' },
        { label: 'Nacimiento', value: '04/03/1988' },
        { label: 'Obra social', value: 'Obra social Norte' },
        { label: 'Afiliado' },
      ]}
    />
    <DetailList columns={1} items={[{ label: 'Dirección', value: 'Calle Inventada 123, piso 4' }]} />
    <DetailSection title="Internaciones">
      <p>Sin internaciones</p>
    </DetailSection>
  </>
);

export const Temporal: Story = {
  args: {
    subtitle: 'Ficha 1203',
    titleAdornment: <Badge tone="warn">Internado</Badge>,
    onNext: () => {},
    onPrevious: undefined,
    actions: (
      <Button variant="quiet" tone="action" size="sm">
        Historia clínica
      </Button>
    ),
    footer: <Button size="sm">Nueva orden</Button>,
    children: body,
  },
};

export const Cargando: Story = {
  args: { variant: 'persistent', loading: true, subtitle: 'Ficha 1203', onPrevious: () => {}, onNext: () => {} },
};

export const ConError: Story = {
  args: {
    variant: 'persistent',
    title: 'Paciente',
    children: <ErrorState size="sm" message="No se pudo cargar la ficha." onRetry={() => {}} />,
  },
};
