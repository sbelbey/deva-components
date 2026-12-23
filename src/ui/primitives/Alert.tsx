import type { HTMLAttributes, ReactNode } from 'react';
import { cx } from './cx';
import { IconButton } from './IconButton';
import { CheckCircleIcon, CloseIcon, ErrorIcon, InfoIcon, WarnIcon } from './icons';

export interface AlertProps extends Omit<HTMLAttributes<HTMLDivElement>, 'title'> {
  tone?: 'error' | 'warn' | 'ok' | 'info';
  variant?: 'soft' | 'outline' | 'solid';
  /** Título en negrita arriba del texto. */
  title?: ReactNode;
  children: ReactNode;
  /** Botón o link a la derecha; en angosto baja debajo del texto. */
  action?: ReactNode;
  /** Muestra la cruz para cerrar. */
  onClose?: () => void;
  closeLabel?: string;
  /** Reemplaza el ícono del tono; `false` lo saca. */
  icon?: ReactNode | false;
  /** Sin esquinas redondas (de lado a lado). */
  square?: boolean;
  /** Más bajo. */
  dense?: boolean;
}

// Fondo (y borde) por un lado y tinta por otro: la tinta va también en el bloque de texto.
const tones = {
  soft: {
    error: ['bg-deva-danger-bg', 'text-deva-danger'],
    warn: ['bg-deva-warn-bg', 'text-deva-warn'],
    ok: ['bg-deva-ok-bg', 'text-deva-ok'],
    info: ['bg-deva-chip-bg', 'text-deva-chip-ink'],
  },
  outline: {
    error: ['border border-deva-danger bg-deva-surface', 'text-deva-danger'],
    warn: ['border border-deva-warn bg-deva-surface', 'text-deva-warn'],
    ok: ['border border-deva-ok bg-deva-surface', 'text-deva-ok'],
    info: ['border border-deva-chip-ink bg-deva-surface', 'text-deva-chip-ink'],
  },
  solid: {
    error: ['bg-deva-danger', 'text-deva-surface'],
    warn: ['bg-deva-warn', 'text-deva-surface'],
    ok: ['bg-deva-ok', 'text-deva-surface'],
    info: ['bg-deva-action', 'text-deva-on-action'],
  },
} as const;

const icons = { error: <ErrorIcon />, warn: <WarnIcon />, ok: <CheckCircleIcon />, info: <InfoIcon /> };

/** Mensaje en bloque. Los errores se anuncian solos a lectores de pantalla (`role="alert"`). */
export function Alert({
  tone = 'error',
  variant = 'soft',
  title,
  children,
  action,
  onClose,
  closeLabel = 'Cerrar',
  icon,
  square = false,
  dense = false,
  role,
  className,
  ...props
}: AlertProps) {
  const [surface, ink] = tones[variant][tone];
  // Acá y no como valor por defecto: el catálogo no sabe leer `icons[tone]` y tira un error en consola.
  const shownIcon = icon === undefined ? icons[tone] : icon;
  return (
    <div
      role={role ?? (tone === 'error' ? 'alert' : 'status')}
      className={cx(
        'flex items-start gap-3 px-4 text-sm',
        !square && 'rounded-deva',
        dense ? 'py-1' : 'py-3',
        surface,
        ink,
        className,
      )}
      {...props}
    >
      {shownIcon && (
        // Con botón de acción el primer renglón mide lo que mide el botón.
        <span aria-hidden="true" className={cx('flex h-5 shrink-0 items-center [&>svg]:size-5', !!action && 'mt-2')}>
          {shownIcon}
        </span>
      )}
      <div className="flex min-w-0 flex-1 flex-wrap items-start gap-x-3 gap-y-2">
        <div className={cx('min-w-0 flex-1 basis-56', !!action && 'py-2', ink)}>
          {title && <div className="font-semibold">{title}</div>}
          {children}
        </div>
        {action && <div className="shrink-0">{action}</div>}
      </div>
      {onClose && (
        <IconButton
          size="sm"
          tone="inherit"
          label={closeLabel}
          icon={<CloseIcon />}
          onClick={onClose}
          className={action ? 'mt-0.5 -mr-2' : '-my-1.5 -mr-2'}
        />
      )}
    </div>
  );
}
