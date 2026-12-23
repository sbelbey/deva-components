/**
 * Contrato del menú lateral (`SideNav`): el `Sidebar` de DEVA (angosto, se despliega al pasar el mouse, fijable,
 * submenús, avisos y clic derecho) y el de Nexus (siempre abierto), sin router.
 */
import '@testing-library/jest-dom/vitest';
import { useState } from 'react';
import { createPortal } from 'react-dom';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { act, cleanup, fireEvent, render, screen, within } from '@testing-library/react';
import { SideNav } from '../src/ui';
import type { NavEntry, SideNavProps } from '../src/ui';

const onHide = vi.fn();

const ENTRIES: NavEntry[] = [
  {
    id: 'ordenes',
    label: 'Órdenes',
    href: '/ordenes',
    icon: <svg data-testid="icono-ordenes" />,
    menu: [{ id: 'ocultar', label: 'Ocultar del menú', onSelect: onHide }],
  },
  { id: 'externos', label: 'Pedidos externos', href: '/externos', badge: 3, badgeLabel: '3 pedidos por resolver' },
  'separator',
  {
    id: 'resultados',
    label: 'Resultados',
    items: [
      { id: 'cargar', label: 'Cargar', href: '/cargar', badge: 2, badgeLabel: '2 sin cargar' },
      { id: 'imprimir', label: 'Imprimir', href: '/imprimir', badge: 0 },
    ],
  },
  {
    id: 'planillas',
    label: 'Planillas',
    items: [{ id: 'armar', label: 'Armar', href: '/armar' }],
  },
  { id: 'caja', label: 'Caja', href: '/caja', badge: 120 },
];

const menu = (props: Partial<SideNavProps> = {}) => (
  <>
    <SideNav label="Menú principal" entries={ENTRIES} activeId="ordenes" {...props} />
    <button type="button">Afuera</button>
  </>
);

const nav = () => screen.getByRole('navigation', { name: 'Menú principal' });
const state = () => nav().dataset.state;
const panel = () => nav().querySelector<HTMLElement>('[data-nav-panel]')!;
const link = (name: string | RegExp) => screen.getByRole('link', { name });
const group = (name: string | RegExp) => within(nav()).getByRole('button', { name });
const pass = (ms: number) => act(() => void vi.advanceTimersByTime(ms));
const enter = (pointerType = 'mouse') => fireEvent.pointerEnter(panel(), { pointerType });
const leave = () => fireEvent.pointerLeave(panel(), { pointerType: 'mouse' });
const focus = (element: HTMLElement) => act(() => element.focus());
/** Foco que viene de un clic: apretar y recién después enfocar. */
const clickFocus = (element: HTMLElement) => {
  fireEvent.pointerDown(element, { pointerType: 'mouse' });
  focus(element);
  fireEvent.pointerUp(element, { pointerType: 'mouse' });
};
const rightClick = (element: HTMLElement) => fireEvent.contextMenu(element, { clientX: 40, clientY: 40 });

// jsdom no calcula `:focus-visible`: por defecto el foco se ve, como al llegar con Tab.
let visibleFocus = true;
const matches = Element.prototype.matches;
beforeEach(() => {
  vi.useFakeTimers();
  onHide.mockReset();
  visibleFocus = true;
  Element.prototype.matches = function (selector: string) {
    return selector === ':focus-visible' ? visibleFocus : matches.call(this, selector);
  };
});
afterEach(() => {
  cleanup();
  vi.useRealTimers();
  Element.prototype.matches = matches;
});

