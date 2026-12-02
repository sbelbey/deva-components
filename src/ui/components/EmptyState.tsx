import type { ElementType, HTMLAttributes, ReactNode } from 'react';
import { cx } from '../primitives/cx';

export interface EmptyStateProps extends Omit<HTMLAttributes<HTMLDivElement>, 'title'> {
  title: ReactNode;
  description?: ReactNode;
  /** Ícono grande y decorativo sobre el título. */
  icon?: ReactNode;
  /** Qué hacer ahora (un botón, un enlace). */
  action?: ReactNode;
  size?: 'sm' | 'md';
  /** Nivel del encabezado del título (3 por defecto). */
  headingLevel?: 1 | 2 | 3 | 4 | 5 | 6;
}

const SIZES = {
  sm: { box: 'gap-1.5 py-6', title: 'text-sm', text: 'text-xs', icon: '[&>svg]:size-8' },
  md: { box: 'gap-2 py-12', title: 'text-base', text: 'text-sm', icon: '[&>svg]:size-12' },
} as const;

/**
 * Pantalla o sección sin datos: ícono, título, explicación y la acción para salir de ahí. Es contenido fijo de la
 * página, no un aviso: no usa `role="status"` y no lo anuncian los lectores de pantalla por sí solo.
 */
export function EmptyState({
  title,
  description,
  icon,
  action,
  size = 'md',
  headingLevel = 3,
  className,
  ...rest
}: EmptyStateProps) {
  const Heading = `h${headingLevel}` as ElementType;
  const s = SIZES[size];
  return (
    <div
      {...rest}
      data-size={size}
      className={cx('flex flex-col items-center px-4 text-center font-deva text-deva-ink', s.box, className)}
    >
      {icon && (
        <span aria-hidden="true" className={cx('mb-1 inline-flex text-deva-ink-soft', s.icon)}>
          {icon}
        </span>
      )}
      <Heading className={cx('font-semibold tracking-[-0.01em]', s.title)}>{title}</Heading>
      {description && <p className={cx('max-w-sm text-deva-ink-soft', s.text)}>{description}</p>}
      {action && <div className="mt-2">{action}</div>}
    </div>
  );
}
