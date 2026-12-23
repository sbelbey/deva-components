import { useLayoutEffect, useRef, useState, type FocusEvent, type KeyboardEvent } from 'react';

const FOCUSABLE = 'button:not(:disabled),a[href],input:not(:disabled),select,textarea,[tabindex="0"]';

/**
 * El foco entre las filas: una sola parada de Tab (la última usada), flechas, Inicio y Fin, y que no se pierda cuando
 * la fila enfocada se mueve o desaparece.
 */
export function useRowFocus(keys: readonly string[], fallback: string | undefined) {
  const bodyRef = useRef<HTMLTableSectionElement>(null);
  const [lastUsed, setLastUsed] = useState<string>();
  const focused = useRef<{ key: string; index: number } | null>(null);

  const tabKey = lastUsed !== undefined && keys.includes(lastUsed) ? lastUsed : (fallback ?? keys[0]);
  const rowElements = () =>
    Array.from(bodyRef.current?.querySelectorAll<HTMLElement>(':scope > tr[data-row-key]') ?? []);

  useLayoutEffect(() => {
    const last = focused.current;
    if (!last) return;
    const rows = rowElements();
    const index = rows.findIndex((row) => row.getAttribute('data-row-key') === last.key);
    if (index >= 0) last.index = index;
    // Si la persona ya puso el foco en otro lado, no se lo toca.
    if (document.activeElement && document.activeElement !== document.body) return;
    // Si la fila sigue, es ella misma (se fue el control que tenía el foco); si no, la que quedó en su lugar. De
    // devolverle el foco a lo que sólo se mudó ya se ocupa React.
    const neighbor = rows[Math.min(last.index, rows.length - 1)];
    if (!neighbor) return;
    (neighbor.hasAttribute('tabindex') ? neighbor : neighbor.querySelector<HTMLElement>(FOCUSABLE))?.focus();
  });

  return {
    bodyRef,
    tabKey,
    trackFocus: (key: string) => ({
      onFocus: (event: FocusEvent<HTMLTableRowElement>) => {
        // Lo que cuelga del body (un menú) también avisa acá: no cuenta.
        if (!event.currentTarget.contains(event.target)) return;
        focused.current = { key, index: keys.indexOf(key) };
        setLastUsed(key);
      },
      // Al sacar o mover la fila React no avisa: ahí queda anotada y el efecto de arriba la recupera.
      onBlur: () => {
        focused.current = null;
      },
    }),
    /** Devuelve si la tecla era para moverse entre filas. */
    move(event: KeyboardEvent<HTMLTableRowElement>, key: string) {
      const index = keys.indexOf(key);
      const target = {
        ArrowUp: index - 1,
        ArrowDown: index + 1,
        Home: 0,
        End: keys.length - 1,
      }[event.key];
      if (target === undefined) return false;
      event.preventDefault();
      rowElements()[target]?.focus();
      return true;
    },
  };
}
