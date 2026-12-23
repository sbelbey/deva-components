import '@testing-library/jest-dom/vitest';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import { useEffect } from 'react';
import { Button, ConfirmDialog, LoginForm, buttonClasses } from '../src/ui';

afterEach(cleanup);

const button = () => screen.getByRole('button');
const classes = (value: string) => value.split(/\s+/);

describe('Button: variantes y tonos', () => {
  it.each([
    ['solid', 'action', ['bg-deva-action', 'text-deva-on-action', 'not-disabled:hover:brightness-110']],
    ['solid', 'neutral', ['bg-deva-ink-soft', 'text-deva-surface', 'not-disabled:hover:brightness-110']],
    ['solid', 'danger', ['bg-deva-danger', 'text-deva-surface', 'not-disabled:hover:brightness-110']],
    ['solid', 'warn', ['bg-deva-warn', 'text-deva-surface', 'not-disabled:hover:brightness-110']],
    ['solid', 'inherit', ['bg-deva-ink-soft', 'text-deva-surface', 'not-disabled:hover:brightness-110']],
    [
      'outline',
      'action',
      ['border', 'border-deva-action/50', 'text-deva-action', 'not-disabled:hover:bg-deva-action/10'],
    ],
    ['outline', 'neutral', ['border', 'border-deva-ink-soft/50', 'text-deva-ink', 'not-disabled:hover:bg-deva-surface-2']],
    [
      'outline',
      'danger',
      ['border', 'border-deva-danger/50', 'text-deva-danger', 'not-disabled:hover:bg-deva-danger-bg'],
    ],
    ['outline', 'warn', ['border', 'border-deva-warn/50', 'text-deva-warn', 'not-disabled:hover:bg-deva-warn-bg']],
    ['outline', 'inherit', ['border', 'border-current/40', 'not-disabled:hover:bg-current/10']],
    ['quiet', 'action', ['text-deva-action', 'not-disabled:hover:bg-deva-action/10']],
    [
      'quiet',
      'neutral',
      ['text-deva-ink-soft', 'not-disabled:hover:bg-deva-surface-2', 'not-disabled:hover:text-deva-ink'],
    ],
    ['quiet', 'danger', ['text-deva-danger', 'not-disabled:hover:bg-deva-danger-bg']],
    ['quiet', 'warn', ['text-deva-warn', 'not-disabled:hover:bg-deva-warn-bg']],
    ['quiet', 'inherit', ['not-disabled:hover:bg-current/10']],
  ] as const)('%s + %s', (variant, tone, expected) => {
    render(
      <Button variant={variant} tone={tone}>
        x
      </Button>,
    );
    expect(button()).toHaveClass(...expected);
  });

  it('inherit no pone color de texto propio en outline ni quiet', () => {
    for (const variant of ['outline', 'quiet'] as const) {
      const colors = classes(buttonClasses({ variant, tone: 'inherit' })).filter((c) => /^text-deva-/.test(c));
      expect(colors).toEqual([]);
    }
  });

  it.each([
    ['solid', 'action'],
    ['outline', 'action'],
    ['quiet', 'neutral'],
  ] as const)('el tono por defecto de %s es %s', (variant, tone) => {
    expect(buttonClasses({ variant })).toBe(buttonClasses({ variant, tone }));
    expect(buttonClasses({ variant, tone: 'default' })).toBe(buttonClasses({ variant, tone }));
  });

  it('sin nada es solid de acción y mediano', () => {
    expect(buttonClasses()).toBe(buttonClasses({ variant: 'solid', tone: 'action', size: 'md' }));
    render(<Button>x</Button>);
    expect(button()).toHaveClass('bg-deva-action', 'h-11');
  });

  it('el foco es de marca, y del color del texto cuando hereda (sobre la barra azul)', () => {
    expect(classes(buttonClasses())).toContain('focus-visible:outline-deva-brand');
    const inherit = classes(buttonClasses({ variant: 'quiet', tone: 'inherit' }));
    expect(inherit).toContain('focus-visible:outline-current');
    expect(inherit).not.toContain('focus-visible:outline-deva-brand');
  });
});

describe('Button: tamaños', () => {
  it.each([
    ['sm', ['h-9', 'px-3', 'text-sm']],
    ['md', ['h-11', 'px-4', 'text-base']],
    ['lg', ['h-12', 'px-5', 'text-base']],
  ] as const)('%s', (size, expected) => {
    render(<Button size={size}>x</Button>);
    expect(button()).toHaveClass(...expected);
  });

  it('semibold en todos salvo solid lg, que es el del login', () => {
    for (const variant of ['solid', 'outline', 'quiet'] as const) {
      for (const size of ['sm', 'md', 'lg'] as const) {
        const list = classes(buttonClasses({ variant, size }));
        const bold = variant === 'solid' && size === 'lg';
        expect(list.includes('font-bold')).toBe(bold);
        expect(list.includes('font-semibold')).toBe(!bold);
      }
    }
  });

  it('al apretar se achica, salvo que se pida menos movimiento', () => {
    expect(classes(buttonClasses())).toEqual(
      expect.arrayContaining([
        'not-disabled:active:scale-[0.97]',
        'motion-reduce:not-disabled:active:scale-100',
        'transition-[background-color,color,filter,scale]',
        'duration-150',
      ]),
    );
  });

  it('el login usa el grande y la confirmación el mediano', () => {
    render(<LoginForm onSubmit={() => {}} />);
    expect(screen.getByRole('button', { name: 'Iniciar sesión' })).toHaveClass('h-12', 'font-bold', 'w-full');
    cleanup();
    render(<ConfirmDialog open title="¿Borrar?" confirmLabel="Borrar" onClose={() => {}} onConfirm={() => {}} />);
    expect(screen.getByRole('button', { name: 'Borrar' })).toHaveClass('h-11', 'bg-deva-danger');
    expect(screen.getByRole('button', { name: 'Volver' })).toHaveClass('h-11', 'text-deva-ink-soft');
  });
});