describe('ítems y links', () => {
  it('es un nav con nombre y una lista con los links en orden', () => {
    render(menu());
    const list = within(nav()).getAllByRole('list')[0];
    expect(within(list).getAllByRole('listitem').length).toBeGreaterThan(3);
    expect(
      within(nav())
        .getAllByRole('link')
        .map((a) => a.getAttribute('href')),
    ).toEqual(['/ordenes', '/externos', '/caja']);
    expect(within(nav()).getByRole('separator')).toBeInTheDocument();
  });

  it('el activo lleva aria-current="page" y los demás no', () => {
    render(menu());
    expect(link('Órdenes')).toHaveAttribute('aria-current', 'page');
    expect(link(/Caja/)).not.toHaveAttribute('aria-current');
  });

  it('el nombre del link incluye el aviso; con 0 no se ve y más de 99 es «99+»', () => {
    render(menu());
    expect(link('Pedidos externos, 3 pedidos por resolver')).toHaveTextContent('3');
    expect(link('Caja, 120')).toHaveTextContent('99+');
    fireEvent.click(group(/Resultados/));
    enter();
    pass(80);
    fireEvent.click(group(/Resultados/));
    expect(link('Imprimir')).not.toHaveTextContent('0');
  });

  it('un ítem sin ícono muestra la primera letra y uno con ícono, el ícono', () => {
    render(menu());
    expect(link(/Caja/).querySelector('[data-nav-icon]')).toHaveTextContent('C');
    expect(within(link('Órdenes')).getByTestId('icono-ordenes')).toBeInTheDocument();
    expect(link('Órdenes').querySelector('[data-nav-icon]')).not.toHaveTextContent('Ó');
  });

  it('renderLink recibe href, className, aria-current, children y onClick', () => {
    const renderLink = vi.fn((item, props) => <a data-testid={`propio-${item.id}`} {...props} />);
    render(menu({ renderLink }));
    const props = renderLink.mock.calls.find(([item]) => item.id === 'ordenes')![1];
    expect(props).toMatchObject({ href: '/ordenes', 'aria-current': 'page' });
    expect(props.className).toEqual(expect.any(String));
    expect(props.className.length).toBeGreaterThan(0);
    expect(props.children).toBeTruthy();
    expect(props.onClick).toEqual(expect.any(Function));
    expect(screen.getByTestId('propio-ordenes')).toHaveAttribute('aria-current', 'page');
    expect(screen.getByTestId('propio-caja')).not.toHaveAttribute('aria-current');
  });

  it('cambiar un aviso no cierra el despliegue ni remonta el link', () => {
    const { rerender } = render(menu({ activeId: 'caja' }));
    focus(link(/Caja/));
    const before = link(/Pedidos externos/);
    const changed = ENTRIES.map((entry) =>
      entry !== 'separator' && entry.id === 'externos' ? { ...entry, badge: 0 } : entry,
    );
    rerender(menu({ activeId: 'caja', entries: changed }));
    expect(state()).toBe('expanded');
    expect(link('Pedidos externos')).toBe(before);
    expect(document.activeElement).toBe(link(/Caja/));
  });
});

describe('despliegue con el mouse', () => {
  it('arranca angosto, espera 80 ms para abrir y 200 ms para cerrar', () => {
    render(menu());
    expect(state()).toBe('collapsed');
    enter();
    pass(79);
    expect(state()).toBe('collapsed');
    pass(1);
    expect(state()).toBe('expanded');
    expect(nav()).not.toHaveAttribute('data-instant');
    leave();
    pass(199);
    expect(state()).toBe('expanded');
    pass(1);
    expect(state()).toBe('collapsed');
  });

  it('cruzarlo de paso no lo abre y salirse un poco no lo cierra', () => {
    render(menu());
    enter();
    pass(50);
    leave();
    pass(500);
    expect(state()).toBe('collapsed');
    enter();
    pass(80);
    leave();
    pass(150);
    enter();
    pass(500);
    expect(state()).toBe('expanded');
  });

  it('si el navegador no avisa la salida (cambió lo de abajo del mouse), se cierra al pasar por afuera', () => {
    render(menu({ header: <p>Área</p> }));
    enter();
    pass(80);
    const outside = screen.getByRole('button', { name: 'Afuera' });
    fireEvent.pointerOver(screen.getByText('Área'));
    pass(500);
    expect(state()).toBe('expanded');
    fireEvent.pointerOver(outside);
    pass(100);
    // Seguir moviendo el mouse afuera no estira la espera.
    fireEvent.pointerOver(document.body);
    pass(100);
    expect(state()).toBe('collapsed');
  });

  it('si la salida que no se avisó fue antes de abrirse, no se abre', () => {
    render(menu());
    enter();
    pass(30);
    fireEvent.pointerOver(screen.getByRole('button', { name: 'Afuera' }));
    pass(500);
    expect(state()).toBe('collapsed');
  });

  it('volver adentro antes de la espera cancela ese cierre', () => {
    render(menu());
    enter();
    pass(80);
    fireEvent.pointerOver(screen.getByRole('button', { name: 'Afuera' }));
    pass(100);
    fireEvent.pointerOver(link('Órdenes'));
    pass(500);
    expect(state()).toBe('expanded');
  });

  it('con el dedo no se despliega', () => {
    render(menu());
    enter('touch');
    pass(500);
    expect(state()).toBe('collapsed');
  });

  it('angosto reserva 72 px y desplegado flota sin empujar', () => {
    render(menu());
    expect(nav().style.width).toBe('72px');
    enter();
    pass(80);
    expect(nav().style.width).toBe('72px');
    expect(panel().style.width).toBe('270px');
    expect(panel().style.clipPath).toBe('inset(0 0px 0 0)');
    leave();
    pass(200);
    expect(panel().style.clipPath).toBe('inset(0 198px 0 0)');
  });

  it('el foco de un clic no lo deja abierto', () => {
    render(menu());
    clickFocus(link('Órdenes'));
    pass(500);
    expect(state()).toBe('collapsed');
  });
});

