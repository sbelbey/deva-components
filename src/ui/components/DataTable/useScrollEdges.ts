import { useLayoutEffect, useRef, useState } from 'react';

/** Si queda contenido hacia cada costado, para insinuarlo con una sombra. */
export function useScrollEdges() {
  const ref = useRef<HTMLDivElement>(null);
  const [edges, setEdges] = useState({ left: false, right: false, gutter: 0 });
  const last = useRef(edges);

  const measure = () => {
    const element = ref.current;
    if (!element) return;
    const next = {
      left: element.scrollLeft > 0,
      right: element.scrollLeft + element.clientWidth < element.scrollWidth - 1,
      // La barra de scroll vertical: la sombra va adentro.
      gutter: Math.max(element.offsetWidth - element.clientWidth, 0),
    };
    const previous = last.current;
    if (next.left === previous.left && next.right === previous.right && next.gutter === previous.gutter) return;
    last.current = next;
    setEdges(next);
  };

  useLayoutEffect(measure);
  useLayoutEffect(() => {
    if (!ref.current || typeof ResizeObserver === 'undefined') return undefined;
    const observer = new ResizeObserver(measure);
    observer.observe(ref.current);
    return () => observer.disconnect();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return { ref, edges, onScroll: measure };
}
