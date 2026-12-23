/**
 * Lo que DEVA le pide a sus menús además de lo básico (menu.test.tsx): grupos con título, detalle, atajo, opción
 * elegida, cabecera, otro botón, ancho, alto de la ventana y el menú de clic derecho.
 */
import '@testing-library/jest-dom/vitest';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { act, cleanup, fireEvent, render, screen, within } from '@testing-library/react';
import { Button, ContextMenu, Dialog, IconButton, Menu } from '../src/ui';
import type { MenuEntry } from '../src/ui';

const view = { width: 1366, height: 768 };
const size = { width: 320, height: 400 };
const anchor = { left: 600, top: 100, width: 40, height: 40 };

beforeEach(() => {
  Object.assign(size, { width: 320, height: 400 });
  Object.assign(anchor, { left: 600, top: 100 });
  vi.spyOn(HTMLElement.prototype, 'getBoundingClientRect').mockImplementation(function () {
    const { left, top, width, height } = anchor;
    return { left, top, width, height, right: left + width, bottom: top + height, x: left, y: top } as DOMRect;
  });
  vi.spyOn(HTMLElement.prototype, 'offsetWidth', 'get').mockImplementation(() => size.width);
  vi.spyOn(HTMLElement.prototype, 'offsetHeight', 'get').mockImplementation(() => size.height);
  vi.spyOn(Element.prototype, 'scrollHeight', 'get').mockImplementation(() => size.height);
  vi.stubGlobal('innerWidth', view.width);
  vi.stubGlobal('innerHeight', view.height);
});
afterEach(() => {
  cleanup();
  vi.restoreAllMocks();
  vi.unstubAllGlobals();
});

const menu = () => screen.getByRole('menu');
const press = (target: Element, key: string, init: object = {}) => fireEvent.keyDown(target, { key, ...init });
const open = (name = 'Acciones') => {
  const button = screen.getByRole('button', { name });
  act(() => button.focus());
  fireEvent.click(button, { detail: 1 });
  return button;
};

const noop = () => undefined;
const grouped: MenuEntry[] = [
  { type: 'label', label: 'Resultados' },
  { id: 'load', label: 'Cargar', onSelect: noop },
  { id: 'print', label: 'Imprimir', onSelect: noop },
  { type: 'label', label: 'Zona de riesgo' },
  { id: 'cancel', label: 'Anular', tone: 'danger', onSelect: noop },
  'separator',
  { id: 'help', label: 'Ayuda', onSelect: noop },
];

const show = (items: MenuEntry[], extra: object = {}) =>
  render(<Menu trigger="Más" triggerLabel="Acciones" items={items} {...extra} />);

describe('Menu: grupos con título', () => {
  it('lo que sigue a un título queda en un grupo con ese nombre, hasta el próximo título o separador', () => {
    show(grouped);
    open();
    const names = (group: string) =>
      within(screen.getByRole('group', { name: group }))
        .getAllByRole('menuitem')
        .map((node) => node.textContent);
    expect(names('Resultados')).toEqual(['Cargar', 'Imprimir']);
    expect(names('Zona de riesgo')).toEqual(['Anular']);
    expect(screen.getByRole('menuitem', { name: 'Ayuda' }).closest('[role="group"]')).toBeNull();
    expect(screen.getAllByRole('group')).toHaveLength(2);
  });

  it('las flechas pasan de un grupo a otro, sin parar en los títulos', () => {
    show(grouped);
    open();
    const names: (string | null)[] = [];
    for (let i = 0; i < 4; i += 1) {
      names.push(document.activeElement!.textContent);
      press(document.activeElement!, 'ArrowDown');
    }
    expect(names).toEqual(['Cargar', 'Imprimir', 'Anular', 'Ayuda']);
  });
});