describe('despliegue con el teclado', () => {
  it('un foco que el navegador no marca como visible no lo despliega', () => {
    visibleFocus = false;
    render(menu());
    focus(link('Órdenes'));
    expect(state()).toBe('collapsed');
  });

  it('al entrar con Tab se despliega al instante y se cierra al salir', () => {
    render(menu());
    focus(link('Órdenes'));
    expect(state()).toBe('expanded');
    expect(nav()).toHaveAttribute('data-instant');
    focus(link(/Caja/));
    expect(state()).toBe('expanded');
    focus(screen.getByRole('button', { name: 'Afuera' }));
    expect(state()).toBe('collapsed');
  });

  it('Escape lo cierra aunque el foco siga adentro, y vuelve a abrir al entrar de nuevo', () => {
    render(menu());
    focus(link('Órdenes'));
    fireEvent.keyDown(link('Órdenes'), { key: 'Escape' });
    expect(state()).toBe('collapsed');
    focus(link(/Caja/));
    expect(state()).toBe('collapsed');
    focus(screen.getByRole('button', { name: 'Afuera' }));
    focus(link('Órdenes'));
    expect(state()).toBe('expanded');
  });

  it('Escape también cierra el que abrió el mouse', () => {
    render(menu());
    enter();
    pass(80);
    fireEvent.keyDown(document.body, { key: 'Escape' });
    expect(state()).toBe('collapsed');
    leave();
    pass(200);
    enter();
    pass(80);
    expect(state()).toBe('expanded');
  });

  it('otra tecla no lo cierra, ni un Escape que ya usó otro', () => {
    render(menu());
    focus(link('Órdenes'));
    fireEvent.keyDown(link('Órdenes'), { key: 'a' });
    expect(state()).toBe('expanded');
    const used = new KeyboardEvent('keydown', { key: 'Escape', bubbles: true, cancelable: true });
    used.preventDefault();
    act(() => void link('Órdenes').dispatchEvent(used));
    expect(state()).toBe('expanded');
  });

  it('Escape desde un ítem de un grupo devuelve el foco al grupo', () => {
    render(menu({ activeId: 'cargar' }));
    focus(link('Órdenes'));
    focus(link(/Cargar/));
    fireEvent.keyDown(link(/Cargar/), { key: 'Escape' });
    expect(state()).toBe('collapsed');
    expect(document.activeElement).toBe(group(/Resultados/));
  });
});

describe('fijar', () => {
  const pin = () => screen.getByRole('button', { name: /fijar/i });

  it('el botón dice lo que hace y marca aria-pressed', () => {
    const onPinnedChange = vi.fn();
    render(menu({ onPinnedChange }));
    expect(pin()).toHaveAccessibleName('Fijar el menú abierto');
    expect(pin()).toHaveAttribute('aria-pressed', 'false');
    fireEvent.click(pin());
    expect(onPinnedChange).toHaveBeenCalledWith(true);
    expect(pin()).toHaveAccessibleName('Dejar de fijar');
    expect(pin()).toHaveAttribute('aria-pressed', 'true');
    expect(state()).toBe('expanded');
  });

  it('fijado queda abierto y por defecto sigue flotando', () => {
    render(menu({ pinned: true }));
    expect(state()).toBe('expanded');
    expect(nav().style.width).toBe('72px');
    fireEvent.keyDown(document.body, { key: 'Escape' });
    expect(state()).toBe('expanded');
  });

  it('con pinnedPushes, fijado empuja el contenido', () => {
    const { rerender } = render(menu({ pinned: true, pinnedPushes: true }));
    expect(nav().style.width).toBe('270px');
    rerender(menu({ pinned: false, pinnedPushes: true }));
    expect(nav().style.width).toBe('72px');
  });

  it('controlado: manda la prop', () => {
    const onPinnedChange = vi.fn();
    render(menu({ pinned: false, onPinnedChange }));
    fireEvent.click(pin());
    expect(onPinnedChange).toHaveBeenCalledWith(true);
    expect(pin()).toHaveAttribute('aria-pressed', 'false');
  });

  it('en los modos fixed y collapsed no hay botón de fijar', () => {
    const { rerender } = render(menu({ mode: 'fixed' }));
    expect(screen.queryByRole('button', { name: /fijar/i })).toBeNull();
    rerender(menu({ mode: 'collapsed' }));
    expect(screen.queryByRole('button', { name: /fijar/i })).toBeNull();
  });
});

