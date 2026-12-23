import {
  useEffect,
  useId,
  useLayoutEffect,
  useRef,
  useState,
  type FocusEvent,
  type KeyboardEvent,
  type ReactNode,
} from 'react';
import { createPortal } from 'react-dom';
import { cx } from '../primitives/cx';
import { placeFloating, type FloatingAlign, type FloatingSide } from '../primitives/floating';
import { CheckIcon } from '../primitives/icons';
import {
  firstEnabled,
  isTypeaheadKey,
  lastEnabled,
  matchTypeahead,
  nextEnabled,
  useTypeahead,
} from '../primitives/listNav';

export interface MenuItem {
  id: string;
  label: string;
  /** Ícono decorativo antes del texto. */
  icon?: ReactNode;
  /** Se llama al elegir la acción; el menú ya se cerró y el foco ya volvió a donde estaba. */
  onSelect: () => void;
  disabled?: boolean;
  /** `danger`: acción destructiva (ícono y texto). `warn` y `ok` sólo pintan el ícono. */
  tone?: 'danger' | 'warn' | 'ok';
  /** Segunda línea chica: un detalle, o por qué está apagada. */
  description?: string;
  /** Atajo a la derecha. Sólo se muestra y se anuncia: la tecla la maneja la app. */
  shortcut?: string;
  /** La vuelve una opción marcable; `true` lleva tilde. */
  selected?: boolean;
}

/** Título de un grupo: las acciones que siguen, hasta otro título o un separador, quedan en ese grupo. */
export interface MenuLabel {
  type: 'label';
  label: string;
}

/** Un elemento del menú: una acción, el título de un grupo o la línea `'separator'`. */
export type MenuEntry = MenuItem | MenuLabel | 'separator';

/** Por qué se pidió cerrar. Con `blur` el foco ya se fue: no hay que devolverlo. */
export type MenuCloseReason = 'select' | 'escape' | 'tab';

export interface MenuListProps {
  id: string;
  items: readonly MenuEntry[];
  header?: ReactNode;
  /** Ancho en px. */
  width?: number;
  /** De dónde cuelga: el botón, o el punto del mouse (ancho y alto en cero). */
  rect: { top: number; left: number; width: number; height: number } | null;
  align?: FloatingAlign;
  offset?: number;
  initial?: 'first' | 'last';
  /** Abierto con el teclado: sin animación. */
  instant: boolean;
  label?: string;
  labelledBy?: string;
  listRef: { current: HTMLDivElement | null };
  onClose: (reason: MenuCloseReason) => void;
  /** El foco se fue a otro lado. */
  onBlurOutside: (next: Node | null) => void;
}

// Margen con los bordes de la ventana: el alto máximo es la ventana menos el doble.
const PADDING = 12;
const MAX_CONTENT_WIDTH = 360;
const ORIGINS = {
  bottom: { start: 'origin-top-left', center: 'origin-top', end: 'origin-top-right' },
  top: { start: 'origin-bottom-left', center: 'origin-bottom', end: 'origin-bottom-right' },
} as const;
const ICON_TONES = { danger: '', warn: 'text-deva-warn', ok: 'text-deva-ok' } as const;

interface Group {
  label?: string;
  items: Array<{ entry: MenuItem; index: number }>;
}

/** Junta las acciones que siguen a cada título. */
function sections(entries: readonly MenuEntry[]) {
  const result: Array<Group | 'separator'> = [];
  let group: Group | null = null;
  let index = 0;
  for (const entry of entries) {
    if (entry === 'separator') {
      result.push('separator');
      group = null;
    } else if ('type' in entry) {
      group = { label: entry.label, items: [] };
      result.push(group);
    } else {
      if (!group) {
        group = { items: [] };
        result.push(group);
      }
      group.items.push({ entry, index });
      index += 1;
    }
  }
  return result;
}

