import {
  useId,
  useLayoutEffect,
  useRef,
  type CSSProperties,
  type FocusEvent,
  type KeyboardEvent,
  type ReactNode,
} from 'react';
import { createPortal } from 'react-dom';
import { BACKDROP } from '../primitives/backdrop';
import { cx } from '../primitives/cx';
import { SkeletonGroup, SkeletonText } from '../primitives/Skeleton';
import { useModalBehavior, type ModalCloseReason } from '../primitives/useModalBehavior';
import { DetailHeader, type DetailHeaderProps } from './DetailHeader';

export type DetailDrawerProps = Pick<
  DetailHeaderProps,
  'title' | 'subtitle' | 'titleAdornment' | 'actions' | 'navigation' | 'onPrevious' | 'onNext' | 'titleRef'
> & {
  open: boolean;
  /** Se llama cuando la persona pide cerrar, con el motivo. Cerrarlo de verdad es cosa del padre. */
  onClose: (reason: ModalCloseReason) => void;
  /**
   * `temporary`: con fondo oscuro, el foco adentro y clic afuera cierra. `persistent`: sin fondo, la lista de atrás
   * sigue usable y otro clic cambia de ficha.
   */
  variant?: 'temporary' | 'persistent';
  /** Sólo `persistent`: píxeles libres arriba (la barra de la aplicación; en DEVA, 60). */
  topOffset?: number;
  /** En píxeles; nunca más que la ventana, y en menos de 640 px ocupa todo. */
  width?: number;
  /** Con la cabecera a la vista, un esqueleto en lugar del contenido. */
  loading?: boolean;
  /** Fijo abajo. */
  footer?: ReactNode;
  /** Qué ficha se ve (su id): al cambiar, el contenido vuelve arriba. */
  contentKey?: string | number;
  children?: ReactNode;
  className?: string;
};

type PanelProps = Omit<DetailDrawerProps, 'open' | 'variant'>;

const PANEL =
  'flex w-full flex-col bg-deva-surface font-deva text-deva-ink shadow-deva-lg outline-none transition-transform duration-200 ease-out starting:translate-x-full motion-reduce:transition-none sm:w-[min(var(--deva-drawer-w),100vw)]';

/** Lo que tiene foco propio por fuera de la ficha (menús, listas, diálogos): no es «donde estaba». */
const FLOATING = '[role="dialog"],[role="menu"],[role="listbox"]';

const widthVar = (width: number) => ({ '--deva-drawer-w': `${width}px` }) as CSSProperties;

function Content({
  titleId,
  onClose,
  loading = false,
  footer,
  contentKey,
  children,
  title,
  subtitle,
  titleAdornment,
  actions,
  navigation,
  onPrevious,
  onNext,
  titleRef,
}: PanelProps & { titleId: string }) {
  const body = useRef<HTMLDivElement>(null);
  useLayoutEffect(() => {
    body.current!.scrollTop = 0;
  }, [contentKey]);
  return (
    <>
      <DetailHeader
        {...{ title, subtitle, titleAdornment, actions, navigation, onPrevious, onNext, titleRef, titleId }}
        onClose={() => onClose('close')}
      />
      <div ref={body} data-testid="detail-body" className="min-h-0 flex-1 overflow-y-auto px-5 pb-5 text-sm">
        {loading ? (
          <SkeletonGroup>
            <SkeletonText lines={4} className="mb-6" />
            <SkeletonText lines={3} />
          </SkeletonGroup>
        ) : (
          children
        )}
      </div>
      {footer && (
        <footer className="flex flex-wrap justify-end gap-2 border-t border-deva-line bg-deva-bg px-5 py-3">
          {footer}
        </footer>
      )}
    </>
  );
}

/** Lo mismo que `Sheet`, con la cabecera de la ficha. */
function Temporary({ width = 460, className, topOffset: _topOffset, ...props }: PanelProps) {
  const { id, panelRef, onKeyDown, backdropProps } = useModalBehavior({
    open: true,
    dismissible: true,
    onClose: props.onClose,
  });
  return createPortal(
    <div className={BACKDROP} {...backdropProps}>
      <div
        ref={panelRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby={`${id}-title`}
        tabIndex={-1}
        onKeyDown={onKeyDown}
        style={widthVar(width)}
        className={cx(PANEL, 'ml-auto h-full rounded-l-xl', className)}
      >
        <Content {...props} titleId={`${id}-title`} />
      </div>
    </div>,
    document.body,
  );
}

function Persistent({ width = 460, topOffset = 0, className, ...props }: PanelProps) {
  const titleId = useId();
  const panelRef = useRef<HTMLElement>(null);
  /** Lo último enfocado afuera antes de entrar (la fila). */
  const back = useRef<HTMLElement | null>(null);

  // En la limpieza de diseño la ficha todavía está en la página y se sabe si el foco estaba adentro.
  useLayoutEffect(() => {
    const panel = panelRef.current!;
    return () => {
      if (panel.contains(document.activeElement)) back.current?.focus();
    };
  }, []);

  const onFocus = (event: FocusEvent) => {
    const from = event.relatedTarget as HTMLElement | null;
    if (from && !panelRef.current!.contains(from) && !from.closest(FLOATING)) back.current = from;
  };

  const onKeyDown = (event: KeyboardEvent) => {
    if (event.key !== 'Escape' || event.defaultPrevented) return;
    // Lo que cuelga de un portal (un menú, un diálogo) se cierra solo.
    if (!panelRef.current!.contains(event.target as Node)) return;
    event.preventDefault();
    event.stopPropagation();
    props.onClose('escape');
  };

  return createPortal(
    <aside
      ref={panelRef}
      role="complementary"
      aria-labelledby={titleId}
      // Un clic en cualquier parte deja el foco adentro.
      tabIndex={-1}
      onFocus={onFocus}
      onKeyDown={onKeyDown}
      style={{ ...widthVar(width), top: topOffset }}
      className={cx(PANEL, 'fixed right-0 bottom-0 z-[1200] border-l border-deva-line', className)}
    >
      <Content {...props} titleId={titleId} />
    </aside>,
    document.body,
  );
}

/** Ficha lateral de detalle: 460 px a la derecha, la cabecera común y el contenido con su propio scroll. */
export function DetailDrawer({ open, variant = 'temporary', ...props }: DetailDrawerProps) {
  if (!open) return null;
  return variant === 'persistent' ? <Persistent {...props} /> : <Temporary {...props} />;
}
