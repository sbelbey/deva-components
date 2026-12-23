import '@testing-library/jest-dom/vitest';
import { cleanup, render, screen } from '@testing-library/react';
import { afterEach, describe, expect, it } from 'vitest';
import { CounterBadge } from '../src/ui';

afterEach(cleanup);

const badge = (container: HTMLElement) => container.querySelector('[data-tone]');

describe('CounterBadge: qué muestra', () => {
  it.each([
    [1, '1'],
    [99, '99'],
    [100, '99+'],
    [Infinity, '99+'],
  ])('%s se ve como «%s»', (count, text) => {
    const { container } = render(<CounterBadge count={count} />);
    expect(badge(container)).toHaveTextContent(text);
    expect(badge(container)!.textContent).toBe(text);
  });

  it('max cambia el tope', () => {
    const { container } = render(<CounterBadge count={10} max={9} />);
    expect(badge(container)!.textContent).toBe('9+');
  });

  it.each([0, null, undefined, -1, NaN])('%s no se muestra', (count) => {
    const { container } = render(<CounterBadge count={count} label="sin leer" />);
    expect(container).toBeEmptyDOMElement();
  });

  it('con showZero el 0 sí; los demás siguen ocultos', () => {
    const { container, rerender } = render(<CounterBadge count={0} showZero />);
    expect(badge(container)!.textContent).toBe('0');
    for (const count of [null, undefined, -1, NaN]) {
      rerender(<CounterBadge count={count} showZero />);
      expect(badge(container)).toBeNull();
    }
  });

  it('con hijos, los hijos se ven siempre y no se vuelven a montar al cambiar la cuenta', () => {
    const { container, rerender } = render(
      <CounterBadge count={0}>
        <button type="button">Campana</button>
      </CounterBadge>,
    );
    const button = screen.getByRole('button');
    expect(badge(container)).toBeNull();
    rerender(
      <CounterBadge count={3}>
        <button type="button">Campana</button>
      </CounterBadge>,
    );
    expect(screen.getByRole('button')).toBe(button);
    expect(badge(container)!.textContent).toBe('3');
  });

  it('dot: un puntito sin número, con las mismas reglas para ocultarse', () => {
    const { container, rerender } = render(<CounterBadge count={5} dot />);
    expect(badge(container)).toHaveAttribute('data-dot');
    expect(badge(container)!.textContent).toBe('');
    expect(badge(container)).toHaveClass('size-2.5');
    rerender(<CounterBadge count={0} dot />);
    expect(badge(container)).toBeNull();
  });
});

describe('CounterBadge: lectores de pantalla', () => {
  it('sin label se lee el número', () => {
    render(<CounterBadge count={4} />);
    expect(screen.getByText('4').closest('[aria-hidden]')).toBeNull();
  });

  it('con label se lee el label y no el número', () => {
    render(<CounterBadge count={3} label="3 comunicados sin leer" />);
    expect(screen.getByText('3 comunicados sin leer')).toHaveClass('sr-only');
    expect(screen.getByText('3 comunicados sin leer').closest('[aria-hidden]')).toBeNull();
    expect(screen.getByText('3')).toHaveAttribute('aria-hidden', 'true');
  });

  it('dot con label también lo lee', () => {
    render(<CounterBadge count={3} dot label="Hay novedades" />);
    expect(screen.getByText('Hay novedades')).toHaveClass('sr-only');
  });

  it('decorative sin label tampoco anuncia el número', () => {
    render(<CounterBadge count={3} decorative />);
    expect(screen.getByText('3')).toHaveAttribute('aria-hidden', 'true');
  });

  it('decorative no anuncia nada, ni el label', () => {
    const { container } = render(<CounterBadge count={3} label="3 sin leer" decorative />);
    expect(screen.queryByText('3 sin leer')).toBeNull();
    expect(screen.getByText('3').closest('[aria-hidden="true"]')).not.toBeNull();
    expect(badge(container)!.textContent).toBe('3');
  });
});

describe('CounterBadge: aspecto', () => {
  it.each([
    [undefined, 'danger', 'bg-deva-danger'],
    ['action', 'action', 'bg-deva-action'],
    ['warn', 'warn', 'bg-deva-warn'],
    ['neutral', 'neutral', 'bg-deva-ink-soft'],
  ] as const)('tono %s', (tone, data, background) => {
    const { container } = render(<CounterBadge count={1} tone={tone} />);
    expect(badge(container)).toHaveAttribute('data-tone', data);
    expect(badge(container)).toHaveClass(background);
  });

  it('pastilla de 18 px, redonda con un dígito y con cifras parejas', () => {
    const { container } = render(<CounterBadge count={1} />);
    expect(badge(container)).toHaveClass('h-[18px]', 'min-w-[18px]', 'rounded-full', 'tabular-nums');
    expect(badge(container)).not.toHaveClass('absolute');
  });

  it('el puntito con hijos va pegado a la esquina', () => {
    const { container } = render(
      <CounterBadge count={1} dot>
        <span>x</span>
      </CounterBadge>,
    );
    expect(badge(container)).toHaveClass('absolute', '-top-1', '-right-1');
  });

  it('con hijos va montada en la esquina y no recibe el mouse', () => {
    const { container } = render(
      <CounterBadge count={1}>
        <span>x</span>
      </CounterBadge>,
    );
    // Anclada por la izquierda: con más cifras crece hacia afuera y no tapa más el ícono.
    expect(badge(container)).toHaveClass('absolute', 'pointer-events-none', '-top-1', 'left-[calc(100%-14px)]');
    expect(badge(container)).toHaveClass('whitespace-nowrap');
  });

  it('suma className al elemento de afuera, con o sin hijos', () => {
    const { rerender } = render(<CounterBadge count={1} className="ml-2" data-testid="c" />);
    expect(screen.getByTestId('c')).toHaveClass('ml-2');
    rerender(
      <CounterBadge count={1} className="ml-2" data-testid="c">
        <span>hijo</span>
      </CounterBadge>,
    );
    expect(screen.getByTestId('c')).toHaveClass('ml-2');
    expect(screen.getByTestId('c')).toContainElement(screen.getByText('hijo'));
  });
});
