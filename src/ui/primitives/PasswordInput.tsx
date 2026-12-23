import { forwardRef, useState } from 'react';
import { EyeIcon } from './icons';
import { TextField, type TextFieldProps } from './TextField';

export interface PasswordInputProps extends Omit<
  TextFieldProps,
  'type' | 'endAdornment' | 'endSize' | 'label' | 'hideLabel' | 'compact'
> {
  /** Sin etiqueta es el campo bajo de formularios densos: se nombra con `aria-label` o el `placeholder`. */
  label?: string;
  /** `true`: la etiqueta del campo queda sólo para lectores de pantalla. Un texto: nombre del ojo para ocultar. */
  hideLabel?: boolean | string;
  /** Nombre del ojo para mostrar. */
  showLabel?: string;
}

/**
 * Campo de contraseña con el ojo para mostrar u ocultar lo escrito. El botón no
 * envía el formulario, queda fuera del orden de tabulación y su etiqueta dice
 * lo que va a pasar al tocarlo.
 */
export const PasswordInput = forwardRef<HTMLInputElement, PasswordInputProps>(function PasswordInput(
  { label = '', hideLabel, showLabel = 'Mostrar contraseña', size, disabled, ...props },
  ref,
) {
  const [visible, setVisible] = useState(false);
  const eyeHideLabel = typeof hideLabel === 'string' ? hideLabel : 'Ocultar contraseña';
  return (
    <TextField
      ref={ref}
      label={label}
      type={visible ? 'text' : 'password'}
      size={size ?? (label ? 'md' : 'sm')}
      hideLabel={!label || hideLabel === true}
      disabled={disabled}
      endAdornment={
        <button
          type="button"
          disabled={disabled}
          tabIndex={-1}
          onClick={() => setVisible((value) => !value)}
          aria-label={visible ? eyeHideLabel : showLabel}
          aria-pressed={visible}
          className="flex size-9 items-center justify-center rounded-full text-deva-ink-soft hover:bg-deva-surface-2 hover:text-deva-ink"
        >
          <EyeIcon off={visible} />
        </button>
      }
      {...props}
    />
  );
});
