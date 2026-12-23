import '@testing-library/jest-dom/vitest';
import { cleanup, render } from '@testing-library/react';
import { StrictMode, useRef } from 'react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { useLoopAnimation } from '../src/ui/primitives/useLoopAnimation';

const cancel = vi.fn();
const animate = vi.fn(() => ({ cancel }));

beforeEach(() => {
  cancel.mockClear();
  animate.mockClear();
  Element.prototype.animate = animate as unknown as Element['animate'];
});
afterEach(() => {
  cleanup();
  vi.unstubAllGlobals();
  delete (Element.prototype as { animate?: unknown }).animate;
});

interface Props {
  to?: number;
  duration?: number;
  delay?: number;
  easing?: string;
  show?: boolean;
  tick?: number;
}

function Probe({ to = 1, duration = 1000, delay, easing, show = true }: Props) {
  const ref = useRef<HTMLSpanElement>(null);
  useLoopAnimation(ref, [{ opacity: 0 }, { opacity: to }], { duration, delay, easing });
  return show ? <span ref={ref} /> : null;
}

const reduceMotion = (value: boolean) =>
  vi.stubGlobal(
    'matchMedia',
    vi.fn((query: string) => ({ matches: value && query === '(prefers-reduced-motion: reduce)' })),
  );

describe('useLoopAnimation', () => {
  it('anima sin fin con los datos pedidos', () => {
    reduceMotion(false);
    render(<Probe delay={200} easing="ease-out" />);
    expect(animate).toHaveBeenCalledTimes(1);
    expect(animate).toHaveBeenCalledWith([{ opacity: 0 }, { opacity: 1 }], {
      duration: 1000,
      delay: 200,
      easing: 'ease-out',
      iterations: Infinity,
    });
  });

  it('sin delay ni easing usa 0 y lineal (también sin matchMedia)', () => {
    vi.stubGlobal('matchMedia', undefined);
    render(<Probe />);
    expect(animate).toHaveBeenCalledWith(expect.anything(), {
      duration: 1000,
      delay: 0,
      easing: 'linear',
      iterations: Infinity,
    });
  });

  it('no reinicia en cada dibujo', () => {
    const { rerender } = render(<Probe />);
    rerender(<Probe tick={1} />);
    rerender(<Probe tick={2} />);
    expect(animate).toHaveBeenCalledTimes(1);
    expect(cancel).not.toHaveBeenCalled();
  });

  it.each([{ to: 0.5 }, { duration: 2000 }, { delay: 100 }, { easing: 'ease-out' }])(
    'si cambia %o cancela la anterior y arranca otra',
    (change) => {
      const { rerender } = render(<Probe />);
      rerender(<Probe {...change} />);
      expect(cancel).toHaveBeenCalledTimes(1);
      expect(animate).toHaveBeenCalledTimes(2);
    },
  );

  it('cancela al desmontar', () => {
    const { unmount } = render(<Probe />);
    unmount();
    expect(cancel).toHaveBeenCalledTimes(1);
  });

  it('si el elemento aparece o se va después, anima o cancela', () => {
    const { rerender } = render(<Probe show={false} />);
    expect(animate).not.toHaveBeenCalled();
    rerender(<Probe />);
    expect(animate).toHaveBeenCalledTimes(1);
    rerender(<Probe show={false} />);
    expect(cancel).toHaveBeenCalledTimes(1);
    rerender(<Probe />);
    expect(animate).toHaveBeenCalledTimes(2);
  });

  it('en modo estricto queda una sola animación viva', () => {
    render(
      <StrictMode>
        <Probe />
      </StrictMode>,
    );
    expect(animate.mock.calls.length - cancel.mock.calls.length).toBe(1);
  });

  it('con menos movimiento pedido no anima', () => {
    reduceMotion(true);
    render(<Probe />);
    expect(animate).not.toHaveBeenCalled();
  });

  it('sin element.animate (jsdom) no hace nada', () => {
    delete (Element.prototype as { animate?: unknown }).animate;
    expect(() => render(<Probe />).unmount()).not.toThrow();
  });
});
