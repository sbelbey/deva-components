/**
 * Contrato del resto del marco: `TopBar`, `UserBadge`, `MobileNav`, `NavTabs`, las pestañas con recuadro y
 * `AppShell`.
 */
import '@testing-library/jest-dom/vitest';
import { createRef } from 'react';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { act, cleanup, fireEvent, render, screen, within } from '@testing-library/react';
import { AppShell, MobileNav, NavTabs, Tabs, TopBar, TopBarButton, UserBadge, userLabel } from '../src/ui';
import type { NavEntry, NavItem } from '../src/ui';

afterEach(() => {
  cleanup();
  vi.restoreAllMocks();
});

describe('TopBar', () => {
  it('es la cabecera, con marca, centro y acciones; 56 px de alto o los pedidos', () => {
    const { rerender } = render(
      <TopBar brand={<span>DEVA</span>} actions={<button type="button">Salir</button>}>
        Centro
      </TopBar>,
    );
    const header = screen.getByRole('banner');
    expect(header).toHaveTextContent('DEVA');
    expect(header).toHaveTextContent('Centro');
    expect(within(header).getByRole('button', { name: 'Salir' })).toBeInTheDocument();
    expect(header.style.height).toBe('56px');
    expect(header).toHaveAttribute('data-tone', 'brand');
    rerender(<TopBar height={60} tone="surface" />);
    expect(screen.getByRole('banner').style.height).toBe('60px');
    expect(screen.getByRole('banner')).toHaveAttribute('data-tone', 'surface');
  });

  it('la hamburguesa sólo está si hay qué abrir', () => {
    const onMenuClick = vi.fn();
    const { rerender } = render(<TopBar />);
    expect(screen.queryByRole('button', { name: 'Abrir el menú' })).toBeNull();
    rerender(<TopBar onMenuClick={onMenuClick} />);
    fireEvent.click(screen.getByRole('button', { name: 'Abrir el menú' }));
    expect(onMenuClick).toHaveBeenCalledTimes(1);
  });

  it('TopBarButton es un botón que no envía formularios y pasa sus atributos', () => {
    const onClick = vi.fn();
    const ref = createRef<HTMLButtonElement>();
    render(
      <TopBarButton ref={ref} onClick={onClick} startIcon={<svg />} data-x="1">
        Cerrar sesión
      </TopBarButton>,
    );
    const button = screen.getByRole('button', { name: 'Cerrar sesión' });
    expect(button).toHaveAttribute('type', 'button');
    expect(button).toHaveAttribute('data-x', '1');
    expect(ref.current).toBe(button);
    fireEvent.click(button);
    expect(onClick).toHaveBeenCalled();
  });
});

describe('userLabel', () => {
  it.each([
    [{ name: ' Ana ', lastName: ' Pérez ', username: 'ana', email: 'a@x.com' }, 'Ana Pérez'],
    [{ name: 'Ana', username: 'ana' }, 'Ana'],
    [{ lastName: 'Pérez', username: 'ana' }, 'Pérez'],
    [{ name: '  ', lastName: '', username: 'ana', email: 'a@x.com' }, 'ana'],
    [{ username: ' ', email: 'a@x.com' }, 'a@x.com'],
    [{}, 'Usuario'],
  ])('%o es «%s»', (user, expected) => {
    expect(userLabel(user)).toBe(expected);
  });
});

