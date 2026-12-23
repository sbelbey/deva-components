import type { ReactNode } from 'react';
import { pressableClasses } from './Button';
import { cx, sets } from './cx';
import { useGroupMessages, type GroupMessageProps } from './FieldGroup';

export interface SegmentedOption<T extends string> {
  value: T;
  label: string;
  /** Ícono decorativo antes del texto. */
  icon?: ReactNode;
  disabled?: boolean;
}

export interface SegmentedControlProps<T extends string> extends GroupMessageProps {
  /** Nombre del grupo para lectores de pantalla ("Estado"). */
  label: string;
  value: T;
  options: readonly SegmentedOption<T>[];
  onChange: (value: T) => void;
  disabled?: boolean;
  /** `sm`: 40 px (listas). `md`: 44 px (formularios). */
  size?: 'sm' | 'md';
  /** Ocupa el contenedor, con todas del mismo ancho. */
  fullWidth?: boolean;
  className?: string;
}

const SIZES = { sm: 'h-8 px-3', md: 'h-9 px-4' } as const;

/**
 * Una opción entre pocas, siempre a la vista (en vez de un desplegable). La
 * elegida se levanta sobre el fondo; las demás quedan en gris.
 */
export function SegmentedControl<T extends string>({
  label,
  value,
  options,
  onChange,
  disabled = false,
  size = 'sm',
  fullWidth = false,
  helperText,
  error,
  className,
}: SegmentedControlProps<T>) {
  const { invalid, describedBy, messages } = useGroupMessages({ helperText, error });
  // El contenedor está siempre: si apareciera con el error, React volvería a montar los botones y se iría el foco.
  const stretch = fullWidth || sets(className, 'w');
  return (
    <div className={cx(fullWidth ? 'flex w-full' : 'inline-flex', 'max-w-full flex-col items-start', className)}>
      <div
        role="group"
        aria-label={label}
        aria-describedby={describedBy}
        className={cx(
          'gap-1 rounded-[10px] bg-deva-surface-2 p-1',
          fullWidth ? 'grid auto-cols-fr grid-flow-col' : 'inline-flex max-w-full flex-wrap',
          stretch && 'w-full',
          invalid && 'outline-1 outline-deva-danger',
        )}
      >
        {options.map((option) => {
          const selected = option.value === value;
          return (
            <button
              key={option.value}
              type="button"
              aria-pressed={selected}
              disabled={disabled || option.disabled}
              onClick={() => {
                // Como el ToggleButtonGroup exclusivo de MUI: tocar la opción ya elegida no avisa.
                if (!selected) onChange(option.value);
              }}
              className={cx(
                // El mismo grosor en todas: si cambiara al elegir, los botones se correrían.
                'inline-flex items-center justify-center gap-1.5 rounded-lg text-sm font-medium disabled:cursor-not-allowed',
                SIZES[size],
                pressableClasses(false),
                selected
                  ? 'bg-deva-surface text-deva-ink shadow-deva-sm'
                  : 'text-deva-ink-soft not-disabled:hover:text-deva-ink',
              )}
            >
              {option.icon && (
                <span aria-hidden="true" className="inline-flex shrink-0 [&>svg]:size-4">
                  {option.icon}
                </span>
              )}
              {option.label}
            </button>
          );
        })}
      </div>
      {messages}
    </div>
  );
}
