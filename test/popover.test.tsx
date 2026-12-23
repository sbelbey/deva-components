import '@testing-library/jest-dom/vitest';
import { act, cleanup, fireEvent, render, screen } from '@testing-library/react';
import { useState } from 'react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { Dialog, IconButton, Menu, Popover, Select, Sheet, usePopover, type PopoverProps } from '../src/ui';

// jsdom no mide: se simulan el botón, el tamaño natural de la ventanita y la ventana.
let anchorBox = { top: 100, left: 200, width: 40, height: 40 };
let size = { width: 300, height: 200 };
const view = { width: 1000, height: 700 };

beforeEach(() => {
  anchorBox = { top: 100, left: 200, width: 40, height: 40 };
  size = { width: 300, height: 200 };
  view.width = 1000;
  view.height = 700;
  vi.spyOn(HTMLElement.prototype, 'getBoundingClientRect').mockImplementation(function () {
    const { top, left, width, height } = anchorBox;
    return { top, left, width, height, bottom: top + height, right: left + width, x: left, y: top } as DOMRect;
  });
  vi.spyOn(HTMLElement.prototype, 'offsetWidth', 'get').mockImplementation(() => size.width);
  vi.spyOn(HTMLElement.prototype, 'offsetHeight', 'get').mockImplementation(() => size.height);
  vi.spyOn(Element.prototype, 'scrollHeight', 'get').mockImplementation(() => size.height);
  vi.spyOn(Element.prototype, 'clientHeight', 'get').mockImplementation(() => size.height);
  vi.stubGlobal('innerWidth', view.width);
  vi.stubGlobal('innerHeight', view.height);
});
afterEach(() => {
  cleanup();
  vi.restoreAllMocks();
  vi.unstubAllGlobals();
});

type HarnessProps = Partial<PopoverProps> & {
  defaultOpen?: boolean;
  onReason?: (reason: string) => void;
};

function Harness({ defaultOpen, onReason, children, ...props }: HarnessProps) {
  const menu = usePopover({ defaultOpen });
  return (
    <>
      <button type="button">Antes</button>
      <button type="button" {...menu.triggerProps}>
        Abrir
      </button>
      <button type="button">Después</button>
      <Popover
        label="Comunicados"
        {...menu.popoverProps}
        {...props}
        onClose={(reason) => {
          onReason?.(reason);
          menu.popoverProps.onClose(reason);
        }}
      >
        {children ?? (
          <>
            <button type="button">Primero</button>
            <p>Texto suelto</p>
            <button type="button" onClick={() => menu.setOpen(false)}>
              Último
            </button>
          </>
        )}
      </Popover>
    </>
  );
}

const button = (name: string) => screen.getByRole('button', { name });
const trigger = () => button('Abrir');
const panel = () => screen.getByRole('dialog', { name: 'Comunicados' });
const closed = () => expect(screen.queryByRole('dialog', { name: 'Comunicados' })).toBeNull();
const focus = (node: HTMLElement) => act(() => node.focus());
/** Un clic de mouse de verdad: apretar, enfocar y soltar. */
const click = (node: HTMLElement, detail = 1) => {
  if (fireEvent.mouseDown(node)) focus(node);
  fireEvent.click(node, { detail });
};
const open = (detail = 1) => click(trigger(), detail);
const press = (node: Element, key: string, init: object = {}) => fireEvent.keyDown(node, { key, ...init });

