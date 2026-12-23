/** Cuentas de los ejes: marcas redondas y qué etiquetas entran. */
import { describe, expect, it } from 'vitest';
import { compactNumber, niceTicks, tickIndexes } from '../src/ui/charts/scale';

describe('niceTicks', () => {
  it.each([
    [0, 1500, true, [0, 500, 1000, 1500]],
    [0, 130, true, [0, 50, 100, 150]],
    [0, 7, true, [0, 2, 4, 6, 8]],
    [0, 0, true, [0, 1]],
    [0, 1, true, [0, 1]],
    [0, 3, true, [0, 1, 2, 3]],
    [0, 1, false, [0, 0.25, 0.5, 0.75, 1]],
    [0, 0.3, false, [0, 0.1, 0.2, 0.3]],
    [-50, 50, true, [-50, -25, 0, 25, 50]],
    [0, 9000, true, [0, 2500, 5000, 7500, 10000]],
    [0, 100, true, [0, 25, 50, 75, 100]],
    // Con enteros no hay pasos de 2,5.
    [0, 9, true, [0, 5, 10]],
    // El error de coma flotante no agrega una marca de más (0,07 / 0,01 da 7,000000000000001).
    [0.04, 0.07, false, [0.04, 0.05, 0.06, 0.07]],
  ])('de %s a %s', (min, max, integers, expected) => {
    expect(niceTicks(min, max, integers)).toEqual(expected);
  });
});

describe('tickIndexes', () => {
  it('si entran todas, todas', () => {
    expect(tickIndexes(5, 5)).toEqual([0, 1, 2, 3, 4]);
    expect(tickIndexes(1, 1)).toEqual([0]);
    expect(tickIndexes(0, 3)).toEqual([]);
  });

  it('si no, saltea parejo y siempre deja la primera y la última', () => {
    expect(tickIndexes(12, 4)).toEqual([0, 4, 11]);
    expect(tickIndexes(13, 4)).toEqual([0, 4, 8, 12]);
    expect(tickIndexes(24, 5)).toEqual([0, 6, 12, 23]);
  });

  it('con lugar para una o dos, la primera y la última', () => {
    expect(tickIndexes(10, 2)).toEqual([0, 9]);
    expect(tickIndexes(10, 1)).toEqual([0, 9]);
    expect(tickIndexes(11, 2)).toEqual([0, 10]);
  });
});

describe('compactNumber', () => {
  it.each([
    [0, '0'],
    [9999, '9.999'],
    [10000, '10 mil'],
    [12500, '12,5 mil'],
    [1_500_000, '1,5 M'],
    [-20000, '-20 mil'],
    [0.25, '0,25'],
  ])('%s se escribe %s', (value, text) => expect(compactNumber(value)).toBe(text));
});
