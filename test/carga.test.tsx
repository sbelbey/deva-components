import '@testing-library/jest-dom/vitest';
import { act, cleanup, fireEvent, render, screen } from '@testing-library/react';
import { createRef } from 'react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { DevaLoader, Dialog, LoadingOverlay } from '../src/ui';

const logos = { blue: 'azul.png', white: 'blanco.png' };
const animate = vi.fn((_frames: Keyframe[], _options: KeyframeAnimationOptions) => ({ cancel: vi.fn() }));

beforeEach(() => {
  animate.mockClear();
  Element.prototype.animate = animate as unknown as Element['animate'];
});
afterEach(() => {
  cleanup();
  vi.useRealTimers();
  delete (Element.prototype as { animate?: unknown }).animate;
});

const loader = (name = 'Cargando') => screen.getByRole('progressbar', { name });
const dots = (root: Element = loader()) => Array.from(root.querySelectorAll<HTMLElement>('[data-dot]'));
const px = (node: HTMLElement) => [node.style.width, node.style.height];

describe('DevaLoader: variantes y medidas', () => {
  it('sin nada y sin logos: puntos, nombre «Cargando»', () => {
    render(<DevaLoader />);
    expect(loader()).toHaveAttribute('data-variant', 'dots');
    expect(dots()).toHaveLength(3);
    expect(px(loader())).toEqual(['40px', '40px']);
    expect(px(dots()[0])).toEqual(['7px', '7px']);
    expect(dots()[0].parentElement!.style.gap).toBe('5px');
  });

  it.each([
    [16, '4px', '2px'],
    [24, '6px', '3px'],
    [10, '3px', '2px'],
    [8, '3px', '2px'],
    [18, '5px', '3px'],
  ])('%i px: puntos de %s con huecos de %s, del tamaño del círculo que reemplazan', (size, dot, gap) => {
    render(<DevaLoader size={size} logos={logos} />);
    expect(loader()).toHaveAttribute('data-variant', 'dots');
    expect(loader().querySelector('img')).toBeNull();
    expect(px(loader())).toEqual([`${size}px`, `${size}px`]);
    expect(px(dots()[0])).toEqual([dot, dot]);
    expect(dots()[0].parentElement!.style.gap).toBe(gap);
  });

  it('25 px ya lleva logo si lo hay; con los mínimos de puntos y huecos', () => {
    render(<DevaLoader size={25} logos={logos} />);
    expect(loader()).toHaveAttribute('data-variant', 'logo');
    expect(px(dots()[0])).toEqual(['5px', '5px']);
    expect(dots()[0].parentElement!.style.gap).toBe('4px');
  });

  it('con logo: el triple de ancho y los puntos debajo, separados un tercio', () => {
    render(<DevaLoader size={48} logos={logos} />);
    const [blue, white] = Array.from(loader().querySelectorAll('img'));
    expect(blue.parentElement!.style.width).toBe('144px');
    expect(loader().style.gap).toBe('16px');
    expect(loader()).toHaveClass('flex-col');
    expect(px(dots()[0])).toEqual(['8px', '8px']);
    expect(dots()[0].parentElement!.style.gap).toBe('6px');
    expect(blue).toHaveAttribute('src', 'azul.png');
    expect(white).toHaveAttribute('src', 'blanco.png');
    for (const img of [blue, white]) {
      expect(img).toHaveAttribute('alt', '');
      expect(img).toHaveAttribute('draggable', 'false');
    }
    // Claro u oscuro sólo por CSS.
    expect(blue).toHaveClass('block', '[[data-theme=dark]_&]:hidden');
    expect(white).toHaveClass('hidden', '[[data-theme=dark]_&]:block');
  });

  it('label, className, atributos y referencia', () => {
    const ref = createRef<HTMLSpanElement>();
    const { rerender } = render(<DevaLoader ref={ref} label="Guardando" className="mt-2" data-testid="l" />);
    expect(loader('Guardando')).toHaveClass('mt-2');
    expect(ref.current).toBe(screen.getByTestId('l'));
    rerender(<DevaLoader ref={ref} label="Guardando" className="mt-2" logos={logos} />);
    expect(loader('Guardando')).toHaveClass('mt-2');
    expect(ref.current).toBe(loader('Guardando'));
  });

  it.each([
    [undefined, 'bg-deva-action'],
    ['ok', 'bg-deva-ok'],
    ['warn', 'bg-deva-warn'],
    ['danger', 'bg-deva-danger'],
    ['inherit', 'bg-current'],
  ] as const)('tono %s', (tone, cls) => {
    render(<DevaLoader tone={tone} />);
    for (const dot of dots()) expect(dot).toHaveClass(cls);
  });
});

