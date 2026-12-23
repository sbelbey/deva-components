import {
  forwardRef,
  useEffect,
  useId,
  useLayoutEffect,
  useRef,
  useState,
  type FocusEvent,
  type HTMLAttributes,
  type MouseEvent,
  type PointerEvent,
  type ReactNode,
} from 'react';
import { cx } from '../../primitives/cx';
import { IconButton } from '../../primitives/IconButton';
import { ChevronDownIcon, FirstPageIcon, MenuIcon } from '../../primitives/icons';
import { Tooltip } from '../../primitives/Tooltip';
import { ContextMenu } from '../ContextMenu';
import { GroupFlyout } from './GroupFlyout';
import {
  NavIcon,
  groupBadge,
  isGroup,
  nameWithBadge,
  renderNavLink,
  reveal,
  rowClasses,
  type NavEntry,
  type NavGroup,
  type NavItem,
  type RenderLink,
} from './navItems';

/** `header` y `footer`: un nodo, o una función que sabe si el menú está angosto. */
export type NavSlot = ReactNode | ((state: { collapsed: boolean }) => ReactNode);

export interface SideNavProps extends Omit<HTMLAttributes<HTMLElement>, 'children'> {
  /** Nombre de la navegación («Menú principal»). */
  label: string;
  entries: readonly NavEntry[];
  activeId?: string;
  renderLink?: RenderLink;
  header?: NavSlot;
  footer?: NavSlot;
  /**
   * `hover` (DEVA): angosto, y se despliega al pasar el mouse o al entrar con el teclado. `fixed` (Nexus): siempre
   * abierto. `collapsed`: siempre angosto.
   */
  mode?: 'hover' | 'fixed' | 'collapsed';
  /** Ancho en px del modo `fixed`. */
  width?: number;
  pinned?: boolean;
  onPinnedChange?: (pinned: boolean) => void;
  /** Fijado, empuja el contenido. Sin esto queda flotando por encima, como en DEVA. */
  pinnedPushes?: boolean;
  openGroups?: readonly string[];
  onOpenGroupsChange?: (ids: string[]) => void;
}

const NARROW = 72;
const WIDE = 270;
const OPEN_DELAY_MS = 80;
const CLOSE_DELAY_MS = 200;

function isFocusVisible(element: Element) {
  try {
    return element.matches(':focus-visible');
  } catch {
    return true;
  }
}