describe('Menu: acciones entre títulos', () => {
  it('cada una ejecuta la suya, también la primera y la última', () => {
    const first = vi.fn();
    const last = vi.fn();
    show([
      { type: 'label', label: 'Uno' },
      { id: 'a', label: 'Primera', onSelect: first },
      { type: 'label', label: 'Dos' },
      { id: 'b', label: 'Última', onSelect: last },
    ]);
    open();
    fireEvent.click(screen.getByRole('menuitem', { name: 'Primera' }));
    expect(first).toHaveBeenCalledTimes(1);
    open();
    press(document.activeElement!, 'End');
    press(document.activeElement!, 'Enter');
    expect(last).toHaveBeenCalledTimes(1);
  });

  it('Inicio va a la primera habilitada, no a una apagada que esté antes', () => {
    show([
      { id: 'a', label: 'Apagada', disabled: true, onSelect: noop },
      { id: 'b', label: 'Primera', onSelect: noop },
      { id: 'c', label: 'Otra', onSelect: noop },
    ]);
    open();
    press(document.activeElement!, 'End');
    press(document.activeElement!, 'Home');
    expect(screen.getByRole('menuitem', { name: 'Primera' })).toHaveFocus();
  });
});

describe('Menu: detalle, atajo, elegida y tono', () => {
  const items: MenuEntry[] = [
    { id: 'a', label: 'Imprimir', description: 'Faltan resultados', disabled: true, onSelect: noop },
    { id: 'b', label: 'Guardar', shortcut: 'Ctrl+G', onSelect: noop },
    { id: 'c', label: 'Compacta', selected: true, onSelect: noop },
    { id: 'd', label: 'Amplia', selected: false, onSelect: noop },
    { id: 'e', label: 'Anular', tone: 'warn', icon: <svg data-testid="warn" />, onSelect: noop },
    { id: 'f', label: 'Liberar', tone: 'ok', icon: <svg data-testid="ok" />, onSelect: noop },
    { id: 'g', label: 'Borrar', tone: 'danger', icon: <svg data-testid="danger" />, onSelect: noop },
  ];

  it('el detalle describe a la acción y no forma parte del nombre', () => {
    show(items);
    open();
    const item = screen.getByRole('menuitem', { name: 'Imprimir' });
    expect(item).toHaveAccessibleDescription('Faltan resultados');
    expect(screen.getByRole('menuitem', { name: 'Guardar' })).not.toHaveAttribute('aria-describedby');
  });

  it('el detalle de una apagada no se atenúa: es la explicación', () => {
    show(items);
    open();
    const item = screen.getByRole('menuitem', { name: 'Imprimir' });
    expect(screen.getByText('Imprimir').closest('[class*="opacity-50"]')).not.toBeNull();
    expect(screen.getByText('Faltan resultados').closest('[class*="opacity-50"]')).toBeNull();
    expect(item).toHaveAttribute('aria-disabled', 'true');
  });

  it('el atajo se ve, no entra en el nombre y se anuncia con aria-keyshortcuts', () => {
    show(items);
    open();
    const item = screen.getByRole('menuitem', { name: 'Guardar' });
    expect(item).toHaveAttribute('aria-keyshortcuts', 'Ctrl+G');
    expect(within(item).getByText('Ctrl+G')).toHaveAttribute('aria-hidden', 'true');
  });

  it('con `selected` es una opción marcable, con tilde sólo la elegida', () => {
    show(items);
    open();
    const chosen = screen.getByRole('menuitemradio', { name: 'Compacta' });
    const other = screen.getByRole('menuitemradio', { name: 'Amplia' });
    expect(chosen).toHaveAttribute('aria-checked', 'true');
    expect(other).toHaveAttribute('aria-checked', 'false');
    expect(chosen.querySelector('[data-check] svg')).not.toBeNull();
    expect(other.querySelector('[data-check] svg')).toBeNull();
    expect(screen.getByRole('menuitem', { name: 'Guardar' })).not.toHaveAttribute('aria-checked');
  });

  it('las marcables también se recorren con las flechas y se eligen con Enter', () => {
    const onSelect = vi.fn();
    show([
      { id: 'c', label: 'Compacta', selected: true, onSelect: noop },
      { id: 'd', label: 'Amplia', selected: false, onSelect },
    ]);
    open();
    press(document.activeElement!, 'ArrowDown');
    press(document.activeElement!, 'Enter');
    expect(onSelect).toHaveBeenCalledTimes(1);
  });

  it('warn y ok pintan sólo el ícono; danger pinta también el texto', () => {
    show(items);
    open();
    expect(screen.getByTestId('warn').parentElement).toHaveClass('text-deva-warn');
    expect(screen.getByTestId('ok').parentElement).toHaveClass('text-deva-ok');
    expect(screen.getByTestId('danger').parentElement).not.toHaveClass('text-deva-ink-soft');
    expect(screen.getByRole('menuitem', { name: 'Anular' })).toHaveClass('text-deva-ink');
    expect(screen.getByRole('menuitem', { name: 'Liberar' })).toHaveClass('text-deva-ink');
    expect(screen.getByRole('menuitem', { name: 'Borrar' })).toHaveClass('text-deva-danger');
  });

  it('las acciones miden 32 px de alto como mínimo', () => {
    show(items);
    open();
    expect(screen.getByRole('menuitem', { name: 'Guardar' })).toHaveClass('min-h-8');
  });
});