describe('DevaLoader: movimiento', () => {
  it('los puntos laten 1,4 s desfasados 0,2 s, como en DEVA', () => {
    render(<DevaLoader size={16} />);
    expect(animate).toHaveBeenCalledTimes(3);
    expect(animate.mock.calls.map(([, o]) => [o.duration, o.delay])).toEqual([
      [1400, 0],
      [1400, 200],
      [1400, 400],
    ]);
    expect(animate.mock.calls[0][0]).toEqual([
      { opacity: 0.3, offset: 0, easing: 'ease-out' },
      { opacity: 1, offset: 0.35, easing: 'ease-out' },
      { opacity: 0.3, offset: 0.7, easing: 'ease-out' },
      { opacity: 0.3, offset: 1 },
    ]);
    // Quietos (antes de arrancar y con menos movimiento pedido).
    expect(dots()[0]).toHaveClass('opacity-30', 'motion-reduce:opacity-65');
  });

  it('el logo respira entre 0,75 y 1 en 2,8 s', () => {
    render(<DevaLoader logos={logos} />);
    const logo = animate.mock.calls.find(([, o]) => o.duration === 2800)!;
    expect(logo[0].map((f) => f.opacity)).toEqual([0.75, 1, 0.75]);
    expect(animate).toHaveBeenCalledTimes(4);
  });
});

const wait = (ms: number) => act(() => vi.advanceTimersByTime(ms));

function Table({ active, ...props }: { active: boolean; delay?: number; className?: string }) {
  return (
    <>
      <button type="button">Afuera</button>
      <LoadingOverlay active={active} label="Cargando órdenes" data-testid="box" {...props}>
        <button type="button">Fila 1</button>
      </LoadingOverlay>
    </>
  );
}
const row = () => screen.getByRole('button', { name: 'Fila 1' });
const content = () => row().parentElement!;
const overlayLoader = () => screen.queryByRole('progressbar', { name: 'Cargando órdenes' });

describe('LoadingOverlay sobre el contenido', () => {
  beforeEach(() => void vi.useFakeTimers());

  it('sin cargar no agrega nada', () => {
    render(<Table active={false} />);
    wait(1000);
    expect(overlayLoader()).toBeNull();
    expect(screen.getByTestId('box')).not.toHaveAttribute('aria-busy');
    expect(content()).not.toHaveAttribute('inert');
  });

  it('bloquea desde el principio y el loader aparece a los 150 ms sobre el contenido atenuado', () => {
    render(<Table active />);
    expect(screen.getByTestId('box')).toHaveAttribute('aria-busy', 'true');
    expect(content()).toHaveAttribute('inert');
    expect(content()).not.toHaveClass('opacity-50');
    wait(149);
    expect(overlayLoader()).toBeNull();
    wait(1);
    expect(overlayLoader()).not.toBeNull();
    expect(overlayLoader()!.closest('[inert]')).toBeNull();
    expect(content()).toHaveClass('opacity-50');
    expect(row()).toBeInTheDocument();
  });

  it('delay cambia la espera; con 0 aparece enseguida', () => {
    const { rerender } = render(<Table active delay={400} />);
    wait(399);
    expect(overlayLoader()).toBeNull();
    wait(1);
    expect(overlayLoader()).not.toBeNull();
    rerender(<Table active={false} delay={0} />);
    rerender(<Table active delay={0} />);
    expect(overlayLoader()).not.toBeNull();
  });

  it('sin cargar no muestra nada aunque delay sea 0', () => {
    render(<Table active={false} delay={0} />);
    expect(overlayLoader()).toBeNull();
    expect(content()).not.toHaveClass('opacity-50');
  });

  it('una carga corta no llega a mostrarlo, y la siguiente vuelve a esperar', () => {
    const { rerender } = render(<Table active />);
    wait(100);
    rerender(<Table active={false} />);
    wait(100);
    expect(overlayLoader()).toBeNull();
    rerender(<Table active />);
    wait(149);
    expect(overlayLoader()).toBeNull();
    wait(1);
    rerender(<Table active={false} />);
    expect(overlayLoader()).toBeNull();
    expect(content()).not.toHaveClass('opacity-50');
    expect(content()).not.toHaveAttribute('inert');
    expect(screen.getByTestId('box')).not.toHaveAttribute('aria-busy');
    rerender(<Table active />);
    expect(overlayLoader()).toBeNull();
  });

  it('pasa logos y suma className', () => {
    render(
      <LoadingOverlay active delay={0} logos={logos} className="mt-4" data-testid="box">
        x
      </LoadingOverlay>,
    );
    expect(loader()).toHaveAttribute('data-variant', 'logo');
    expect(screen.getByTestId('box')).toHaveClass('mt-4', 'relative');
  });

  it('el foco vuelve al mismo elemento al terminar', () => {
    const { rerender } = render(<Table active={false} />);
    act(() => row().focus());
    rerender(<Table active />);
    // El navegador le saca el foco a lo inerte.
    act(() => row().blur());
    rerender(<Table active={false} />);
    expect(row()).toHaveFocus();
  });

  it('si la persona se fue a otro lado no le saca el foco', () => {
    const { rerender } = render(<Table active={false} />);
    act(() => row().focus());
    rerender(<Table active />);
    const outside = screen.getByRole('button', { name: 'Afuera' });
    act(() => outside.focus());
    const onBlur = vi.fn();
    outside.addEventListener('blur', onBlur);
    rerender(<Table active={false} />);
    expect(outside).toHaveFocus();
    // Ni siquiera un instante: un campo que valida al salir lo notaría.
    expect(onBlur).not.toHaveBeenCalled();
  });

  it('si el foco no estaba adentro no lo mueve', () => {
    const { rerender } = render(<Table active={false} />);
    const outside = screen.getByRole('button', { name: 'Afuera' });
    act(() => outside.focus());
    rerender(<Table active />);
    act(() => outside.blur());
    rerender(<Table active={false} />);
    expect(document.body).toHaveFocus();
  });
});

