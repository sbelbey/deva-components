import { useEffect, useRef } from 'react';

export interface LoopOptions {
  duration: number;
  delay?: number;
  easing?: string;
}

/**
 * Animación que se repite sin fin, con Web Animations: la librería no trae hoja de estilos para definir `@keyframes`.
 * No hace nada si no existe `element.animate` (jsdom) o si la persona pidió menos movimiento.
 */
export function useLoopAnimation(
  ref: { current: Element | null },
  keyframes: Keyframe[],
  { duration, delay = 0, easing = 'linear' }: LoopOptions,
) {
  const running = useRef<{ node: Element | null; key: string; animation?: Animation }>({ node: null, key: '' });

  // Sin dependencias: el elemento puede aparecer o irse después. Sólo reinicia si cambió él o algún dato.
  useEffect(() => {
    const node = ref.current;
    const key = JSON.stringify([keyframes, duration, delay, easing]);
    if (running.current.node === node && running.current.key === key) return;
    running.current.animation?.cancel();
    const still = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    const animation =
      still || !node?.animate ? undefined : node.animate(keyframes, { duration, delay, easing, iterations: Infinity });
    running.current = { node, key, animation };
  });

  useEffect(
    () => () => {
      running.current.animation?.cancel();
      running.current = { node: null, key: '' };
    },
    [],
  );
}