/** Menú lateral de la familia DEVA. Sin router: la app dice cuál es el activo y cómo se dibuja un link. */
export const SideNav = forwardRef<HTMLElement, SideNavProps>(function SideNav(
  {
    label,
    entries,
    activeId,
    renderLink,
    header,
    footer,
    mode = 'hover',
    width = 224,
    pinned,
    onPinnedChange,
    pinnedPushes = false,
    openGroups,
    onOpenGroupsChange,
    className,
    ...rest
  },
  ref,
) {
  const baseId = useId();
  const panelRef = useRef<HTMLDivElement | null>(null);

  const [ownPinned, setOwnPinned] = useState(false);
  const [hover, setHover] = useState(false);
  const [keyboard, setKeyboard] = useState(false);
  const [dismissed, setDismissed] = useState(false);
  const [instant, setInstant] = useState(false);
  const enterTimer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  const leaveTimer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  const menuOpen = useRef(false);
  const menuByKeyboard = useRef(false);
  const settleTimer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  const pointerDown = useRef(false);
  const pointerType = useRef('');

  const isPinned = mode === 'hover' && (pinned ?? ownPinned);
  const expanded = mode === 'fixed' || (mode === 'hover' && (isPinned || (!dismissed && (hover || keyboard))));
  const narrow = !expanded;
  const panelWidth = mode === 'fixed' ? width : mode === 'collapsed' ? NARROW : WIDE;
  const layoutWidth = mode === 'fixed' ? width : isPinned && pinnedPushes ? WIDE : NARROW;

  const cancelLeave = () => {
    clearTimeout(leaveTimer.current);
    leaveTimer.current = undefined;
  };
  const clearTimers = () => {
    clearTimeout(enterTimer.current);
    enterTimer.current = undefined;
    cancelLeave();
  };
  useEffect(
    () => () => {
      clearTimers();
      clearTimeout(settleTimer.current);
    },
    [],
  );

  const openByMouse = () => {
    enterTimer.current = undefined;
    setInstant(false);
    setDismissed(false);
    setHover(true);
  };

  // Ventanita de un grupo en angosto.
  const flyoutAnchor = useRef<HTMLButtonElement | null>(null);
  const [flyout, setFlyout] = useState<{ id: string; instant: boolean } | null>(null);
  useEffect(() => {
    if (expanded) setFlyout(null);
  }, [expanded]);

  // Grupos: sin `openGroups` se recuerda lo que la persona tocó; el resto arranca según dónde estaba el activo.
  const initialActive = useRef(activeId);
  const [toggled, setToggled] = useState<Record<string, boolean>>({});
  const groups = entries.filter((entry): entry is NavGroup => entry !== 'separator' && isGroup(entry));
  const isOpen = (group: NavGroup) =>
    openGroups
      ? openGroups.includes(group.id)
      : (toggled[group.id] ?? group.items.some((item) => item.id === initialActive.current));
  const setGroup = (group: NavGroup, open: boolean) => {
    const current = openGroups ?? groups.filter(isOpen).map((other) => other.id);
    const others = current.filter((id) => id !== group.id);
    setToggled((last) => ({ ...last, [group.id]: open }));
    onOpenGroupsChange?.(open ? [...others, group.id] : others);
  };

  const handleGroupClick = (group: NavGroup, event: MouseEvent<HTMLButtonElement>) => {
    // El segundo clic de un doble clic no deshace lo que hizo el primero.
    if (event.detail > 1) return;
    if (expanded) return setGroup(group, !isOpen(group));
    if (mode === 'hover' && event.detail > 0 && pointerType.current === 'mouse') {
      // Se apretó antes de que terminara de desplegarse.
      clearTimers();
      openByMouse();
      return setGroup(group, true);
    }
    flyoutAnchor.current = event.currentTarget;
    setFlyout((last) => (last?.id === group.id ? null : { id: group.id, instant: event.detail === 0 }));
  };

  // Escape pliega lo desplegado, lo haya abierto el mouse o el teclado.
  const closable = mode === 'hover' && !isPinned && expanded;
  useEffect(() => {
    if (!closable) return undefined;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key !== 'Escape' || event.defaultPrevented) return;
      clearTimers();
      // Si el foco está en un ítem de un grupo, que desaparece al plegar, pasa al botón del grupo.
      const list = (document.activeElement as HTMLElement | null)?.closest('[data-nav-group]');
      if (list && panelRef.current?.contains(list)) {
        panelRef.current.querySelector<HTMLElement>(`[data-nav-id="${list.getAttribute('data-nav-group')}"]`)?.focus();
      }
      setInstant(true);
      setHover(false);
      setDismissed(true);
    };
    document.addEventListener('keydown', onKeyDown);
    return () => document.removeEventListener('keydown', onKeyDown);
  }, [closable]);

  const handlePointerEnter = (event: PointerEvent) => {
    if (mode !== 'hover' || event.pointerType === 'touch') return;
    // La salida pendiente la cancela `onPointerOver`, que llega siempre junto con la entrada.
    clearTimeout(enterTimer.current);
    if (!hover) enterTimer.current = setTimeout(openByMouse, OPEN_DELAY_MS);
  };
  const handlePointerLeave = () => {
    clearTimers();
    leaveTimer.current = setTimeout(() => {
      leaveTimer.current = undefined;
      if (menuOpen.current) return;
      setInstant(false);
      setHover(false);
    }, CLOSE_DELAY_MS);
  };

  // Si el nodo que estaba debajo del mouse se saca del DOM (un ícono que cambia, el `header` que se despliega), el
  // navegador no avisa la salida. Por eso, abierto o por abrirse con el mouse, también se mira cuándo pasa por afuera.
  const lastOver = useRef<Event | null>(null);
  const pointerOutside = useRef((_event: Event) => {});
  pointerOutside.current = (event) => {
    // Lo que cuelga del body pero en React es del menú ya pasó por `onPointerOver`.
    if (event === lastOver.current || leaveTimer.current) return;
    if (hover || enterTimer.current) handlePointerLeave();
  };
  useEffect(() => {
    if (mode !== 'hover') return undefined;
    const onOver = (event: Event) => pointerOutside.current(event);
    document.addEventListener('pointerover', onOver);
    return () => document.removeEventListener('pointerover', onOver);
  }, [mode]);
  const handlePointerDown = (event: PointerEvent) => {
    pointerType.current = event.pointerType;
    pointerDown.current = true;
    // El foco llega entre apretar y soltar: hasta entonces es del mouse (o del dedo).
    const events = ['pointerup', 'pointercancel', 'keydown', 'contextmenu'];
    const release = () => {
      pointerDown.current = false;
      events.forEach((name) => document.removeEventListener(name, release, true));
    };
    events.forEach((name) => document.addEventListener(name, release, true));
  };

  const inPanel = (node: EventTarget | null) => !!node && !!panelRef.current?.contains(node as Node);
  const handleFocus = (event: FocusEvent) => {
    // El menú de clic derecho cuelga del body: es hijo en React pero no está adentro.
    if (!inPanel(event.target) || pointerDown.current || !isFocusVisible(event.target)) return;
    setInstant(true);
    setKeyboard(true);
  };
  const handleBlur = (event: FocusEvent) => {
    if (menuOpen.current || inPanel(event.relatedTarget)) return;
    setInstant(true);
    setKeyboard(false);
    setDismissed(false);
  };

  const handleMenuOpenChange = (open: boolean) => {
    menuOpen.current = open;
    clearTimeout(settleTimer.current);
    if (open) {
      menuByKeyboard.current = keyboard;
      return;
    }
    // Cerrado el menú, se mira dónde quedaron el mouse y el foco.
    settleTimer.current = setTimeout(() => {
      const panel = panelRef.current;
      if (menuOpen.current || !panel) return;
      if (!panel.matches(':hover')) setHover(false);
      // Abierto con el mouse, que el foco vuelva al ítem no cuenta como entrar con el teclado.
      if (!menuByKeyboard.current || !panel.contains(document.activeElement)) setKeyboard(false);
    }, CLOSE_DELAY_MS);
  };

  // Si se va del menú el ítem que tenía el foco («Ocultar del menú»), pasa al siguiente o al anterior. Se anota antes
  // de que cambie el DOM.
  const focused = useRef<{ id: string; order: string[] } | null>(null);
  const navIds = () =>
    Array.from(panelRef.current?.querySelectorAll<HTMLElement>('[data-nav-id]') ?? [], (node) => node.dataset.navId!);
  const holder = panelRef.current?.contains(document.activeElement)
    ? document.activeElement?.closest<HTMLElement>('[data-nav-id]')
    : null;
  focused.current = holder ? { id: holder.dataset.navId!, order: navIds() } : null;
  useLayoutEffect(() => {
    const last = focused.current;
    if (!last) return;
    const find = (id: string) => panelRef.current?.querySelector<HTMLElement>(`[data-nav-id="${id}"]`);
    if (find(last.id) || (document.activeElement && document.activeElement !== document.body)) return;
    const at = last.order.indexOf(last.id);
    const neighbours = [...last.order.slice(at + 1), ...last.order.slice(0, at).reverse()];
    neighbours.map(find).find(Boolean)?.focus();
  });

  // Al montar, el activo queda a la vista.
  useLayoutEffect(() => reveal(panelRef.current, 'y'), []);

  const labelClasses = cx(
    'min-w-0 flex-1 truncate pr-2',
    narrow && 'opacity-0',
    !instant && 'transition-opacity duration-150 motion-reduce:transition-none',
  );

  const itemRow = (item: NavItem, sub: boolean, inFlyout = false) => {
    const active = item.id === activeId;
    const badge = item.badge ?? 0;
    const thin = narrow && !inFlyout;
    const link = renderNavLink(renderLink, item, {
      href: item.href,
      'data-nav-id': item.id,
      'aria-current': active ? 'page' : undefined,
      'aria-label': nameWithBadge(item.label, badge, item.badgeLabel),
      'aria-haspopup': item.menu ? 'menu' : undefined,
      className: cx(rowClasses(active, thin), !thin && 'min-w-0 flex-1'),
      onClick: () => {
        if (inFlyout) closeFlyout(true);
      },
      children: (
        <>
          <span
            className={cx('flex shrink-0 justify-center', sub ? 'w-10 [&_[data-nav-icon]>svg]:size-5' : 'w-[58px]')}
          >
            <NavIcon icon={item.icon} label={item.label} badge={badge} />
          </span>
          <span className={inFlyout ? 'min-w-0 flex-1 truncate pr-2' : labelClasses}>{item.label}</span>
        </>
      ),
    });
    return (
      <li key={item.id} className="flex">
        <ContextMenu
          label={item.label}
          items={item.menu ?? []}
          disabled={!item.menu}
          onOpenChange={handleMenuOpenChange}
        >
          <Tooltip content={thin ? item.label : undefined} decorative placement="right" className="w-full">
            {link}
          </Tooltip>
        </ContextMenu>
      </li>
    );
  };

  const closeFlyout = (focusAnchor: boolean) => {
    if (focusAnchor) flyoutAnchor.current?.focus();
    setFlyout(null);
  };

  const groupRow = (group: NavGroup) => {
    const open = isOpen(group);
    const flying = flyout?.id === group.id;
    const listId = `${baseId}-group-${group.id}`;
    const inline = open && !narrow;
    const holdsActive = !inline && group.items.some((item) => item.id === activeId);
    const sum = groupBadge(group);
    const count = inline ? 0 : sum.count;
    return (
      <li key={group.id} className="flex flex-col gap-0.5">
        <div className="flex">
          <Tooltip
            content={narrow && !flying ? group.label : undefined}
            decorative
            placement="right"
            className="w-full"
          >
            <button
              type="button"
              data-nav-id={group.id}
              data-active={holdsActive ? '' : undefined}
              aria-expanded={narrow ? flying : open}
              aria-controls={inline || flying ? listId : undefined}
              aria-label={nameWithBadge(group.label, count, sum.label)}
              onClick={(event) => handleGroupClick(group, event)}
              className={cx(rowClasses(holdsActive, narrow), !narrow && 'min-w-0 flex-1')}
            >
              <span className="flex w-[58px] shrink-0 justify-center">
                <NavIcon icon={group.icon} label={group.label} badge={count} />
              </span>
              <span className={labelClasses}>{group.label}</span>
              {!narrow && (
                <ChevronDownIcon
                  className={cx(
                    'mr-2 size-4 shrink-0 text-deva-ink-soft transition-transform duration-150 motion-reduce:transition-none',
                    open && 'rotate-180',
                  )}
                />
              )}
            </button>
          </Tooltip>
        </div>
        {inline && (
          <ul id={listId} aria-label={group.label} data-nav-group={group.id} className="flex flex-col gap-0.5 pl-4">
            {group.items.map((item) => itemRow(item, true))}
          </ul>
        )}
      </li>
    );
  };

  const flyoutGroup = flyout && narrow ? groups.find((group) => group.id === flyout.id) : undefined;
  const slot = (content: NavSlot) => (typeof content === 'function' ? content({ collapsed: narrow }) : content);
  const slotStyle = { width: narrow ? NARROW : panelWidth };
  const animated = !instant && 'duration-160 ease-out motion-reduce:transition-none';

  return (
    <nav
      ref={ref}
      aria-label={label}
      data-state={expanded ? 'expanded' : 'collapsed'}
      data-instant={instant ? '' : undefined}
      data-pinned={isPinned ? '' : undefined}
      className={cx('relative h-full min-h-0 shrink-0 font-deva', className)}
      {...rest}
      style={{ width: layoutWidth, ...rest.style }}
    >
      <div
        ref={panelRef}
        data-nav-panel
        onPointerEnter={handlePointerEnter}
        onPointerOver={(event) => {
          lastOver.current = event.nativeEvent;
          cancelLeave();
        }}
        onPointerLeave={handlePointerLeave}
        onPointerDown={handlePointerDown}
        onFocus={handleFocus}
        onBlur={handleBlur}
        style={{
          width: panelWidth,
          clipPath: mode === 'hover' ? `inset(0 ${expanded ? 0 : WIDE - NARROW}px 0 0)` : undefined,
        }}
        className={cx(
          'absolute inset-y-0 left-0 flex flex-col overflow-hidden bg-deva-surface text-deva-ink',
          mode === 'hover' ? 'z-[1099]' : 'border-r border-deva-line',
          mode === 'hover' && animated && cx('transition-[clip-path]', animated),
        )}
      >
        {mode === 'hover' && (
          <div className="flex h-12 shrink-0 items-center pl-4">
            <IconButton
              label={isPinned ? 'Dejar de fijar' : 'Fijar el menú abierto'}
              pressed={isPinned}
              icon={narrow ? <MenuIcon /> : <FirstPageIcon />}
              tooltipPlacement="right"
              onClick={() => {
                setOwnPinned(!isPinned);
                onPinnedChange?.(!isPinned);
              }}
            />
          </div>
        )}
        {header !== undefined && (
          <div className="shrink-0 overflow-hidden" style={slotStyle}>
            {slot(header)}
          </div>
        )}
        <ul
          data-nav-scroll
          className="flex min-h-0 flex-1 flex-col gap-0.5 overflow-x-hidden overflow-y-auto py-1 pl-1 [scrollbar-width:thin]"
        >
          {entries.map((entry, index) =>
            entry === 'separator' ? (
              <li
                key={`separator-${index}`}
                role="separator"
                className={cx('my-1 h-px shrink-0 bg-deva-line', narrow ? 'w-16' : 'mr-2')}
              />
            ) : isGroup(entry) ? (
              groupRow(entry)
            ) : (
              itemRow(entry, false)
            ),
          )}
        </ul>
        {footer !== undefined && (
          <div className="shrink-0 overflow-hidden" style={slotStyle}>
            {slot(footer)}
          </div>
        )}
      </div>
      {mode === 'hover' && (
        // El borde y la sombra acompañan al recorte. Lo que sobra a la izquierda no se ve.
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 left-0 z-[1099]"
          style={{ width: WIDE, clipPath: 'inset(0 -24px 0 0)' }}
        >
          <div
            className={cx(
              'size-full border-r border-deva-line',
              expanded ? 'shadow-deva-md' : 'shadow-deva-sm',
              !instant && cx('transition-transform', animated),
            )}
            style={{ transform: expanded ? undefined : `translateX(-${WIDE - NARROW}px)` }}
          />
        </div>
      )}
      {flyoutGroup && flyout && (
        <GroupFlyout
          id={`${baseId}-group-${flyoutGroup.id}`}
          label={flyoutGroup.label}
          anchor={flyoutAnchor}
          held={menuOpen}
          instant={flyout.instant}
          onClose={closeFlyout}
        >
          {flyoutGroup.items.map((item) => itemRow(item, true, true))}
        </GroupFlyout>
      )}
    </nav>
  );
});