describe('LoadingOverlay a pantalla completa', () => {
  beforeEach(() => void vi.useFakeTimers());

  function Sync({ active, onClose = () => {} }: { active: boolean; onClose?: () => void }) {
    return (
      <>
        <button type="button">Sincronizar</button>
        <LoadingOverlay active={active} fullScreen label="Sincronizando" className="max-w-lg">
          <p>3/10 colecciones</p>
        </LoadingOverlay>
      </>
    );
  }
  const panel = () => screen.getByRole('dialog', { name: 'Sincronizando' });
  const trigger = () => screen.getByRole('button', { name: 'Sincronizar' });

  it('sin cargar no hay nada', () => {
    render(<Sync active={false} />);
    expect(screen.queryByRole('dialog')).toBeNull();
    expect(screen.queryByText('3/10 colecciones')).toBeNull();
  });

  it('tapa todo desde el principio y se ve a los 150 ms, con el contenido adentro del panel', () => {
    render(<Sync active />);
    const backdrop = panel().parentElement!;
    expect(backdrop.parentElement).toBe(document.body);
    expect(backdrop).toHaveClass('fixed', 'inset-0', 'z-[1500]');
    expect(backdrop).not.toHaveClass('bg-black/40');
    expect(panel()).toHaveClass('opacity-0');
    expect(panel()).toHaveAttribute('aria-busy', 'true');
    expect(panel()).toHaveAttribute('aria-modal', 'true');
    wait(150);
    expect(backdrop).toHaveClass('bg-black/40');
    expect(panel()).not.toHaveClass('opacity-0');
    expect(panel()).toHaveClass('bg-deva-surface', 'max-w-lg');
    expect(panel()).toContainElement(screen.getByText('3/10 colecciones'));
    expect(panel()).toContainElement(loader('Sincronizando'));
  });

  it('se lleva el foco, Tab no se escapa y al terminar vuelve a donde estaba', () => {
    const { rerender } = render(<Sync active={false} />);
    act(() => trigger().focus());
    rerender(<Sync active />);
    expect(panel()).toHaveFocus();
    expect(fireEvent.keyDown(panel(), { key: 'Tab' })).toBe(false);
    rerender(<Sync active={false} />);
    expect(trigger()).toHaveFocus();
  });

  it('adentro de un diálogo, Escape y Tab no llegan al de abajo', () => {
    const onClose = vi.fn();
    const onKey = vi.fn();
    render(
      <div onKeyDown={onKey}>
        <Dialog open onClose={onClose} title="Exportar">
          <LoadingOverlay active fullScreen label="Exportando" />
        </Dialog>
      </div>,
    );
    const overlay = screen.getByRole('dialog', { name: 'Exportando' });
    fireEvent.keyDown(overlay, { key: 'Escape' });
    fireEvent.keyDown(overlay, { key: 'Tab' });
    expect(onClose).not.toHaveBeenCalled();
    expect(onKey).not.toHaveBeenCalled();
    expect(screen.getByRole('dialog', { name: 'Exportando' })).toBeInTheDocument();
  });
});