describe('Popover: abrir', () => {
  it('cerrada no hay nada; el botón dice que abre un diálogo', () => {
    render(<Harness />);
    closed();
    expect(trigger()).toHaveAttribute('aria-haspopup', 'dialog');
    expect(trigger()).toHaveAttribute('aria-expanded', 'false');
    expect(trigger()).not.toHaveAttribute('aria-controls');
  });

  it('el botón abre y cierra; el diálogo cuelga del body, no es modal y no traba el scroll', () => {
    render(<Harness />);
    open();
    expect(panel().parentElement).toBe(document.body);
    expect(panel()).not.toHaveAttribute('aria-modal');
    expect(document.body.style.overflow).toBe('');
    expect(trigger()).toHaveAttribute('aria-expanded', 'true');
    expect(trigger()).toHaveAttribute('aria-controls', panel().id);
    expect(panel().id).not.toBe('');
    open();
    closed();
    expect(trigger()).toHaveAttribute('aria-expanded', 'false');
  });

  it('defaultOpen arranca abierta', () => {
    render(<Harness defaultOpen />);
    expect(panel()).toBeInTheDocument();
  });

  it('labelledBy en lugar de label', () => {
    render(
      <Harness defaultOpen label={undefined} labelledBy="titulo">
        <h2 id="titulo">Avisos</h2>
      </Harness>,
    );
    expect(screen.getByRole('dialog', { name: 'Avisos' })).not.toHaveAttribute('aria-label');
  });

  it('aspecto y capa', () => {
    render(<Harness defaultOpen className="p-4" />);
    expect(panel()).toHaveClass(
      'z-[1500]',
      'bg-deva-surface',
      'border',
      'border-deva-line',
      'rounded-xl',
      'shadow-deva-md',
      'overflow-auto',
      'p-4',
    );
  });

  it('con mouse aparece animada en 150 ms; con teclado o `instant`, de una', () => {
    const { unmount } = render(<Harness />);
    open(1);
    expect(panel()).toHaveClass('duration-150', 'starting:opacity-0', 'starting:scale-[0.97]');
    expect(panel()).not.toHaveAttribute('data-instant');
    open(1);
    open(0);
    expect(panel()).toHaveAttribute('data-instant');
    expect(panel()).not.toHaveClass('starting:opacity-0');
    unmount();
    render(<Harness defaultOpen instant />);
    expect(panel()).not.toHaveClass('starting:opacity-0');
  });

  it('abierta desde el código, después de haberla abierto con teclado, vuelve a animarse', () => {
    function Code() {
      const menu = usePopover();
      return (
        <>
          <button type="button" {...menu.triggerProps}>
            Abrir
          </button>
          <button type="button" onClick={() => menu.setOpen(true)}>
            Por código
          </button>
          <Popover {...menu.popoverProps} label="Comunicados">
            x
          </Popover>
        </>
      );
    }
    render(<Code />);
    open(0);
    press(panel(), 'Escape');
    click(button('Por código'));
    expect(panel()).not.toHaveAttribute('data-instant');
  });
});

describe('Popover: foco al abrir', () => {
  it('por defecto va al primer elemento que recibe foco', () => {
    render(<Harness />);
    open();
    expect(button('Primero')).toHaveFocus();
  });

  it('saltea lo que no está en el orden del Tab', () => {
    render(
      <Harness defaultOpen>
        <button type="button" tabIndex={-1}>
          Pestaña apagada
        </button>
        <input aria-label="Nombre" />
      </Harness>,
    );
    expect(screen.getByRole('textbox')).toHaveFocus();
  });

  it('sin nada enfocable, o con `panel`, va a la ventanita', () => {
    const { unmount } = render(
      <Harness defaultOpen>
        <p>Nada</p>
      </Harness>,
    );
    expect(panel()).toHaveFocus();
    unmount();
    render(<Harness defaultOpen initialFocus="panel" />);
    expect(panel()).toHaveFocus();
  });

  it('con una referencia va a ese elemento', () => {
    function WithRef() {
      const [node, setNode] = useState<{ current: HTMLInputElement | null }>(() => ({ current: null }));
      void setNode;
      return (
        <Harness defaultOpen initialFocus={node}>
          <button type="button">Uno</button>
          <input ref={(el) => void (node.current = el)} aria-label="Nombre" />
        </Harness>
      );
    }
    render(<WithRef />);
    expect(screen.getByRole('textbox')).toHaveFocus();
  });

  it('si el contenido ya tomó el foco, no se lo saca', () => {
    render(
      <Harness defaultOpen>
        <button type="button">Uno</button>
        <input ref={(el) => el?.focus()} aria-label="Nombre" />
      </Harness>,
    );
    expect(screen.getByRole('textbox')).toHaveFocus();
  });

  it('dibujarse de nuevo no vuelve a mover el foco', () => {
    const { rerender } = render(<Harness defaultOpen />);
    focus(button('Último'));
    rerender(<Harness defaultOpen width={320} />);
    fireEvent(window, new Event('resize'));
    expect(button('Último')).toHaveFocus();
  });
});