describe('modos', () => {
  it('fixed está siempre abierto, a 224 px o al ancho pedido', () => {
    const { rerender } = render(menu({ mode: 'fixed' }));
    expect(state()).toBe('expanded');
    expect(nav().style.width).toBe('224px');
    expect(panel().style.width).toBe('224px');
    rerender(menu({ mode: 'fixed', width: 300 }));
    expect(nav().style.width).toBe('300px');
    expect(panel().style.width).toBe('300px');
  });

  it('collapsed no se despliega ni con el mouse ni con el teclado', () => {
    render(menu({ mode: 'collapsed' }));
    enter();
    pass(500);
    focus(link('Órdenes'));
    expect(state()).toBe('collapsed');
    expect(nav().style.width).toBe('72px');
    expect(panel().style.width).toBe('72px');
  });

  it('angosto, el nombre sale en un globito a la derecha', () => {
    render(menu({ mode: 'collapsed' }));
    fireEvent.pointerEnter(link('Órdenes').parentElement!, { pointerType: 'mouse' });
    pass(400);
    const tip = screen.getByRole('tooltip');
    expect(tip).toHaveTextContent('Órdenes');
    expect(tip.parentElement).toHaveAttribute('data-side', 'right');
  });

  it('abierto no hay globito', () => {
    render(menu({ mode: 'fixed' }));
    fireEvent.pointerEnter(link('Órdenes').parentElement!, { pointerType: 'mouse' });
    pass(400);
    expect(screen.queryByRole('tooltip')).toBeNull();
  });
});

describe('header y footer', () => {
  it('reciben si está angosto', () => {
    const header = ({ collapsed }: { collapsed: boolean }) => <p>{collapsed ? 'arriba chico' : 'arriba grande'}</p>;
    render(menu({ header, footer: ({ collapsed }) => <p>{collapsed ? 'abajo chico' : 'abajo grande'}</p> }));
    expect(screen.getByText('arriba chico')).toBeInTheDocument();
    expect(screen.getByText('abajo chico')).toBeInTheDocument();
    enter();
    pass(80);
    expect(screen.getByText('arriba grande')).toBeInTheDocument();
    expect(screen.getByText('abajo grande')).toBeInTheDocument();
  });

  it('también aceptan un nodo, y quedan fuera de la lista que scrollea', () => {
    render(menu({ header: <p>Área</p>, footer: <p>Versión 1.5</p> }));
    const scroll = nav().querySelector('[data-nav-scroll]')!;
    expect(scroll).not.toContainElement(screen.getByText('Área'));
    expect(scroll).not.toContainElement(screen.getByText('Versión 1.5'));
    expect(scroll).toContainElement(link('Órdenes'));
  });
});

