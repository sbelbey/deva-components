/**
 * Base de la etiqueta flotante de los campos. El fondo va partido: arriba transparente y abajo del color del campo,
 * así al subir corta la línea del borde sin dejar un rectángulo sobre el fondo de la página. Por eso su centro tiene
 * que caer en el borde de afuera del campo.
 */
export const FLOATING_LABEL =
  'pointer-events-none absolute bg-linear-to-b from-transparent from-50% to-deva-surface to-50% px-1 transition-[top,left,font-size,color,translate] duration-150 motion-reduce:transition-none';

/** `md`: 56 px. `sm`: 40 px (filtros y tablas). */
export type FieldSize = 'md' | 'sm';

export const FIELD_HEIGHT: Record<FieldSize, string> = { md: 'h-14 text-base', sm: 'h-10 text-sm' };

/** La etiqueta sin valor, en el medio del campo. Arriba queda igual en los dos altos. */
export const LABEL_REST: Record<FieldSize, string> = {
  md: 'top-1/2 -translate-y-1/2 text-base',
  sm: 'top-1/2 -translate-y-1/2 text-sm',
};

/** `compact` es el nombre viejo de `size="sm" hideLabel`. */
export function fieldLook(size: FieldSize | undefined, hideLabel: boolean | undefined, compact = false) {
  return { size: size ?? (compact ? ('sm' as const) : ('md' as const)), hideLabel: hideLabel ?? compact };
}