describe('Popover: cerrar', () => {
  const reasons = vi.fn();
  beforeEach(() => reasons.mockClear());

  it('Escape adentro cierra, no sigue subiendo y devuelve el foco al botón', () => {
    const outer = vi.fn();
    render(
      <div onKeyDown={outer}>
        <Harness onReason={reasons} />
      </div>,
    );
    open();
    expect(press(button('Primero'), 'Escape')).toBe(false);
    expect(reasons.mock.calls).toEqual([['escape']]);
    expect(outer).not.toHaveBeenCalled();
    closed();
    expect(trigger()).toHaveFocus();
  });

  it('si algo de adentro ya usó el Escape, no se cierra', () => {
    render(
      <Harness defaultOpen onReason={reasons}>
        <input aria-label="Nombre" onKeyDown={(event) => event.preventDefault()} />
      </Harness>,
    );
    press(screen.getByRole('textbox'), 'Escape');
    expect(panel()).toBeInTheDocument();
    expect(reasons).not.toHaveBeenCalled();
  });

  it('Escape con el foco en el botón también cierra sólo la ventanita, adentro de un diálogo', () => {
    const onClose = vi.fn();
    render(
      <Dialog open onClose={onClose} title="Orden">
        <Harness onReason={reasons} />
      </Dialog>,
    );
    open();
    focus(trigger());
    expect(press(trigger(), 'Escape')).toBe(false);
    expect(reasons.mock.calls).toEqual([['escape']]);
    closed();
    expect(onClose).not.toHaveBeenCalled();
    // Cerrada la ventanita, el botón ya no frena nada.
    press(trigger(), 'Escape');
    expect(onClose).toHaveBeenCalledTimes(1);
  });

  it.each([
    ['Dialog', Dialog],
    ['Sheet', Sheet],
  ] as const)('adentro de un %s, Escape cierra sólo la ventanita', (_, Modal) => {
    const onClose = vi.fn();
    render(
      <Modal open onClose={onClose} title="Orden">
        <Harness />
      </Modal>,
    );
    open();
    press(button('Primero'), 'Escape');
    closed();
    expect(onClose).not.toHaveBeenCalled();
  });

  it('otras teclas no la cierran y siguen subiendo', () => {
    const outer = vi.fn();
    render(
      <div onKeyDown={outer}>
        <Harness />
      </div>,
    );
    open();
    press(button('Primero'), 'a');
    press(trigger(), 'a');
    expect(panel()).toBeInTheDocument();
    expect(outer).toHaveBeenCalledTimes(2);
  });

  it('un clic afuera cierra y el foco queda donde se hizo clic', () => {
    render(<Harness onReason={reasons} />);
    open();
    click(button('Después'));
    expect(reasons.mock.calls).toEqual([['outside']]);
    closed();
    expect(button('Después')).toHaveFocus();
  });

  it('un clic en el fondo de la página no devuelve el foco al botón', () => {
    render(<Harness onReason={reasons} />);
    open();
    fireEvent.mouseDown(document.body);
    closed();
    expect(trigger()).not.toHaveFocus();
  });

  it('un clic adentro, también en texto suelto, no la cierra', () => {
    render(<Harness onReason={reasons} />);
    open();
    fireEvent.mouseDown(screen.getByText('Texto suelto'));
    fireEvent.mouseDown(panel());
    expect(panel()).toBeInTheDocument();
    expect(reasons).not.toHaveBeenCalled();
  });

  it('un clic en el propio botón la cierra una vez y no la vuelve a abrir', () => {
    render(<Harness onReason={reasons} />);
    open();
    open();
    closed();
    expect(reasons).not.toHaveBeenCalled();
  });

  it('cerrada desde adentro, el foco vuelve al botón', () => {
    render(<Harness onReason={reasons} />);
    open();
    click(button('Último'));
    closed();
    expect(trigger()).toHaveFocus();
  });

  it('cerrada después de un clic afuera que no la cerró, el foco igual vuelve al botón', () => {
    function Stubborn() {
      const [isOpen, setOpen] = useState(true);
      const menu = usePopover();
      return (
        <>
          <button type="button" {...menu.triggerProps}>
            Abrir
          </button>
          <Popover {...menu.popoverProps} open={isOpen} onClose={() => {}} label="Comunicados">
            <button type="button" onClick={() => setOpen(false)}>
              Listo
            </button>
          </Popover>
        </>
      );
    }
    render(<Stubborn />);
    fireEvent.mouseDown(document.body);
    click(button('Listo'));
    expect(trigger()).toHaveFocus();
  });

  it('si al cerrar desde adentro otra cosa toma el foco, no se lo saca', () => {
    function Opens() {
      const menu = usePopover({ defaultOpen: true });
      const [dialog, setDialog] = useState(false);
      return (
        <>
          <button type="button" {...menu.triggerProps}>
            Abrir
          </button>
          <Popover {...menu.popoverProps} label="Comunicados">
            <button
              type="button"
              onClick={() => {
                menu.setOpen(false);
                setDialog(true);
              }}
            >
              Ver
            </button>
          </Popover>
          <Dialog open={dialog} onClose={() => setDialog(false)} title="Comunicado">
            <input aria-label="Respuesta" />
          </Dialog>
        </>
      );
    }
    render(<Opens />);
    click(button('Ver'));
    expect(screen.getByRole('textbox')).toHaveFocus();
    // Y al cerrar el diálogo, vuelve al botón de la ventanita.
    press(screen.getByRole('textbox'), 'Escape');
    expect(trigger()).toHaveFocus();
  });

  it('si el foco se va a otro lado, se cierra y no lo trae de vuelta', () => {
    render(<Harness onReason={reasons} />);
    open();
    focus(button('Después'));
    expect(reasons.mock.calls).toEqual([['blur']]);
    closed();
    expect(button('Después')).toHaveFocus();
  });

  it('que el foco vuelva al botón no la cierra', () => {
    render(<Harness onReason={reasons} />);
    open();
    focus(trigger());
    expect(panel()).toBeInTheDocument();
    expect(reasons).not.toHaveBeenCalled();
  });

  it.each([
    ['Tab en el último', 'Último', false],
    ['Mayús+Tab en el primero', 'Primero', true],
  ])('%s: vuelve al botón y se cierra', (_, from, shiftKey) => {
    render(<Harness onReason={reasons} />);
    open();
    focus(button(from));
    expect(press(button(from), 'Tab', { shiftKey })).toBe(false);
    expect(reasons.mock.calls).toEqual([['blur']]);
    closed();
    expect(trigger()).toHaveFocus();
  });

  it.each([
    ['Tab en el primero', 'Primero', false],
    ['Mayús+Tab en el último', 'Último', true],
  ])('%s: sigue adentro', (_, from, shiftKey) => {
    const outer = vi.fn();
    render(
      <div onKeyDown={outer}>
        <Harness onReason={reasons} />
      </div>,
    );
    open();
    focus(button(from));
    expect(press(button(from), 'Tab', { shiftKey })).toBe(true);
    expect(panel()).toBeInTheDocument();
    expect(outer).not.toHaveBeenCalled();
  });

  it('Mayús+Tab estando en la ventanita, o Tab sin nada enfocable, también cierran', () => {
    const { unmount } = render(<Harness defaultOpen initialFocus="panel" onReason={reasons} />);
    press(panel(), 'Tab', { shiftKey: true });
    closed();
    unmount();
    render(
      <Harness defaultOpen onReason={reasons}>
        <p>Nada</p>
      </Harness>,
    );
    press(panel(), 'Tab');
    closed();
    expect(reasons.mock.calls).toEqual([['blur'], ['blur']]);
  });

  /** Una ventanita cuyo dueño no la cierra cuando ella lo pide. */
  function Ignoring({ onClose }: { onClose: (reason: string) => void }) {
    const menu = usePopover();
    return (
      <>
        <button type="button" {...menu.triggerProps}>
          Abrir
        </button>
        <button type="button">Después</button>
        <Popover {...menu.popoverProps} open onClose={onClose} label="Comunicados">
          <button type="button">Único</button>
        </Popover>
      </>
    );
  }

  it('un clic afuera en algo enfocable avisa una sola vez', () => {
    render(<Ignoring onClose={reasons} />);
    click(button('Después'));
    expect(reasons.mock.calls).toEqual([['outside']]);
  });

  it('si no la cerraron y el foco volvió adentro, al irse avisa otra vez', () => {
    render(<Ignoring onClose={reasons} />);
    fireEvent.mouseDown(document.body);
    act(() => button('Único').blur());
    focus(button('Único'));
    focus(button('Después'));
    expect(reasons.mock.calls).toEqual([['outside'], ['blur']]);
  });

  it('con Tab al final el foco va al botón aunque todavía no la hayan cerrado', () => {
    render(<Ignoring onClose={reasons} />);
    press(button('Único'), 'Tab');
    expect(button('Abrir')).toHaveFocus();
  });

  it('abierta de entrada adentro de un diálogo, el foco inicial del diálogo no la cierra', () => {
    render(
      <Dialog open onClose={() => {}} title="Orden">
        <Harness defaultOpen onReason={reasons} />
      </Dialog>,
    );
    expect(panel()).toBeInTheDocument();
    expect(button('Primero')).toHaveFocus();
    expect(reasons).not.toHaveBeenCalled();
  });

  it('cerrada no escucha: ni clics ni foco avisan nada', () => {
    render(<Harness onReason={reasons} />);
    open();
    open();
    fireEvent.mouseDown(document.body);
    focus(button('Después'));
    expect(reasons).not.toHaveBeenCalled();
  });
});

