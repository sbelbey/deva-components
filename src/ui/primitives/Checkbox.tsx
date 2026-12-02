import { useEffect, useId, useRef, type ReactNode } from 'react';
import { cx } from './cx';

export interface CheckboxProps {
  checked: boolean;
  /** Se llama con el valor nuevo. La casilla no cambia sola: muestra lo que le pasan. */
  onChange: (checked: boolean) => void;
  label?: ReactNode;
  /** «Algunos marcados» (la casilla que marca todos): se muestra con un guion y se anuncia como mixta. */
  indeterminate?: boolean;
  ariaLabel?: string;
  disabled?: boolean;
  error?: boolean;
  helperText?: string;
  name?: string;
  id?: string;
  className?: string;
}

/**
 * Casilla de verificación (la de MUI de DEVA). Es un `<input type="checkbox">` de verdad: Espacio la cambia y
 * entra en los formularios. Con `indeterminate` se anuncia como «parcialmente marcada».
 */
export function Checkbox({
  checked,
  onChange,
  label,
  indeterminate = false,
  ariaLabel,
  disabled = false,
  error = false,
  helperText,
  name,
  id,
  className,
}: CheckboxProps) {
  const autoId = useId();
  const inputId = id ?? autoId;
  const helperId = `${inputId}-helper`;
  const ref = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (ref.current) ref.current.indeterminate = indeterminate;
  }, [indeterminate, checked]);

  const filled = checked || indeterminate;
  return (
    <div className={className}>
      <label
        className={cx(
          'inline-flex items-center gap-2.5',
          disabled ? 'cursor-not-allowed opacity-60' : 'cursor-pointer',
        )}
      >
        <span className="relative inline-flex shrink-0">
          <input
            ref={ref}
            id={inputId}
            type="checkbox"
            name={name}
            checked={checked}
            disabled={disabled}
            aria-label={label ? undefined : ariaLabel}
            aria-invalid={error || undefined}
            aria-describedby={helperText ? helperId : undefined}
            onChange={(event) => {
              if (!disabled) onChange(event.target.checked);
            }}
            className="peer sr-only"
          />
          <span
            aria-hidden
            className={cx(
              'flex size-5 items-center justify-center rounded border-2 transition-colors duration-150 peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-deva-action',
              filled
                ? 'border-deva-action bg-deva-action text-deva-on-action'
                : 'border-deva-ink-soft/60 bg-deva-surface',
              error && !filled && 'border-deva-danger',
            )}
          >
            {filled && (
              <svg
                viewBox="0 0 24 24"
                className="size-4"
                fill="none"
                stroke="currentColor"
                strokeWidth="3"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                {indeterminate ? <path d="M6 12h12" /> : <path d="M5 12.5l4.5 4.5L19 7.5" />}
              </svg>
            )}
          </span>
        </span>
        {label && <span className="text-sm text-deva-ink">{label}</span>}
      </label>
      {helperText && (
        <p id={helperId} className={cx('mt-1 ml-7 text-xs', error ? 'text-deva-danger' : 'text-deva-ink-soft')}>
          {helperText}
        </p>
      )}
    </div>
  );
}