describe('UserBadge', () => {
  it('sin acciones es un estado con el nombre de la sesión y dos renglones con title', () => {
    render(<UserBadge name="Ana Pérez" role="Bioquímica" />);
    const badge = screen.getByRole('status', { name: 'Sesión de Ana Pérez, Bioquímica' });
    expect(within(badge).getByTitle('Ana Pérez')).toHaveTextContent('Ana Pérez');
    expect(badge).toHaveTextContent('Bioquímica');
    expect(badge).toHaveAttribute('data-tone', 'bar');
    expect(screen.queryByRole('button')).toBeNull();
  });

  it('sin rol, el nombre accesible no lo dice', () => {
    render(<UserBadge name="Ana Pérez" tone="surface" />);
    expect(screen.getByRole('status', { name: 'Sesión de Ana Pérez' })).toHaveAttribute('data-tone', 'surface');
  });

  it('con onClick es un botón', () => {
    const onClick = vi.fn();
    render(<UserBadge name="Ana Pérez" role="Bioquímica" onClick={onClick} />);
    fireEvent.click(screen.getByRole('button', { name: 'Sesión de Ana Pérez, Bioquímica' }));
    expect(onClick).toHaveBeenCalled();
  });

  it('con menú es un botón que abre las acciones', () => {
    const onSelect = vi.fn();
    render(<UserBadge name="Ana Pérez" menu={[{ id: 'salir', label: 'Cerrar sesión', onSelect }]} />);
    const button = screen.getByRole('button', { name: 'Sesión de Ana Pérez' });
    expect(button).toHaveAttribute('aria-haspopup', 'menu');
    fireEvent.click(button);
    fireEvent.click(screen.getByRole('menuitem', { name: 'Cerrar sesión' }));
    expect(onSelect).toHaveBeenCalled();
  });

  it('compacto muestra sólo el avatar, con el nombre en un globito', () => {
    vi.useFakeTimers();
    render(<UserBadge name="Ana Pérez" role="Bioquímica" compact onClick={() => undefined} />);
    const button = screen.getByRole('button', { name: 'Sesión de Ana Pérez, Bioquímica' });
    expect(button).toHaveTextContent(/^AP$/);
    fireEvent.pointerEnter(button.parentElement!, { pointerType: 'mouse' });
    act(() => void vi.advanceTimersByTime(400));
    expect(screen.getByRole('tooltip')).toHaveTextContent('Ana Pérez');
    vi.useRealTimers();
  });

  it('con foto la muestra', () => {
    const { container } = render(<UserBadge name="Ana Pérez" src="foto.png" />);
    expect(container.querySelector('img')).toHaveAttribute('src', 'foto.png');
  });
});

const ENTRIES: NavEntry[] = [
  { id: 'ordenes', label: 'Órdenes', href: '/ordenes' },
  'separator',
  {
    id: 'resultados',
    label: 'Resultados',
    items: [{ id: 'cargar', label: 'Cargar', href: '/cargar', badge: 2, badgeLabel: '2 sin cargar' }],
  },
];

describe('MobileNav', () => {
  const nav = (props: Partial<Parameters<typeof MobileNav>[0]> = {}) => (
    <MobileNav open onClose={() => undefined} entries={ENTRIES} activeId="cargar" {...props} />
  );

  it('cerrado no dibuja nada', () => {
    render(nav({ open: false }));
    expect(screen.queryByRole('dialog')).toBeNull();
  });

  it('es un panel a la izquierda con la navegación, los grupos desplegados y el activo marcado', () => {
    render(nav({ header: <p>Laboratorio Demo</p>, footer: <p>Mi perfil</p> }));
    const dialog = screen.getByRole('dialog', { name: 'Menú' });
    expect(dialog).toHaveAttribute('data-side', 'left');
    expect(within(dialog).getByRole('navigation', { name: 'Menú' })).toBeInTheDocument();
    expect(within(dialog).getByRole('list', { name: 'Resultados' })).toBeInTheDocument();
    expect(within(dialog).getByRole('link', { name: 'Cargar, 2 sin cargar' })).toHaveAttribute('aria-current', 'page');
    expect(dialog).toHaveTextContent('Laboratorio Demo');
    expect(dialog).toHaveTextContent('Mi perfil');
  });

  it('el título se puede cambiar', () => {
    render(nav({ label: 'Secciones' }));
    expect(screen.getByRole('dialog', { name: 'Secciones' })).toBeInTheDocument();
  });

  it('header y footer también pueden ser funciones: nunca angosto', () => {
    render(nav({ header: ({ collapsed }) => <p>{collapsed ? 'chico' : 'grande'}</p> }));
    expect(screen.getByText('grande')).toBeInTheDocument();
  });

  it('elegir un ítem cierra y corre el onClick de renderLink', () => {
    const onClose = vi.fn();
    const clicked = vi.fn();
    render(
      nav({
        onClose,
        renderLink: (item, props) => (
          <a
            {...props}
            onClick={(event) => {
              clicked(item.id);
              event.preventDefault();
              props.onClick?.(event);
            }}
          />
        ),
      }),
    );
    fireEvent.click(screen.getByRole('link', { name: 'Órdenes' }), { detail: 1 });
    expect(clicked).toHaveBeenCalledWith('ordenes');
    expect(onClose).toHaveBeenCalledWith('select');
  });

  it('el segundo clic de un doble clic en la hamburguesa no elige lo que quedó debajo', () => {
    const onClose = vi.fn();
    const clicked = vi.fn();
    render(nav({ onClose, renderLink: (_, props) => <a {...props} onClick={clicked} /> }));
    const notPrevented = fireEvent.click(screen.getByRole('link', { name: 'Órdenes' }), { detail: 2 });
    expect(notPrevented).toBe(false);
    expect(clicked).not.toHaveBeenCalled();
    expect(onClose).not.toHaveBeenCalled();
  });

  it('el segundo clic de un doble clic que cae en el fondo no lo cierra; un clic sí', () => {
    const onClose = vi.fn();
    render(nav({ onClose }));
    const backdrop = screen.getByTestId('sheet-backdrop');
    fireEvent.mouseDown(backdrop, { detail: 2 });
    fireEvent.click(backdrop, { detail: 2 });
    expect(onClose).not.toHaveBeenCalled();
    fireEvent.mouseDown(backdrop, { detail: 1 });
    fireEvent.click(backdrop, { detail: 1 });
    expect(onClose).toHaveBeenCalledWith('backdrop');
  });

  it('el doble clic tampoco deja texto seleccionado', () => {
    render(nav());
    const title = screen.getByRole('heading', { name: 'Menú' });
    expect(fireEvent.mouseDown(title, { detail: 2 })).toBe(false);
    expect(fireEvent.mouseDown(title, { detail: 1 })).toBe(true);
  });

  it('Escape pide cerrar', () => {
    const onClose = vi.fn();
    render(nav({ onClose }));
    fireEvent.keyDown(screen.getByRole('dialog'), { key: 'Escape' });
    expect(onClose).toHaveBeenCalledWith('escape');
  });
});

