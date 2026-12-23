import { useId, type ReactNode } from 'react';
import { FieldGroupBase, type GroupMessageProps } from './FieldGroup';
import { ToggleButton } from './ToggleButton';

export interface ToggleOption<T extends string> {
  value: T;
  label: string;
  icon?: ReactNode;
  /** Marca que se ve siempre antes del texto (el tilde no la reemplaza): el color de una categoría. */
  adornment?: ReactNode;
  disabled?: boolean;
}

export interface ToggleGroupProps<T extends string> extends GroupMessageProps {
  label: string;
  /** El título queda sólo para lectores de pantalla. */
  hideLabel?: boolean;
  value: readonly T[];
  /** Los elegidos, en el orden de las opciones. */
  onChange: (value: T[]) => void;
  options: readonly ToggleOption<T>[];
  /** Deja apagar todas. Por defecto la última encendida no se puede apagar. */
  allowEmpty?: boolean;
  size?: 'sm' | 'md';
  /** Todas del mismo ancho, ocupando el contenedor. */
  fullWidth?: boolean;
  disabled?: boolean;
  /** Para ubicarlo (margen, ancho). */
  className?: string;
}

/** Varias opciones a la vez, cada una un botón suelto (para que se note que no es excluyente). */
export function ToggleGroup<T extends string>({
  label,
  value,
  onChange,
  options,
  allowEmpty = false,
  size = 'md',
  fullWidth = false,
  ...group
}: ToggleGroupProps<T>) {
  const lockedId = `${useId()}-locked`;
  const on = options.filter((option) => value.includes(option.value));
  const locked = !allowEmpty && on.length === 1 ? on[0].value : undefined;
  return (
    <FieldGroupBase
      {...group}
      label={label}
      contentClassName={fullWidth ? 'grid grid-cols-[repeat(auto-fit,minmax(9rem,1fr))] gap-2' : 'flex flex-wrap gap-2'}
    >
      {options.map((option) => (
        <ToggleButton
          key={option.value}
          pressed={value.includes(option.value)}
          icon={option.icon}
          size={size}
          fullWidth={fullWidth}
          disabled={option.disabled}
          aria-describedby={option.value === locked ? lockedId : undefined}
          onChange={(pressed) => {
            if (!pressed && option.value === locked) return;
            onChange(
              options
                .filter((item) => (item.value === option.value ? pressed : value.includes(item.value)))
                .map((item) => item.value),
            );
          }}
        >
          {option.adornment}
          {option.label}
        </ToggleButton>
      ))}
      {locked !== undefined && (
        <span id={lockedId} className="sr-only">
          Tiene que quedar al menos una
        </span>
      )}
    </FieldGroupBase>
  );
}
