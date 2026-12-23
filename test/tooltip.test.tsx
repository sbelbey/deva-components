import '@testing-library/jest-dom/vitest';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { act, cleanup, fireEvent, render, screen } from '@testing-library/react';
import { createRef, useEffect } from 'react';
import { Tooltip } from '../src/ui';

// El globito recuerda cuándo se cerró el último: cada prueba arranca bastante después de la anterior.
let clock = 1_000_000;
beforeEach(() => {
  vi.useFakeTimers();
  clock += 60_000;
  vi.setSystemTime(clock);
});
afterEach(() => {
  cleanup();
  vi.useRealTimers();
  vi.restoreAllMocks();
});

const button = (name = 'Reimprimir') => screen.getByRole('button', { name });
const wrapper = (name?: string) => button(name).parentElement!;
const tip = () => screen.queryByRole('tooltip');
const wait = (ms: number) => act(() => vi.advanceTimersByTime(ms));
const enter = (name?: string, init: object = { pointerType: 'mouse' }) => fireEvent.pointerEnter(wrapper(name), init);
const leave = (name?: string) => fireEvent.pointerLeave(wrapper(name));
const hover = () => {
  enter();
  wait(300);
};
const bubble = () => screen.getByRole('tooltip');
/** La caja que se ubica en la pantalla (incluye el hueco hasta el botón). */
const box = () => bubble().parentElement!;

/** jsdom no sabe de foco visible: se simula lo que diría el navegador. */
function focusVisible(value: boolean | 'error') {
  const original = Element.prototype.matches;
  vi.spyOn(Element.prototype, 'matches').mockImplementation(function (this: Element, selector: string) {
    if (selector === ':focus-visible') {
      if (value === 'error') throw new Error('selector desconocido');
      return value;
    }
    return original.call(this, selector);
  });
}
const focus = () => act(() => button().focus());
const blur = () => act(() => button().blur());

const basic = (props: object = {}) => (
  <Tooltip content="Reimprimir etiquetas" {...props}>
    <button type="button">Reimprimir</button>
  </Tooltip>
);

describe('Tooltip: mouse', () => {
  it('aparece recién a los 300 ms y se cierra al salir', () => {
    render(basic());
    expect(tip()).toBeNull();
    enter();
    wait(299);
    expect(tip()).toBeNull();
    wait(1);
    expect(tip()).toHaveTextContent('Reimprimir etiquetas');
    expect(tip()).not.toHaveAttribute('data-instant');
    leave();
    expect(tip()).toBeNull();
  });

  it('si el mouse sale antes, no aparece', () => {
    render(basic());
    enter();
    wait(100);
    leave();
    wait(1000);
    expect(tip()).toBeNull();
  });

  it('delay propio', () => {
    render(basic({ delay: 800 }));
    enter();
    wait(799);
    expect(tip()).toBeNull();
    wait(1);
    expect(tip()).not.toBeNull();
  });

  it('si otro se cerró hace menos de 300 ms, aparece al instante y sin animación', () => {
    render(
      <>
        {basic()}
        <Tooltip content="Editar la orden">
          <button type="button">Editar</button>
        </Tooltip>
      </>,
    );
    hover();
    leave();
    wait(299);
    enter('Editar');
    expect(tip()).toHaveTextContent('Editar la orden');
    expect(tip()).toHaveAttribute('data-instant');
    expect(bubble().className).not.toMatch(/starting:|transition/);
    leave('Editar');
    wait(300);
    enter();
    expect(tip()).toBeNull();
    wait(300);
    expect(tip()).not.toHaveAttribute('data-instant');
  });

  it('salir sin que haya llegado a abrirse no cuenta como cierre', () => {
    render(basic());
    enter();
    leave();
    enter();
    expect(tip()).toBeNull();
  });

  it('salir de un botón sin globito no cuenta como cierre', () => {
    render(
      <>
        <Tooltip>
          <button type="button">Editar</button>
        </Tooltip>
        {basic()}
      </>,
    );
    enter('Editar');
    wait(300);
    leave('Editar');
    enter();
    expect(tip()).toBeNull();
  });

  it('al apretar el botón se cierra y no vuelve hasta salir y entrar de nuevo', () => {
    focusVisible(false);
    render(basic());
    hover();
    fireEvent.pointerDown(button());
    expect(tip()).toBeNull();
    enter();
    wait(1000);
    expect(tip()).toBeNull();
    leave();
    hover();
    expect(tip()).not.toBeNull();
  });

  it('apretar antes de que aparezca lo cancela', () => {
    render(basic());
    enter();
    wait(100);
    fireEvent.pointerDown(button());
    wait(1000);
    expect(tip()).toBeNull();
  });

  it('con el dedo no aparece', () => {
    render(basic());
    enter(undefined, { pointerType: 'touch' });
    wait(1000);
    expect(tip()).toBeNull();
  });

  it('con un botón deshabilitado funciona igual: el contenedor recibe el mouse', () => {
    render(
      <Tooltip content="Falta validar">
        <button type="button" disabled>
          Reimprimir
        </button>
      </Tooltip>,
    );
    expect(wrapper()).toHaveClass('inline-flex', '[&>:disabled]:pointer-events-none');
    hover();
    expect(tip()).toHaveTextContent('Falta validar');
  });

  it('pasar el mouse al globito no lo cierra; salir del globito sí', () => {
    render(basic());
    hover();
    fireEvent.pointerOut(wrapper(), { relatedTarget: bubble(), pointerType: 'mouse' });
    expect(tip()).not.toBeNull();
    fireEvent.pointerOut(bubble(), { relatedTarget: document.body, pointerType: 'mouse' });
    expect(tip()).toBeNull();
  });

  it('seleccionar texto en el globito no lo cierra ni le hace clic a la fila', () => {
    const onRow = vi.fn();
    render(<div onClick={onRow}>{basic()}</div>);
    hover();
    fireEvent.pointerDown(bubble());
    fireEvent.click(bubble());
    expect(tip()).not.toBeNull();
    expect(onRow).not.toHaveBeenCalled();
    fireEvent.click(button());
    expect(onRow).toHaveBeenCalledTimes(1);
  });
});

