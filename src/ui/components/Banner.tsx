import type { HTMLAttributes, ReactNode } from 'react';
import { Alert, type AlertProps } from '../primitives/Alert';
import { cx } from '../primitives/cx';
import { ProgressBar, type ProgressBarProps } from '../primitives/ProgressBar';

export interface BannerProps extends Omit<HTMLAttributes<HTMLDivElement>, 'title'> {
  /** `error` se anuncia como alerta; el resto, sin interrumpir. */
  tone?: AlertProps['tone'];
  /** Por defecto `soft`; flotante, `solid`. */
  variant?: AlertProps['variant'];
  title?: ReactNode;
  children: ReactNode;
  /** Botones a la derecha. */
  actions?: ReactNode;
  onClose?: () => void;
  closeLabel?: string;
  /** `top`: en la página. `bottom`: fijo abajo. `floating`: fijo abajo al centro. */
  placement?: 'top' | 'bottom' | 'floating';
  /** Barra fina de avance pegada al borde; sin `value`, indeterminada. */
  progress?: { value?: number; label: string };
}

// Capa 1300: sobre la página y por debajo de los diálogos, para no tapar sus botones.
const placements = {
  top: 'relative w-full shrink-0',
  bottom:
    'fixed inset-x-0 bottom-0 transition-opacity duration-150 ease-out motion-reduce:transition-none starting:opacity-0',
  floating:
    'fixed bottom-4 left-1/2 w-[min(760px,calc(100vw-32px))] -translate-x-1/2 overflow-hidden rounded-deva shadow-deva-lg transition-opacity duration-150 ease-out motion-reduce:transition-none starting:opacity-0',
} as const;

const progressTones: Record<NonNullable<AlertProps['tone']>, ProgressBarProps['tone']> = {
  info: 'action',
  ok: 'ok',
  warn: 'warn',
  error: 'danger',
};

/** Aviso de toda la aplicación (licencia vencida, versión distinta, descarga de una actualización). */
export function Banner({
  tone = 'info',
  variant,
  title,
  children,
  actions,
  onClose,
  closeLabel,
  placement = 'top',
  progress,
  className,
  ...props
}: BannerProps) {
  const bar = progress && (
    // Fuera del mensaje: así el porcentaje no lo vuelve a anunciar.
    <div className="bg-deva-surface">
      <ProgressBar label={progress.label} value={progress.value} tone={progressTones[tone]} size="xs" />
    </div>
  );

  return (
    <div data-placement={placement} className={cx('z-[1300]', placements[placement], className)} {...props}>
      {placement === 'bottom' && bar}
      <Alert
        tone={tone}
        variant={variant ?? (placement === 'floating' ? 'solid' : 'soft')}
        title={title}
        action={actions}
        onClose={onClose}
        closeLabel={closeLabel}
        square
        dense={placement === 'bottom'}
        // `status` es atómico de fábrica: con avance, que lea sólo lo que cambia.
        aria-atomic={progress ? false : undefined}
      >
        {children}
      </Alert>
      {placement !== 'bottom' && bar}
    </div>
  );
}
