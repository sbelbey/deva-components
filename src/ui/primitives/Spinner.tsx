import { cx, sets } from './cx';

export interface SpinnerProps {
  /** Texto para lectores de pantalla ("Ingresando"). */
  label?: string;
  className?: string;
}

/**
 * Indicador de carga circular. Hereda el color del texto (`currentColor`) y mide 20 px, salvo que `className` traiga su
 * propio `size-*`.
 */
export function Spinner({ label = 'Cargando', className }: SpinnerProps) {
  return (
    <svg
      role="img"
      aria-label={label}
      viewBox="0 0 24 24"
      fill="none"
      className={cx('animate-spin', !sets(className, 'size') && 'size-5', className)}
    >
      <circle cx="12" cy="12" r="9" stroke="currentColor" strokeOpacity="0.25" strokeWidth="3" />
      <path d="M21 12a9 9 0 00-9-9" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
    </svg>
  );
}