describe('grupos', () => {
  const open = () => {
    enter();
    pass(80);
  };

  it('es un botón con aria-expanded; se abren varios a la vez y avisa cuáles', () => {
    const onOpenGroupsChange = vi.fn();
    render(menu({ onOpenGroupsChange }));
    open();
    expect(group(/Resultados/)).toHaveAttribute('aria-expanded', 'false');
    expect(screen.queryByRole('link', { name: /Cargar/ })).toBeNull();
    fireEvent.click(group(/Resultados/));
    fireEvent.click(group(/Planillas/));
    expect(group(/Resultados/)).toHaveAttribute('aria-expanded', 'true');
    expect(group(/Planillas/)).toHaveAttribute('aria-expanded', 'true');
    expect(link(/Cargar/)).toBeInTheDocument();
    expect(link('Armar')).toBeInTheDocument();
    expect(onOpenGroupsChange).toHaveBeenLastCalledWith(['resultados', 'planillas']);
    fireEvent.click(group(/Resultados/));
    expect(group(/Resultados/)).toHaveAttribute('aria-expanded', 'false');
    expect(onOpenGroupsChange).toHaveBeenLastCalledWith(['planillas']);
  });

  it('el que tiene el activo arranca abierto', () => {
    render(menu({ activeId: 'cargar', mode: 'fixed' }));
    expect(group(/Resultados/)).toHaveAttribute('aria-expanded', 'true');
    expect(group(/Planillas/)).toHaveAttribute('aria-expanded', 'false');
    expect(link(/Cargar/)).toHaveAttribute('aria-current', 'page');
  });

  it('cerrado con el activo adentro se ve como activo; abierto, no', () => {
    render(menu({ activeId: 'cargar', mode: 'fixed' }));
    expect(group(/Resultados/)).not.toHaveAttribute('data-active');
    fireEvent.click(group(/Resultados/));
    expect(group(/Resultados/)).toHaveAttribute('data-active');
    expect(group(/Planillas/)).not.toHaveAttribute('data-active');
  });

  it('cerrado muestra la suma de avisos; abierto, no', () => {
    render(menu({ mode: 'fixed' }));
    expect(group('Resultados, 2 sin cargar')).toHaveTextContent('2');
    expect(group('Planillas')).toBeInTheDocument();
    fireEvent.click(group(/Resultados/));
    expect(group('Resultados')).not.toHaveTextContent('2');
  });

  it('suma varios avisos; sin texto propio, el nombre dice el total', () => {
    const entries = (label?: string): NavEntry[] => [
      {
        id: 'g',
        label: 'Grupo',
        items: [
          { id: 'a', label: 'A', href: '/a', badge: 2, badgeLabel: '2 de A' },
          { id: 'b', label: 'B', href: '/b', badge: 5, badgeLabel: label },
        ],
      },
    ];
    const { rerender } = render(menu({ mode: 'fixed', entries: entries('5 de B') }));
    expect(group('Grupo, 2 de A, 5 de B')).toHaveTextContent('7');
    rerender(menu({ mode: 'fixed', entries: entries() }));
    expect(group('Grupo, 7')).toBeInTheDocument();
  });

  it('controlado: manda la prop', () => {
    const onOpenGroupsChange = vi.fn();
    render(menu({ mode: 'fixed', activeId: 'cargar', openGroups: ['planillas'], onOpenGroupsChange }));
    expect(group(/Planillas/)).toHaveAttribute('aria-expanded', 'true');
    expect(group(/Resultados/)).toHaveAttribute('aria-expanded', 'false');
    fireEvent.click(group(/Resultados/));
    expect(onOpenGroupsChange).toHaveBeenCalledWith(['planillas', 'resultados']);
    expect(group(/Resultados/)).toHaveAttribute('aria-expanded', 'false');
  });

  it('el segundo clic de un doble clic no lo vuelve a cerrar', () => {
    render(menu({ mode: 'fixed' }));
    fireEvent.click(group(/Resultados/), { detail: 1 });
    fireEvent.click(group(/Resultados/), { detail: 2 });
    expect(group(/Resultados/)).toHaveAttribute('aria-expanded', 'true');
  });

  it('con un clic del mouse antes de que se despliegue, lo despliega y abre el grupo ahí mismo', () => {
    render(menu());
    enter();
    fireEvent.pointerDown(group(/Resultados/), { pointerType: 'mouse' });
    fireEvent.click(group(/Resultados/), { detail: 1 });
    expect(state()).toBe('expanded');
    expect(link(/Cargar/)).toBeInTheDocument();
    expect(screen.queryByRole('group', { name: 'Resultados' })).toBeNull();
  });
});

