import { describe, expect, it } from 'vitest';
import { placeFloating } from '../src/ui/primitives/floating';

const view = { width: 1000, height: 800 };
const size = { width: 100, height: 40 };
const anchor = { top: 300, left: 400, width: 60, height: 20 };

describe('placeFloating', () => {
  it.each([
    ['bottom', { top: 320, left: 380 }],
    ['top', { top: 260, left: 380 }],
    ['left', { top: 290, left: 300 }],
    ['right', { top: 290, left: 460 }],
  ] as const)('pegado al lado %s y centrado', (side, at) => {
    expect(placeFloating(anchor, size, view, { side })).toEqual({ ...at, side });
  });

  it.each([
    ['bottom', { top: 326, left: 380 }],
    ['top', { top: 254, left: 380 }],
    ['left', { top: 290, left: 294 }],
    ['right', { top: 290, left: 466 }],
  ] as const)('offset separa del ancla (%s)', (side, at) => {
    expect(placeFloating(anchor, size, view, { side, offset: 6 })).toEqual({ ...at, side });
  });

  it('align start y end alinean con los bordes del ancla', () => {
    expect(placeFloating(anchor, size, view, { side: 'bottom', align: 'start' }).left).toBe(400);
    expect(placeFloating(anchor, size, view, { side: 'bottom', align: 'end' }).left).toBe(360);
    expect(placeFloating(anchor, size, view, { side: 'right', align: 'start' }).top).toBe(300);
    expect(placeFloating(anchor, size, view, { side: 'right', align: 'end' }).top).toBe(280);
  });

  // Justo en el límite entra; un píxel más, se da vuelta.
  it.each([
    ['bottom', 'top', { ...anchor, top: 732 }, { ...anchor, top: 733 }],
    ['top', 'bottom', { ...anchor, top: 48 }, { ...anchor, top: 47 }],
    ['right', 'left', { ...anchor, left: 832 }, { ...anchor, left: 833 }],
    ['left', 'right', { ...anchor, left: 108 }, { ...anchor, left: 107 }],
  ] as const)('si no entra en %s pasa a %s, respetando el margen de 8', (side, opposite, fits, over) => {
    expect(placeFloating(fits, size, view, { side }).side).toBe(side);
    expect(placeFloating(over, size, view, { side }).side).toBe(opposite);
  });

  it('el offset cuenta para saber si entra', () => {
    expect(placeFloating({ ...anchor, top: 732 }, size, view, { side: 'bottom', offset: 6 }).side).toBe('top');
  });

  it('si no entra en ninguno usa el que tenga más lugar', () => {
    const tall = { width: 100, height: 500 };
    expect(placeFloating(anchor, tall, view, { side: 'top' }).side).toBe('bottom');
    expect(placeFloating({ ...anchor, top: 450 }, tall, view, { side: 'bottom' }).side).toBe('top');
  });

  it('con el mismo lugar de los dos lados se queda en el pedido', () => {
    const middle = { ...anchor, top: 390 };
    const tall = { width: 100, height: 500 };
    expect(placeFloating(middle, tall, view, { side: 'top' }).side).toBe('top');
    expect(placeFloating(middle, tall, view, { side: 'bottom' }).side).toBe('bottom');
  });

  it('en el otro eje no se sale de la ventana', () => {
    expect(placeFloating({ ...anchor, left: 0 }, size, view, { side: 'bottom' }).left).toBe(8);
    expect(placeFloating({ ...anchor, left: 970 }, size, view, { side: 'bottom' }).left).toBe(892);
    expect(placeFloating({ ...anchor, top: 0 }, size, view, { side: 'right' }).top).toBe(8);
    expect(placeFloating({ ...anchor, top: 790 }, size, view, { side: 'right' }).top).toBe(752);
  });

  it('padding propio, y si es más grande que la ventana arranca en el margen', () => {
    expect(placeFloating({ ...anchor, left: 0 }, size, view, { side: 'bottom', padding: 20 }).left).toBe(20);
    expect(placeFloating(anchor, { width: 1200, height: 40 }, view, { side: 'bottom' }).left).toBe(8);
  });
});
