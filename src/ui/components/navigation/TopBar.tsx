import { forwardRef, type ButtonHTMLAttributes, type HTMLAttributes, type ReactNode } from 'react';
import { cx } from '../../primitives/cx';
import { IconButton } from '../../primitives/IconButton';
import { MenuIcon } from '../../primitives/icons';

export interface TopBarProps extends HTMLAttributes<HTMLElement> {
  /** El `BrandLockup` de la app. */
  brand?: ReactNode;
  /** El centro. */
  children?: ReactNode;
  /** A la derecha. Sobre la barra azul: íconos, o `TopBarButton`; el texto chico blanco no llega al contraste. */
  actions?: ReactNode;
  /** Con esto aparece la hamburguesa en pantallas angostas. */
  onMenuClick?: () => void;
  /** Alto en px (DEVA usa 60). */
  height?: number;
  tone?: 'brand' | 'surface';
}

const TONES = {
  brand: 'bg-deva-bar text-deva-on-bar',
  surface: 'border-b border-deva-line bg-deva-surface text-deva-ink',
} as const;

/** La barra de arriba de la familia DEVA. */
export const TopBar = forwardRef<HTMLElement, TopBarProps>(function TopBar(
  { brand, children, actions, onMenuClick, height = 56, tone = 'brand', className, style, ...rest },
  ref,
) {
  return (
    <header
      ref={ref}
      data-tone={tone}
      className={cx(
        'sticky top-0 z-[1100] flex w-full min-w-0 shrink-0 items-center gap-2 px-3 font-deva shadow-deva-sm sm:gap-3 sm:px-6',
        TONES[tone],
        className,
      )}
      style={{ height, ...style }}
      {...rest}
    >
      {onMenuClick && (
        <IconButton
          label="Abrir el menú"
          icon={<MenuIcon />}
          tone="inherit"
          tooltip={false}
          onClick={onMenuClick}
          className="md:hidden"
        />
      )}
      {brand}
      <div className="flex min-w-0 flex-1 items-center justify-center gap-2">{children}</div>
      {actions && <div className="flex min-w-0 items-center gap-2 sm:gap-3">{actions}</div>}
    </header>
  );
});

export interface TopBarButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  /** Ícono decorativo antes del texto. */
  startIcon?: ReactNode;
}

/** El botón blanco de la barra azul («Cerrar sesión»). */
export const TopBarButton = forwardRef<HTMLButtonElement, TopBarButtonProps>(function TopBarButton(
  { startIcon, children, className, type = 'button', ...rest },
  ref,
) {
  return (
    <button
      ref={ref}
      type={type}
      className={cx(
        'inline-flex h-9 shrink-0 items-center gap-2 rounded-deva bg-deva-on-bar px-3 text-sm font-bold whitespace-nowrap text-deva-bar-button-ink transition-[opacity,scale] duration-150 ease-out not-disabled:hover:opacity-90 not-disabled:active:scale-[0.97] focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-deva-on-bar disabled:opacity-60 motion-reduce:not-disabled:active:scale-100',
        className,
      )}
      {...rest}
    >
      {startIcon && (
        <span aria-hidden="true" className="inline-flex shrink-0 [&>svg]:size-4">
          {startIcon}
        </span>
      )}
      {children}
    </button>
  );
});
