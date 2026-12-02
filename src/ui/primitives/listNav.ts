import { useCallback, useEffect, useRef } from 'react';

/**
 * Navegación de listas compartida por `Select` y `Menu`. Los índices son posiciones en la lista y `disabled[i]` dice
 * si la opción i no se puede elegir. `-1` quiere decir «ninguna».
 */

/** Siguiente opción habilitada en la dirección `step`. Desde `-1` entra por el primero (baja) o por el último (sube). */
export function nextEnabled(disabled: boolean[], from: number, step: 1 | -1, wrap = true): number {
  const count = disabled.length;
  if (count === 0) return -1;
  let index = from === -1 ? (step === 1 ? -1 : count) : from;
  for (let tried = 0; tried < count; tried += 1) {
    index += step;
    if (index < 0 || index >= count) {
      if (!wrap) return -1;
      index = (index + count) % count;
    }
    if (!disabled[index]) return index;
  }
  // Dio toda la vuelta: sólo queda la de partida, si se puede elegir.
  return from >= 0 && !disabled[from] ? from : -1;
}

export const firstEnabled = (disabled: boolean[]): number => disabled.findIndex((isDisabled) => !isDisabled);

export function lastEnabled(disabled: boolean[]): number {
  for (let index = disabled.length - 1; index >= 0; index -= 1) if (!disabled[index]) return index;
  return -1;
}

/** RePág / AvPág: salta de a `step` y se frena en los extremos; si cae en una deshabilitada sigue en esa dirección. */
export function moveBy(disabled: boolean[], from: number, step: number): number {
  const count = disabled.length;
  if (count === 0) return -1;
  if (from === -1) return step > 0 ? firstEnabled(disabled) : lastEnabled(disabled);
  const target = Math.min(count - 1, Math.max(0, from + step));
  const direction = step > 0 ? 1 : -1;
  for (let index = target; index >= 0 && index < count; index += direction) if (!disabled[index]) return index;
  for (let index = target; index >= 0 && index < count; index -= direction) if (!disabled[index]) return index;
  return -1;
}

const fold = (text: string) => text.normalize('NFD').replace(/\p{M}/gu, '').toLowerCase();

/**
 * Escribir para buscar: una letra (o la misma repetida) recorre las opciones que empiezan con ella a partir de la
 * siguiente; varias letras distintas buscan el prefijo completo empezando por la opción actual.
 */
export function matchTypeahead(labels: string[], disabled: boolean[], from: number, query: string): number {
  const text = fold(query);
  const count = labels.length;
  if (text === '' || count === 0) return -1;
  const repeated = text.length > 0 && text.split('').every((letter) => letter === text[0]);
  const needle = repeated ? text[0] : text;
  const start = repeated ? from + 1 : Math.max(from, 0);
  for (let step = 0; step < count; step += 1) {
    const index = (((start + step) % count) + count) % count;
    if (!disabled[index] && fold(labels[index]).startsWith(needle)) return index;
  }
  return -1;
}

/**
 * Lo que se va escribiendo para buscar. Pasado `timeout` ms sin teclear se empieza de nuevo. `type(letra)` devuelve
 * el texto acumulado.
 */
export function useTypeahead(timeout = 500) {
  const buffer = useRef('');
  const timer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  useEffect(() => () => clearTimeout(timer.current), []);
  const type = useCallback(
    (letter: string) => {
      buffer.current += letter;
      clearTimeout(timer.current);
      timer.current = setTimeout(() => {
        buffer.current = '';
      }, timeout);
      return buffer.current;
    },
    [timeout],
  );
  const active = useCallback(() => buffer.current !== '', []);
  return { type, active };
}

/** ¿Es una tecla de texto (una letra, un número, un espacio) sin Ctrl, Alt ni Meta? */
export const isTypeaheadKey = (event: { key: string; ctrlKey: boolean; metaKey: boolean; altKey: boolean }) =>
  event.key.length === 1 && !event.ctrlKey && !event.metaKey && !event.altKey;
