import { useId, type ReactNode } from 'react';
import { cx } from './cx';

export interface SwitchProps {
  checked: boolean;
  /** Se llama con el valor nuevo. El interruptor no cambia solo: muestra lo que le pasan. */
  onChange: (checked: boolean) => void;
  label?: ReactNode;
  /** Explicación bajo el texto; también describe el interruptor para lectores de pantalla. */
  description?: ReactNode;
  /** Nombre para lectores de pantalla cuando no hay texto visible. */
  ariaLabel?: string;
  disabled?: boolean;
  name?: string;
  id?: string;
  className?: string;
}

/**
 * Interruptor encendido/apagado (el Switch de MUI de DEVA y el de Radix de Nexus). Es un `<input type="checkbox"
 * role="switch">` de verdad: Espacio lo cambia, entra en los formularios y toda la fila (interruptor y texto) es
 * clickeable.
 */
export function Switch({
  checked,
  onChange,
  label,
  description,
  ariaLabel,
  disabled = false,
  name,
  id,
  className,
}: SwitchProps) {
  const autoId = useId();
  const inputId = id ?? autoId;
  const descriptionId = `${inputId}-description`;
  return (
    <label
      className={cx(
        'inline-flex items-start gap-3',
        'cursor-pointer has-[input:disabled]:cursor-not-allowed has-[input:disabled]:opacity-60',
        className,
      )}
    >
      <span className="relative inline-flex shrink-0">
        <input
          id={inputId}
          type="checkbox"
          role="switch"
          name={name}
          checked={checked}
          disabled={disabled}
          aria-label={label ? undefined : ariaLabel}
          aria-describedby={description ? descriptionId : undefined}
          onChange={(event) => {
            if (!disabled) onChange(event.target.checked);
          }}
          className="peer sr-only"
        />
        <span
          data-switch-track
          aria-hidden
          className={cx(
            'h-6 w-11 rounded-full transition-colors duration-150 peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-deva-action',
            checked ? 'bg-deva-action' : 'bg-deva-ink-soft/40',
          )}
        />
        <span
          aria-hidden
          className={cx(
            'pointer-events-none absolute top-0.5 left-0.5 size-5 rounded-full bg-deva-surface shadow-deva-sm transition-transform duration-150',
            checked && 'translate-x-5',
          )}
        />
      </span>
      {(label || description) && (
        // El relleno deja el renglón tan alto como el interruptor (24 px): la primera línea queda a su altura.
        <span className="py-0.5 text-sm">
          {label && <span className="block font-medium text-deva-ink">{label}</span>}
          {description && (
            <span id={descriptionId} className="block text-deva-ink-soft">
              {description}
            </span>
          )}
        </span>
      )}
    </label>
  );
}
