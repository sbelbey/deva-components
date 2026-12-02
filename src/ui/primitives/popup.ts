import { useEffect, useRef, type CSSProperties } from 'react';

/**
 * Posición fija de una lista desplegable respecto de su botón: abajo si hay lugar (o más lugar que arriba), si no
 * arriba; alineada al inicio o al final del botón. Sin medida todavía queda oculta.
 */
export function popupStyle(
  rect: DOMRect | null,
  { align = 'start', minWidth }: { align?: 'start' | 'end'; minWidth?: number | string } = {},
): CSSProperties {
  if (!rect) return { position: 'fixed', visibility: 'hidden' };
  const below = window.innerHeight - rect.bottom;
  const above = rect.top;
  const placeBelow = below >= 200 || below >= above;
  return {
    position: 'fixed',
    minWidth,
    maxWidth: '90vw',
    maxHeight: Math.max(120, Math.min(window.innerHeight * 0.4, (placeBelow ? below : above) - 12)),
    ...(align === 'end' ? { right: window.innerWidth - rect.right } : { left: rect.left }),
    ...(placeBelow ? { top: rect.bottom + 4 } : { bottom: window.innerHeight - rect.top + 4 }),
  };
}

/**
 * Llama a `onOutside` cuando se aprieta el mouse fuera de todos los elementos dados (el botón y la lista, que
 * cuelga del body). Sólo escucha mientras `active`.
 */
export function useClickOutside(active: boolean, refs: Array<{ current: HTMLElement | null }>, onOutside: () => void) {
  const latest = useRef({ refs, onOutside });
  latest.current = { refs, onOutside };
  useEffect(() => {
    if (!active) return undefined;
    const handle = (event: MouseEvent) => {
      const target = event.target as Node | null;
      if (latest.current.refs.some((ref) => ref.current?.contains(target))) return;
      latest.current.onOutside();
    };
    document.addEventListener('mousedown', handle);
    return () => document.removeEventListener('mousedown', handle);
  }, [active]);
}