describe('Menu: cabecera, botón propio y tamaño', () => {
  it('la cabecera describe al menú y queda fija arriba', () => {
    show(grouped, { header: <p>Orden 245 · Pérez Ana</p> });
    open();
    expect(menu()).toHaveAccessibleDescription('Orden 245 · Pérez Ana');
    expect(screen.getByText('Orden 245 · Pérez Ana').parentElement).toHaveClass('sticky', 'top-0');
    expect(menu()).toHaveClass('pb-1');
    expect(menu()).not.toHaveClass('py-1');
    expect(menu().style.scrollPaddingTop).toBe('400px');
  });

  it('sin cabecera no hay descripción', () => {
    show(grouped);
    open();
    expect(menu()).not.toHaveAttribute('aria-describedby');
    expect(menu()).toHaveClass('py-1');
  });

  it('`renderTrigger` deja abrirlo con un Button', () => {
    render(
      <Menu
        renderTrigger={(props) => (
          <Button {...props} variant="outline">
            Más acciones
          </Button>
        )}
        items={grouped}
      />,
    );
    const button = screen.getByRole('button', { name: 'Más acciones' });
    expect(button).toHaveAttribute('aria-haspopup', 'menu');
    expect(button).toHaveAttribute('aria-expanded', 'false');
    act(() => button.focus());
    press(button, 'ArrowDown');
    expect(button).toHaveAttribute('aria-expanded', 'true');
    expect(button).toHaveAttribute('aria-controls', menu().id);
    expect(menu()).toHaveAccessibleName('Más acciones');
    press(document.activeElement!, 'Escape');
    expect(button).toHaveFocus();
    expect(fireEvent.keyUp(button, { key: ' ' })).toBe(false);
    fireEvent.click(button);
    expect(menu()).toBeInTheDocument();
  });

  it('`renderTrigger` con un IconButton: nombre del botón y `disabled`', () => {
    const trigger = (disabled: boolean) => (
      <Menu
        disabled={disabled}
        renderTrigger={(props) => <IconButton {...props} label="Acciones" icon={<svg />} />}
        items={grouped}
      />
    );
    const { rerender } = render(trigger(false));
    open();
    expect(menu()).toHaveAccessibleName('Acciones');
    rerender(trigger(true));
    expect(screen.getByRole('button', { name: 'Acciones' })).toBeDisabled();
    expect(screen.queryByRole('menu')).toBeNull();
  });

  it('`width` fija el ancho; sin él mide lo que su contenido, con un mínimo', () => {
    const { unmount } = show(grouped, { width: 320 });
    open();
    expect(menu().style.width).toBe('320px');
    expect(menu().style.minWidth).toBe('');
    expect(menu().style.maxWidth).toBe('320px');
    unmount();
    show(grouped);
    open();
    expect(menu().style.width).toBe('max-content');
    expect(menu().style.minWidth).toBe('11rem');
    expect(menu().style.maxWidth).toBe('360px');
  });

  it('nunca es más ancho que la ventana', () => {
    vi.stubGlobal('innerWidth', 300);
    show(grouped, { width: 320 });
    open();
    expect(menu().style.width).toBe('276px');
    expect(menu().style.maxWidth).toBe('276px');
  });

  it('el alto máximo es el de la ventana menos 24 px', () => {
    show(grouped);
    open();
    expect(menu().style.maxHeight).toBe('744px');
  });
});

