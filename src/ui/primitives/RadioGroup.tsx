import { useId, type ReactNode } from 'react';
import { cx } from './cx';
import { FieldGroupBase, type GroupMessageProps } from './FieldGroup';
import { hasContent } from './fieldParts';

export interface RadioOption<T extends string> {
  value: T;
  label: string;
  /** Segunda línea que explica la opción. */
  description?: ReactNode;
  disabled?: boolean;
}

export interface RadioGroupProps<T extends string> extends GroupMessageProps {
  label: string;
  /** El título queda sólo para lectores de pantalla. */
  hideLabel?: boolean;
  /** `null`: todavía no se eligió. */
  value: T | null;
  onChange: (value: T) => void;
  options: readonly RadioOption<T>[];
  orientation?: 'vertical' | 'horizontal';
  size?: 'sm' | 'md';
  /** `card`: cada opción en un recuadro que se toca entero. */
  variant?: 'plain' | 'card';
  disabled?: boolean;
  required?: boolean;
  /** Nombre del campo en formularios; si no viene se arma solo. */
  name?: string;
  /** Para ubicarlo (margen, ancho). */
  className?: string;
}

const SIZES = {
  sm: { circle: 'size-4', dot: 'size-2', text: 'text-[13px]', line: 'h-[19.5px]' },
  md: { circle: 'size-5', dot: 'size-2.5', text: 'text-sm', line: 'h-5' },
} as const;

/** Una sola opción entre varias, todas a la vista. Son radios nativos: flechas, Espacio y Tab andan solos. */
export function RadioGroup<T extends string>({
  label,
  value,
  onChange,
  options,
  orientation = 'vertical',
  size = 'md',
  variant = 'plain',
  disabled,
  required,
  name,
  ...group
}: RadioGroupProps<T>) {
  const autoId = useId();
  const groupName = name ?? autoId;
  const card = variant === 'card';
  const horizontal = orientation === 'horizontal';
  const sizes = SIZES[size];
  return (
    <FieldGroupBase
      {...group}
      role="radiogroup"
      label={label}
      disabled={disabled}
      required={required}
      contentClassName={cx(
        'flex',
        horizontal ? 'flex-row flex-wrap gap-x-5 gap-y-2' : 'flex-col gap-2',
        horizontal ? 'items-stretch' : card ? 'items-stretch' : 'items-start',
      )}
    >
      {options.map((option, index) => {
        const selected = option.value === value;
        const labelId = `${autoId}-${index}`;
        const descriptionId = `${labelId}-description`;
        const described = hasContent(option.description);
        return (
          <label
            key={option.value}
            className={cx(
              'flex cursor-pointer items-start gap-2.5 has-[input:disabled]:cursor-not-allowed has-[input:disabled]:opacity-60',
              card && 'rounded-deva border p-3 transition-colors duration-150',
              card &&
                (selected
                  ? 'border-deva-action bg-deva-action/10'
                  : 'border-deva-ink-soft/50 bg-deva-surface has-[input:not(:disabled)]:hover:border-deva-ink-soft'),
              card && horizontal && 'grow basis-52',
            )}
          >
            <span className={cx('relative inline-flex shrink-0 items-center', sizes.line)}>
              <input
                type="radio"
                className="peer sr-only"
                name={groupName}
                value={option.value}
                checked={selected}
                disabled={disabled || option.disabled}
                required={required}
                aria-labelledby={labelId}
                aria-describedby={described ? descriptionId : undefined}
                onChange={() => onChange(option.value)}
              />
              <span
                aria-hidden
                className={cx(
                  'flex items-center justify-center rounded-full border-2 bg-deva-surface transition-colors duration-150 peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-deva-action',
                  sizes.circle,
                  selected ? 'border-deva-action' : 'border-deva-ink-soft/60',
                )}
              >
                {selected && <span className={cx('rounded-full bg-deva-action', sizes.dot)} />}
              </span>
            </span>
            <span className={cx('text-deva-ink', sizes.text)}>
              <span id={labelId} className={cx('block', card && 'font-semibold')}>
                {option.label}
              </span>
              {described && (
                <span id={descriptionId} className="block text-xs text-deva-ink-soft">
                  {option.description}
                </span>
              )}
            </span>
          </label>
        );
      })}
    </FieldGroupBase>
  );
}
