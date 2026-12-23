import type { ReactNode } from 'react';
import { cx } from './cx';

/** Si hay algo para mostrar (un `0` sí; vacío o `false` no). */
export const hasContent = (node: ReactNode) => node !== undefined && node !== null && node !== false && node !== '';

/** El asterisco de obligatorio: es sólo dibujo, lo que se lee va en el control (`required`). */
export function RequiredMark() {
  return <span aria-hidden="true"> *</span>;
}

const colors = { default: 'text-deva-ink-soft', warn: 'text-deva-warn', error: 'text-deva-danger' } as const;

export interface FieldHelperProps {
  id: string;
  tone?: keyof typeof colors;
  children: ReactNode;
  className?: string;
}

/** Texto de ayuda debajo de un campo. Como error se anuncia al aparecer. */
export function FieldHelper({ id, tone = 'default', children, className }: FieldHelperProps) {
  if (!hasContent(children)) return null;
  const error = tone === 'error';
  // La `key` hace que al pasar a error sea un elemento nuevo: así el lector de pantalla lo anuncia.
  return (
    <p
      key={error ? 'error' : 'help'}
      id={id}
      role={error ? 'alert' : undefined}
      className={cx('text-xs', colors[tone], className)}
    >
      {children}
    </p>
  );
}
