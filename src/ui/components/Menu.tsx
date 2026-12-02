import { useEffect, useId, useRef, useState, type FocusEvent, type KeyboardEvent, type ReactNode } from 'react';
import { createPortal } from 'react-dom';
import { cx } from '../primitives/cx';
import {
  firstEnabled,
  isTypeaheadKey,
  lastEnabled,
  matchTypeahead,
  nextEnabled,
  useTypeahead,
} from '../primitives/listNav';
import { popupStyle, useClickOutside } from '../primitives/popup';
import { useAnchorRect } from '../primitives/useAnchorRect';

export interface MenuItem {
  id: string;
  label: string;
  /** Ícono decorativo antes del texto. */
  icon?: ReactNode;
  /** Se llama al elegir la acción; el menú ya se cerró y el foco ya volvió al botón. */
  onSelect: () => void;
  disabled?: boolean;
  /** `danger`: acción destructiva (Eliminar), con el color de peligro. */
  tone?: 'danger';
}

/** Un elemento del menú: una acción o la línea `'separator'` entre grupos. */
export type MenuEntry = MenuItem | 'separator';

export interface MenuProps {
  /** Lo que se ve en el botón que abre el menú («Más», un ícono). */
  trigger: ReactNode;
  /** Nombre del botón para lectores de pantalla; hace falta si el botón sólo tiene un ícono. */
  triggerLabel?: string;
  items: readonly MenuEntry[];
  /** Con qué borde del botón se alinea la lista. */
  align?: 'start' | 'end';
  disabled?: boolean;
  /** Clases del botón. */
  triggerClassName?: string;
}

/**
 * Menú desplegable de acciones, como el Menu de MUI que usa DEVA y el DropdownMenu de Radix/shadcn de Nexus. La
 * lista cuelga del body en una posición fija (ninguna tabla ni diálogo la recorta).
 *
 * - Abre con clic, Enter, Espacio o ArrowDown (ArrowUp abre en la última acción). El foco entra a la lista.
 * - Flechas (dan la vuelta), Inicio/Fin y escribir letras mueven el foco y saltean separadores y deshabilitadas.
 * - Enter, Espacio o un clic ejecutan y cierran; el foco vuelve al botón antes de correr la acción.
 * - Escape cierra (sin cerrar el diálogo de afuera) y devuelve el foco al botón; Tab cierra y sigue desde el botón;
 *   un clic afuera cierra.
 */