describe('Popover: lo que se abre adentro', () => {
  const options = [
    { value: 'a', label: 'Central' },
    { value: 'b', label: 'Oeste' },
  ];

  function Form({ onReason }: { onReason: (reason: string) => void }) {
    const [value, setValue] = useState('a');
    return (
      <Harness defaultOpen onReason={onReason}>
        <Select label="Sede" options={options} value={value} onChange={setValue} />
      </Harness>
    );
  }

  it('elegir en un Select de adentro (cuelga del body) no la cierra', () => {
    const reasons = vi.fn();
    render(<Form onReason={reasons} />);
    click(screen.getByRole('combobox'));
    const option = screen.getByRole('option', { name: 'Oeste' });
    expect(panel()).not.toContainElement(option);
    click(option);
    expect(panel()).toBeInTheDocument();
    expect(screen.getByRole('combobox')).toHaveTextContent('Oeste');
    expect(reasons).not.toHaveBeenCalled();
  });

  it('Escape con la lista abierta cierra la lista y no la ventanita', () => {
    render(<Form onReason={vi.fn()} />);
    click(screen.getByRole('combobox'));
    press(screen.getByRole('combobox'), 'Escape');
    expect(screen.queryByRole('listbox')).toBeNull();
    expect(panel()).toBeInTheDocument();
  });

  it('un Menu de adentro lleva el foco afuera del DOM de la ventanita sin cerrarla', () => {
    const reasons = vi.fn();
    const onSelect = vi.fn();
    render(
      <Harness defaultOpen onReason={reasons}>
        <Menu trigger="Más" items={[{ id: 'x', label: 'Borrar', onSelect }]} />
      </Harness>,
    );
    click(button('Más'));
    const item = screen.getByRole('menuitem', { name: 'Borrar' });
    expect(panel()).not.toContainElement(item);
    expect(item).toHaveFocus();
    click(item);
    expect(onSelect).toHaveBeenCalled();
    expect(panel()).toBeInTheDocument();
    expect(reasons).not.toHaveBeenCalled();
  });
});

