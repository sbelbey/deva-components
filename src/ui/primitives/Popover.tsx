import {
  useCallback,
  useEffect,
  useId,
  useLayoutEffect,
  useRef,
  useState,
  type KeyboardEvent,
  type MouseEvent,
  type ReactNode,
} from 'react';
import { createPortal } from 'react-dom';
import { cx } from './cx';
import { placeFloating, type FloatingAlign, type FloatingSide } from './floating';
import { useAnchorRect } from './useAnchorRect';
import { focusables } from './useModalBehavior';

/** Por qué se pidió cerrar: Escape, un clic afuera o el foco que se fue (Tab). */
export type PopoverCloseReason = 'escape' | 'outside' | 'blur';

export interface PopoverProps {
  open: boolean;
  onClose: (reason: PopoverCloseReason) => void;
  /** El botón (o lo que sea) del que cuelga. */
  anchorRef: { current: HTMLElement | null };
  /** Nombre accesible; o `labelledBy` con el id de un título de adentro. */
  label?: string;
  labelledBy?: string;
  side?: FloatingSide;
  align?: FloatingAlign;
  /** Separación con el botón, en px. */
  offset?: number;
  /** Ancho en px; sin él, el del contenido hasta 380. Nunca más que la ventana. */
  width?: number;
  /** Qué toma el foco al abrir: lo primero que lo reciba, la ventanita o un elemento. */
  initialFocus?: 'first' | 'panel' | { current: HTMLElement | null };
  /** Sin animación (abierta con el teclado). */
  instant?: boolean;
  id?: string;
  className?: string;
  children?: ReactNode;
}

const PADDING = 8;
const MAX_CONTENT_WIDTH = 380;
// Aparece desde el lado del botón.
const ORIGINS = {
  bottom: { start: 'origin-top-left', center: 'origin-top', end: 'origin-top-right' },
  top: { start: 'origin-bottom-left', center: 'origin-bottom', end: 'origin-bottom-right' },
  right: { start: 'origin-top-left', center: 'origin-left', end: 'origin-bottom-left' },
  left: { start: 'origin-top-right', center: 'origin-right', end: 'origin-bottom-right' },
} as const;

/**
 * Ventanita anclada a un botón, con cualquier contenido (el `Popover` de MUI). Es un diálogo **no modal**: se cierra
 * con Escape, con un clic afuera o cuando el foco se va a otro lado, y devuelve el foco al botón.
 *
 * Antes de abrir un `Dialog` desde su contenido hay que cerrarla: queda en una capa más alta y lo taparía.
 */