export function Menu({ trigger, triggerLabel, items, align = 'start', disabled = false, triggerClassName }: MenuProps) {
  const baseId = useId();
  const triggerId = `${baseId}-trigger`;
  const menuId = `${baseId}-menu`;
  const triggerRef = useRef<HTMLButtonElement | null>(null);
  const menuRef = useRef<HTMLDivElement | null>(null);
  const pendingFocus = useRef<'first' | 'last'>('first');
  const [openState, setOpen] = useState(false);
  const typeahead = useTypeahead();

  const open = openState && !disabled;
  const actions = items.filter((entry): entry is MenuItem => entry !== 'separator');
  const disabledFlags = actions.map((action) => Boolean(action.disabled));
  const rect = useAnchorRect(open, triggerRef);

  const nodes = () => Array.from(menuRef.current?.querySelectorAll<HTMLElement>('[role="menuitem"]') ?? []);
  const currentIndex = () => nodes().indexOf(document.activeElement as HTMLElement);
  const focusItem = (index: number) => nodes()[index]?.focus();

  // El foco entra a la lista recién cuando ya tiene posición (antes está oculta y no admite foco).
  const ready = open && rect !== null;
  useEffect(() => {
    if (!ready) return;
    const index = pendingFocus.current === 'last' ? lastEnabled(disabledFlags) : firstEnabled(disabledFlags);
    (index >= 0 ? nodes()[index] : menuRef.current)?.focus();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [ready]);

  const openAt = (which: 'first' | 'last') => {
    pendingFocus.current = which;
    setOpen(true);
  };
  const closeToTrigger = () => {
    setOpen(false);
    triggerRef.current?.focus();
  };
  useClickOutside(open, [triggerRef, menuRef], () => setOpen(false));

  const activate = (index: number) => {
    const action = actions[index];
    if (!action || action.disabled) return;
    closeToTrigger();
    action.onSelect();
  };

  const handleTriggerKeyDown = (event: KeyboardEvent<HTMLButtonElement>) => {
    if (disabled) return;
    if (event.key === 'Enter' || event.key === ' ' || event.key === 'ArrowDown') {
      event.preventDefault();
      openAt('first');
    } else if (event.key === 'ArrowUp') {
      event.preventDefault();
      openAt('last');
    }
  };

  const handleMenuKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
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
        closeToTrigger();
        break;
      case 'Tab':
        // Sin frenar el Tab: el foco ya está en el botón y sigue desde ahí.
        closeToTrigger();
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

  const handleMenuBlur = (event: FocusEvent<HTMLDivElement>) => {
    const next = event.relatedTarget as Node | null;
    if (menuRef.current?.contains(next) || triggerRef.current === next) return;
    setOpen(false);
  };

  let actionIndex = -1;

  return (
    <>
      <button
        ref={triggerRef}
        id={triggerId}
        type="button"
        aria-haspopup="menu"
        aria-expanded={open}
        aria-controls={open ? menuId : undefined}
        aria-label={triggerLabel}
        disabled={disabled}
        onClick={() => {
          if (open) setOpen(false);
          else openAt('first');
        }}
        onKeyDown={handleTriggerKeyDown}
        onKeyUp={(event) => {
          // Espacio dispara el clic al soltar: ya se abrió al apretar.
          if (event.key === ' ') event.preventDefault();
        }}
        className={cx(
          'inline-flex items-center gap-2 rounded-deva px-3 py-2 text-sm font-medium text-deva-ink transition-colors duration-150 hover:bg-deva-surface-2 focus-visible:outline-2 focus-visible:outline-deva-action disabled:cursor-not-allowed disabled:opacity-60',
          triggerClassName,
        )}
      >
        {trigger}
      </button>
      {open &&
        createPortal(
          <div
            ref={menuRef}
            id={menuId}
            role="menu"
            aria-labelledby={triggerId}
            tabIndex={-1}
            style={popupStyle(rect, { align, minWidth: '11rem' })}
            onKeyDown={handleMenuKeyDown}
            onBlur={handleMenuBlur}
            className="z-[1500] overflow-auto rounded-[10px] border border-deva-line bg-deva-surface py-1 font-deva text-deva-ink shadow-deva-md outline-none"
          >
            {items.map((entry, position) => {
              if (entry === 'separator') {
                return <div key={`separator-${position}`} role="separator" className="my-1 h-px bg-deva-line" />;
              }
              actionIndex += 1;
              const index = actionIndex;
              return (
                <div
                  key={entry.id}
                  role="menuitem"
                  tabIndex={-1}
                  aria-disabled={entry.disabled || undefined}
                  onClick={() => activate(index)}
                  onMouseMove={(event) => {
                    if (!entry.disabled && document.activeElement !== event.currentTarget) event.currentTarget.focus();
                  }}
                  className={cx(
                    'flex w-full items-center gap-2 px-3 py-2 text-sm outline-none focus:bg-deva-surface-2',
                    entry.tone === 'danger' ? 'text-deva-danger' : 'text-deva-ink',
                    entry.disabled ? 'cursor-not-allowed opacity-50' : 'cursor-pointer',
                  )}
                >
                  {entry.icon && (
                    <span aria-hidden="true" className="inline-flex shrink-0 [&>svg]:size-4">
                      {entry.icon}
                    </span>
                  )}
                  <span>{entry.label}</span>
                </div>
              );
            })}
          </div>,
          document.body,
        )}
    </>
  );
}
