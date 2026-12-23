import { useLayoutEffect, useRef } from 'react';
import { Button, type ButtonProps } from '../primitives/Button';
import { focusables } from '../primitives/useModalBehavior';

/** «Limpiar filtros» de `FilterBar` y `FilterToolbar`: avisa si se va de la pantalla teniendo el foco. */
export function ClearFiltersButton({ onFocusLost, ...props }: ButtonProps & { onFocusLost: () => void }) {
  const ref = useRef<HTMLButtonElement>(null);
  const lost = useRef(onFocusLost);
  useLayoutEffect(() => {
    const button = ref.current;
    // En la limpieza de diseño el botón todavía está en la página.
    return () => {
      if (document.activeElement === button) lost.current();
    };
  }, []);
  return <Button ref={ref} variant="quiet" size="sm" {...props} />;
}

/**
 * Para que el foco no caiga en `body` cuando «Limpiar» desaparece. `rescue` corre con la pantalla ya dibujada, y sólo
 * si la app no llevó el foco a otro lado. Devuelve lo que hay que pasarle al botón en `onFocusLost`.
 */
export function useRescueFocus(rescue: () => void) {
  const lost = useRef(false);
  useLayoutEffect(() => {
    if (!lost.current) return;
    lost.current = false;
    const active = document.activeElement;
    if (!active || active === document.body) rescue();
  });
  return () => {
    lost.current = true;
  };
}

/** El primer campo al que se llega con Tab, sin contar los botones propios de la barra. */
export const firstField = (root: HTMLElement | null) =>
  root
    ? focusables(root).find(
        (node) => node.tabIndex >= 0 && !node.matches(':disabled') && !node.closest('[data-filter-slot]'),
      )
    : undefined;
