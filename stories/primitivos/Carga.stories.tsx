import { useState } from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';
import logoWhite from 'deva-design/assets/deva-logo-white.png';
import logoBlue from 'deva-design/assets/deva-logo.png';
import { Button, DevaLoader, LoadingOverlay, ProgressBar } from '../../src/ui';

const logos = { blue: logoBlue, white: logoWhite };

const meta = {
  title: 'Primitivos/Carga',
  component: DevaLoader,
  parameters: {
    docs: {
      description: {
        component:
          '`DevaLoader` es el indicador de carga de DEVA (reemplaza a `CircularProgress`): hasta 24 px, tres puntos; más grande, el logo con los puntos debajo. Los logos los pasa la app una vez, desde su envoltorio. `LoadingOverlay` lo pone sobre una parte de la pantalla (el contenido queda atenuado y no se puede tocar) o, con `fullScreen`, sobre toda la ventana.',
      },
    },
  },
} satisfies Meta<typeof DevaLoader>;
export default meta;
type Story = StoryObj<typeof meta>;

export const TamanosYTonos: Story = {
  render: () => (
    <div className="flex flex-col items-start gap-8">
      <div className="flex items-center gap-10">
        <DevaLoader size={64} logos={logos} />
        <DevaLoader logos={logos} />
        <DevaLoader size={28} logos={logos} />
        <DevaLoader />
      </div>
      <div className="flex items-center gap-6">
        {(['action', 'ok', 'warn', 'danger'] as const).map((tone) => (
          <DevaLoader key={tone} size={24} tone={tone} />
        ))}
        <DevaLoader size={16} />
      </div>
      <div className="flex gap-3">
        <Button disabled startIcon={<DevaLoader size={16} tone="inherit" />}>
          Guardando
        </Button>
        <Button variant="outline" disabled startIcon={<DevaLoader size={16} tone="inherit" />}>
          Sincronizando
        </Button>
      </div>
    </div>
  ),
};

const table = (
  <table className="w-full rounded-deva bg-deva-surface text-left text-sm text-deva-ink">
    <tbody>
      {['245 · Ana Gómez', '246 · Pedro Sosa', '247 · Julia Ríos', '248 · Ramiro Paz', '249 · Lucía Ñandú'].map(
        (row) => (
          <tr key={row} className="border-b border-deva-line">
            <td className="px-4 py-3">{row}</td>
            <td className="px-4 py-3 text-right">
              <Button size="sm" variant="outline">
                Ver
              </Button>
            </td>
          </tr>
        ),
      )}
    </tbody>
  </table>
);

export const SobreUnaTabla: Story = {
  render: () => (
    <LoadingOverlay active delay={0} label="Cargando órdenes" logos={logos} className="max-w-xl">
      {table}
    </LoadingOverlay>
  ),
};

/** Para probarlo: mientras recarga no se puede tocar la tabla, y el foco vuelve a donde estaba. */
export const Recargar: Story = {
  render: function Render() {
    const [loading, setLoading] = useState(false);
    const reload = () => {
      setLoading(true);
      setTimeout(() => setLoading(false), 1500);
    };
    return (
      <LoadingOverlay active={loading} label="Cargando órdenes" logos={logos} className="max-w-xl">
        <div className="mb-2 flex justify-end">
          <Button size="sm" onClick={reload}>
            Recargar
          </Button>
        </div>
        {table}
      </LoadingOverlay>
    );
  },
};

/** La primera sincronización de DEVA. */
export const PantallaCompleta: Story = {
  parameters: { layout: 'fullscreen' },
  render: () => (
    <div className="h-screen p-4">
      {table}
      <LoadingOverlay active delay={0} fullScreen label="Preparando DEVA" logos={logos}>
        <h2 className="text-lg font-semibold">Preparando DEVA por primera vez</h2>
        <p className="text-deva-ink-soft">Estamos trayendo información desde Nucleus. Aguardá un momento.</p>
        <ProgressBar
          label="Colecciones traídas"
          value={7}
          max={18}
          valueText="7/18 colecciones"
          size="md"
          className="w-full"
        />
      </LoadingOverlay>
    </div>
  ),
};