describe('grupo en angosto', () => {
  const flyout = () => screen.queryByRole('group', { name: 'Resultados' });

  it('abre una ventanita a la derecha con sus ítems y lleva el foco al primero', () => {
    render(menu({ mode: 'collapsed' }));
    expect(flyout()).toBeNull();
    fireEvent.click(group(/Resultados/));
    expect(group(/Resultados/)).toHaveAttribute('aria-expanded', 'true');
    expect(flyout()).toHaveAttribute('data-side', 'right');
    expect(within(flyout()!).getAllByRole('link')).toHaveLength(2);
    expect(document.activeElement).toBe(within(flyout()!).getByRole('link', { name: /Cargar/ }));
    fireEvent.click(group(/Resultados/));
    expect(flyout()).toBeNull();
  });

  it('va a la derecha también cuando a la izquierda hay lugar', () => {
    vi.spyOn(Element.prototype, 'getBoundingClientRect').mockReturnValue(new DOMRect(500, 100, 64, 44));
    render(menu({ mode: 'collapsed' }));
    fireEvent.click(group(/Resultados/));
    expect(flyout()).toHaveAttribute('data-side', 'right');
    expect(flyout()!.style.left).toBe('572px');
    vi.restoreAllMocks();
  });

  it('el foco va al activo si está ahí', () => {
    render(menu({ mode: 'collapsed', activeId: 'imprimir' }));
    fireEvent.click(group(/Resultados/));
    expect(document.activeElement).toBe(within(flyout()!).getByRole('link', { name: 'Imprimir' }));
  });

  it('Escape la cierra y devuelve el foco al grupo', () => {
    render(menu({ mode: 'collapsed' }));
    fireEvent.click(group(/Resultados/));
    fireEvent.keyDown(document.activeElement!, { key: 'Escape' });
    expect(flyout()).toBeNull();
    expect(document.activeElement).toBe(group(/Resultados/));
  });

  it('Tab la cierra y sigue desde el grupo', () => {
    render(menu({ mode: 'collapsed' }));
    fireEvent.click(group(/Resultados/));
    fireEvent.keyDown(document.activeElement!, { key: 'Tab' });
    expect(flyout()).toBeNull();
    expect(document.activeElement).toBe(group(/Resultados/));
  });

  it('un clic afuera o el foco en otro lado la cierran', () => {
    render(menu({ mode: 'collapsed' }));
    fireEvent.click(group(/Resultados/));
    fireEvent.mouseDown(screen.getByRole('button', { name: 'Afuera' }));
    expect(flyout()).toBeNull();
    fireEvent.click(group(/Resultados/));
    focus(screen.getByRole('button', { name: 'Afuera' }));
    expect(flyout()).toBeNull();
  });

  it('moverse entre sus ítems, volver al grupo o perder el foco sin destino no la cierra', () => {
    render(menu({ mode: 'collapsed' }));
    fireEvent.click(group(/Resultados/));
    focus(within(flyout()!).getByRole('link', { name: 'Imprimir' }));
    expect(flyout()).toBeInTheDocument();
    focus(group(/Resultados/));
    expect(flyout()).toBeInTheDocument();
    focus(within(flyout()!).getByRole('link', { name: 'Imprimir' }));
    act(() => (document.activeElement as HTMLElement).blur());
    expect(flyout()).toBeInTheDocument();
  });

  it('elegir un ítem la cierra', () => {
    render(menu({ mode: 'collapsed' }));
    fireEvent.click(group(/Resultados/));
    fireEvent.click(within(flyout()!).getByRole('link', { name: 'Imprimir' }));
    expect(flyout()).toBeNull();
  });

  it('en modo hover, con el teclado después de Escape también la abre sin desplegar', () => {
    render(menu());
    focus(group(/Resultados/));
    fireEvent.keyDown(group(/Resultados/), { key: 'Escape' });
    fireEvent.click(group(/Resultados/));
    expect(flyout()).toBeInTheDocument();
    expect(state()).toBe('collapsed');
  });
});

