import { useId, useRef, type HTMLAttributes } from 'react';
import { cx } from './cx';
import { useLoopAnimation } from './useLoopAnimation';

export interface ProgressBarProps extends HTMLAttributes<HTMLDivElement> {
  /** Nombre accesible de la barra (y título, con `showLabel`). */
  label: string;
  /** Muestra `label` arriba a la izquierda. */
  showLabel?: boolean;
  /** Sin valor la barra es indeterminada. */
  value?: number;
  max?: number;
  /** Texto del avance («12/40 cargados»): se ve a la derecha y lo lee el lector de pantalla. */
  valueText?: string;
  tone?: 'action' | 'ok' | 'warn' | 'danger';
  /** Alto: 2, 4 u 8 px. */
  size?: 'xs' | 'sm' | 'md';
}

const tones = {
  action: ['bg-deva-action/20', 'bg-deva-action'],
  ok: ['bg-deva-ok/20', 'bg-deva-ok'],
  warn: ['bg-deva-warn/20', 'bg-deva-warn'],
  danger: ['bg-deva-danger/20', 'bg-deva-danger'],
} as const;
const sizes = { xs: 'h-0.5', sm: 'h-1', md: 'h-2' } as const;

// Un tramo del 40 % que cruza la pista: 250 % de su ancho es la pista entera.
const CROSS = [{ transform: 'translateX(-100%)' }, { transform: 'translateX(250%)' }];

function Segment({ color }: { color: string }) {
  const ref = useRef<HTMLDivElement>(null);
  useLoopAnimation(ref, CROSS, { duration: 1400 });
  return (
    <div
      ref={ref}
      className={cx('h-full w-2/5 rounded-full motion-reduce:translate-x-3/4 motion-reduce:animate-pulse', color)}
    />
  );
}

/** Barra de avance, con valor o indeterminada. */
export function ProgressBar({
  label,
  showLabel = false,
  value,
  max = 100,
  valueText,
  tone = 'action',
  size = 'sm',
  className,
  ...props
}: ProgressBarProps) {
  const labelId = useId();
  const [track, fill] = tones[tone];
  const validMax = max > 0 && Number.isFinite(max);
  const top = validMax ? max : 100;
  const now = value === undefined ? undefined : validMax ? Math.min(Math.max(value || 0, 0), top) : 0;
  const text = valueText !== undefined && (
    <span aria-hidden="true" className="text-xs whitespace-nowrap text-deva-ink-soft tabular-nums">
      {valueText}
    </span>
  );
  const bar = (
    <div
      role="progressbar"
      aria-label={showLabel ? undefined : label}
      aria-labelledby={showLabel ? labelId : undefined}
      aria-valuemin={0}
      aria-valuemax={top}
      aria-valuenow={now}
      aria-valuetext={valueText}
      className={cx('relative overflow-hidden rounded-full', !showLabel && 'min-w-0 flex-1', sizes[size], track)}
    >
      {now === undefined ? (
        <Segment color={fill} />
      ) : (
        // Con `translateX` y no con `scaleX` (deforma las puntas) ni `width` (más lento).
        <div
          style={{ transform: `translateX(-${100 - (now / top) * 100}%)` }}
          className={cx(
            'h-full w-full rounded-full transition-transform duration-200 ease-out motion-reduce:transition-none',
            fill,
          )}
        />
      )}
    </div>
  );

  return (
    <div className={cx('font-deva', className)} {...props}>
      {showLabel ? (
        <>
          <div className="mb-1 flex items-baseline justify-between gap-3">
            <span id={labelId} className="min-w-0 text-xs font-medium text-deva-ink">
              {label}
            </span>
            {text}
          </div>
          {bar}
        </>
      ) : (
        <div className="flex items-center gap-3">
          {bar}
          {text}
        </div>
      )}
    </div>
  );
}