export function Popover({
  open,
  onClose,
  anchorRef,
  label,
  labelledBy,
  side = 'bottom',
  align = 'start',
  offset = 4,
  width,
  initialFocus = 'first',
  instant = false,
  id,
  className,
  children,
}: PopoverProps) {
  const panelRef = useRef<HTMLDivElement | null>(null);
  // Lo de adentro según React, que incluye las listas de un Select o un Menu aunque cuelguen del body.
  const inside = useRef<{ press?: Event; focus?: Event }>({});
  const closedOutside = useRef(false);
  const latestClose = useRef(onClose);
  latestClose.current = onClose;
  const rect = useAnchorRect(open, anchorRef);
  const [size, setSize] = useState<{ width: number; height: number } | null>(null);
  const [, setResized] = useState(0);

  // Alto natural (`scrollHeight`): el visible ya puede estar recortado por `maxHeight`.
  useLayoutEffect(() => {
    const panel = panelRef.current;
    if (!panel) return setSize(null);
    const next = { width: panel.offsetWidth, height: panel.scrollHeight + panel.offsetHeight - panel.clientHeight };
    setSize((last) => (last?.width === next.width && last.height === next.height ? last : next));
  });

  const view = { width: window.innerWidth, height: window.innerHeight };
  let position: { top: number; left: number; side: FloatingSide; maxHeight: number } | null = null;
  if (open && rect && size) {
    const options = { side, align, offset, padding: PADDING };
    const chosen = placeFloating(rect, size, view, options).side;
    const room =
      chosen === 'bottom'
        ? view.height - PADDING - rect.top - rect.height - offset
        : chosen === 'top'
          ? rect.top - PADDING - offset
          : view.height - PADDING * 2;
    const height = Math.min(size.height, room);
    position = { ...placeFloating(rect, { ...size, height }, view, { ...options, side: chosen }), maxHeight: room };
  }
  const ready = position !== null;
  const shownSide = position?.side ?? side;

  // El contenido puede crecer sin que la ventanita se vuelva a dibujar (una lista que llega después).
  useEffect(() => {
    const panel = panelRef.current;
    if (!ready || !panel || typeof ResizeObserver === 'undefined') return undefined;
    const observer = new ResizeObserver(() => setResized((n) => n + 1));
    Array.from(panel.children).forEach((child) => observer.observe(child));
    return () => observer.disconnect();
  }, [ready]);

  // El foco entra recién con la ventanita ubicada (oculta no admite foco).
  useEffect(() => {
    const panel = panelRef.current;
    if (!ready || !panel || panel.contains(document.activeElement)) return;
    const first = focusables(panel).find((node) => node.tabIndex >= 0);
    const target =
      typeof initialFocus === 'object' ? initialFocus.current : initialFocus === 'first' ? first : undefined;
    (target ?? panel).focus();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [ready]);

  useEffect(() => {
    if (!ready) return undefined;
    const isAnchor = (event: Event) => anchorRef.current?.contains(event.target as Node);
    const onMouseDown = (event: globalThis.MouseEvent) => {
      if (event === inside.current.press || isAnchor(event)) return;
      closedOutside.current = true;
      latestClose.current('outside');
    };
    const onFocusIn = (event: FocusEvent) => {
      // Después de un clic afuera ya se avisó: el foco que llega es el de ese clic.
      if (event === inside.current.focus || isAnchor(event) || closedOutside.current) return;
      latestClose.current('blur');
    };
    document.addEventListener('mousedown', onMouseDown);
    document.addEventListener('focusin', onFocusIn);
    return () => {
      document.removeEventListener('mousedown', onMouseDown);
      document.removeEventListener('focusin', onFocusIn);
    };
  }, [ready, anchorRef]);

  // Escape con el foco en el botón. Listener nativo: tiene que llegar antes que el diálogo de abajo.
  useEffect(() => {
    const anchor = anchorRef.current;
    if (!open || !anchor) return undefined;
    const onKeyDown = (event: globalThis.KeyboardEvent) => {
      if (event.key !== 'Escape') return;
      event.preventDefault();
      event.stopPropagation();
      latestClose.current('escape');
    };
    anchor.addEventListener('keydown', onKeyDown);
    return () => anchor.removeEventListener('keydown', onKeyDown);
  }, [open, anchorRef]);

  // Al cerrar, el foco vuelve al botón salvo que la persona (o el contenido) ya lo haya llevado a otro lado.
  useLayoutEffect(() => {
    if (!open) return undefined;
    return () => {
      const now = document.activeElement;
      if (closedOutside.current) return;
      if (now === document.body || panelRef.current?.contains(now)) anchorRef.current?.focus();
    };
  }, [open, anchorRef]);

  if (!open) return null;

  const onKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (event.key === 'Escape') {
      // Algo de adentro (una lista abierta) ya lo usó.
      if (event.defaultPrevented) return;
      event.preventDefault();
      event.stopPropagation();
      onClose('escape');
    }
    if (event.key !== 'Tab') return;
    event.stopPropagation();
    const all = focusables(panelRef.current as HTMLElement).filter((node) => node.tabIndex >= 0);
    // `activeElement` y no el destino del evento: un Menu de adentro ya puede haber devuelto el foco a su botón.
    const now = document.activeElement;
    const edge = event.shiftKey ? now === all[0] || now === panelRef.current : now === all[all.length - 1];
    if (all.length > 0 && !edge) return;
    event.preventDefault();
    anchorRef.current?.focus();
    onClose('blur');
  };

  const markPress = (event: MouseEvent) => {
    inside.current.press = event.nativeEvent;
    closedOutside.current = false;
  };

  return createPortal(
    <div
      ref={panelRef}
      id={id}
      role="dialog"
      aria-label={label}
      aria-labelledby={labelledBy}
      tabIndex={-1}
      data-side={shownSide}
      data-instant={instant ? '' : undefined}
      onKeyDown={onKeyDown}
      onMouseDownCapture={markPress}
      onFocusCapture={(event) => {
        inside.current.focus = event.nativeEvent;
        closedOutside.current = false;
      }}
      style={{
        position: 'fixed',
        top: position?.top ?? 0,
        left: position?.left ?? 0,
        visibility: position ? undefined : 'hidden',
        width: width === undefined ? 'max-content' : Math.min(width, view.width - PADDING * 2),
        maxWidth: Math.min(width === undefined ? MAX_CONTENT_WIDTH : Infinity, view.width - PADDING * 2),
        maxHeight: position?.maxHeight,
      }}
      className={cx(
        'z-[1500] overflow-auto rounded-xl border border-deva-line bg-deva-surface font-deva text-sm text-deva-ink shadow-deva-md outline-none',
        ORIGINS[shownSide][align],
        !instant &&
          'transition-[opacity,scale] duration-150 ease-out motion-reduce:transition-none starting:scale-[0.97] starting:opacity-0',
        className,
      )}
    >
      {children}
    </div>,
    document.body,
  );
}

/** Estado de una ventanita y lo que hay que ponerle al botón y a la `Popover`. */
export function usePopover({ defaultOpen = false }: { defaultOpen?: boolean } = {}) {
  const id = useId();
  const ref = useRef<HTMLButtonElement>(null);
  const [state, setState] = useState({ open: defaultOpen, instant: false });
  const setOpen = useCallback((open: boolean) => setState({ open, instant: false }), []);

  return {
    open: state.open,
    setOpen,
    triggerProps: {
      ref,
      // `detail` 0: el clic vino del teclado, y lo que se abre con el teclado no se anima.
      onClick: (event: MouseEvent) => setState({ open: !state.open, instant: event.detail === 0 }),
      'aria-haspopup': 'dialog' as const,
      'aria-expanded': state.open,
      'aria-controls': state.open ? id : undefined,
    },
    popoverProps: {
      id,
      open: state.open,
      onClose: (_reason?: PopoverCloseReason) => setOpen(false),
      anchorRef: ref,
      instant: state.instant,
    },
  };
}
