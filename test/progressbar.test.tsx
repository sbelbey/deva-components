import '@testing-library/jest-dom/vitest';
import { cleanup, render, screen } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { ProgressBar } from '../src/ui';

afterEach(() => {
  cleanup();
  vi.unstubAllGlobals();
  delete (Element.prototype as { animate?: unknown }).animate;
});

const bar = (name = 'Cargados') => screen.getByRole('progressbar', { name });
const fill = () => bar().firstElementChild as HTMLElement;

describe('ProgressBar con valor', () => {
  it('nombre, mínimo, máximo y valor', () => {
    render(<ProgressBar label="Cargados" value={12} max={40} />);
    expect(bar()).toHaveAttribute('aria-valuemin', '0');
    expect(bar()).toHaveAttribute('aria-valuemax', '40');
    expect(bar()).toHaveAttribute('aria-valuenow', '12');
    expect(bar()).not.toHaveAttribute('aria-valuetext');
    expect(fill().style.transform).toBe('translateX(-70%)');
  });

  it('el máximo por defecto es 100', () => {
    render(<ProgressBar label="Cargados" value={45} />);
    expect(bar()).toHaveAttribute('aria-valuemax', '100');
    expect(fill().style.transform).toBe('translateX(-55%)');
  });

  it.each([
    [150, 100, '100', 'translateX(-0%)'],
    [-5, 100, '0', 'translateX(-100%)'],
    [NaN, 100, '0', 'translateX(-100%)'],
    [Infinity, 40, '40', 'translateX(-0%)'],
    [5, 0, '0', 'translateX(-100%)'],
    [5, -10, '0', 'translateX(-100%)'],
    [5, NaN, '0', 'translateX(-100%)'],
    [5, Infinity, '0', 'translateX(-100%)'],
  ])('valor %s sobre %s queda acotado', (value, max, now, transform) => {
    render(<ProgressBar label="Cargados" value={value} max={max} />);
    expect(bar()).toHaveAttribute('aria-valuenow', now);
    expect(bar().getAttribute('aria-valuemax')).toBe(max > 0 && max < Infinity ? String(max) : '100');
    expect(fill().style.transform).toBe(transform);
  });

  it('valueText se ve y va en aria-valuetext, sin leerse dos veces', () => {
    render(<ProgressBar label="Cargados" value={12} max={40} valueText="12/40 cargados" />);
    expect(bar()).toHaveAttribute('aria-valuetext', '12/40 cargados');
    const text = screen.getByText('12/40 cargados');
    expect(text).toHaveAttribute('aria-hidden', 'true');
    expect(text).toHaveClass('tabular-nums');
    // Sin título arriba, el texto va al costado de la barra.
    expect(text.previousElementSibling).toBe(bar());
  });

  it('showLabel muestra el título arriba, con el texto del valor a su derecha', () => {
    render(<ProgressBar label="Cargados" showLabel value={1} valueText="1 %" />);
    const title = screen.getByText('Cargados');
    expect(title.nextElementSibling).toHaveTextContent('1 %');
    expect(title.parentElement!.nextElementSibling).toBe(bar());
    expect(bar()).toHaveAttribute('aria-labelledby', title.id);
    expect(bar()).not.toHaveAttribute('aria-label');
  });

  it('showLabel sin valueText muestra sólo el título; sin showLabel no se ve', () => {
    const { rerender } = render(<ProgressBar label="Cargados" showLabel value={1} />);
    expect(screen.getByText('Cargados').nextElementSibling).toBeNull();
    rerender(<ProgressBar label="Cargados" value={1} />);
    expect(screen.queryByText('Cargados')).toBeNull();
  });

  it.each([
    [undefined, 'action'],
    ['ok', 'ok'],
    ['warn', 'warn'],
    ['danger', 'danger'],
  ] as const)('tono %s: avance del color y pista más clara del mismo', (tone, color) => {
    render(<ProgressBar label="Cargados" value={1} tone={tone} />);
    expect(bar()).toHaveClass(`bg-deva-${color}/20`);
    expect(fill()).toHaveClass(`bg-deva-${color}`);
  });

  it.each([
    [undefined, 'h-1'],
    ['xs', 'h-0.5'],
    ['sm', 'h-1'],
    ['md', 'h-2'],
  ] as const)('alto %s', (size, height) => {
    render(<ProgressBar label="Cargados" value={1} size={size} />);
    expect(bar()).toHaveClass(height, 'overflow-hidden', 'rounded-full');
  });

  it('suma className y pasa atributos', () => {
    render(<ProgressBar label="Cargados" value={1} className="mt-3" data-testid="p" />);
    expect(screen.getByTestId('p')).toHaveClass('mt-3');
  });
});

describe('ProgressBar indeterminada', () => {
  it('sin valor no lleva aria-valuenow y cruza la pista en bucle', () => {
    const animate = vi.fn(() => ({ cancel: vi.fn() }));
    Element.prototype.animate = animate as unknown as Element['animate'];
    render(<ProgressBar label="Cargados" />);
    expect(bar()).not.toHaveAttribute('aria-valuenow');
    expect(bar()).toHaveAttribute('aria-valuemax', '100');
    expect(fill().style.transform).toBe('');
    expect(fill()).toHaveClass('w-2/5', 'motion-reduce:animate-pulse');
    expect(animate).toHaveBeenCalledTimes(1);
    const [frames, options] = animate.mock.calls[0] as unknown as [Keyframe[], KeyframeAnimationOptions];
    expect(frames.map((f) => f.transform)).toEqual(['translateX(-100%)', 'translateX(250%)']);
    expect(options.iterations).toBe(Infinity);
  });

  it('al llegar el valor deja de animarse y muestra el avance', () => {
    const cancel = vi.fn();
    Element.prototype.animate = vi.fn(() => ({ cancel })) as unknown as Element['animate'];
    const { rerender } = render(<ProgressBar label="Cargados" />);
    rerender(<ProgressBar label="Cargados" value={50} />);
    expect(cancel).toHaveBeenCalled();
    expect(bar()).toHaveAttribute('aria-valuenow', '50');
    expect(fill()).not.toHaveClass('w-2/5');
  });
});
