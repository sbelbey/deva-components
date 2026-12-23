import type { ReactNode } from 'react';
import { createPortal } from 'react-dom';
import { BACKDROP } from '../primitives/backdrop';
import { cx } from '../primitives/cx';
import { CloseIcon } from '../primitives/icons';
import { useModalBehavior, type ModalCloseReason } from '../primitives/useModalBehavior';

export type SheetCloseReason = ModalCloseReason;

export interface SheetProps {
  open: boolean;
  /** Se llama cuando la persona pide cerrar, con el motivo. Cerrarlo de verdad es cosa del padre. */
  onClose: (reason: SheetCloseReason) => void;
  title: string;
  /** Texto corto bajo el título; también describe el panel para lectores de pantalla. */
  description?: string;
  children?: ReactNode;
  /** Acciones al pie (botones). */
  footer?: ReactNode;
  /** Borde al que se ancla el panel. */
  side?: 'right' | 'left' | 'bottom';
  /** Ancho a los costados, alto abajo. */
  size?: 'sm' | 'md' | 'lg';
  /** `false` mientras guarda o procesa: Escape, el fondo y la cruz no cierran. */
  dismissible?: boolean;
  className?: string;
}

// Costados: ancho máximo. Abajo: alto máximo.
const SIZES = {
  right: { sm: 'max-w-sm', md: 'max-w-md', lg: 'max-w-2xl' },
  left: { sm: 'max-w-sm', md: 'max-w-md', lg: 'max-w-2xl' },
  bottom: { sm: 'max-h-[40vh]', md: 'max-h-[60vh]', lg: 'max-h-[85vh]' },
} as const;

const SIDES = {
  right: 'ml-auto h-full w-full rounded-l-xl starting:translate-x-full',
  left: 'mr-auto h-full w-full rounded-r-xl starting:-translate-x-full',
  bottom: 'mt-auto w-full rounded-t-xl starting:translate-y-full',
} as const;

/**
 * Panel lateral de la familia DEVA (el Drawer de MUI de DEVA y el Sheet de shadcn de Nexus): lo mismo que el
 * `Dialog` (foco que entra y no se escapa y vuelve, Escape y clic en el fondo piden cerrar con el motivo, scroll
 * de la página trabado, con varios apilados responde sólo el de arriba) pero anclado a un borde.
 */
export function Sheet({
  open,
  onClose,
  title,
  description,
  children,
  footer,
  side = 'right',
  size = 'md',
  dismissible = true,
  className,
}: SheetProps) {
  const { id, panelRef, onKeyDown, backdropProps } = useModalBehavior({ open, dismissible, onClose });

  if (!open) return null;

  return createPortal(
    <div data-testid="sheet-backdrop" className={cx(BACKDROP, side === 'bottom' && 'flex-col')} {...backdropProps}>
      <div
        ref={panelRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby={`${id}-title`}
        aria-describedby={description ? `${id}-description` : undefined}
        data-side={side}
        tabIndex={-1}
        onKeyDown={onKeyDown}
        className={cx(
          'flex flex-col bg-deva-surface font-deva text-deva-ink shadow-deva-lg outline-none transition duration-200 motion-reduce:transition-none',
          SIDES[side],
          SIZES[side][size],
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
          {dismissible && (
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
        <div
          data-testid="sheet-body"
          className={cx('flex-1 overflow-y-auto px-6 text-sm', footer ? 'py-2' : 'pt-2 pb-6')}
        >
          {children}
        </div>
        {footer && (
          <footer className="flex flex-wrap justify-end gap-2 border-t border-deva-line bg-deva-bg px-6 py-3">
            {footer}
          </footer>
        )}
      </div>
    </div>,
    document.body,
  );
}
