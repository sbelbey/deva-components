import { useId, type HTMLAttributes, type ReactNode } from 'react';
import { cx } from '../primitives/cx';

export interface DetailSectionProps extends Omit<HTMLAttributes<HTMLElement>, 'title'> {
  title: ReactNode;
  /** Botón chico a la derecha del título. */
  action?: ReactNode;
  children: ReactNode;
}

/** Sección de la ficha lateral: título chico y su contenido. */
export function DetailSection({ title, action, children, className, ...props }: DetailSectionProps) {
  const titleId = useId();
  return (
    <section {...props} aria-labelledby={titleId} className={cx('mb-4', className)}>
      <div className="mb-1.5 flex items-center justify-between gap-2">
        <h3 id={titleId} className="m-0 text-sm font-bold">
          {title}
        </h3>
        {action}
      </div>
      {children}
    </section>
  );
}
