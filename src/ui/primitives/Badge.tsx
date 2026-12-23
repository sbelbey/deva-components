import type { HTMLAttributes, ReactNode } from 'react';
import { cx } from './cx';
import { CloseIcon } from './icons';

export type BadgeTone = 'neutral' | 'info' | 'success' | 'warn' | 'danger';

export interface BadgeProps extends Omit<HTMLAttributes<HTMLSpanElement>, 'children'> {
  children?: ReactNode;
  tone?: BadgeTone;
  size?: 'sm' | 'md';
  /** `soft` fondo suave, `solid` color pleno, `outline` sólo borde. */
  variant?: 'soft' | 'solid' | 'outline';
  /** Ícono decorativo antes del texto. */
  icon?: ReactNode;
  /** Puntito de color antes del texto (estado). */
  dot?: boolean;
  /** Si se pasa, es un Chip: muestra un botón «quitar» que llama a esta función. */
  onRemove?: () => void;
  /** Nombre del botón quitar para lectores de pantalla («Quitar Hemograma»). */
  removeLabel?: string;
}

// Los tokens de deva-design no tienen un «info» propio: se usa el par del chip (azul de marca).
const TONES = {
  neutral: {
    soft: 'bg-deva-surface-2 text-deva-ink-soft',
    solid: 'bg-deva-ink-soft text-deva-surface',
    outline: 'border-deva-ink-soft/50 text-deva-ink-soft',
    dot: 'bg-deva-ink-soft',
  },
  info: {
    soft: 'bg-deva-chip-bg text-deva-chip-ink',
    solid: 'bg-deva-action text-deva-on-action',
    outline: 'border-deva-action text-deva-chip-ink',
    dot: 'bg-deva-action',
  },
  success: {
    soft: 'bg-deva-ok-bg text-deva-ok',
    solid: 'bg-deva-ok text-deva-surface',
    outline: 'border-deva-ok text-deva-ok',
    dot: 'bg-deva-ok',
  },
  warn: {
    soft: 'bg-deva-warn-bg text-deva-warn',
    solid: 'bg-deva-warn text-deva-surface',
    outline: 'border-deva-warn text-deva-warn',
    dot: 'bg-deva-warn',
  },
  danger: {
    soft: 'bg-deva-danger-bg text-deva-danger',
    solid: 'bg-deva-danger text-deva-surface',
    outline: 'border-deva-danger text-deva-danger',
    dot: 'bg-deva-danger',
  },
} as const;

const SIZES = {
  sm: 'gap-1 px-2 py-0.5 text-xs',
  md: 'gap-1.5 px-2.5 py-1 text-sm',
} as const;

/**
 * Etiqueta corta de estado o categoría (el Badge de shadcn de Nexus y el Chip de MUI de DEVA). Con `onRemove` es un
 * Chip: el botón quitar es un `<button>` con nombre accesible; Backspace y Delete no quitan, sólo Enter o Espacio
 * sobre el botón.
 */
export function Badge({
  children,
  tone = 'neutral',
  size = 'md',
  variant = 'soft',
  icon,
  dot = false,
  onRemove,
  removeLabel = 'Quitar',
  className,
  ...rest
}: BadgeProps) {
  const palette = TONES[tone];
  return (
    <span
      {...rest}
      data-tone={tone}
      data-variant={variant}
      data-size={size}
      className={cx(
        'inline-flex items-center rounded-full border font-medium whitespace-nowrap',
        variant === 'outline' ? `bg-transparent ${palette.outline}` : `border-transparent ${palette[variant]}`,
        SIZES[size],
        className,
      )}
    >
      {dot && <span data-badge-dot aria-hidden="true" className={cx('size-1.5 shrink-0 rounded-full', palette.dot)} />}
      {icon && (
        <span aria-hidden="true" className="inline-flex shrink-0 [&>svg]:size-4">
          {icon}
        </span>
      )}
      {children}
      {onRemove && (
        <button
          type="button"
          aria-label={removeLabel}
          onClick={(event) => {
            event.stopPropagation();
            onRemove();
          }}
          className="-mr-1 inline-flex size-4 shrink-0 items-center justify-center rounded-full opacity-70 hover:bg-black/10 hover:opacity-100 focus-visible:outline-2 focus-visible:outline-deva-action"
        >
          <CloseIcon className="size-3" />
        </button>
      )}
    </span>
  );
}
