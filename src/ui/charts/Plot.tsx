/** El marco del dibujo: ancho medido, foco, teclado, mouse, guía y globito. No sabe de recharts. */
import {
  useEffect,
  useId,
  useLayoutEffect,
  useRef,
  useState,
  type CSSProperties,
  type KeyboardEvent,
  type PointerEvent,
  type ReactNode,
} from 'react';

const useBrowserLayoutEffect = typeof window === 'undefined' ? useEffect : useLayoutEffect;

/** El ancho real del contenedor; 600 mientras no se sabe. */
export function useWidth() {
  const ref = useRef<HTMLDivElement>(null);
  const [width, setWidth] = useState(600);
  useBrowserLayoutEffect(() => {
    const node = ref.current;
    if (!node) return undefined;
    if (node.clientWidth > 0) setWidth(node.clientWidth);
    if (typeof ResizeObserver === 'undefined') return undefined;
    const observer = new ResizeObserver(([entry]) => {
      if (entry.contentRect.width > 0) setWidth(entry.contentRect.width);
    });
    observer.observe(node);
    return () => observer.disconnect();
  }, []);
  return [ref, width] as const;
}

export interface TooltipRow {
  key: string;
  label: string;
  value: number | null;
  color: string;
}

export interface PlotProps {
  plotRef: React.RefObject<HTMLDivElement>;
  title: string;
  count: number;
  width: number;
  height: number;
  /** Categorías de arriba abajo: se recorren también con las flechas verticales. */
  horizontal?: boolean;
  indexAt: (x: number, y: number) => number;
  /** Dónde está el dato, para colgar el globito. */
  anchor: (index: number) => { x: number; y: number };
  guide: (index: number) => CSSProperties;
  guideClass: string;
  heading: (index: number) => string;
  rows: (index: number) => TooltipRow[];
  format: (value: number | null) => string;
  announce: (index: number) => string;
  children: ReactNode;
}

const STEPS: Record<string, number> = { ArrowLeft: -1, ArrowRight: 1 };
const VERTICAL_STEPS: Record<string, number> = { ...STEPS, ArrowUp: -1, ArrowDown: 1 };

export function Plot({
  plotRef,
  title,
  count,
  width,
  height,
  horizontal = false,
  indexAt,
  anchor,
  guide,
  guideClass,
  heading,
  rows,
  format,
  announce,
  children,
}: PlotProps) {
  const hintId = useId();
  const [active, setActive] = useState<{ index: number; keyboard: boolean } | null>(null);
  const index = active && active.index < count ? active.index : null;

  const onKeyDown = (event: KeyboardEvent) => {
    if (event.ctrlKey || event.metaKey || event.altKey) return;
    const step = (horizontal ? VERTICAL_STEPS : STEPS)[event.key];
    let next: number;
    if (step) next = index === null ? (step > 0 ? 0 : count - 1) : Math.min(count - 1, Math.max(0, index + step));
    else if (event.key === 'Home') next = 0;
    else if (event.key === 'End') next = count - 1;
    else if (event.key === 'Escape' && index !== null) {
      event.preventDefault();
      // Que no cierre además el diálogo en el que está.
      event.stopPropagation();
      setActive(null);
      return;
    } else return;
    event.preventDefault();
    setActive({ index: next, keyboard: true });
  };

  const onPointer = (event: PointerEvent<HTMLDivElement>) => {
    const box = event.currentTarget.getBoundingClientRect();
    setActive({ index: indexAt(event.clientX - box.left, event.clientY - box.top), keyboard: false });
  };

  const tooltip = () => {
    if (index === null) return null;
    const { x, y } = anchor(index);
    const style: CSSProperties = horizontal
      ? {
          right: 4,
          maxWidth: Math.min(240, width - 8),
          ...(y < height / 2 ? { top: y + 16 } : { bottom: height - y + 16 }),
        }
      : x <= width / 2
        ? { top: 4, left: x + 12, maxWidth: Math.min(240, width - x - 12) }
        : { top: 4, right: width - x + 12, maxWidth: Math.min(240, x - 12) };
    return (
      <div
        data-chart-tooltip=""
        aria-hidden="true"
        style={style}
        className="pointer-events-none absolute z-10 w-max rounded-deva border border-deva-line bg-deva-surface px-2.5 py-2 text-xs text-deva-ink-soft shadow-deva-md"
      >
        <p className="mb-1 font-semibold text-deva-ink">{heading(index)}</p>
        <ul>
          {[...rows(index)]
            .sort((a, b) => (b.value ?? -Infinity) - (a.value ?? -Infinity))
            .map((row) => (
              <li key={row.key} className="flex items-center gap-1.5">
                <span style={{ backgroundColor: row.color }} className="inline-block h-0.5 w-3 shrink-0 rounded-full" />
                <span className="font-semibold text-deva-ink tabular-nums">
                  {row.value === null ? 'Sin dato' : format(row.value)}
                </span>{' '}
                <span>{row.label}</span>
              </li>
            ))}
        </ul>
      </div>
    );
  };

  return (
    <>
      <div
        ref={plotRef}
        data-chart-plot=""
        role="application"
        aria-label={`${title}: gráfico`}
        aria-describedby={hintId}
        tabIndex={0}
        onKeyDown={onKeyDown}
        onPointerMove={onPointer}
        onPointerDown={onPointer}
        // Con el dedo, «salir» llega al levantarlo: el globito queda hasta que se toca afuera.
        onPointerLeave={(event) => event.pointerType !== 'touch' && setActive(null)}
        onBlur={() => setActive(null)}
        style={{ height }}
        className="relative rounded-deva text-xs text-deva-ink-soft focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-deva-brand"
      >
        {index !== null && (
          <div data-chart-guide="" aria-hidden="true" style={guide(index)} className={`absolute ${guideClass}`} />
        )}
        <div aria-hidden="true" className="absolute inset-0 overflow-hidden">
          {children}
        </div>
        {tooltip()}
      </div>
      <span id={hintId} className="sr-only">
        Usá las flechas para recorrer los datos.
      </span>
      <span role="status" className="sr-only">
        {active?.keyboard && index !== null ? announce(index) : ''}
      </span>
    </>
  );
}
