import { useEffect, useId, useRef, type KeyboardEvent, type ReactNode } from 'react';
import { createPortal } from 'react-dom';
import { cx } from '../primitives/cx';
import { CloseIcon } from '../primitives/icons';

export type DialogCloseReason = 'escape' | 'backdrop' | 'close';

export interface DialogProps {
  open: boolean;
  /** Se llama cuando la persona pide cerrar, con el motivo. Cerrarlo de verdad es cosa del padre. */
  onClose: (reason: DialogCloseReason) => void;
  title: string;
  /** Texto corto bajo el título; también describe el diálogo para lectores de pantalla. */
  description?: string;
  children?: ReactNode;
  /** Acciones al pie (botones). */
  footer?: ReactNode;
  size?: 'sm' | 'md' | 'lg' | 'xl' | 'full';
  /**
   * `false` mientras guarda o procesa: Escape, el fondo y la cruz no cierran (como `disableEscapeKeyDown` y
   * `onClose` ignorado en MUI).
   */
  dismissible?: boolean;
  /** Cruz «Cerrar» en la cabecera (sólo si se puede cerrar). */
  showClose?: boolean;
  className?: string;
}

const SIZES = {
  sm: 'max-w-sm',
  md: 'max-w-lg',
  lg: 'max-w-3xl',
  xl: 'max-w-6xl',
  full: 'max-w-[calc(100vw-2rem)]',
} as const;

const FOCUSABLE =
  'a[href],button:not([disabled]),input:not([disabled]):not([type="hidden"]),select:not([disabled]),textarea:not([disabled]),[tabindex]:not([tabindex="-1"])';

// Diálogos abiertos, el de arriba es el último: sólo ése responde a Escape.
const stack: string[] = [];

// El scroll de la página se devuelve recién cuando se cierra el último diálogo.
let scrollLocks = 0;
let previousOverflow = '';
function lockScroll() {
  if (scrollLocks === 0) {
    previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
  }
  scrollLocks += 1;
}
function unlockScroll() {
  scrollLocks -= 1;
  if (scrollLocks === 0) document.body.style.overflow = previousOverflow;
}

const focusables = (root: HTMLElement | null) =>
  root ? Array.from(root.querySelectorAll<HTMLElement>(FOCUSABLE)).filter((node) => !node.hasAttribute('hidden')) : [];

/**
 * Diálogo modal de la familia DEVA, igual al de MUI que usa DEVA: foco que entra y no se escapa, Escape y clic
 * en el fondo piden cerrar (con el motivo), el scroll de la página queda trabado y el foco vuelve a donde estaba.
 * Con varios apilados responde sólo el de arriba.
 */
export function Dialog({
  open,
  onClose,
  title,
  description,
  children,
  footer,
  size = 'md',
  dismissible = true,
  showClose = true,
  className,
}: DialogProps) {
  const id = useId();
  const panelRef = useRef<HTMLDivElement | null>(null);
  const downOnBackdrop = useRef(false);

  useEffect(() => {
    if (!open) return undefined;
    const previous = document.activeElement as HTMLElement | null;
    stack.push(id);
    lockScroll();

    const panel = panelRef.current;
    if (panel && !panel.contains(document.activeElement)) {
      const all = focusables(panel);
      const target = all.find((node) => node.dataset.dialogClose === undefined) ?? all[0] ?? panel;
      target.focus();
    }

    return () => {
      stack.splice(stack.indexOf(id), 1);
      unlockScroll();
      if (previous && document.contains(previous)) previous.focus();
    };
  }, [open, id]);

  if (!open) return null;

  const handleKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (event.key === 'Escape') {
      if (stack[stack.length - 1] !== id) return;
      event.stopPropagation();
      if (!dismissible) return;
      event.preventDefault();
      onClose('escape');
      return;
    }
    if (event.key !== 'Tab') return;
    const all = focusables(panelRef.current);
    if (all.length === 0) {
      event.preventDefault();
      return;
    }
    const first = all[0];
    const last = all[all.length - 1];
    const active = document.activeElement;
    if (event.shiftKey && (active === first || active === panelRef.current)) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && active === last) {
      event.preventDefault();
      first.focus();
    }
  };

  return createPortal(
    <div
      data-testid="dialog-backdrop"
      className="fixed inset-0 z-[1400] flex items-center justify-center bg-black/40 p-4 backdrop-blur-[2px]"
      onMouseDown={(event) => {
        downOnBackdrop.current = event.target === event.currentTarget;
      }}
      onClick={(event) => {
        // Seleccionar texto adentro y soltar en el fondo no es cerrar.
        if (event.target === event.currentTarget && downOnBackdrop.current && dismissible) onClose('backdrop');
        downOnBackdrop.current = false;
      }}
    >
      <div
        ref={panelRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby={`${id}-title`}
        aria-describedby={description ? `${id}-description` : undefined}
        tabIndex={-1}
        onKeyDown={handleKeyDown}
        className={cx(
          'flex max-h-[calc(100vh-2rem)] w-full flex-col rounded-xl bg-deva-surface font-deva text-deva-ink shadow-deva-lg outline-none',
          SIZES[size],
          className,
        )}
      >
        <header className="flex items-start justify-between gap-4 px-6 pt-5 pb-3">
          <div>
            <h2 id={`${id}-title`} className="text-lg font-semibold tracking-[-0.01em]">
              {title}
            </h2>
            {description && (
              <p id={`${id}-description`} className="mt-1 text-sm text-deva-ink-soft">
                {description}
              </p>
            )}
          </div>
          {dismissible && showClose && (
            <button
              type="button"
              data-dialog-close
              aria-label="Cerrar"
              onClick={() => onClose('close')}
              className="-mt-1 -mr-2 flex size-9 shrink-0 items-center justify-center rounded-full text-deva-ink-soft hover:bg-deva-surface-2 hover:text-deva-ink focus-visible:outline-2 focus-visible:outline-deva-action"
            >
              <CloseIcon className="size-5" />
            </button>
          )}
        </header>
        <div data-testid="dialog-body" className="overflow-y-auto px-6 py-2 text-sm">
          {children}
        </div>
        {footer && (
          <footer className="flex flex-wrap justify-end gap-2 rounded-b-xl border-t border-deva-line bg-deva-bg px-6 py-3">
            {footer}
          </footer>
        )}
      </div>
    </div>,
    document.body,
  );
}
