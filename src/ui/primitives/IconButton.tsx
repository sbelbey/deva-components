import { forwardRef, type ButtonHTMLAttributes, type ReactNode } from 'react';
import { pressableClasses, toneClasses, type ButtonVariant } from './Button';
import { cx } from './cx';
import type { FloatingSide } from './floating';
import { Spinner } from './Spinner';
import { Tooltip } from './Tooltip';

export interface IconButtonProps extends Omit<
  ButtonHTMLAttributes<HTMLButtonElement>,
  'children' | 'aria-label' | 'aria-pressed'
> {
  /** Nombre accesible del botón (y texto del globito). */
  label: string;
  icon: ReactNode;
  /** 32, 40 o 48 px. */
  size?: 'sm' | 'md' | 'lg';
  /** `inherit`: sobre un fondo de color (la barra azul, un aviso). */
  tone?: 'neutral' | 'action' | 'danger' | 'inherit';
  variant?: ButtonVariant;
  /** Globito: `true` muestra `label`, un texto muestra ese texto y `false` lo apaga. */
  tooltip?: boolean | string;
  tooltipPlacement?: FloatingSide;
  /** Botón de dos estados (`aria-pressed`). */
  pressed?: boolean;
  /** Spinner en lugar del ícono, y bloqueado. */
  loading?: boolean;
  /** Ubica el botón (margen, posición): va en el contenedor del globito. */
  className?: string;
}

const sizes = { sm: 'size-8', md: 'size-10', lg: 'size-12' } as const;
const iconSizes = { sm: '[&>svg]:size-4.5', md: '[&>svg]:size-5', lg: '[&>svg]:size-6' } as const;

/** Botón redondo de un solo ícono. `label` es obligatorio: sin él no tendría nombre. */
export const IconButton = forwardRef<HTMLButtonElement, IconButtonProps>(function IconButton(
  {
    label,
    icon,
    size = 'md',
    tone = 'neutral',
    variant = 'quiet',
    tooltip = true,
    tooltipPlacement,
    pressed,
    loading = false,
    disabled,
    className,
    type = 'button',
    ...props
  },
  ref,
) {
  const content = tooltip === true ? label : tooltip || undefined;

  return (
    <Tooltip content={content} decorative={content === label} placement={tooltipPlacement} className={className}>
      <button
        ref={ref}
        type={type}
        aria-label={label}
        aria-pressed={pressed}
        aria-busy={loading || undefined}
        disabled={disabled || loading}
        className={cx(
          'inline-flex shrink-0 items-center justify-center rounded-full',
          sizes[size],
          pressed ? 'bg-deva-chip-bg text-deva-chip-ink not-disabled:hover:brightness-95' : toneClasses[variant][tone],
          pressableClasses(tone === 'inherit'),
        )}
        {...props}
      >
        <span aria-hidden="true" className={cx('inline-flex', iconSizes[size])}>
          {loading ? <Spinner /> : icon}
        </span>
      </button>
    </Tooltip>
  );
});
