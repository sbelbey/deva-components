import type { Meta, StoryObj } from '@storybook/react-vite';
import { Button, DownloadIcon, PlusIcon, PrintIcon, TrashIcon, ChevronRightIcon, buttonClasses } from '../../src/ui';

const meta = {
  title: 'Primitivos/Button',
  component: Button,
  args: { children: 'Guardar' },
  parameters: {
    docs: {
      description: {
        component:
          'Botón de la familia DEVA; reemplaza a `Button` de MUI en DEVA. `solid` es la acción principal (`contained`), `outline` la de borde (`outlined`) y `quiet` la de texto. Tonos: `action`, `neutral`, `danger`, `warn` e `inherit` (sobre un fondo de color). Con `loading` muestra el spinner sin cambiar de ancho. Por defecto es `type="button"`: para enviar un formulario hay que pedir `type="submit"`. Para un link del router está `buttonClasses()`.',
      },
    },
  },
} satisfies Meta<typeof Button>;
export default meta;
type Story = StoryObj<typeof meta>;

const variants = ['solid', 'outline', 'quiet'] as const;
const tones = ['action', 'neutral', 'danger', 'warn', 'inherit'] as const;

export const VariantesYTonos: Story = {
  render: () => (
    <div className="grid w-fit grid-cols-[repeat(6,auto)] items-center gap-3 text-sm">
      <span />
      {tones.map((tone) => (
        <span key={tone} className="text-deva-ink-soft">
          {tone}
        </span>
      ))}
      {variants.map((variant) => [
        <span key={variant} className="text-deva-ink-soft">
          {variant}
        </span>,
        ...tones.map((tone) => (
          <Button key={variant + tone} variant={variant} tone={tone}>
            Guardar
          </Button>
        )),
      ])}
    </div>
  ),
};

export const Tamanos: Story = {
  render: () => (
    <div className="flex flex-wrap items-center gap-3">
      <Button size="sm">Chico (36)</Button>
      <Button>Mediano (44)</Button>
      <Button size="lg">Grande (48)</Button>
      <Button size="sm" variant="outline">
        Chico
      </Button>
      <Button size="lg" variant="outline">
        Grande
      </Button>
    </div>
  ),
};

export const ConIconos: Story = {
  render: () => (
    <div className="flex flex-col items-start gap-3">
      <div className="flex flex-wrap items-center gap-3">
        <Button startIcon={<PlusIcon />}>Nueva orden</Button>
        <Button variant="outline" startIcon={<PrintIcon />}>
          Imprimir
        </Button>
        <Button variant="quiet" endIcon={<ChevronRightIcon />}>
          Siguiente
        </Button>
        <Button size="sm" tone="danger" variant="outline" startIcon={<TrashIcon />}>
          Eliminar
        </Button>
      </div>
      <div className="w-64">
        <Button fullWidth startIcon={<DownloadIcon />}>
          Descargar resultados
        </Button>
      </div>
    </div>
  ),
};

/** El de la derecha está cargando: mide lo mismo que el de la izquierda. */
export const Cargando: Story = {
  render: () => (
    <div className="flex flex-col items-start gap-3">
      {(['solid', 'outline', 'quiet'] as const).map((variant) => (
        <div key={variant} className="flex gap-3">
          <Button variant={variant} startIcon={<PrintIcon />}>
            Imprimir informe
          </Button>
          <Button variant={variant} startIcon={<PrintIcon />} loading loadingLabel="Imprimiendo">
            Imprimir informe
          </Button>
        </div>
      ))}
    </div>
  ),
};

export const Deshabilitado: Story = {
  render: () => (
    <div className="flex gap-3">
      <Button disabled>Guardar</Button>
      <Button variant="outline" disabled>
        Guardar
      </Button>
      <Button variant="quiet" disabled>
        Guardar
      </Button>
    </div>
  ),
};

/** Ocupa todo el ancho del contenedor, como en los formularios de ingreso. */
export const AnchoCompleto: Story = {
  render: () => (
    <div className="flex max-w-sm flex-col gap-3">
      <Button size="lg" fullWidth>
        Iniciar sesión
      </Button>
      <Button variant="outline" fullWidth>
        Volver
      </Button>
    </div>
  ),
};

/** Las mismas clases en un link: en cada app va en el `NavLink` de su router. */
export const Link: Story = {
  render: () => (
    <div className="flex flex-wrap gap-3">
      <a href="#ordenes" className={buttonClasses({ variant: 'outline' })}>
        Ver órdenes
      </a>
      <a href="#nueva" className={buttonClasses()}>
        <PlusIcon />
        Nueva orden
      </a>
    </div>
  ),
};

/** `tone="inherit"` toma el color del texto: sobre la barra azul. */
export const SobreLaBarra: Story = {
  render: () => (
    <div className="flex flex-wrap items-center gap-3 rounded-deva bg-deva-bar p-3 text-deva-on-bar">
      <Button variant="quiet" tone="inherit">
        Órdenes
      </Button>
      <Button variant="outline" tone="inherit" startIcon={<PlusIcon />}>
        Nueva orden
      </Button>
      <Button variant="quiet" tone="inherit" disabled>
        Caja
      </Button>
    </div>
  ),
};