describe('clic derecho', () => {
  const hideMenu = () => screen.queryByRole('menu', { name: 'Órdenes' });

  it('abre el menú del ítem, con el link marcado con aria-haspopup', () => {
    render(menu());
    expect(link('Órdenes')).toHaveAttribute('aria-haspopup', 'menu');
    expect(link(/Caja/)).not.toHaveAttribute('aria-haspopup');
    rightClick(link('Órdenes'));
    expect(within(hideMenu()!).getByRole('menuitem', { name: 'Ocultar del menú' })).toBeInTheDocument();
  });

  it('el menú no deja cerrar el despliegue, aunque el mouse se vaya', () => {
    render(menu());
    enter();
    pass(80);
    rightClick(link('Órdenes'));
    leave();
    pass(1000);
    expect(state()).toBe('expanded');
    fireEvent.keyDown(document.activeElement!, { key: 'Escape' });
    expect(hideMenu()).toBeNull();
    expect(state()).toBe('expanded');
    pass(200);
    expect(state()).toBe('collapsed');
  });

  it('con el teclado: Mayús+F10 abre, Escape cierra sólo el menú y el despliegue sigue', () => {
    render(menu());
    focus(link('Órdenes'));
    fireEvent.keyDown(link('Órdenes'), { key: 'F10', shiftKey: true });
    expect(hideMenu()).toBeInTheDocument();
    expect(state()).toBe('expanded');
    fireEvent.keyDown(document.activeElement!, { key: 'Escape' });
    pass(1000);
    expect(hideMenu()).toBeNull();
    expect(state()).toBe('expanded');
    expect(document.activeElement).toBe(link('Órdenes'));
  });

  it('en la ventanita del grupo, el menú no la cierra', () => {
    const entries: NavEntry[] = [
      {
        id: 'g',
        label: 'Grupo',
        items: [{ id: 'a', label: 'A', href: '/a', menu: [{ id: 'x', label: 'Abrir aparte', onSelect: vi.fn() }] }],
      },
    ];
    render(menu({ mode: 'collapsed', entries }));
    fireEvent.click(group('Grupo'));
    rightClick(link('A'));
    const item = screen.getByRole('menuitem', { name: 'Abrir aparte' });
    fireEvent.mouseDown(item);
    expect(screen.getByRole('group', { name: 'Grupo' })).toBeInTheDocument();
  });

  function Hiding({ first = 'ordenes' }: { first?: string }) {
    const [hidden, setHidden] = useState<string[]>([]);
    const entries: NavEntry[] = ['ordenes', 'turnos', 'caja']
      .filter((id) => !hidden.includes(id))
      .map((id) => ({
        id,
        label: id,
        href: `/${id}`,
        menu: id === first ? [{ id: 'o', label: 'Ocultar', onSelect: () => setHidden([id]) }] : undefined,
      }));
    return <SideNav label="Menú principal" entries={entries} />;
  }

  it.each([
    ['ordenes', 'turnos'],
    ['turnos', 'caja'],
    ['caja', 'turnos'],
  ])('al sacar «%s» del menú, el foco pasa a «%s»', (removed, next) => {
    render(<Hiding first={removed} />);
    focus(link(removed));
    rightClick(link(removed));
    fireEvent.click(screen.getByRole('menuitem', { name: 'Ocultar' }));
    expect(screen.queryByRole('link', { name: removed })).toBeNull();
    expect(document.activeElement).toBe(link(next));
  });

  it('si el ítem se va más tarde, también; y si el foco ya está en otro lado, no se lo roba', () => {
    const { rerender } = render(menu());
    focus(link('Órdenes'));
    focus(screen.getByRole('button', { name: 'Afuera' }));
    rerender(menu({ entries: ENTRIES.slice(1) }));
    expect(document.activeElement).toBe(screen.getByRole('button', { name: 'Afuera' }));
    rerender(menu());
    focus(link('Órdenes'));
    rerender(menu({ entries: ENTRIES.slice(1) }));
    expect(document.activeElement).toBe(link(/Pedidos externos/));
  });
});

describe('el activo a la vista', () => {
  const rect = (top: number, bottom: number) => ({ top, bottom, left: 0, right: 0 }) as DOMRect;
  const layout = (itemTop: number) =>
    vi.spyOn(Element.prototype, 'getBoundingClientRect').mockImplementation(function (this: Element) {
      if (this.hasAttribute('data-nav-scroll')) return rect(100, 300);
      if (this.getAttribute('aria-current') === 'page') return rect(itemTop, itemTop + 40);
      return rect(0, 0);
    });
  const scrolled = () => nav().querySelector<HTMLElement>('[data-nav-scroll]')!.scrollTop;

  afterEach(() => vi.restoreAllMocks());

  it('al montar, baja hasta el activo que quedó abajo', () => {
    layout(400);
    render(menu());
    expect(scrolled()).toBe(140);
  });

  it('si ya se ve, no mueve nada', () => {
    layout(150);
    render(menu());
    expect(scrolled()).toBe(0);
  });
});

