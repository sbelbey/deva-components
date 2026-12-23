import {
  cloneElement,
  useEffect,
  useId,
  useLayoutEffect,
  useRef,
  useState,
  type FocusEvent,
  type PointerEvent,
  type ReactElement,
  type ReactNode,
} from 'react';
import { createPortal } from 'react-dom';
import { cx } from './cx';
import { placeFloating, type FloatingSide } from './floating';
import { useAnchorRect } from './useAnchorRect';

export interface TooltipProps {
  /** Texto del globito. Sin `content` no aparece nada. */
  content?: ReactNode;
  /** Un solo elemento, que reciba el foco. */
  children: ReactElement;
  placement?: FloatingSide;
  /** Espera del mouse antes de mostrarlo, en ms. */
  delay?: number;
  /** El texto ya es el nombre del botón: no se repite como descripción y el globito no tapa el mouse. */
  decorative?: boolean;
  /** Forzarlo abierto o cerrado. */
  open?: boolean;
  /** Del contenedor. */
  className?: string;
}

// Recién cerrado uno, el siguiente aparece al instante: se está recorriendo una fila de botones.
const SKIP_DELAY_MS = 300;
let lastClosedAt = -Infinity;

// El hueco hasta el botón es relleno de la caja, así el mouse puede pasar al globito.
const GAPS = { top: 'pb-1.5', bottom: 'pt-1.5', left: 'pr-1.5', right: 'pl-1.5' } as const;
const ORIGINS = { top: 'origin-bottom', bottom: 'origin-top', left: 'origin-right', right: 'origin-left' } as const;

function isFocusVisible(element: Element) {
  try {
    return element.matches(':focus-visible');
  } catch {
    return true;
  }
}

/**
 * Globito de ayuda sobre un botón u otro control. No aparece con el dedo: nada imprescindible va acá. (Para un texto
 * con ayuda que también ande en el celular está `Tip`.)
 */
export function Tooltip({
  content,
  children,
  placement = 'bottom',
  delay = 300,
  decorative = false,
  open,
  className,
}: TooltipProps) {
  const id = useId();
  const wrapperRef = useRef<HTMLSpanElement>(null);
  const boxRef = useRef<HTMLSpanElement>(null);
  const timer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  const isOpen = useRef(false);
  // Apretado el botón, no vuelve hasta que el mouse salga: no puede tapar el menú que se abrió.
  const pressed = useRef(false);
  const [state, setState] = useState<'closed' | 'animated' | 'instant'>('closed');
  const [size, setSize] = useState<{ width: number; height: number } | null>(null);

  const hasContent = content !== undefined && content !== null && content !== false && content !== '';
  const visible = hasContent && (open ?? state !== 'closed');
  // El ancla es el hijo, no el contenedor: en una grilla o una columna el contenedor se estira.
  const [anchor] = useState(() => ({
    get current() {
      return (wrapperRef.current?.firstElementChild ?? null) as HTMLElement | null;
    },
  }));
  const rect = useAnchorRect(visible, anchor);

  const show = (next: 'animated' | 'instant') => {
    clearTimeout(timer.current);
    isOpen.current = true;
    setState(next);
  };
  const close = () => {
    clearTimeout(timer.current);
    if (isOpen.current && hasContent) lastClosedAt = Date.now();
    isOpen.current = false;
    setState('closed');
  };

  useEffect(() => () => clearTimeout(timer.current), []);

  // En captura: un diálogo que frena el Escape no puede dejar el globito colgado. No se frena el evento.
  useEffect(() => {
    if (state === 'closed') return undefined;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') close();
    };
    document.addEventListener('keydown', onKeyDown, true);
    return () => document.removeEventListener('keydown', onKeyDown, true);
  }, [state]);

  // `offsetWidth` y no `getBoundingClientRect`, que da mal mientras crece.
  useLayoutEffect(() => {
    const box = boxRef.current;
    if (!box) return setSize(null);
    const width = box.offsetWidth;
    const height = box.offsetHeight;
    setSize((last) => (last?.width === width && last.height === height ? last : { width, height }));
  });

  const position =
    rect && size
      ? placeFloating(rect, size, { width: window.innerWidth, height: window.innerHeight }, { side: placement })
      : null;
  const side = position?.side ?? placement;

  // El globito cuelga del body pero en React es hijo del contenedor: estos dos ignoran lo que venga de él.
  const fromChild = (event: PointerEvent | FocusEvent) => event.currentTarget.contains(event.target as Node);

  const child = children as ReactElement<{ 'aria-describedby'?: string }>;

  return (
    <span
      ref={wrapperRef}
      className={cx('inline-flex [&>:disabled]:pointer-events-none', className)}
      onPointerEnter={(event) => {
        if (event.pointerType === 'touch' || pressed.current || isOpen.current) return;
        if (Date.now() - lastClosedAt < SKIP_DELAY_MS) return show('instant');
        clearTimeout(timer.current);
        timer.current = setTimeout(() => show('animated'), delay);
      }}
      onPointerLeave={() => {
        pressed.current = false;
        close();
      }}
      onPointerDown={(event) => {
        if (!fromChild(event)) return;
        pressed.current = true;
        close();
      }}
      onFocus={(event) => {
        if (pressed.current || isOpen.current || !fromChild(event)) return;
        if (isFocusVisible(event.target)) show('instant');
      }}
      onBlur={close}
    >
      {visible && !decorative
        ? cloneElement(child, { 'aria-describedby': cx(child.props['aria-describedby'], id) })
        : children}
      {visible &&
        createPortal(
          <span
            ref={boxRef}
            data-side={side}
            onClick={(event) => event.stopPropagation()}
            style={
              position
                ? { position: 'fixed', top: position.top, left: position.left }
                : { position: 'fixed', top: 0, left: 0, visibility: 'hidden' }
            }
            className={cx('z-[1700] flex w-max', GAPS[side], decorative && 'pointer-events-none')}
          >
            <span
              id={id}
              role="tooltip"
              data-instant={state === 'instant' ? '' : undefined}
              className={cx(
                'max-w-72 rounded-[6px] bg-deva-ink px-2 py-1 font-deva text-xs font-medium break-words whitespace-pre-line text-deva-surface shadow-deva-sm',
                ORIGINS[side],
                state !== 'instant' &&
                  'transition-[opacity,scale] duration-125 ease-out motion-reduce:transition-none starting:scale-[0.97] starting:opacity-0',
              )}
            >
              {content}
            </span>
          </span>,
          document.body,
        )}
    </span>
  );
}
