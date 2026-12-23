import { useState } from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { Alert, Button } from '../../src/ui';

const meta = {
  title: 'Primitivos/Alert',
  component: Alert,
  args: { children: 'Usuario o contraseña incorrectos.' },
  decorators: [
    (Story) => (
      <div className="max-w-xl">
        <Story />
      </div>
    ),
  ],
  parameters: {
    docs: {
      description: {
        component:
          'Mensaje en bloque; reemplaza a `Alert` de MUI en DEVA. Tonos `info`, `ok`, `warn` y `error`; variantes `soft`, `outline` y `solid`; con título, botón de acción y cruz para cerrar. Los errores llevan `role="alert"`, así que un lector de pantalla los anuncia solo al aparecer.',
      },
    },
  },
} satisfies Meta<typeof Alert>;
export default meta;
type Story = StoryObj<typeof meta>;

const tones = [
  ['info', 'Hay una actualización disponible.'],
  ['ok', 'Se enviaron los resultados al paciente.'],
  ['warn', 'La obra social está suspendida.'],
  ['error', 'No se pudo guardar la orden.'],
] as const;

export const TonosYVariantes: Story = {
  render: () => (
    <div className="flex flex-col gap-2">
      {(['soft', 'outline', 'solid'] as const).map((variant) =>
        tones.map(([tone, text]) => (
          <Alert key={variant + tone} tone={tone} variant={variant}>
            {text}
          </Alert>
        )),
      )}
    </div>
  ),
};

const action = (label: string) => (
  <Button size="sm" variant="outline" tone="inherit">
    {label}
  </Button>
);

export const TituloAccionYCerrar: Story = {
  render: () => (
    <div className="flex flex-col gap-2">
      <Alert tone="info" title="Nueva versión">
        DEVA se actualiza al cerrarlo.
      </Alert>
      <Alert tone="warn" action={action('Revisar')}>
        Hay 3 órdenes sin validar.
      </Alert>
      <Alert tone="ok" onClose={() => {}}>
        Caja cerrada.
      </Alert>
      <Alert tone="error" variant="solid" title="Sin conexión" action={action('Reintentar')} onClose={() => {}}>
        Los cambios quedan guardados en esta computadora.
      </Alert>
      <Alert tone="info" icon={false} onClose={() => {}}>
        Sin ícono.
      </Alert>
    </div>
  ),
};

/** En angosto el botón baja debajo del texto. */
export const Angosto: Story = {
  render: () => (
    <div className="w-72">
      <Alert tone="warn" title="Cupo de mensajes" action={action('Ver consumo')} onClose={() => {}}>
        Quedan pocos mensajes de WhatsApp este mes.
      </Alert>
    </div>
  ),
};

export const TextoLargoConLista: Story = {
  render: () => (
    <Alert tone="warn" title="Faltan datos para facturar" onClose={() => {}}>
      <p>Estas órdenes no van a entrar en el lote hasta que completes lo que falta:</p>
      <ul className="mt-1 list-disc pl-5">
        <li>Orden 245: número de afiliado.</li>
        <li>Orden 251: médico solicitante y diagnóstico, que la obra social pide en todas las prácticas.</li>
        <li>Orden 260: autorización.</li>
      </ul>
    </Alert>
  ),
};

export const LicenciaVencida: Story = {
  render: () => (
    <Alert title="La licencia venció" variant="outline" action={action('Renovar')}>
      Podés consultar e imprimir, pero no cargar órdenes nuevas.
    </Alert>
  ),
};

export const NoSeSincronizo: Story = {
  render: () => {
    const [shown, setShown] = useState(true);
    return shown ? (
      <Alert
        title="No se pudo sincronizar"
        action={action('Reintentar')}
        onClose={() => setShown(false)}
        closeLabel="Descartar"
      >
        El último intento fue a las 10:42.
      </Alert>
    ) : (
      <Button onClick={() => setShown(true)}>Volver a mostrar</Button>
    );
  },
};