describe('casos de borde', () => {
  const expandedByMouse = () => {
    enter();
    pass(80);
  };

  it('fijado no vale para el modo collapsed', () => {
    render(menu({ mode: 'collapsed', pinned: true }));
    expect(state()).toBe('collapsed');
    expect(nav()).not.toHaveAttribute('data-pinned');
  });

  it('fijado, Escape no toca nada: el foco sigue en su ítem y al dejar de fijar sigue abierto', () => {
    render(menu({ activeId: 'cargar' }));
    expandedByMouse();
    fireEvent.click(screen.getByRole('button', { name: 'Fijar el menú abierto' }));
    focus(link(/Cargar/));
    fireEvent.keyDown(link(/Cargar/), { key: 'Escape' });
    expect(document.activeElement).toBe(link(/Cargar/));
    fireEvent.click(screen.getByRole('button', { name: 'Dejar de fijar' }));
    expect(state()).toBe('expanded');
  });

  it('después de Escape, salir con el foco no lo reabre aunque el mouse siga encima', () => {
    render(menu());
    expandedByMouse();
    focus(link('Órdenes'));
    fireEvent.keyDown(link('Órdenes'), { key: 'Escape' });
    focus(screen.getByRole('button', { name: 'Afuera' }));
    expect(state()).toBe('collapsed');
  });

  it('salir antes de los 80 ms cancela la entrada en el acto', () => {
    render(menu());
    enter();
    pass(50);
    leave();
    pass(40);
    expect(state()).toBe('collapsed');
  });

  it('dos entradas seguidas dejan una sola espera: salir la cancela', () => {
    render(menu());
    enter();
    pass(30);
    enter();
    leave();
    pass(60);
    expect(state()).toBe('collapsed');
  });

  it.each(['pointerUp', 'keyDown'] as const)('después de un clic (%s), el foco del teclado vuelve a contar', (end) => {
    render(menu());
    fireEvent.pointerDown(link('Órdenes'), { pointerType: 'mouse' });
    focus(link('Órdenes'));
    if (end === 'pointerUp') fireEvent.pointerUp(link('Órdenes'));
    else fireEvent.keyDown(link('Órdenes'), { key: 'Tab' });
    focus(screen.getByRole('button', { name: 'Afuera' }));
    focus(link(/Caja/));
    expect(state()).toBe('expanded');
  });

  it('el foco en algo que el header cuelga del body no lo despliega', () => {
    render(menu({ header: createPortal(<button type="button">Colgado</button>, document.body) }));
    focus(screen.getByRole('button', { name: 'Colgado' }));
    expect(state()).toBe('collapsed');
  });

  it('la ventanita de un grupo no vuelve a aparecer después de desplegar y plegar', () => {
    render(menu());
    fireEvent.click(group(/Resultados/));
    expect(screen.getByRole('group', { name: 'Resultados' })).toBeInTheDocument();
    expandedByMouse();
    leave();
    pass(200);
    expect(screen.queryByRole('group', { name: 'Resultados' })).toBeNull();
  });

  it('en modo collapsed, el clic del mouse abre la ventanita', () => {
    render(menu({ mode: 'collapsed' }));
    fireEvent.pointerDown(group(/Resultados/), { pointerType: 'mouse' });
    fireEvent.click(group(/Resultados/), { detail: 1 });
    expect(screen.getByRole('group', { name: 'Resultados' })).toBeInTheDocument();
  });

  it('angosto no dibuja los ítems del grupo abierto y el grupo se ve como activo', () => {
    render(menu({ activeId: 'cargar' }));
    expect(screen.queryByRole('link', { name: /Cargar/ })).toBeNull();
    expect(group(/Resultados/)).toHaveAttribute('data-active');
  });

  it('si al irse un ítem la app ya puso el foco en otro lado, no se lo saca', () => {
    const screenWith = (gone: boolean) => (
      <>
        {gone && <input aria-label="Buscar" autoFocus />}
        {menu({ entries: gone ? ENTRIES.slice(1) : ENTRIES })}
      </>
    );
    const { rerender } = render(screenWith(false));
    focus(link('Órdenes'));
    rerender(screenWith(true));
    expect(document.activeElement).toBe(screen.getByRole('textbox', { name: 'Buscar' }));
  });
});