describe('Tooltip: teclado', () => {
  it('con foco visible aparece al instante y sin animación; al perderlo se cierra', () => {
    focusVisible(true);
    render(basic());
    focus();
    expect(tip()).toHaveAttribute('data-instant');
    blur();
    expect(tip()).toBeNull();
  });

  it('abierto por teclado, pasar el mouse no lo vuelve a abrir con animación', () => {
    focusVisible(true);
    render(basic());
    focus();
    enter();
    wait(1000);
    expect(tip()).toHaveAttribute('data-instant');
  });

  it('el foco que deja un clic no lo abre', () => {
    focusVisible(false);
    render(basic());
    focus();
    wait(1000);
    expect(tip()).toBeNull();
  });

  it('si el navegador no entiende :focus-visible, aparece igual', () => {
    focusVisible('error');
    render(basic());
    focus();
    expect(tip()).not.toBeNull();
  });

  it('el foco después de apretar no lo abre', () => {
    focusVisible(true);
    render(basic());
    fireEvent.pointerDown(button());
    focus();
    expect(tip()).toBeNull();
  });

  it('Escape lo cierra sin frenar el evento', () => {
    focusVisible(true);
    const onKeyDown = vi.fn((event: { defaultPrevented: boolean }) => event.defaultPrevented);
    render(<div onKeyDown={onKeyDown}>{basic()}</div>);
    focus();
    fireEvent.keyDown(button(), { key: 'a' });
    expect(tip()).not.toBeNull();
    fireEvent.keyDown(button(), { key: 'Escape' });
    expect(tip()).toBeNull();
    expect(onKeyDown).toHaveBeenCalledTimes(2);
    expect(onKeyDown).toHaveLastReturnedWith(false);
  });

  it('Escape lo cierra aunque el foco esté en otro lado y alguien frene el evento', () => {
    render(
      <>
        <input aria-label="Buscar" onKeyDown={(event) => event.stopPropagation()} />
        {basic()}
      </>,
    );
    hover();
    fireEvent.keyDown(screen.getByRole('textbox'), { key: 'Escape' });
    expect(tip()).toBeNull();
  });

  it('cerrado no queda escuchando el teclado', () => {
    const remove = vi.spyOn(document, 'removeEventListener');
    render(basic());
    hover();
    leave();
    expect(remove).toHaveBeenCalledWith('keydown', expect.any(Function), true);
  });
});

describe('Tooltip: accesibilidad', () => {
  it('abierto describe al botón sumando su descripción; cerrado la deja como estaba', () => {
    render(
      <Tooltip content="Reimprimir etiquetas">
        <button type="button" aria-describedby="previa">
          Reimprimir
        </button>
      </Tooltip>,
    );
    expect(button()).toHaveAttribute('aria-describedby', 'previa');
    hover();
    expect(bubble().id).toBeTruthy();
    expect(button()).toHaveAttribute('aria-describedby', `previa ${bubble().id}`);
    leave();
    expect(button()).toHaveAttribute('aria-describedby', 'previa');
  });

  it('sin descripción previa queda sólo la del globito', () => {
    render(basic());
    hover();
    expect(button()).toHaveAttribute('aria-describedby', bubble().id);
  });

  it('decorative: no describe (ya es el nombre) y no tapa el mouse', () => {
    render(basic({ decorative: true }));
    hover();
    expect(button()).not.toHaveAttribute('aria-describedby');
    expect(box()).toHaveClass('pointer-events-none');
  });

  it('sin decorative el globito recibe el mouse', () => {
    render(basic());
    hover();
    expect(box()).not.toHaveClass('pointer-events-none');
  });

  it('no pisa la ref del hijo', () => {
    const ref = createRef<HTMLButtonElement>();
    render(
      <Tooltip content="x">
        <button type="button" ref={ref}>
          Reimprimir
        </button>
      </Tooltip>,
    );
    hover();
    expect(ref.current).toBe(button());
  });
});

