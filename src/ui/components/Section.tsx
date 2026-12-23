import { useId, type HTMLAttributes, type ReactNode } from 'react';
import { cx } from '../primitives/cx';

export interface SectionProps extends Omit<HTMLAttributes<HTMLElement>, 'title'> {
  title?: ReactNode;
  description?: ReactNode;
  /** Botones a la derecha del título. */
  actions?: ReactNode;
  headingLevel?: 1 | 2 | 3 | 4 | 5 | 6;
  /** Relleno: 24 px (`md`), 16 px (`sm`) o ninguno (una tabla de borde a borde). */
  padding?: 'none' | 'sm' | 'md';
  children?: ReactNode;
}

const PADDING = { none: '', sm: 'p-4', md: 'p-6' } as const;

/** Superficie de un formulario o de un bloque de trabajo, con un título chico alineado a la izquierda. */
export function Section({
  title,
  description,
  actions,
  headingLevel = 2,
  padding = 'md',
  className,
  children,
  ...props
}: SectionProps) {
  const titleId = useId();
  const Heading = `h${headingLevel}` as const;
  return (
    <section
      {...props}
      aria-labelledby={title ? titleId : undefined}
      data-padding={padding}
      className={cx(
        'rounded-xl border border-deva-line bg-deva-surface font-deva text-deva-ink',
        PADDING[padding],
        className,
      )}
    >
      {(title || actions) && (
        <header
          className={cx('flex items-start justify-between gap-4', padding === 'none' ? 'px-6 pt-5 pb-3' : 'mb-5')}
        >
          <div className="min-w-0">
            {title && (
              <Heading id={titleId} className="m-0 text-[1.0625rem] leading-[1.3] font-semibold">
                {title}
              </Heading>
            )}
            {description && <div className="mt-1 text-sm text-deva-ink-soft">{description}</div>}
          </div>
          {actions && <div className="ml-auto flex shrink-0 items-center gap-2">{actions}</div>}
        </header>
      )}
      {children}
    </section>
  );
}
