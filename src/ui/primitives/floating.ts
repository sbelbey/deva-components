export type FloatingSide = 'top' | 'bottom' | 'left' | 'right';
export type FloatingAlign = 'start' | 'center' | 'end';

interface Box {
  top: number;
  left: number;
  width: number;
  height: number;
}
interface Size {
  width: number;
  height: number;
}

export interface PlaceFloatingOptions {
  side: FloatingSide;
  align?: FloatingAlign;
  /** Separación con el ancla. */
  offset?: number;
  /** Margen mínimo con los bordes de la ventana. */
  padding?: number;
}

const OPPOSITE = { top: 'bottom', bottom: 'top', left: 'right', right: 'left' } as const;
const ALIGN = { start: 0, center: 0.5, end: 1 } as const;

/**
 * Dónde poner (con `position: fixed`) algo que flota junto a un ancla: el lado pedido si entra; si no, el opuesto si
 * entra; si no entra en ninguno, el que tenga más lugar. En el otro eje alinea y corrige para no salirse.
 */
export function placeFloating(
  anchor: Box,
  size: Size,
  view: Size,
  { side, align = 'center', offset = 0, padding = 8 }: PlaceFloatingOptions,
): { top: number; left: number; side: FloatingSide } {
  const room = {
    top: anchor.top - padding,
    bottom: view.height - padding - anchor.top - anchor.height,
    left: anchor.left - padding,
    right: view.width - padding - anchor.left - anchor.width,
  };
  const vertical = side === 'top' || side === 'bottom';
  const need = (vertical ? size.height : size.width) + offset;
  const chosen = room[side] >= need || room[side] >= room[OPPOSITE[side]] ? side : OPPOSITE[side];

  const clamp = (value: number, max: number) => Math.max(padding, Math.min(value, max));
  if (vertical) {
    return {
      top: chosen === 'top' ? anchor.top - offset - size.height : anchor.top + anchor.height + offset,
      left: clamp(anchor.left + (anchor.width - size.width) * ALIGN[align], view.width - padding - size.width),
      side: chosen,
    };
  }
  return {
    top: clamp(anchor.top + (anchor.height - size.height) * ALIGN[align], view.height - padding - size.height),
    left: chosen === 'left' ? anchor.left - offset - size.width : anchor.left + anchor.width + offset,
    side: chosen,
  };
}
