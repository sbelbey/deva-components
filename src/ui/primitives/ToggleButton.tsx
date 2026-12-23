import { forwardRef, type ButtonHTMLAttributes, type ReactNode } from 'react';
import { pressableClasses } from './Button';
import { cx } from './cx';
import { CheckIcon } from './icons';

export interface ToggleButtonProps extends Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'onChange'> {
  pressed: boolean;
  /** Se llama con el estado contrario. */
  onChange: (pressed: boolean) => void;
  /** Ícono decorativo; encendido lo reemplaza el tilde. */
  icon?: ReactNode;
  size?: 'sm' | 'md';
  fullWidth?: boolean;
}

/** `bare` suma a cada lado la mitad del tilde y su separación: al encenderse sin ícono no cambia de ancho. */
const SIZES = {
  sm: { box: 'min-h-9 py-1 text-sm', padding: 'px-3', bare: 'px-6', icon: 'w-4 [&>svg]:size-4' },
  md: { box: 'min-h-11 py-1.5 text-base', padding: 'px-4', bare: 'px-[30px]', icon: 'w-5 [&>svg]:size-5' },
} as const;

/** Botón de dos estados: el «checkbox» grande de los formularios de DEVA y los filtros como «Con alertas». */
export const ToggleButton = forwardRef<HTMLButtonElement, ToggleButtonProps>(function ToggleButton(
  { pressed, onChange, icon, size = 'md', fullWidth = false, className, onClick, children, ...props },
  ref,
) {
  const sizes = SIZES[size];
  const shown = pressed ? <CheckIcon /> : icon;
  return (
    <button
      ref={ref}
      type="button"
      aria-pressed={pressed}
      onClick={(event) => {
        onClick?.(event);
        if (!event.defaultPrevented) onChange(!pressed);
      }}
      className={cx(
        // Mismo grosor de letra encendido o apagado: en negrita se ensancharía y correría a los vecinos.
        'inline-flex items-center justify-center gap-2 rounded-deva border text-center leading-tight font-medium',
        sizes.box,
        shown ? sizes.padding : sizes.bare,
        pressed
          ? 'border-deva-action bg-deva-action/10 text-deva-action not-disabled:hover:bg-deva-action/20'
          : 'border-deva-ink-soft/50 bg-deva-surface text-deva-ink not-disabled:hover:bg-deva-surface-2',
        pressableClasses(false),
        'disabled:cursor-not-allowed',
        fullWidth && 'w-full',
        className,
      )}
      {...props}
    >
      {shown && (
        <span aria-hidden="true" className={cx('inline-flex shrink-0 justify-center', sizes.icon)}>
          {shown}
        </span>
      )}
      {children}
    </button>
  );
});