const SECTIONS: NavItem[] = [
  { id: 'nuevo', label: 'Nuevo pedido', href: '/nuevo', icon: <svg data-testid="icono" /> },
  { id: 'rondas', label: 'Rondas', href: '/rondas', icon: <svg />, badge: 4, badgeLabel: '4 rondas pendientes' },
  { id: 'ayuda', label: 'Ayuda', href: '/ayuda' },
];

describe('NavTabs', () => {
  const tabs = (props: Partial<Parameters<typeof NavTabs>[0]> = {}) => (
    <NavTabs label="Secciones" items={SECTIONS} activeId="rondas" {...props} />
  );

  it('es navegación con links, no un tablist', () => {
    render(tabs());
    const nav = screen.getByRole('navigation', { name: 'Secciones' });
    expect(screen.queryByRole('tablist')).toBeNull();
    expect(within(nav).getAllByRole('link')).toHaveLength(3);
    expect(screen.getByRole('link', { name: 'Rondas, 4 rondas pendientes' })).toHaveAttribute('aria-current', 'page');
    expect(screen.getByRole('link', { name: 'Ayuda' })).not.toHaveAttribute('aria-current');
    expect(screen.getByRole('link', { name: /Rondas/ })).toHaveTextContent('4');
  });

  it('renderLink recibe aria-current y className', () => {
    const renderLink = vi.fn((_, props) => <a {...props} />);
    render(tabs({ renderLink }));
    const props = renderLink.mock.calls.find(([item]) => item.id === 'rondas')![1];
    expect(props['aria-current']).toBe('page');
    expect(props.className.length).toBeGreaterThan(0);
    expect(props.href).toBe('/rondas');
  });

  it('collapseLabels="mobile" esconde el texto a la vista pero no el nombre; sin ícono queda el texto', () => {
    render(tabs({ collapseLabels: 'mobile' }));
    const nuevo = screen.getByRole('link', { name: 'Nuevo pedido' });
    expect(within(nuevo).getByText('Nuevo pedido')).toHaveClass('max-md:sr-only');
    expect(nuevo).toHaveAttribute('title', 'Nuevo pedido');
    const ayuda = screen.getByRole('link', { name: 'Ayuda' });
    expect(within(ayuda).getByText('Ayuda')).not.toHaveClass('max-md:sr-only');
    expect(ayuda).not.toHaveAttribute('title');
  });

  it('por defecto los textos se ven', () => {
    render(tabs());
    expect(screen.getByText('Nuevo pedido')).not.toHaveClass('max-md:sr-only');
  });

  it('variant y orientation se anotan en el nav', () => {
    const { rerender } = render(tabs());
    const nav = () => screen.getByRole('navigation');
    expect(nav()).toHaveAttribute('data-variant', 'pill');
    expect(nav()).toHaveAttribute('data-orientation', 'horizontal');
    rerender(tabs({ variant: 'underline' }));
    expect(nav()).toHaveAttribute('data-variant', 'underline');
    rerender(tabs({ orientation: 'vertical' }));
    expect(nav()).toHaveAttribute('data-variant', 'boxed');
    expect(nav()).toHaveAttribute('data-orientation', 'vertical');
  });

  const rect = (left: number, right: number) => ({ top: 0, bottom: 0, left, right }) as DOMRect;
  const layout = (positions: Record<string, [number, number]>) =>
    vi.spyOn(Element.prototype, 'getBoundingClientRect').mockImplementation(function (this: Element) {
      if (this.hasAttribute('data-nav-scroll')) return rect(0, 300);
      const at = positions[this.getAttribute('data-nav-id') ?? ''];
      return at ? rect(at[0], at[1]) : rect(0, 0);
    });
  const list = () => document.querySelector<HTMLElement>('[data-nav-scroll]')!;

  it('si no entran, el activo queda a la vista, también al cambiar', () => {
    layout({ nuevo: [-50, 60], ayuda: [320, 420] });
    const { rerender } = render(tabs({ activeId: 'ayuda' }));
    expect(list().scrollLeft).toBe(120);
    rerender(tabs({ activeId: 'nuevo' }));
    expect(list().scrollLeft).toBe(70);
  });
});

