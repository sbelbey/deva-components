import { useId, useState } from 'react';
import {
  Button,
  pressableClasses,
  toneClasses,
  type ButtonSize,
  type ButtonTone,
  type ButtonVariant,
} from '../primitives/Button';
import { cx } from '../primitives/cx';
import { ChevronDownIcon } from '../primitives/icons';
import { Tooltip } from '../primitives/Tooltip';
import { Menu } from './Menu';

export interface SplitButtonOption {
  id: string;
  label: string;
  onAction: () => void;
  disabled?: boolean;
  /** Por qué está apagada: se ve en el menú y, si es la elegida, sobre el botón. */
  disabledReason?: string;
  /** Sólo se muestra: la tecla la maneja la app. */
  shortcut?: string;
}

export interface SplitButtonProps {
  /** Nombre del conjunto («Formas de guardar»). */
  label: string;
  options: readonly SplitButtonOption[];
  /** `id` de la opción elegida, para controlarla desde afuera. */
  value?: string;
  onValueChange?: (id: string) => void;
  loading?: boolean;
  loadingLabel?: string;
  disabled?: boolean;
  variant?: ButtonVariant;
  tone?: ButtonTone;
  size?: ButtonSize;
  /** Para ubicarlo. */
  className?: string;
}

const heights = { sm: 'h-9', md: 'h-11', lg: 'h-12' } as const;

/** Botón partido: el grande ejecuta la opción elegida y la flecha abre el menú para elegir otra (no la ejecuta). */
export function SplitButton({
  label,
  options,
  value,
  onValueChange,
  loading = false,
  loadingLabel,
  disabled = false,
  variant = 'solid',
  tone = 'default',
  size = 'md',
  className,
}: SplitButtonProps) {
  const reasonId = useId();
  const usable = options.find((option) => !option.disabled) ?? options[0];
  // Se fija al montar: si la elegida se apaga, el botón no pasa solo a hacer otra cosa.
  const [own, setOwn] = useState(usable?.id);
  const current = options.find((option) => option.id === (value ?? own)) ?? usable;
  if (!current) return null;

  const reason = current.disabled ? current.disabledReason : undefined;
  const resolved = tone === 'default' ? (variant === 'quiet' ? 'neutral' : 'action') : tone;

  return (
    <div role="group" aria-label={label} className={cx('inline-flex font-deva', className)}>
      <Tooltip content={reason} decorative>
        <Button
          variant={variant}
          tone={tone}
          size={size}
          loading={loading}
          loadingLabel={loadingLabel}
          disabled={disabled || current.disabled}
          aria-describedby={reason ? reasonId : undefined}
          onClick={current.onAction}
          className="relative rounded-r-none focus-visible:z-10"
        >
          {current.label}
        </Button>
      </Tooltip>
      {reason && (
        <span id={reasonId} className="sr-only">
          {reason}
        </span>
      )}
      <Menu
        align="end"
        disabled={disabled || loading}
        items={options.map((option) => ({
          id: option.id,
          label: option.label,
          selected: option.id === current.id,
          disabled: option.disabled,
          description: option.disabled ? option.disabledReason : undefined,
          shortcut: option.shortcut,
          onSelect: () => {
            if (option.id === current.id) return;
            setOwn(option.id);
            onValueChange?.(option.id);
          },
        }))}
        renderTrigger={(props) => (
          <button
            {...props}
            type="button"
            aria-label={`Elegir: ${label}`}
            className={cx(
              'relative inline-flex shrink-0 items-center justify-center rounded-deva rounded-l-none px-2 focus-visible:z-10',
              heights[size],
              toneClasses[variant][resolved],
              pressableClasses(tone === 'inherit'),
              // Con borde, se superponen y la línea es el borde; sin borde, se dibuja.
              variant === 'outline' ? '-ml-px' : 'border-l border-current/40',
            )}
          >
            <ChevronDownIcon />
          </button>
        )}
      />
    </div>
  );
}
