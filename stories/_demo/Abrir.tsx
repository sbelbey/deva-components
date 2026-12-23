import { useEffect, useRef, type ReactNode } from 'react';

/** Muestra una historia «ya abierta»: aprieta (o hace clic derecho en) el primer elemento que coincida. */
export function Abrir({
  selector = '[aria-haspopup="menu"]',
  contextual = false,
  children,
}: {
  selector?: string;
  contextual?: boolean;
  children: ReactNode;
}) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const timer = setTimeout(() => {
      const target = ref.current?.querySelector<HTMLElement>(selector);
      if (!target) return;
      if (!contextual) return target.click();
      const { right, bottom } = target.getBoundingClientRect();
      target.dispatchEvent(new MouseEvent('contextmenu', { bubbles: true, clientX: right, clientY: bottom }));
    }, 100);
    return () => clearTimeout(timer);
  }, [selector, contextual]);
  return <div ref={ref}>{children}</div>;
}