describe('Tabs con recuadro', () => {
  const items = [
    { id: 'a', label: 'Laboratorio', icon: <svg data-testid="icono-a" />, badge: 3 },
    { id: 'b', label: 'Impresión', badge: 0 },
  ];
  const tabs = (variant?: 'line' | 'boxed') => (
    <Tabs
      label="Configuraciones"
      orientation="vertical"
      variant={variant}
      tabs={items}
      value="a"
      onChange={() => undefined}
    />
  );

  it('es el mismo tablist, con ícono y contador; el cero no se muestra', () => {
    render(tabs('boxed'));
    const list = screen.getByRole('tablist', { name: 'Configuraciones' });
    expect(list).toHaveAttribute('data-variant', 'boxed');
    expect(screen.getByRole('tab', { name: /^Laboratorio\s*3$/ })).toHaveAttribute('aria-selected', 'true');
    expect(screen.getByTestId('icono-a')).toBeInTheDocument();
    expect(screen.getByRole('tab', { name: 'Impresión' })).not.toHaveTextContent('0');
  });

  it('la de siempre sigue mostrando el cero', () => {
    render(tabs());
    expect(screen.getByRole('tablist')).toHaveAttribute('data-variant', 'line');
    expect(screen.getByRole('tab', { name: /^Impresión\s*0$/ })).toBeInTheDocument();
  });
});

