import type { ReactNode } from 'react';
import { createPortal } from 'react-dom';
import { BACKDROP } from '../primitives/backdrop';
import { cx } from '../primitives/cx';
import { CloseIcon } from '../primitives/icons';
import { useModalBehavior, type ModalCloseReason } from '../primitives/useModalBehavior';

export type DialogCloseReason = ModalCloseReason;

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
  const { id, panelRef, onKeyDown, backdropProps } = useModalBehavior({ open, dismissible, onClose });

  if (!open) return null;

  return createPortal(
    <div data-testid="dialog-backdrop" className={cx(BACKDROP, 'items-center justify-center p-4')} {...backdropProps}>
      <div
        ref={panelRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby={`${id}-title`}
        aria-describedby={description ? `${id}-description` : undefined}
        tabIndex={-1}
        onKeyDown={onKeyDown}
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
        <div data-testid="dialog-body" className={cx('overflow-y-auto px-6 text-sm', footer ? 'py-2' : 'pt-2 pb-6')}>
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
