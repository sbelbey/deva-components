import { forwardRef, type ButtonHTMLAttributes, type ReactNode } from 'react';
import { cx } from './cx';
import { Spinner } from './Spinner';

export type ButtonVariant = 'solid' | 'outline' | 'quiet';
export type ButtonTone = 'default' | 'action' | 'neutral' | 'danger' | 'warn' | 'inherit';
export type ButtonSize = 'sm' | 'md' | 'lg';

export interface ButtonStyleOptions {
  /** `solid`: acción principal. `outline`: con borde. `quiet`: sin fondo. */
  variant?: ButtonVariant;
  /** `default` es acción en `solid` y `outline`, y neutro en `quiet`. `inherit`: sobre un fondo de color. */
  tone?: ButtonTone;
  /** Alto: 36, 44 o 48 px. */
  size?: ButtonSize;
  /** Ocupa todo el ancho del contenedor. */
  fullWidth?: boolean;
  /** Para ubicarlo (margen, ancho), no para pisar estilos. */
  className?: string;
}

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement>, ButtonStyleOptions {
  /** Muestra el spinner encima del texto (sin cambiar de ancho) y bloquea el botón. */
  loading?: boolean;
  /** Texto del spinner para lectores de pantalla. */
  loadingLabel?: string;
  /** Ícono decorativo antes del texto. */
  startIcon?: ReactNode;
  /** Ícono decorativo después del texto. */
  endIcon?: ReactNode;
}

const solidNeutral = 'bg-deva-ink-soft text-deva-surface not-disabled:hover:brightness-110';

/** Colores por variante y tono; los comparte `IconButton`. `not-disabled:` (y no `enabled:`) para que sirva en links. */
export const toneClasses: Record<ButtonVariant, Record<Exclude<ButtonTone, 'default'>, string>> = {
  solid: {
    action: 'bg-deva-action text-deva-on-action not-disabled:hover:brightness-110',
    neutral: solidNeutral,
    danger: 'bg-deva-danger text-deva-surface not-disabled:hover:brightness-110',
    warn: 'bg-deva-warn text-deva-surface not-disabled:hover:brightness-110',
    inherit: solidNeutral,
  },
  outline: {
    action: 'border border-deva-action/50 text-deva-action not-disabled:hover:bg-deva-action/10',
    neutral: 'border border-deva-ink-soft/50 text-deva-ink not-disabled:hover:bg-deva-surface-2',
    danger: 'border border-deva-danger/50 text-deva-danger not-disabled:hover:bg-deva-danger-bg',
    warn: 'border border-deva-warn/50 text-deva-warn not-disabled:hover:bg-deva-warn-bg',
    inherit: 'border border-current/40 not-disabled:hover:bg-current/10',
  },
  quiet: {
    action: 'text-deva-action not-disabled:hover:bg-deva-action/10',
    neutral: 'text-deva-ink-soft not-disabled:hover:bg-deva-surface-2 not-disabled:hover:text-deva-ink',
    danger: 'text-deva-danger not-disabled:hover:bg-deva-danger-bg',
    warn: 'text-deva-warn not-disabled:hover:bg-deva-warn-bg',
    inherit: 'not-disabled:hover:bg-current/10',
  },
};

/** Foco, apretado y deshabilitado. Con `inherit` el foco usa el color del texto: sobre la barra azul el de marca no se ve. */
export function pressableClasses(inherit: boolean): string {
  return cx(
    'transition-[background-color,color,filter,scale] duration-150 ease-out not-disabled:active:scale-[0.97] motion-reduce:not-disabled:active:scale-100 focus-visible:outline-3 focus-visible:outline-offset-2 disabled:opacity-60',
    inherit ? 'focus-visible:outline-current' : 'focus-visible:outline-deva-brand',
  );
}

const sizes = { sm: 'h-9 px-3 text-sm', md: 'h-11 px-4 text-base', lg: 'h-12 px-5 text-base' } as const;
const iconSizes = { sm: '[&>svg]:size-4', md: '[&>svg]:size-5', lg: '[&>svg]:size-5' } as const;

/** Las clases de `Button`, para usarlas en un link del router de cada app. */
export function buttonClasses({
  variant = 'solid',
  tone = 'default',
  size = 'md',
  fullWidth = false,
  className,
}: ButtonStyleOptions = {}): string {
  const resolved = tone === 'default' ? (variant === 'quiet' ? 'neutral' : 'action') : tone;
  return cx(
    'inline-flex items-center justify-center gap-2 rounded-deva',
    sizes[size],
    // El botón grande lleno es el del login, ya aprobado en negrita.
    variant === 'solid' && size === 'lg' ? 'font-bold' : 'font-semibold',
    toneClasses[variant][resolved],
    pressableClasses(tone === 'inherit'),
    fullWidth && 'w-full',
    className,
  );
}

/** Botón de la familia DEVA. Por defecto es `type="button"`: el envío se pide con `type="submit"`. */
export const Button = forwardRef<HTMLButtonElement, ButtonProps>(function Button(
  {
    variant,
    tone,
    size = 'md',
    fullWidth,
    className,
    loading = false,
    loadingLabel = 'Cargando',
    startIcon,
    endIcon,
    disabled,
    type = 'button',
    children,
    ...props
  },
  ref,
) {
  const icon = (node: ReactNode) =>
    node && (
      <span aria-hidden="true" className={cx('inline-flex shrink-0', iconSizes[size])}>
        {node}
      </span>
    );

  return (
    <button
      ref={ref}
      type={type}
      disabled={disabled || loading}
      aria-busy={loading || undefined}
      className={buttonClasses({ variant, tone, size, fullWidth, className })}
      {...props}
    >
      <span className="relative inline-flex items-center justify-center">
        <span
          aria-hidden={loading || undefined}
          className={cx('inline-flex items-center gap-2', loading && 'invisible')}
        >
          {icon(startIcon)}
          {children}
          {icon(endIcon)}
        </span>
        {loading && (
          <span className="absolute inset-0 flex items-center justify-center">
            <Spinner label={loadingLabel} />
          </span>
        )}
      </span>
    </button>
  );
});
