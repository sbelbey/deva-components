import { useEffect, useId, useRef, useState, type KeyboardEvent, type MouseEvent, type ReactNode } from 'react';
import { useClickOutside } from '../primitives/popup';
import { MenuList, type MenuEntry, type MenuListProps } from './MenuList';

export interface ContextMenuProps {
  items: readonly MenuEntry[];
  /** Nombre accesible del menú («Pacientes»). */
  label: string;
  header?: ReactNode;
  /** Ancho de la lista en px. */
  width?: number;
  /** Apagado: queda el menú del navegador. */
  disabled?: boolean;
  /** Avisa cuando se abre y se cierra (el menú lateral no se pliega mientras está abierto). */
  onOpenChange?: (open: boolean) => void;
  /** Sobre qué se hace clic derecho (un link del menú lateral). */
  children: ReactNode;
}

const FOCUSABLE = 'a[href],button,input,select,textarea,[tabindex]';

/**
 * Menú de clic derecho (también con la tecla Menú o Mayús+F10), con la misma lista que `Menu`. Se abre en el punto del
 * mouse, o junto al elemento si vino del teclado, sin salirse de la ventana.
 */
export function ContextMenu({
  items,
  label,
  header,
  width,
  disabled = false,
  onOpenChange,
  children,
}: ContextMenuProps) {
  const menuId = useId();
  const listRef = useRef<HTMLDivElement | null>(null);
  const opener = useRef<HTMLElement | null>(null);
  const [state, setState] = useState<{ rect: NonNullable<MenuListProps['rect']>; instant: boolean } | null>(null);
  const open = state !== null && !disabled;
  const close = () => setState(null);
  useClickOutside(open, [listRef], close);

  const notify = useRef(onOpenChange);
  notify.current = onOpenChange;
  // Con la limpieza, también avisa si lo desmontan abierto.
  useEffect(() => {
    if (!open) return undefined;
    notify.current?.(true);
    return () => notify.current?.(false);
  }, [open]);

  // Lo que cuelga del body (un diálogo) es hijo en React pero no está adentro.
  const ours = (event: MouseEvent | KeyboardEvent) => !disabled && event.currentTarget.contains(event.target as Node);
  const openAt = (target: Element, rect: NonNullable<MenuListProps['rect']>, instant: boolean) => {
    opener.current = target.closest<HTMLElement>(FOCUSABLE) ?? (document.activeElement as HTMLElement | null);
    setState({ rect, instant });
  };

  return (
    <div
      className="contents"
      onContextMenu={(event) => {
        if (!ours(event)) return;
        event.preventDefault();
        event.stopPropagation();
        openAt(event.target as Element, { left: event.clientX, top: event.clientY, width: 0, height: 0 }, false);
      }}
      onKeyDown={(event) => {
        if (!ours(event) || !(event.key === 'ContextMenu' || (event.shiftKey && event.key === 'F10'))) return;
        event.preventDefault();
        event.stopPropagation();
        const target = event.target as Element;
        openAt(target, target.getBoundingClientRect(), true);
      }}
    >
      {children}
      {open && (
        <MenuList
          id={menuId}
          items={items}
          header={header}
          width={width}
          rect={state.rect}
          offset={0}
          instant={state.instant}
          label={label}
          listRef={listRef}
          onClose={() => {
            close();
            opener.current?.focus();
          }}
          onBlurOutside={close}
        />
      )}
    </div>
  );
}
