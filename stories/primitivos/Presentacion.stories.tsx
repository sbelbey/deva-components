import { useState } from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';
import {
  Badge,
  Button,
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  Skeleton,
  SkeletonGroup,
  SkeletonText,
} from '../../src/ui';
import type { BadgeTone } from '../../src/ui';

const meta = {
  title: 'Primitivos/Presentación',
  parameters: {
    layout: 'padded',
    docs: {
      description: {
        component:
          'Etiquetas (`Badge`, que también hace de Chip), tarjetas (`Card`) y esqueletos de carga (`Skeleton`). Son piezas de presentación: no guardan estado y sólo usan los tokens de deva-design, así que cambian solas con el modo claro/oscuro.',
      },
    },
  },
} satisfies Meta;
export default meta;
type Story = StoryObj<typeof meta>;

const TONES: BadgeTone[] = ['neutral', 'info', 'success', 'warn', 'danger'];

export const Etiquetas: Story = {
  parameters: {
    docs: {
      description: {
        story:
          'Cinco tonos y tres variantes (suave, sólida y con contorno). Con `dot` suma un puntito de estado y con `icon` un ícono decorativo.',
      },
    },
  },
  render: () => (
    <div className="space-y-4 pt-3">
      {(['soft', 'solid', 'outline'] as const).map((variant) => (
        <div key={variant} className="flex flex-wrap items-center gap-2">
          {TONES.map((tone) => (
            <Badge key={tone} tone={tone} variant={variant}>
              {tone}
            </Badge>
          ))}
        </div>
      ))}
      <div className="flex flex-wrap items-center gap-2">
        <Badge size="sm" tone="success" dot>
          Entregado
        </Badge>
        <Badge size="md" tone="warn" dot>
          Pendiente
        </Badge>
        <Badge tone="danger" variant="outline" dot>
          Rechazado
        </Badge>
      </div>
    </div>
  ),
};

export const ChipQuitable: Story = {
  name: 'Chip con botón quitar',
  parameters: {
    docs: {
      description: {
        story:
          'Con `onRemove` el Badge es un Chip: aparece un botón «quitar» que los lectores de pantalla leen con el nombre de `removeLabel`. Backspace y Delete no quitan; sí Enter o Espacio sobre el botón.',
      },
    },
  },
  render: () => {
    const [items, setItems] = useState(['Hemograma', 'Glucemia', 'Creatinina']);
    return (
      <div className="flex flex-wrap gap-2 pt-3">
        {items.map((name) => (
          <Badge
            key={name}
            tone="info"
            onRemove={() => setItems(items.filter((item) => item !== name))}
            removeLabel={`Quitar ${name}`}
          >
            {name}
          </Badge>
        ))}
        {items.length === 0 && <span className="text-sm text-deva-ink-soft">No queda ninguno.</span>}
      </div>
    );
  },
};

export const Tarjetas: Story = {
  parameters: {
    docs: {
      description: {
        story:
          'La tarjeta es estática por defecto. Con `onClick` es un botón (foco visible, Enter y Espacio). Para armarla por partes usá `padding="none"` con `CardHeader`, `CardContent` y `CardFooter`.',
      },
    },
  },
  render: () => {
    const [clicks, setClicks] = useState(0);
    return (
      <div className="grid max-w-3xl gap-4 pt-3 md:grid-cols-2">
        <Card padding="none">
          <CardHeader
            title="Resultados de hoy"
            description="Últimas 24 horas"
            action={<Button variant="quiet">Ver todo</Button>}
          />
          <CardContent>Hay 12 órdenes con resultados para validar.</CardContent>
          <CardFooter>
            <Button>Validar</Button>
          </CardFooter>
        </Card>
        <Card onClick={() => setClicks(clicks + 1)} aria-label="Tarjeta clickeable">
          <p className="font-semibold">Tarjeta clickeable</p>
          <p className="mt-1 text-sm text-deva-ink-soft">Tocala o usá Enter / Espacio. Veces: {clicks}</p>
        </Card>
      </div>
    );
  },
};

export const Esqueletos: Story = {
  parameters: {
    docs: {
      description: {
        story:
          'Lugar reservado mientras carga. Cada esqueleto es decorativo; `SkeletonGroup` anuncia «Cargando…» una sola vez a los lectores de pantalla. Pulsan, salvo que la persona pidió menos movimiento.',
      },
    },
  },
  render: () => (
    <SkeletonGroup label="Cargando paciente…" className="flex max-w-md items-start gap-4 pt-3">
      <Skeleton variant="circle" width={48} height={48} />
      <div className="flex-1 space-y-3">
        <Skeleton width="40%" />
        <SkeletonText lines={3} />
        <Skeleton variant="rect" height={64} />
      </div>
    </SkeletonGroup>
  ),
};
