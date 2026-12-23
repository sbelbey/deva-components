/** Une clases ignorando los valores vacíos. `className` va al final, pero para layout (margen, ancho), no para pisar estilos. */
export function cx(...parts: Array<string | false | null | undefined>): string {
  return parts.filter(Boolean).join(' ');
}

/** Si `className` ya trae esa utilidad (`w`, `size`…), el componente no suma la suya: se pisarían. */
export function sets(className: string | undefined, utility: 'w' | 'max-w' | 'size' | 'mb') {
  return new RegExp(`(^|\\s)${utility}-`).test(className ?? '');
}
