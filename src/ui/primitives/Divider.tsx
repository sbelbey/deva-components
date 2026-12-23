import type { HTMLAttributes } from 'react';
import { cx, sets } from './cx';

export interface DividerProps extends HTMLAttributes<HTMLElement> {
  /** `vertical`: en una fila flex se estira solo. No lleva texto. */
  orientation?: 'horizontal' | 'vertical';
  /** Con texto, el texto es un encabezado de ese nivel (título de sección de un formulario). */
  headingLevel?: 1 | 2 | 3 | 4 | 5 | 6;
  /** `start`: el texto va al principio, con una sola línea a la derecha. */
  align?: 'center' | 'start';
}

const Line = () => <span aria-hidden="true" className="h-px min-w-4 flex-1 bg-deva-line" />;

/** Línea divisoria, sola o con un texto en el medio. Sin márgenes propios. */
export function Divider({
  orientation = 'horizontal',
  headingLevel,
  align = 'center',
  className,
  children,
  ...props
}: DividerProps) {
  if (orientation === 'vertical') {
    return (
      <div
        role="separator"
        aria-orientation="vertical"
        className={cx('w-px shrink-0 self-stretch bg-deva-line', className)}
        {...props}
      />
    );
  }

  const width = !sets(className, 'w') && 'w-full';
  if (!children) {
    return <hr className={cx('m-0 shrink-0 border-t border-deva-line', width, className)} {...props} />;
  }

  // Sin rol `separator`: ese rol esconde su contenido a los lectores de pantalla.
  const Text = headingLevel ? (`h${headingLevel}` as const) : 'span';
  return (
    <div className={cx('flex items-center gap-3 font-deva', width, className)} {...props}>
      {align === 'center' && <Line />}
      <Text
        className={cx(
          'm-0 min-w-0',
          headingLevel ? 'text-center text-xl font-bold text-deva-ink' : 'text-sm text-deva-ink-soft',
        )}
      >
        {children}
      </Text>
      <Line />
    </div>
  );
}
