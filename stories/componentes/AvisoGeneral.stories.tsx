import type { Meta, StoryObj } from '@storybook/react-vite';
import { Banner, Button } from '../../src/ui';

const meta = {
  title: 'Componentes/Aviso general',
  component: Banner,
  parameters: {
    layout: 'fullscreen',
    docs: {
      description: {
        component:
          '`Banner`: aviso de toda la aplicación, arriba (en la página), abajo o flotante. Queda por debajo de los diálogos. Para un mensaje dentro de una pantalla usá `Alert`; para algo pasajero, los avisos (`useToast`). Reemplaza a `LicenseExpiredBanner`, `ServerVersionBanner` y `UpdateDownloadBar` de DEVA.',
      },
      story: { inline: false, height: '240px' },
    },
  },
  args: { children: 'Aviso' },
} satisfies Meta<typeof Banner>;
export default meta;
type Story = StoryObj<typeof meta>;

const nada = () => undefined;
const boton = (label: string) => (
  <Button size="sm" variant="quiet" tone="inherit" onClick={nada}>
    {label}
  </Button>
);

export const EnLaPagina: Story = {
  render: () => (
    <div className="space-y-3">
      <Banner tone="warn">El servidor tiene la versión 1.4.2 y esta terminal la 1.4.3. Actualizá el servidor.</Banner>
      <Banner tone="error" title="Sin conexión" actions={boton('Reintentar')}>
        No se pudo hablar con el servidor.
      </Banner>
      <Banner tone="info" onClose={nada}>
        Hay un comunicado nuevo del Colegio.
      </Banner>
      <Banner tone="ok" progress={{ value: 70, label: 'Sincronización' }}>
        Sincronizando órdenes
      </Banner>
    </div>
  ),
};

export const LicenciaVencida: Story = {
  render: () => (
    <div className="h-64">
      <Banner placement="floating" tone="error" actions={boton('Ingresar nuevo código')}>
        Licencia vencida el 1 de diciembre de 2026: sólo se pueden hacer consultas e impresiones. Contactá a soporte
        para renovarla.
      </Banner>
    </div>
  ),
};

export const DescargaDeActualizacion: Story = {
  render: () => (
    <div className="h-64">
      <Banner
        placement="bottom"
        progress={{ value: 45, label: 'Descarga de la versión 1.4.3' }}
        actions={boton('Descargar más tarde')}
      >
        Descargando la versión 1.4.3: 45 %
      </Banner>
    </div>
  ),
};

export const DescargaPausada: Story = {
  render: () => (
    <div className="h-64">
      <Banner placement="bottom" actions={boton('Descargar ahora')} onClose={nada} closeLabel="Ocultar">
        La descarga de la versión 1.4.3 quedó en pausa.
      </Banner>
    </div>
  ),
};
