import type { HTMLAttributes, ReactNode } from 'react';
import { cx } from './cx';

export interface CounterBadgeProps extends HTMLAttributes<HTMLSpanElement> {
  count: number | null | undefined;
  /** De acá para arriba se muestra «99+». */
  max?: number;
  showZero?: boolean;
  tone?: 'danger' | 'action' | 'warn' | 'neutral';
  /** Puntito sin número. */
  dot?: boolean;
  /** Lo que lee el lector de pantalla en lugar del número («3 comunicados sin leer»). */
  label?: string;
  /** El botón de adentro ya dice el número: no se anuncia. */
  decorative?: boolean;
  /** Con hijos, la cuenta va montada en la esquina de arriba a la derecha. */
  children?: ReactNode;
}

const tones = {
  danger: 'bg-deva-danger text-deva-surface',
  action: 'bg-deva-action text-deva-on-action',
  warn: 'bg-deva-warn text-deva-surface',
  neutral: 'bg-deva-ink-soft text-deva-surface',
} as const;

/** Cuenta de pendientes (el `Badge` de MUI): sobre un botón, o suelta en un menú o una pestaña. */
export function CounterBadge({
  count,
  max = 99,
  showZero = false,
  tone = 'danger',
  dot = false,
  label,
  decorative = false,
  children,
  className,
  ...props
}: CounterBadgeProps) {
  const visible = typeof count === 'number' && (count > 0 || (showZero && count === 0));
  const attached = children !== undefined && children !== null;

  const badge = visible && (
    <>
      <span
        data-tone={tone}
        data-dot={dot ? '' : undefined}
        aria-hidden={decorative || !!label || undefined}
        className={cx(
          'inline-flex items-center justify-center rounded-full whitespace-nowrap',
          dot ? 'size-2.5' : 'h-[18px] min-w-[18px] px-1 font-deva text-[11px] leading-none font-bold tabular-nums',
          tones[tone],
          // Anclada por la izquierda: «99+» crece hacia afuera y no tapa más el ícono.
          attached && cx('pointer-events-none absolute -top-1', dot ? '-right-1' : 'left-[calc(100%-14px)]'),
          !attached && className,
        )}
        {...(attached ? {} : props)}
      >
        {!dot && (count > max ? `${max}+` : count)}
      </span>
      {label && !decorative && <span className="sr-only">{label}</span>}
    </>
  );

  // Con hijos el contenedor está siempre: si no, se volverían a montar al cambiar la cuenta.
  if (!attached) return badge || null;
  return (
    <span className={cx('relative inline-flex', className)} {...props}>
      {children}
      {badge}
    </span>
  );
}
