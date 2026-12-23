import {
  useId,
  useRef,
  useState,
  type KeyboardEvent,
  type MouseEvent,
  type ReactElement,
  type ReactNode,
  type Ref,
} from 'react';
import { cx } from '../primitives/cx';
import { useClickOutside } from '../primitives/popup';
import { useAnchorRect } from '../primitives/useAnchorRect';
import { MenuList, type MenuEntry } from './MenuList';

export type { MenuEntry, MenuItem, MenuLabel } from './MenuList';

/** Lo que hay que ponerle al botón propio de `renderTrigger`. */
export interface MenuTriggerProps {
  ref: Ref<HTMLButtonElement>;
  id: string;
  'aria-haspopup': 'menu';
  'aria-expanded': boolean;
  'aria-controls': string | undefined;
  disabled: boolean;
  onClick: (event: MouseEvent) => void;
  onKeyDown: (event: KeyboardEvent) => void;
  onKeyUp: (event: KeyboardEvent) => void;
}

export interface MenuProps {
  /** Lo que se ve en el botón que abre el menú («Más», un ícono). Se pasa esto o `renderTrigger`. */
  trigger?: ReactNode;
  /** Para abrirlo con un `Button` o un `IconButton`. */
  renderTrigger?: (props: MenuTriggerProps) => ReactElement;
  /** Nombre del botón para lectores de pantalla; hace falta si el botón sólo tiene un ícono. */
  triggerLabel?: string;
  items: readonly MenuEntry[];
  /** Cabecera fija arriba: sobre qué se está actuando («Orden 245»). */
  header?: ReactNode;
  /** Con qué borde del botón se alinea la lista. */
  align?: 'start' | 'end';
  /** Ancho de la lista en px; sin él, el del contenido. */
  width?: number;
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
export function Menu({
  trigger,
  renderTrigger,
  triggerLabel,
  items,
  header,
  align = 'start',
  width,
  disabled = false,
  triggerClassName,
}: MenuProps) {
  const baseId = useId();
  const triggerId = `${baseId}-trigger`;
  const menuId = `${baseId}-menu`;
  const triggerRef = useRef<HTMLButtonElement | null>(null);
  const listRef = useRef<HTMLDivElement | null>(null);
  const [state, setState] = useState({ open: false, initial: 'first' as 'first' | 'last', instant: false });

  const open = state.open && !disabled;
  const rect = useAnchorRect(open, triggerRef);

  const openAt = (initial: 'first' | 'last', instant: boolean) => setState({ open: true, initial, instant });
  const close = () => setState((last) => ({ ...last, open: false }));
  useClickOutside(open, [triggerRef, listRef], close);

  const triggerProps: MenuTriggerProps = {
    ref: triggerRef,
    id: triggerId,
    'aria-haspopup': 'menu',
    'aria-expanded': open,
    'aria-controls': open ? menuId : undefined,
    disabled,
    onClick: (event) => {
      if (open) close();
      // `detail` 0: el clic vino del teclado.
      else openAt('first', event.detail === 0);
    },
    onKeyDown: (event) => {
      if (disabled) return;
      if (event.key === 'Enter' || event.key === ' ' || event.key === 'ArrowDown') {
        event.preventDefault();
        openAt('first', true);
      } else if (event.key === 'ArrowUp') {
        event.preventDefault();
        openAt('last', true);
      }
    },
    onKeyUp: (event) => {
      // Espacio dispara el clic al soltar: ya se abrió al apretar.
      if (event.key === ' ') event.preventDefault();
    },
  };

  return (
    <>
      {renderTrigger ? (
        renderTrigger(triggerProps)
      ) : (
        <button
          {...triggerProps}
          type="button"
          aria-label={triggerLabel}
          className={cx(
            'inline-flex items-center gap-2 rounded-deva px-3 py-2 text-sm font-medium text-deva-ink transition-colors duration-150 hover:bg-deva-surface-2 focus-visible:outline-2 focus-visible:outline-deva-action disabled:cursor-not-allowed disabled:opacity-60',
            triggerClassName,
          )}
        >
          {trigger}
        </button>
      )}
      {open && (
        <MenuList
          id={menuId}
          items={items}
          header={header}
          width={width}
          rect={rect}
          align={align}
          initial={state.initial}
          instant={state.instant}
          // Con botón propio el nombre sale de él, igual que con el nuestro.
          labelledBy={triggerId}
          listRef={listRef}
          onClose={() => {
            close();
            triggerRef.current?.focus();
          }}
          onBlurOutside={(next) => {
            if (triggerRef.current !== next) close();
          }}
        />
      )}
    </>
  );
}