describe('Popover: dónde queda', () => {
  const place = () => [panel().style.top, panel().style.left, panel().getAttribute('data-side')];
  const show = (props: Partial<PopoverProps> = {}) => render(<Harness defaultOpen {...props} />);

  it('por defecto abajo, alineada al inicio y a 4 px', () => {
    show();
    expect(panel().style.position).toBe('fixed');
    expect(panel().style.visibility).toBe('');
    expect(place()).toEqual(['144px', '200px', 'bottom']);
    expect(panel()).toHaveClass('origin-top-left');
  });

  it('con lugar de los dos lados va abajo', () => {
    anchorBox = { top: 300, left: 200, width: 40, height: 40 };
    show();
    expect(place()).toEqual(['344px', '200px', 'bottom']);
  });

  it('controlada y sin `instant`, se anima y queda oculta mientras no tiene de dónde colgarse', () => {
    render(
      <Popover open onClose={() => {}} anchorRef={{ current: null }} label="Comunicados">
        <button type="button">Uno</button>
      </Popover>,
    );
    const node = document.querySelector<HTMLElement>('[role="dialog"]')!;
    expect(node.style.visibility).toBe('hidden');
    expect(node).not.toHaveAttribute('data-instant');
    expect(node).toHaveClass('starting:opacity-0');
    expect(document.body).toHaveFocus();
  });

  it('el borde cuenta para decidir si entra', () => {
    vi.spyOn(Element.prototype, 'scrollHeight', 'get').mockImplementation(() => 246);
    vi.spyOn(Element.prototype, 'clientHeight', 'get').mockImplementation(() => 190);
    anchorBox = { top: 400, left: 200, width: 40, height: 40 };
    show();
    expect(panel()).toHaveAttribute('data-side', 'top');
  });

  it.each([
    [{ align: 'end' }, '144px', '8px', 'bottom', 'origin-top-right'],
    [{ align: 'center' }, '144px', '70px', 'bottom', 'origin-top'],
    [{ offset: 10 }, '150px', '200px', 'bottom', 'origin-top-left'],
    [{ side: 'right' }, '100px', '244px', 'right', 'origin-top-left'],
    [{ side: 'right', align: 'end' }, '8px', '244px', 'right', 'origin-bottom-left'],
    [{ side: 'right', align: 'center' }, '20px', '244px', 'right', 'origin-left'],
  ] as const)('%o', (props, top, left, side, origin) => {
    show(props as Partial<PopoverProps>);
    expect(place()).toEqual([top, left, side]);
    expect(panel()).toHaveClass(origin);
  });

  it.each([
    ['top', 'start', '96px', '600px', 'origin-bottom-left'],
    ['top', 'end', '96px', '340px', 'origin-bottom-right'],
    ['top', 'center', '96px', '470px', 'origin-bottom'],
    ['left', 'start', '300px', '296px', 'origin-top-right'],
    ['left', 'end', '140px', '296px', 'origin-bottom-right'],
    ['left', 'center', '220px', '296px', 'origin-right'],
  ] as const)('%s %s', (side, align, top, left, origin) => {
    anchorBox = { top: 300, left: 600, width: 40, height: 40 };
    show({ side, align });
    expect(place()).toEqual([top, left, side]);
    expect(panel()).toHaveClass(origin);
  });

  it('da la vuelta si no entra', () => {
    anchorBox = { top: 600, left: 200, width: 40, height: 40 };
    show();
    expect(place()).toEqual(['396px', '200px', 'top']);
    expect(panel()).toHaveClass('origin-bottom-left');
  });

  it('el alto máximo es el lugar que hay de ese lado, y arriba se apoya en el botón', () => {
    size = { width: 300, height: 1000 };
    show();
    expect(panel().style.maxHeight).toBe('548px');
    expect(place()).toEqual(['144px', '200px', 'bottom']);
    cleanup();
    anchorBox = { top: 500, left: 200, width: 40, height: 40 };
    show();
    expect(panel().style.maxHeight).toBe('488px');
    expect(place()).toEqual(['8px', '200px', 'top']);
  });

  it('a los costados el alto máximo es la ventana menos 16 px', () => {
    show({ side: 'right' });
    expect(panel().style.maxHeight).toBe('684px');
  });

  it('el alto natural incluye el borde y no lo que ya se recortó', () => {
    vi.spyOn(Element.prototype, 'scrollHeight', 'get').mockImplementation(() => 1000);
    vi.spyOn(Element.prototype, 'clientHeight', 'get').mockImplementation(() => 198);
    anchorBox = { top: 500, left: 200, width: 40, height: 40 };
    show({ side: 'top' });
    expect(place()).toEqual(['8px', '200px', 'top']);
    expect(panel().style.maxHeight).toBe('488px');
  });

  it('sin width toma el del contenido hasta 380; nunca más que la ventana menos 16', () => {
    show();
    expect(panel().style.width).toBe('max-content');
    expect(panel().style.maxWidth).toBe('380px');
    cleanup();
    show({ width: 500 });
    expect(panel().style.width).toBe('500px');
    expect(panel().style.maxWidth).toBe('984px');
    cleanup();
    vi.stubGlobal('innerWidth', 360);
    show({ width: 500 });
    expect(panel().style.width).toBe('344px');
    cleanup();
    show();
    expect(panel().style.maxWidth).toBe('344px');
  });

  it('sigue al botón cuando se mueve la página', () => {
    show();
    anchorBox = { top: 50, left: 200, width: 40, height: 40 };
    fireEvent.scroll(window);
    expect(panel().style.top).toBe('94px');
  });

  it('se vuelve a ubicar si el contenido cambia de tamaño solo', () => {
    const observed: Element[] = [];
    const disconnect = vi.fn();
    let notify = () => {};
    vi.stubGlobal(
      'ResizeObserver',
      class {
        constructor(callback: () => void) {
          notify = callback;
        }
        observe(node: Element) {
          observed.push(node);
        }
        disconnect = disconnect;
      },
    );
    anchorBox = { top: 500, left: 200, width: 40, height: 40 };
    show({ side: 'top' });
    expect(panel().style.top).toBe('296px');
    expect(observed).toContain(panel().firstElementChild);
    size = { width: 300, height: 100 };
    act(() => notify());
    expect(panel().style.top).toBe('396px');
    press(panel(), 'Escape');
    expect(disconnect).toHaveBeenCalled();
  });
});

describe('Popover con IconButton', () => {
  it('triggerProps entra en IconButton (referencia incluida)', () => {
    function Bell() {
      const menu = usePopover();
      return (
        <>
          <IconButton label="Comunicados" tooltip={false} icon={<svg />} {...menu.triggerProps} />
          <Popover {...menu.popoverProps} label="Avisos">
            <button type="button">Ver</button>
          </Popover>
        </>
      );
    }
    render(<Bell />);
    click(button('Comunicados'));
    press(button('Ver'), 'Escape');
    expect(button('Comunicados')).toHaveFocus();
  });
});