describe('Menu: ubicación', () => {
  it('abajo del botón, a 4 px, alineado al inicio o al final', () => {
    const { unmount } = show(grouped);
    open();
    expect([menu().style.top, menu().style.left]).toEqual(['144px', '600px']);
    expect(menu()).toHaveAttribute('data-side', 'bottom');
    expect(menu()).toHaveClass('origin-top-left');
    unmount();
    show(grouped, { align: 'end' });
    open();
    expect([menu().style.top, menu().style.left]).toEqual(['144px', '320px']);
    expect(menu()).toHaveClass('origin-top-right');
  });

  it('si abajo no entra y arriba sí, va arriba', () => {
    anchor.top = 700;
    show(grouped);
    open();
    expect(menu().style.top).toBe('296px');
    expect(menu()).toHaveAttribute('data-side', 'top');
    expect(menu()).toHaveClass('origin-bottom-left');
  });

  const place = () => [menu().style.top, menu().style.left, menu().getAttribute('data-side')];
  const resize = () => act(() => void window.dispatchEvent(new Event('resize')));

  it('si no entra ni arriba ni abajo, va al costado derecho del botón, sin taparlo', () => {
    size.height = 600;
    anchor.top = 200;
    show(grouped);
    open();
    // A 4 px del borde derecho del botón (640); arriba se alinea con él hasta donde deja la ventana.
    expect(place()).toEqual(['156px', '644px', 'right']);
    expect(menu()).toHaveClass('origin-left');
    expect(menu()).not.toHaveClass('origin-top-left');
  });

  it('sin lugar a la derecha, va a la izquierda', () => {
    size.height = 600;
    Object.assign(anchor, { left: 1200, top: 200 });
    show(grouped, { align: 'end' });
    open();
    expect(place()).toEqual(['156px', '876px', 'left']);
    expect(menu()).toHaveClass('origin-right');
    expect(menu()).not.toHaveClass('origin-top-right');
  });

  it('si tampoco entra a ningún costado, se corre hasta entrar entero tapando el botón', () => {
    vi.stubGlobal('innerWidth', 600);
    size.height = 600;
    Object.assign(anchor, { left: 280, top: 400 });
    show(grouped);
    open();
    // 400 - 4 - 600 se saldría por arriba: queda en el margen de 12 px.
    expect(place()).toEqual(['12px', '268px', 'top']);
    anchor.top = 200;
    resize();
    // Abajo: 244 + 600 se pasa; se corre hasta terminar en 768 - 12.
    expect(place()).toEqual(['156px', '268px', 'bottom']);
    expect(menu()).toHaveClass('origin-top-left');
    // Con más aire a la izquierda que a la derecha, pero sin que alcance: tampoco se sale por ahí.
    anchor.left = 300;
    resize();
    expect(place()).toEqual(['156px', '268px', 'bottom']);
  });

  it('si al correrlo no llega a tapar el botón, se queda abajo o arriba', () => {
    size.height = 514;
    anchor.top = 200;
    show(grouped);
    open();
    // Con la separación no entra, pero de 242 a 756 no pisa el botón, que termina en 240.
    expect(place()).toEqual(['242px', '600px', 'bottom']);
    size.height = 386;
    anchor.top = 400;
    resize();
    // De 12 a 398: queda arriba del botón, que empieza en 400.
    expect(place()).toEqual(['12px', '600px', 'top']);
  });

  it('recortado, cuenta el alto del contenido y no el que se ve', () => {
    vi.spyOn(Element.prototype, 'scrollHeight', 'get').mockImplementation(() => 600);
    anchor.top = 200;
    show(grouped);
    open();
    // Con 400 (lo que se ve) entraría en 244; con 600 se corre hasta terminar en 756.
    expect(menu().style.top).toBe('156px');
  });

  it('un menú más alto que la ventana arranca arriba', () => {
    size.height = 1200;
    show(grouped);
    open();
    expect(menu().style.top).toBe('12px');
  });

  it('el segundo clic de una seguidilla no ejecuta la acción ni cierra', () => {
    const onSelect = vi.fn();
    show([{ id: 'a', label: 'Anular', onSelect }]);
    open();
    const item = screen.getByRole('menuitem', { name: 'Anular' });
    fireEvent.click(item, { detail: 2 });
    fireEvent.click(item, { detail: 3 });
    expect(onSelect).not.toHaveBeenCalled();
    expect(menu()).toBeInTheDocument();
  });

  it.each([
    ['un clic normal', 1],
    ['un clic sintético o de teclado', 0],
  ])('%s sí la ejecuta', (_, detail) => {
    const onSelect = vi.fn();
    show([{ id: 'a', label: 'Anular', onSelect }]);
    open();
    fireEvent.click(screen.getByRole('menuitem', { name: 'Anular' }), { detail });
    expect(onSelect).toHaveBeenCalledTimes(1);
    expect(screen.queryByRole('menu')).toBeNull();
  });

  it('abierto con el mouse se anima; con el teclado, no', () => {
    show(grouped);
    const button = open();
    expect(menu()).not.toHaveAttribute('data-instant');
    expect(menu()).toHaveClass('starting:opacity-0');
    press(document.activeElement!, 'Escape');
    press(button, 'Enter');
    expect(menu()).toHaveAttribute('data-instant');
    expect(menu()).not.toHaveClass('starting:opacity-0');
    press(document.activeElement!, 'Escape');
    fireEvent.click(button, { detail: 0 });
    expect(menu()).toHaveAttribute('data-instant');
  });
});