describe('Tooltip: contenido y forzado', () => {
  it('sin content no hay globito, y el hijo no se vuelve a montar cuando aparece', () => {
    const mounted = vi.fn();
    function Child(props: { 'aria-describedby'?: string }) {
      useEffect(mounted, []);
      return (
        <button type="button" {...props}>
          Reimprimir
        </button>
      );
    }
    const view = (content?: string) => (
      <Tooltip content={content} className="ml-auto">
        <Child />
      </Tooltip>
    );
    const { rerender } = render(view());
    expect(wrapper()).toHaveClass('inline-flex', 'ml-auto');
    hover();
    expect(tip()).toBeNull();
    expect(button()).not.toHaveAttribute('aria-describedby');
    rerender(view('Ahora sí'));
    expect(tip()).toHaveTextContent('Ahora sí');
    expect(mounted).toHaveBeenCalledTimes(1);
  });

  it('open lo fuerza abierto o cerrado', () => {
    const { rerender } = render(basic({ open: true }));
    expect(tip()).not.toBeNull();
    fireEvent.keyDown(document.body, { key: 'Escape' });
    expect(tip()).not.toBeNull();
    rerender(basic({ open: false }));
    hover();
    expect(tip()).toBeNull();
  });

  it('cuelga del body, en la capa 1700 y respeta los saltos de línea', () => {
    const { container } = render(basic({ open: true }));
    expect(container).not.toContainElement(bubble());
    expect(box().parentElement).toBe(document.body);
    expect(box()).toHaveClass('z-[1700]', 'w-max');
    expect(bubble()).toHaveClass('whitespace-pre-line', 'max-w-72', 'bg-deva-ink', 'text-deva-surface');
  });

  it('al desmontar mientras espera no queda un reloj colgado', () => {
    const { unmount } = render(basic());
    enter();
    unmount();
    expect(vi.getTimerCount()).toBe(0);
  });
});

describe('Tooltip: ubicación', () => {
  const rect = { top: 300, left: 400, width: 60, height: 20, right: 460, bottom: 320 };
  let anchor = rect;
  let measuredHidden: string[] = [];

  beforeEach(() => {
    anchor = rect;
    measuredHidden = [];
    // El contenedor puede quedar más ancho que el botón (estirado en una grilla): manda el botón.
    const stretched = { top: 0, left: 0, width: 900, height: 700, right: 900, bottom: 700 };
    vi.spyOn(HTMLElement.prototype, 'getBoundingClientRect').mockImplementation(function (this: HTMLElement) {
      return (this.tagName === 'BUTTON' ? anchor : stretched) as DOMRect;
    });
    vi.spyOn(HTMLElement.prototype, 'offsetWidth', 'get').mockImplementation(function (this: HTMLElement) {
      measuredHidden.push(this.style.visibility);
      return 100;
    });
    vi.spyOn(HTMLElement.prototype, 'offsetHeight', 'get').mockReturnValue(40);
    window.innerWidth = 1000;
    window.innerHeight = 800;
  });

  it.each([
    [undefined, 'bottom', '320px', '380px', 'pt-1.5', 'origin-top'],
    ['top', 'top', '260px', '380px', 'pb-1.5', 'origin-bottom'],
    ['left', 'left', '290px', '300px', 'pr-1.5', 'origin-right'],
    ['right', 'right', '290px', '460px', 'pl-1.5', 'origin-left'],
  ] as const)('placement %s', (placement, side, top, left, gap, origin) => {
    render(basic({ open: true, placement }));
    expect(box()).toHaveStyle({ position: 'fixed', top, left });
    expect(box().style.visibility).toBe('');
    expect(box()).toHaveAttribute('data-side', side);
    expect(box()).toHaveClass(gap);
    expect(bubble()).toHaveClass(origin);
  });

  it('antes de medir está oculto', () => {
    render(basic({ open: true }));
    expect(measuredHidden[0]).toBe('hidden');
  });

  it('cerca del borde se da vuelta', () => {
    anchor = { ...rect, top: 770, bottom: 790 };
    render(basic({ open: true }));
    expect(box()).toHaveAttribute('data-side', 'top');
    expect(box()).toHaveClass('pb-1.5');
    expect(box()).toHaveStyle({ top: '730px' });
  });

  it('sigue al botón al scrollear', () => {
    render(basic({ open: true }));
    anchor = { ...rect, top: 100, bottom: 120 };
    act(() => {
      window.dispatchEvent(new Event('scroll'));
    });
    expect(box()).toHaveStyle({ top: '120px' });
  });

  it('la apertura con mouse se anima desde el lado del botón', () => {
    render(basic());
    hover();
    expect(bubble()).toHaveClass(
      'starting:opacity-0',
      'starting:scale-[0.97]',
      'transition-[opacity,scale]',
      'ease-out',
      'motion-reduce:transition-none',
    );
  });
});
