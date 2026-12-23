import type { ElementType, HTMLAttributes, KeyboardEvent, ReactNode } from 'react';
import { cx } from './cx';

export interface CardProps extends Omit<HTMLAttributes<HTMLElement>, 'onClick'> {
  /** Etiqueta que se dibuja (`div` por defecto). */
  as?: 'div' | 'section' | 'article' | 'aside' | 'li';
  padding?: 'none' | 'sm' | 'md';
  /** Si se pasa, toda la tarjeta es clickeable (botón con foco, Enter y Espacio). */
  onClick?: () => void;
  /** Fuerza o apaga el comportamiento de botón. Por defecto, es interactiva si tiene `onClick`. */
  interactive?: boolean;
  /** Borde de acción, para destacarla. */
  highlighted?: boolean;
}

const PADDINGS = { none: 'p-0', sm: 'p-3', md: 'p-5' } as const;

/**
 * Tarjeta: superficie con borde y sombra suave (Card de MUI y de shadcn). Estática por defecto; con `onClick` se
 * comporta como un botón (`role="button"`, foco visible, Enter y Espacio). Para dividirla en partes usá
 * `CardHeader`, `CardContent` y `CardFooter` con `padding="none"`.
 */
export function Card({
  as = 'div',
  padding = 'md',
  onClick,
  interactive,
  highlighted = false,
  className,
  onKeyDown,
  children,
  ...rest
}: CardProps) {
  const Tag = as as ElementType;
  const isInteractive = interactive ?? Boolean(onClick);
  const handleKeyDown = (event: KeyboardEvent<HTMLElement>) => {
    onKeyDown?.(event);
    // Sólo cuando la tecla es de la tarjeta misma, no de un botón que tenga adentro.
    if (event.defaultPrevented || event.target !== event.currentTarget) return;
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      onClick?.();
    }
  };
  return (
    <Tag
      {...rest}
      role={isInteractive ? 'button' : rest.role}
      tabIndex={isInteractive ? 0 : rest.tabIndex}
      onClick={isInteractive ? onClick : undefined}
      onKeyDown={isInteractive ? handleKeyDown : onKeyDown}
      className={cx(
        'rounded-deva border bg-deva-surface font-deva text-deva-ink shadow-deva-sm',
        highlighted ? 'border-deva-action' : 'border-deva-line',
        PADDINGS[padding],
        isInteractive &&
          'cursor-pointer transition-shadow hover:shadow-deva-md focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-deva-action',
        className,
      )}
    >
      {children}
    </Tag>
  );
}

export interface CardHeaderProps extends Omit<HTMLAttributes<HTMLDivElement>, 'title'> {
  title: ReactNode;
  description?: ReactNode;
  /** Algo a la derecha del título (un botón, un menú). */
  action?: ReactNode;
  /** Nivel del encabezado del título (3 por defecto). */
  headingLevel?: 1 | 2 | 3 | 4 | 5 | 6;
}

/** Cabecera de la tarjeta: título como encabezado, descripción corta y una acción a la derecha. */
export function CardHeader({ title, description, action, headingLevel = 3, className, ...rest }: CardHeaderProps) {
  const Heading = `h${headingLevel}` as ElementType;
  return (
    <div {...rest} className={cx('flex items-start justify-between gap-3 px-5 pt-5 pb-2', className)}>
      <div className="min-w-0">
        <Heading className="text-base font-semibold tracking-[-0.01em] text-deva-ink">{title}</Heading>
        {description && <p className="mt-0.5 text-sm text-deva-ink-soft">{description}</p>}
      </div>
      {action && <div className="shrink-0">{action}</div>}
    </div>
  );
}

export function CardContent({ className, ...rest }: HTMLAttributes<HTMLDivElement>) {
  return <div {...rest} className={cx('px-5 py-3 text-sm', className)} />;
}

export function CardFooter({ className, ...rest }: HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      {...rest}
      className={cx('flex flex-wrap items-center justify-end gap-2 border-t border-deva-line px-5 py-3', className)}
    />
  );
}