/** La lista de `Menu` y `ContextMenu`: cuelga del body, con el foco adentro y manejada con el teclado. */
export function MenuList({
  id,
  items,
  header,
  width,
  rect,
  align = 'start',
  offset = 4,
  initial = 'first',
  instant,
  label,
  labelledBy,
  listRef,
  onClose,
  onBlurOutside,
}: MenuListProps) {
  const baseId = useId();
  const headerId = `${baseId}-header`;
  const headerRef = useRef<HTMLDivElement | null>(null);
  const typeahead = useTypeahead();
  const [size, setSize] = useState<{ width: number; height: number; header: number } | null>(null);

  const actions = items.filter((entry): entry is MenuItem => entry !== 'separator' && !('type' in entry));
  const disabledFlags = actions.map((action) => Boolean(action.disabled));

  // `scrollHeight` es el alto natural cuando la lista ya está recortada; si no, manda `offsetHeight` (con el borde).
  useLayoutEffect(() => {
    const list = listRef.current;
    if (!list) return;
    const next = {
      width: list.offsetWidth,
      height: Math.max(list.scrollHeight, list.offsetHeight),
      header: headerRef.current?.offsetHeight ?? 0,
    };
    setSize((last) =>
      last?.width === next.width && last.height === next.height && last.header === next.header ? last : next,
    );
  });

  const view = { width: window.innerWidth, height: window.innerHeight };
  const maxHeight = view.height - PADDING * 2;
  let position: { top: number; left: number; side: FloatingSide } | null = null;
  if (rect && size) {
    const placed = placeFloating(rect, size, view, {
      side: 'bottom',
      align,
      offset,
      padding: PADDING,
    });
    // Si no entra ni arriba ni abajo, se corre hasta entrar.
    const top = Math.max(PADDING, Math.min(placed.top, view.height - PADDING - size.height));
    position = { ...placed, top };
    // Si corrido taparía el botón, va al costado; si tampoco entra ahí, lo tapa. Un punto del mouse no tiene alto.
    if (rect.height > 0 && top < rect.top + rect.height && top + size.height > rect.top) {
      const beside = placeFloating(rect, size, view, { side: 'right', align: 'start', offset, padding: PADDING });
      if (beside.left >= PADDING && beside.left + size.width <= view.width - PADDING) position = beside;
    }
  }
  const ready = position !== null;
  const side = position?.side ?? 'bottom';
  // Al costado crece desde el borde que da al botón; arriba o abajo, desde la esquina alineada con él.
  const origin = side === 'left' ? 'origin-right' : side === 'right' ? 'origin-left' : ORIGINS[side][align];

  const nodes = () => Array.from(listRef.current?.querySelectorAll<HTMLElement>('[role^="menuitem"]') ?? []);
  const currentIndex = () => nodes().indexOf(document.activeElement as HTMLElement);
  const focusItem = (index: number) => nodes()[index]?.focus();

  // El foco entra a la lista recién cuando ya tiene posición (antes está oculta y no admite foco).
  useEffect(() => {
    if (!ready) return;
    const index = initial === 'last' ? lastEnabled(disabledFlags) : firstEnabled(disabledFlags);
    (index >= 0 ? nodes()[index] : listRef.current)?.focus();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [ready]);

  const activate = (index: number) => {
    const action = actions[index];
    if (!action || action.disabled) return;
    onClose('select');
    action.onSelect();
  };

  const handleKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    const current = currentIndex();
    switch (event.key) {
      case 'ArrowDown':
        event.preventDefault();
        focusItem(nextEnabled(disabledFlags, current, 1));
        break;
      case 'ArrowUp':
        event.preventDefault();
        focusItem(nextEnabled(disabledFlags, current, -1));
        break;
      case 'Home':
        event.preventDefault();
        focusItem(firstEnabled(disabledFlags));
        break;
      case 'End':
        event.preventDefault();
        focusItem(lastEnabled(disabledFlags));
        break;
      case 'Enter':
        event.preventDefault();
        activate(current);
        break;
      case 'Escape':
        // Cierra el menú y nada más: el diálogo de afuera sigue abierto.
        event.preventDefault();
        event.stopPropagation();
        onClose('escape');
        break;
      case 'Tab':
        // Sin frenar el Tab: el foco ya volvió y sigue desde ahí.
        onClose('tab');
        break;
      default:
        if (event.key === ' ' && !typeahead.active()) {
          event.preventDefault();
          activate(current);
        } else if (isTypeaheadKey(event)) {
          event.preventDefault();
          const match = matchTypeahead(
            actions.map((action) => action.label),
            disabledFlags,
            current,
            typeahead.type(event.key),
          );
          focusItem(match);
        }
    }
  };

  const handleBlur = (event: FocusEvent<HTMLDivElement>) => {
    const next = event.relatedTarget as Node | null;
    if (!listRef.current?.contains(next)) onBlurOutside(next);
  };

  const item = ({ entry, index }: { entry: MenuItem; index: number }) => {
    const labelId = `${baseId}-label-${index}`;
    const descriptionId = `${baseId}-description-${index}`;
    const marked = entry.selected !== undefined;
    const dim = entry.disabled && 'opacity-50';
    return (
      <div
        key={entry.id}
        role={marked ? 'menuitemradio' : 'menuitem'}
        tabIndex={-1}
        aria-labelledby={labelId}
        aria-describedby={entry.description ? descriptionId : undefined}
        aria-keyshortcuts={entry.shortcut}
        aria-checked={marked ? entry.selected : undefined}
        aria-disabled={entry.disabled || undefined}
        // El segundo clic de un doble clic en el botón puede caer sobre el menú recién abierto.
        onClick={(event) => {
          if (event.detail <= 1) activate(index);
        }}
        onMouseMove={(event) => {
          if (!entry.disabled && document.activeElement !== event.currentTarget) event.currentTarget.focus();
        }}
        className={cx(
          'flex min-h-8 w-full items-center gap-2 px-3 py-1 text-sm outline-none focus:bg-deva-surface-2',
          entry.tone === 'danger' ? 'text-deva-danger' : 'text-deva-ink',
          entry.disabled ? 'cursor-not-allowed' : 'cursor-pointer',
        )}
      >
        {entry.icon && (
          <span
            aria-hidden="true"
            className={cx(
              'inline-flex shrink-0 [&>svg]:size-4',
              entry.tone ? ICON_TONES[entry.tone] : 'text-deva-ink-soft',
              dim,
            )}
          >
            {entry.icon}
          </span>
        )}
        <span className="min-w-0 flex-1">
          <span id={labelId} className={cx('block', dim)}>
            {entry.label}
          </span>
          {entry.description && (
            // No se atenúa: en una apagada es la explicación.
            <span id={descriptionId} className="block text-xs text-deva-ink-soft">
              {entry.description}
            </span>
          )}
        </span>
        {entry.shortcut && (
          <span aria-hidden="true" className={cx('shrink-0 pl-3 text-xs text-deva-ink-soft', dim)}>
            {entry.shortcut}
          </span>
        )}
        {marked && (
          <span data-check aria-hidden="true" className={cx('inline-flex w-4 shrink-0 text-deva-action', dim)}>
            {entry.selected && <CheckIcon className="size-4" />}
          </span>
        )}
      </div>
    );
  };

  return createPortal(
    <div
      ref={listRef}
      id={id}
      role="menu"
      aria-label={label}
      aria-labelledby={labelledBy}
      aria-describedby={header ? headerId : undefined}
      tabIndex={-1}
      data-side={side}
      data-instant={instant ? '' : undefined}
      onKeyDown={handleKeyDown}
      onBlur={handleBlur}
      // La tecla Menú manda además este evento: sin esto saldría el menú del navegador encima.
      onContextMenu={(event) => event.preventDefault()}
      style={{
        position: 'fixed',
        top: position?.top ?? 0,
        left: position?.left ?? 0,
        visibility: position ? undefined : 'hidden',
        width: width === undefined ? 'max-content' : Math.min(width, view.width - PADDING * 2),
        minWidth: width === undefined ? '11rem' : undefined,
        maxWidth: Math.min(width ?? MAX_CONTENT_WIDTH, view.width - PADDING * 2),
        maxHeight,
        scrollPaddingTop: header ? size?.header : undefined,
      }}
      className={cx(
        'z-[1500] overflow-auto rounded-[10px] border border-deva-line bg-deva-surface font-deva text-deva-ink shadow-deva-md outline-none',
        header ? 'pb-1' : 'py-1',
        origin,
        !instant &&
          'transition-[opacity,scale] duration-150 ease-out motion-reduce:transition-none starting:scale-[0.97] starting:opacity-0',
      )}
    >
      {header && (
        <div
          ref={headerRef}
          id={headerId}
          role="presentation"
          className="sticky top-0 z-10 mb-1 border-b border-deva-line bg-deva-surface px-3 py-2 text-sm"
        >
          {header}
        </div>
      )}
      {sections(items).map((section, at) => {
        if (section === 'separator') {
          return <div key={`separator-${at}`} role="separator" className="my-1 h-px bg-deva-line" />;
        }
        if (section.label === undefined) return section.items.map(item);
        const groupId = `${baseId}-group-${at}`;
        return (
          <div key={groupId} role="group" aria-labelledby={groupId}>
            <div id={groupId} role="presentation" className="px-3 pt-2 pb-1 text-xs font-semibold text-deva-ink-soft">
              {section.label}
            </div>
            {section.items.map(item)}
          </div>
        );
      })}
    </div>,
    document.body,
  );
}
