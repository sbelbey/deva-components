import {
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
  type FocusEvent,
  type KeyboardEvent,
  type ReactNode,
} from 'react';
import { createPortal } from 'react-dom';
import { cx } from '../../primitives/cx';
import { placeFloating } from '../../primitives/floating';
import { useClickOutside } from '../../primitives/popup';
import { useAnchorRect } from '../../primitives/useAnchorRect';

export interface GroupFlyoutProps {
  id: string;
  label: string;
  anchor: { current: HTMLElement | null };
  /** Hay un menú de clic derecho abierto encima: no se cierra. */
  held: { current: boolean };
  /** Abierta con el teclado: sin animación. */
  instant: boolean;
  onClose: (focusAnchor: boolean) => void;
  children: ReactNode;
}

/** La ventanita con los ítems de un grupo cuando el menú está angosto (como la de DEVA). */
export function GroupFlyout({ id, label, anchor, held, instant, onClose, children }: GroupFlyoutProps) {
  const boxRef = useRef<HTMLDivElement | null>(null);
  const rect = useAnchorRect(true, anchor);
  const [size, setSize] = useState<{ width: number; height: number } | null>(null);
  useClickOutside(true, [boxRef, anchor], () => {
    if (!held.current) onClose(false);
  });

  useLayoutEffect(() => {
    const box = boxRef.current;
    if (!box) return;
    const width = box.offsetWidth;
    const height = box.offsetHeight;
    setSize((last) => (last?.width === width && last.height === height ? last : { width, height }));
  });

  const position =
    rect && size
      ? placeFloating(
          rect,
          size,
          { width: window.innerWidth, height: window.innerHeight },
          { side: 'right', align: 'start', offset: 8 },
        )
      : null;
  const ready = position !== null;

  useEffect(() => {
    if (!ready) return;
    const box = boxRef.current as HTMLElement;
    (box.querySelector<HTMLElement>('[aria-current="page"]') ?? box.querySelector<HTMLElement>('a[href]'))?.focus();
  }, [ready]);

  const handleKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    // Lo que viene del menú de clic derecho (cuelga del body) ya lo resolvió él.
    if (!event.currentTarget.contains(event.target as Node)) return;
    if (event.key === 'Escape') {
      event.preventDefault();
      event.stopPropagation();
      onClose(true);
    } else if (event.key === 'Tab') {
      // Sin frenar el Tab: sigue desde el botón del grupo.
      onClose(true);
    }
  };

  const handleBlur = (event: FocusEvent<HTMLDivElement>) => {
    const next = event.relatedTarget as Node | null;
    if (held.current || !next || boxRef.current?.contains(next) || anchor.current?.contains(next)) return;
    onClose(false);
  };

  return createPortal(
    <div
      ref={boxRef}
      id={id}
      role="group"
      aria-label={label}
      data-side={position?.side ?? 'right'}
      onKeyDown={handleKeyDown}
      onBlur={handleBlur}
      style={{
        position: 'fixed',
        top: position?.top ?? 0,
        left: position?.left ?? 0,
        visibility: position ? undefined : 'hidden',
        maxHeight: window.innerHeight - 16,
      }}
      className={cx(
        'z-[1450] w-60 origin-left overflow-auto rounded-[10px] border border-deva-line bg-deva-surface py-1 font-deva text-deva-ink shadow-deva-md',
        !instant &&
          'transition-[opacity,scale] duration-150 ease-out motion-reduce:transition-none starting:scale-[0.97] starting:opacity-0',
      )}
    >
      <div aria-hidden="true" className="px-3 pt-1 pb-1.5 text-xs font-semibold text-deva-ink-soft">
        {label}
      </div>
      <ul className="flex flex-col">{children}</ul>
    </div>,
    document.body,
  );
}