describe('ContextMenu', () => {
  const setup = (extra: object = {}) => {
    const hide = vi.fn();
    const items: MenuEntry[] = [
      { id: 'window', label: 'Abrir en otra ventana', onSelect: noop },
      { id: 'hide', label: 'Ocultar del menú', onSelect: hide },
    ];
    const utils = render(
      <>
        <p>afuera</p>
        <ContextMenu label="Pacientes" items={items} {...extra}>
          <a href="#pacientes">
            <span>Pacientes</span>
          </a>
        </ContextMenu>
      </>,
    );
    return { ...utils, hide, link: screen.getByRole('link', { name: 'Pacientes' }) };
  };
  const rightClick = (target: Element, x = 200, y = 150) =>
    fireEvent.contextMenu(target, { clientX: x, clientY: y, button: 2 });

  it('no agrega nada a la vista hasta que se pide', () => {
    const { container } = setup();
    expect(screen.queryByRole('menu')).toBeNull();
    expect(container.querySelector('a')!.parentElement).toHaveClass('contents');
  });

  it('el clic derecho lo abre en el punto del mouse, sin el menú del navegador', () => {
    const { link } = setup();
    expect(rightClick(link)).toBe(false);
    expect(menu()).toHaveAccessibleName('Pacientes');
    expect([menu().style.top, menu().style.left]).toEqual(['150px', '200px']);
    expect(screen.getByRole('menuitem', { name: 'Abrir en otra ventana' })).toHaveFocus();
    expect(menu()).not.toHaveAttribute('data-instant');
  });

  it('cerca del borde se corrige para no salirse de la ventana', () => {
    const { link } = setup();
    rightClick(link, 1300, 700);
    expect([menu().style.top, menu().style.left]).toEqual(['300px', '1034px']);
  });

  it('abierto en el punto del mouse no se corre al costado aunque lo tape', () => {
    size.height = 600;
    const { link } = setup();
    rightClick(link, 200, 200);
    expect([menu().style.top, menu().style.left]).toEqual(['156px', '200px']);
    expect(menu()).toHaveAttribute('data-side', 'bottom');
  });

  it('tampoco ejecuta con el segundo clic de una seguidilla', () => {
    const { link, hide } = setup();
    rightClick(link);
    fireEvent.click(screen.getByRole('menuitem', { name: 'Ocultar del menú' }), { detail: 2 });
    expect(hide).not.toHaveBeenCalled();
    expect(menu()).toBeInTheDocument();
  });

  it('otro clic derecho lo mueve', () => {
    const { link } = setup();
    rightClick(link);
    fireEvent.mouseDown(link, { button: 2 });
    rightClick(link, 220, 160);
    expect(screen.getAllByRole('menu')).toHaveLength(1);
    expect([menu().style.top, menu().style.left]).toEqual(['160px', '220px']);
  });

  it.each([
    ['ContextMenu', {}],
    ['F10', { shiftKey: true }],
  ])('con el teclado (%s) se abre junto al elemento con foco', (key, init) => {
    const { link } = setup();
    act(() => link.focus());
    expect(press(link, key, init)).toBe(false);
    expect([menu().style.top, menu().style.left]).toEqual(['140px', '600px']);
    expect(menu()).toHaveAttribute('data-instant');
  });

  it('F10 sin Mayús y otras teclas no lo abren', () => {
    const { link } = setup();
    expect(press(link, 'F10')).toBe(true);
    press(link, 'Enter');
    press(link, 'ArrowDown');
    expect(screen.queryByRole('menu')).toBeNull();
  });

  it('el segundo evento que manda el teclado cae en el menú y no abre el del navegador', () => {
    const { link } = setup();
    press(link, 'ContextMenu');
    expect(fireEvent.contextMenu(screen.getAllByRole('menuitem')[0])).toBe(false);
    expect(screen.getAllByRole('menu')).toHaveLength(1);
  });

  it.each(['Escape', 'Tab'])('%s lo cierra y devuelve el foco a donde estaba', (key) => {
    const { link } = setup();
    act(() => link.focus());
    rightClick(link.firstElementChild!);
    press(document.activeElement!, key);
    expect(screen.queryByRole('menu')).toBeNull();
    expect(link).toHaveFocus();
  });

  it('si el elemento no tenía el foco, igual lo recibe al cerrar', () => {
    const { link } = setup();
    rightClick(link.firstElementChild!);
    press(document.activeElement!, 'Escape');
    expect(link).toHaveFocus();
  });

  it('elegir ejecuta, cierra y deja el foco en el elemento', () => {
    const { link, hide } = setup();
    rightClick(link);
    fireEvent.click(screen.getByRole('menuitem', { name: 'Ocultar del menú' }));
    expect(hide).toHaveBeenCalledTimes(1);
    expect(screen.queryByRole('menu')).toBeNull();
    expect(link).toHaveFocus();
  });

  it('un clic afuera cierra sin llevarse el foco', () => {
    const { link } = setup();
    rightClick(link);
    fireEvent.mouseDown(screen.getByText('afuera'));
    expect(screen.queryByRole('menu')).toBeNull();
    expect(link).not.toHaveFocus();
  });

  it('si el foco se va, se cierra', () => {
    const { link } = setup();
    rightClick(link);
    act(() => link.focus());
    expect(screen.queryByRole('menu')).toBeNull();
  });

  it('si se apaga con el menú abierto, se cierra', () => {
    const items: MenuEntry[] = [{ id: 'a', label: 'Uno', onSelect: noop }];
    const view = (disabled: boolean) => (
      <ContextMenu label="Pacientes" items={items} disabled={disabled}>
        <a href="#p">Pacientes</a>
      </ContextMenu>
    );
    const { rerender } = render(view(false));
    rightClick(screen.getByRole('link'));
    rerender(view(true));
    expect(screen.queryByRole('menu')).toBeNull();
  });

  it('apagado deja el menú del navegador', () => {
    const { link } = setup({ disabled: true });
    expect(rightClick(link)).toBe(true);
    expect(press(link, 'ContextMenu')).toBe(true);
    expect(screen.queryByRole('menu')).toBeNull();
  });

  it('acepta cabecera y ancho', () => {
    const { link } = setup({ header: <p>Pacientes</p>, width: 240 });
    rightClick(link);
    expect(menu()).toHaveAccessibleDescription('Pacientes');
    expect(menu().style.width).toBe('240px');
  });

  it('el clic derecho dentro de una ventana que cuelga de los hijos no lo abre', () => {
    render(
      <ContextMenu label="Pacientes" items={[{ id: 'a', label: 'Uno', onSelect: noop }]}>
        <Dialog open title="Ficha" onClose={noop}>
          <p>Contenido</p>
        </Dialog>
      </ContextMenu>,
    );
    expect(rightClick(screen.getByText('Contenido'))).toBe(true);
    expect(screen.queryByRole('menu')).toBeNull();
  });
});