describe('Button: íconos', () => {
  const icon = (name: string) => <svg data-testid={name} />;

  it('van antes y después del texto, decorativos y sin achicarse', () => {
    render(
      <Button startIcon={icon('inicio')} endIcon={icon('fin')}>
        Guardar
      </Button>,
    );
    const start = screen.getByTestId('inicio').parentElement!;
    const end = screen.getByTestId('fin').parentElement!;
    for (const wrapper of [start, end]) {
      expect(wrapper).toHaveAttribute('aria-hidden', 'true');
      expect(wrapper).toHaveClass('shrink-0', '[&>svg]:size-5');
    }
    const content = start.parentElement!;
    expect(content).toHaveClass('gap-2');
    expect(content.firstChild).toBe(start);
    expect(content.lastChild).toBe(end);
    expect(content.textContent).toBe('Guardar');
  });

  it('en sm miden 16 px', () => {
    render(
      <Button size="sm" startIcon={icon('inicio')}>
        x
      </Button>,
    );
    expect(screen.getByTestId('inicio').parentElement).toHaveClass('[&>svg]:size-4');
    expect(screen.getByTestId('inicio').parentElement).not.toHaveClass('[&>svg]:size-5');
  });

  it('sin íconos no deja huecos', () => {
    render(<Button>Guardar</Button>);
    expect(button().querySelector('[aria-hidden]')).toBeNull();
  });
});

describe('Button: cargando', () => {
  it('deja el contenido en su lugar, invisible, y centra el spinner encima', () => {
    render(
      <Button loading loadingLabel="Guardando">
        Guardar
      </Button>,
    );
    const content = screen.getByText('Guardar');
    expect(content).toHaveClass('invisible');
    expect(content).toHaveAttribute('aria-hidden', 'true');
    const overlay = screen.getByRole('img', { name: 'Guardando' }).parentElement!;
    expect(overlay).toHaveClass('absolute', 'inset-0', 'items-center', 'justify-center');
    expect(overlay.parentElement).toHaveClass('relative');
    expect(button()).toHaveAccessibleName('Guardando');
    expect(button()).toBeDisabled();
    expect(button()).toHaveAttribute('aria-busy', 'true');
  });

  it('sin cargar el contenido se ve y no hay spinner; el contenido no se vuelve a montar', () => {
    const mounted = vi.fn();
    function Child() {
      useEffect(mounted, []);
      return <>Guardar</>;
    }
    const view = (loading: boolean) => (
      <Button loading={loading}>
        <Child />
      </Button>
    );
    const { rerender } = render(view(false));
    expect(screen.getByText('Guardar')).not.toHaveClass('invisible');
    expect(screen.getByText('Guardar')).not.toHaveAttribute('aria-hidden');
    expect(screen.queryByRole('img')).toBeNull();
    expect(button()).toHaveAccessibleName('Guardar');
    rerender(view(true));
    expect(button()).toHaveAccessibleName('Cargando');
    rerender(view(false));
    expect(mounted).toHaveBeenCalledTimes(1);
  });

  it('deshabilitado sin cargar no está ocupado', () => {
    render(<Button disabled>x</Button>);
    expect(button()).toBeDisabled();
    expect(button()).not.toHaveAttribute('aria-busy');
  });
});

describe('Button: deshabilitado o cargando no reacciona', () => {
  // Las reacciones al mouse y al apretar tienen que excluir al deshabilitado (`not-disabled:` sirve también en links).
  const reactions = (list: string) => classes(list).filter((c) => /(hover|active):/.test(c));

  it.each(['solid', 'outline', 'quiet'] as const)('%s en todos los tonos', (variant) => {
    for (const tone of ['action', 'neutral', 'danger', 'warn', 'inherit'] as const) {
      const found = reactions(buttonClasses({ variant, tone }));
      expect(found.length).toBeGreaterThan(2);
      expect(found.filter((c) => !c.includes('not-disabled:'))).toEqual([]);
    }
  });

  it('se ve apagado y es type="button" por defecto', () => {
    render(<Button disabled>x</Button>);
    expect(button()).toHaveClass('disabled:opacity-60');
    expect(button()).toHaveAttribute('type', 'button');
  });
});

describe('buttonClasses', () => {
  it('son exactamente las del botón', () => {
    render(
      <Button variant="outline" tone="danger" size="sm" fullWidth className="mt-4">
        x
      </Button>,
    );
    expect(button().className).toBe(
      buttonClasses({ variant: 'outline', tone: 'danger', size: 'sm', fullWidth: true, className: 'mt-4' }),
    );
  });

  it('sirve para un link: alinea ícono y texto con separación', () => {
    render(
      <a href="/ordenes" className={buttonClasses({ variant: 'outline' })}>
        Órdenes
      </a>,
    );
    expect(screen.getByRole('link')).toHaveClass('inline-flex', 'items-center', 'justify-center', 'gap-2');
  });

  it('className va al final y fullWidth ocupa el ancho', () => {
    expect(buttonClasses({ className: 'mt-4' }).endsWith(' mt-4')).toBe(true);
    expect(classes(buttonClasses({ fullWidth: true }))).toContain('w-full');
    expect(classes(buttonClasses())).not.toContain('w-full');
  });

  it('el botón no frena el clic', () => {
    const onRow = vi.fn();
    render(
      <div onClick={onRow}>
        <Button>x</Button>
      </div>,
    );
    fireEvent.click(button());
    expect(onRow).toHaveBeenCalledTimes(1);
  });
});
