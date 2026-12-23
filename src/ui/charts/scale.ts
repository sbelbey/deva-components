/** Cuentas de los ejes. No importa React ni recharts. */
import { formatLocaleNumber } from '../primitives/number';

/** Ancho estimado de un texto de 12 px: sirve para reservar lugar sin medir el DOM. */
export const textWidth = (text: string) => text.length * 7;

/** Lugar del eje de los números: las cifras de igual ancho son más anchas que una letra promedio. */
export const axisRoom = (text: string) => text.length * 8 + 8;

const clean = (value: number) => Number(value.toFixed(10));

/** Unas cuatro divisiones de 1, 2, 2,5 o 5 (por diez a la algo) que cubren de `min` a `max`. */
export function niceTicks(min: number, max: number, integers: boolean): number[] {
  const top = max > min ? max : min + 1;
  const raw = (top - min) / 4;
  const power = 10 ** Math.floor(Math.log10(raw));
  let step = [1, 2, 2.5, 5, 10]
    .map((factor) => clean(factor * power))
    .find((candidate) => candidate >= raw && (!integers || candidate < 1 || Number.isInteger(candidate)))!;
  if (integers) step = Math.max(1, step);
  const first = Math.floor(min / step + 1e-9);
  const last = Math.ceil(top / step - 1e-9);
  return Array.from({ length: last - first + 1 }, (_, i) => clean((first + i) * step));
}

/** Qué etiquetas escribir cuando entran `fit`: parejas, y siempre la primera y la última. */
export function tickIndexes(count: number, fit: number): number[] {
  if (count <= fit || count < 3) return Array.from({ length: count }, (_, i) => i);
  const step = Math.ceil((count - 1) / (Math.max(fit, 2) - 1));
  const indexes = [0];
  for (let i = step; i < count - 1; i += step) indexes.push(i);
  const last = indexes[indexes.length - 1];
  if (last > 0 && count - 1 - last < step) indexes.pop();
  indexes.push(count - 1);
  return indexes;
}

/** Número corto para el eje: entero hasta 9.999, después «mil» y «M». */
export function compactNumber(value: number): string {
  const size = Math.abs(value);
  if (size >= 1_000_000) return `${formatLocaleNumber(value / 1_000_000, { decimals: 1 })} M`;
  if (size >= 10_000) return `${formatLocaleNumber(value / 1000, { decimals: 1 })} mil`;
  return formatLocaleNumber(value, { decimals: 2 });
}
