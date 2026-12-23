/**
 * Colores de categoría (series y tipos), aparte de los de estado. Validados en claro y oscuro, también para
 * daltonismo, **en este orden**: no cambiarlo ni sumar colores. Es la única excepción a «nada de hex».
 * No importa nada: lo usan el calendario y los gráficos.
 */

export const CATEGORY_TONES = ['blue', 'orange', 'teal', 'amber', 'violet', 'pink'] as const;
export type CategoryTone = (typeof CATEGORY_TONES)[number];

/** Define `--deva-chart-1` a `--deva-chart-6`: va en el contenedor que las usa (la librería no trae hoja). */
export const chartVars = [
  '[--deva-chart-1:#1E73BE]',
  '[--deva-chart-2:#f47230]',
  '[--deva-chart-3:#00b894]',
  '[--deva-chart-4:#f2a600]',
  '[--deva-chart-5:#6a4ce2]',
  '[--deva-chart-6:#ee7fac]',
  '[[data-theme=dark]_&]:[--deva-chart-1:#338ced]',
  '[[data-theme=dark]_&]:[--deva-chart-2:#e76624]',
  '[[data-theme=dark]_&]:[--deva-chart-3:#00a888]',
  '[[data-theme=dark]_&]:[--deva-chart-4:#d28e05]',
  '[[data-theme=dark]_&]:[--deva-chart-5:#9887ef]',
  '[[data-theme=dark]_&]:[--deva-chart-6:#e24d8b]',
].join(' ');

/** Color de la serie `i` (desde 0). De la séptima en adelante, el gris de «Otros»: nunca se repite un color. */
export function chartColor(i: number): string {
  return Number.isInteger(i) && i >= 0 && i < CATEGORY_TONES.length
    ? `var(--deva-chart-${i + 1})`
    : 'var(--deva-ink-soft)';
}

/** Fondo suave (mezclado con la superficie) para texto en `deva-ink`. */
export const CATEGORY_SOFT: Record<CategoryTone, string> = {
  blue: 'bg-[color-mix(in_srgb,var(--deva-chart-1)_20%,var(--deva-surface))]',
  orange: 'bg-[color-mix(in_srgb,var(--deva-chart-2)_20%,var(--deva-surface))]',
  teal: 'bg-[color-mix(in_srgb,var(--deva-chart-3)_20%,var(--deva-surface))]',
  amber: 'bg-[color-mix(in_srgb,var(--deva-chart-4)_20%,var(--deva-surface))]',
  violet: 'bg-[color-mix(in_srgb,var(--deva-chart-5)_20%,var(--deva-surface))]',
  pink: 'bg-[color-mix(in_srgb,var(--deva-chart-6)_20%,var(--deva-surface))]',
};

/** Color de borde. */
export const CATEGORY_BORDER: Record<CategoryTone, string> = {
  blue: 'border-(--deva-chart-1)',
  orange: 'border-(--deva-chart-2)',
  teal: 'border-(--deva-chart-3)',
  amber: 'border-(--deva-chart-4)',
  violet: 'border-(--deva-chart-5)',
  pink: 'border-(--deva-chart-6)',
};

/** Relleno pleno: puntos y marcas, sin texto encima. */
export const CATEGORY_SOLID: Record<CategoryTone, string> = {
  blue: 'bg-(--deva-chart-1)',
  orange: 'bg-(--deva-chart-2)',
  teal: 'bg-(--deva-chart-3)',
  amber: 'bg-(--deva-chart-4)',
  violet: 'bg-(--deva-chart-5)',
  pink: 'bg-(--deva-chart-6)',
};
