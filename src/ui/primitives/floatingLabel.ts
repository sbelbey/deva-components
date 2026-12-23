/**
 * Base de la etiqueta flotante de los campos. El fondo va partido: arriba transparente y abajo del color del campo,
 * así al subir corta la línea del borde sin dejar un rectángulo sobre el fondo de la página. Por eso su centro tiene
 * que caer en el borde de afuera del campo.
 */
export const FLOATING_LABEL =
  'pointer-events-none absolute bg-linear-to-b from-transparent from-50% to-deva-surface to-50% px-1 transition-[top,left,font-size,color,translate] duration-150 motion-reduce:transition-none';
