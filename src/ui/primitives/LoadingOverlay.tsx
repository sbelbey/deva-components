import { useEffect, useLayoutEffect, useRef, useState, type HTMLAttributes, type ReactNode } from 'react';
import { createPortal } from 'react-dom';
import { cx, sets } from './cx';
import { DevaLoader, type DevaLoaderProps } from './DevaLoader';
import { useModalBehavior } from './useModalBehavior';

export interface LoadingOverlayProps extends HTMLAttributes<HTMLDivElement> {
  active: boolean;
  /** Qué se está haciendo («Cargando órdenes»). */
  label?: string;
  logos?: DevaLoaderProps['logos'];
  /** Espera antes de mostrarlo, en ms: una carga corta no parpadea. */
  delay?: number;
  /** Tapa toda la ventana; `children` va adentro del panel, debajo del indicador. */
  fullScreen?: boolean;
  children?: ReactNode;
}

/** `true` cuando `active` lleva `delay` ms. */
function useDelayed(active: boolean, delay: number) {
  const [elapsed, setElapsed] = useState(false);
  useEffect(() => {
    if (!active) return undefined;
    const timer = setTimeout(() => setElapsed(true), delay);
    return () => {
      clearTimeout(timer);
      setElapsed(false);
    };
  }, [active, delay]);
  return active && (delay <= 0 || elapsed);
}

/**
 * Carga sobre una parte de la pantalla: el contenido se queda a la vista, atenuado, y no se puede tocar ni enfocar.
 * Con `fullScreen` tapa toda la ventana.
 */
export function LoadingOverlay({
  active,
  label = 'Cargando',
  logos,
  delay = 150,
  fullScreen = false,
  className,
  children,
  ...props
}: LoadingOverlayProps) {
  const shown = useDelayed(active, delay);
  const contentRef = useRef<HTMLDivElement>(null);
  // A pantalla completa es un modal que no se puede cerrar: el foco entra, no se escapa y vuelve al terminar.
  const modal = useModalBehavior({ open: fullScreen && active, dismissible: false, onClose: () => {} });

  // `inert` por referencia: React 18 y 19 no lo tratan igual como atributo.
  useLayoutEffect(() => {
    const content = contentRef.current;
    if (!active || !content) return undefined;
    const focused = content.contains(document.activeElement) ? (document.activeElement as HTMLElement) : null;
    content.setAttribute('inert', '');
    return () => {
      content.removeAttribute('inert');
      // Sólo si nadie más tomó el foco mientras tanto.
      const now = document.activeElement;
      if (now === document.body || content.contains(now)) focused?.focus();
    };
  }, [active]);

  const loader = <DevaLoader label={label} logos={logos} />;

  if (fullScreen) {
    if (!active) return null;
    return createPortal(
      <div
        className={cx('fixed inset-0 z-[1500] flex items-center justify-center p-4', shown && 'bg-black/40')}
        onKeyDown={(event) => {
          modal.onKeyDown(event);
          // En React el evento seguiría hasta un diálogo de abajo.
          if (event.key === 'Tab' || event.key === 'Escape') event.stopPropagation();
        }}
      >
        <div
          ref={modal.panelRef}
          role="dialog"
          aria-modal="true"
          aria-label={label}
          aria-busy="true"
          tabIndex={-1}
          className={cx(
            'flex max-h-full w-full flex-col items-center gap-4 overflow-auto rounded-xl bg-deva-surface p-6 font-deva text-sm text-deva-ink shadow-deva-lg outline-none transition-opacity duration-150 ease-out motion-reduce:transition-none',
            !shown && 'opacity-0',
            !sets(className, 'max-w') && 'max-w-md',
            className,
          )}
          {...props}
        >
          {loader}
          {children}
        </div>
      </div>,
      document.body,
    );
  }

  return (
    <div className={cx('relative', className)} aria-busy={active || undefined} {...props}>
      <div
        ref={contentRef}
        className={cx('transition-opacity duration-150 ease-out motion-reduce:transition-none', shown && 'opacity-50')}
      >
        {children}
      </div>
      {shown && <div className="absolute inset-0 flex items-center justify-center">{loader}</div>}
    </div>
  );
}