describe('AppShell', () => {
  const shell = (props: Partial<Parameters<typeof AppShell>[0]> = {}) => (
    <AppShell
      topBar={<TopBar />}
      banner={<p>Aviso de versión</p>}
      secondaryBar={<p>Segunda barra</p>}
      sideNav={<p>Menú lateral</p>}
      mobileNav={<p>Menú del celular</p>}
      aside={<p>Bandeja</p>}
      footer={<p>Pie</p>}
      {...props}
    >
      <p>Pantalla</p>
    </AppShell>
  );
  const main = () => screen.getByRole('main');

  it('dibuja cada parte y una sola región main', () => {
    render(shell());
    expect(screen.getAllByRole('main')).toHaveLength(1);
    expect(main()).toHaveTextContent('Pantalla');
    for (const text of ['Aviso de versión', 'Segunda barra', 'Menú lateral', 'Menú del celular', 'Bandeja', 'Pie']) {
      expect(screen.getByText(text)).toBeInTheDocument();
      expect(main()).not.toHaveTextContent(text);
    }
    expect(screen.getByText('Menú lateral').parentElement).toHaveClass('max-md:hidden');
  });

  it('«Saltar al contenido» es lo primero y lleva el foco a main sin tocar la dirección', () => {
    const { container } = render(shell());
    const skip = screen.getByRole('link', { name: 'Saltar al contenido' });
    expect(container.querySelector('a[href],button,[tabindex]')).toBe(skip);
    expect(skip).toHaveAttribute('href', `#${main().id}`);
    expect(fireEvent.click(skip)).toBe(false);
    expect(document.activeElement).toBe(main());
  });

  it('mainId y mainRef', () => {
    const ref = createRef<HTMLElement>();
    render(shell({ mainId: 'router-main-outlet', mainRef: ref }));
    expect(main()).toHaveAttribute('id', 'router-main-outlet');
    expect(ref.current).toBe(main());
  });

  it('mainRef puede ser una función', () => {
    const ref = vi.fn();
    render(shell({ mainRef: ref }));
    expect(ref).toHaveBeenCalledWith(main());
  });

  it('scroll="content" por defecto: el marco ocupa la ventana y scrollea main', () => {
    const { container } = render(shell());
    expect(container.firstElementChild).toHaveAttribute('data-scroll', 'content');
    expect(main()).toHaveClass('overflow-auto', '[scrollbar-gutter:stable]', 'min-w-0');
    expect(main().style.padding).toBe('16px');
  });

  it('scroll="page": scrollea la página y las barras quedan pegadas', () => {
    vi.spyOn(HTMLElement.prototype, 'offsetHeight', 'get').mockImplementation(function (this: HTMLElement) {
      return this.hasAttribute('data-shell-header') ? 104 : 0;
    });
    const { container } = render(shell({ scroll: 'page' }));
    expect(container.firstElementChild).toHaveAttribute('data-scroll', 'page');
    expect(main()).not.toHaveClass('overflow-auto');
    expect(main()).toHaveClass('min-w-0');
    const header = container.querySelector('[data-shell-header]')!;
    expect(header).toHaveClass('sticky');
    expect(header).toContainElement(screen.getByText('Segunda barra'));
    for (const text of ['Menú lateral', 'Bandeja']) {
      const side = screen.getByText(text).parentElement!;
      expect(side.style.top).toBe('104px');
      expect(side.style.height).toBe('calc(100dvh - 104px)');
    }
  });

  it('contentPadding y maxWidth', () => {
    const { rerender } = render(shell({ contentPadding: 0, maxWidth: 1200 }));
    expect(main().style.padding).toBe('0px');
    expect(main().style.getPropertyValue('--deva-content')).toBe('1200px');
    expect(main()).toHaveClass('*:max-w-(--deva-content)');
    const screenBefore = screen.getByText('Pantalla');
    rerender(shell({ contentPadding: '2rem', maxWidth: '80ch' }));
    expect(main().style.padding).toBe('2rem');
    expect(main().style.getPropertyValue('--deva-content')).toBe('80ch');
    rerender(shell());
    expect(main()).not.toHaveClass('*:max-w-(--deva-content)');
    // Cambiar el ancho no vuelve a montar la pantalla.
    expect(screen.getByText('Pantalla')).toBe(screenBefore);
  });

  it('resetScrollKey vuelve main arriba sólo cuando cambia', () => {
    const { rerender } = render(shell({ resetScrollKey: '/a' }));
    main().scrollTop = 500;
    main().scrollLeft = 40;
    rerender(shell({ resetScrollKey: '/a' }));
    expect(main().scrollTop).toBe(500);
    rerender(shell({ resetScrollKey: '/b' }));
    expect(main().scrollTop).toBe(0);
    expect(main().scrollLeft).toBe(0);
  });

  it('resetScrollKey en scroll="page" vuelve la página arriba sin animación', () => {
    const scrollTo = vi.spyOn(window, 'scrollTo').mockImplementation(() => undefined);
    const { rerender } = render(shell({ scroll: 'page', resetScrollKey: 1 }));
    expect(scrollTo).not.toHaveBeenCalled();
    rerender(shell({ scroll: 'page', resetScrollKey: 2 }));
    expect(scrollTo).toHaveBeenCalledWith({ top: 0, left: 0, behavior: 'instant' });
  });

  it('sin partes opcionales no deja cajas', () => {
    const { container } = render(<AppShell>Sola</AppShell>);
    expect(screen.queryByRole('banner')).toBeNull();
    expect(container.querySelector('[data-shell-side]')).toBeNull();
  });
});
