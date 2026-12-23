import { useEffect, useId, useRef, type KeyboardEvent, type MouseEvent } from 'react';

/** Por qué se pidió cerrar: Escape, clic en el fondo o el botón «Cerrar» de la cabecera. */
export type ModalCloseReason = 'escape' | 'backdrop' | 'close';

const FOCUSABLE =
  'a[href],button:not([disabled]),input:not([disabled]):not([type="hidden"]),select:not([disabled]),textarea:not([disabled]),[tabindex]:not([tabindex="-1"])';

// Modales abiertos (diálogos y paneles laterales), el de arriba es el último: sólo ése responde a Escape.
const stack: string[] = [];

// El scroll de la página se devuelve recién cuando se cierra el último modal.
let scrollLocks = 0;
let previousOverflow = '';
function lockScroll() {
  if (scrollLocks === 0) {
    previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
  }
  scrollLocks += 1;
}
function unlockScroll() {
  scrollLocks -= 1;
  if (scrollLocks === 0) document.body.style.overflow = previousOverflow;
}

export const focusables = (root: HTMLElement) =>
  Array.from(root.querySelectorAll<HTMLElement>(FOCUSABLE)).filter((node) => !node.hasAttribute('hidden'));

/**
 * Comportamiento común de todo lo modal de la familia DEVA (`Dialog`, `Sheet`): foco que entra, no se escapa y
 * vuelve, scroll de la página trabado, Escape y clic en el fondo piden cerrar con el motivo, y con varios apilados
 * responde sólo el de arriba. No dibuja nada: el componente pone `panelRef` en el panel, `onKeyDown` en el panel
 * y `backdropProps` en el fondo. El botón «Cerrar» de la cabecera se marca con `data-dialog-close` para que el foco
 * no arranque en él cuando hay otra cosa.
 */
export function useModalBehavior({
  open,
  dismissible,
  onClose,
}: {
  open: boolean;
  /** `false` mientras guarda o procesa: Escape y el fondo no cierran. */
  dismissible: boolean;
  onClose: (reason: ModalCloseReason) => void;
}) {
  const id = useId();
  const panelRef = useRef<HTMLDivElement | null>(null);
  const downOnBackdrop = useRef(false);

  useEffect(() => {
    if (!open) return undefined;
    const previous = document.activeElement as HTMLElement | null;
    stack.push(id);
    lockScroll();

    const panel = panelRef.current;
    if (panel && !panel.contains(document.activeElement)) {
      const all = focusables(panel);
      const target = all.find((node) => node.dataset.dialogClose === undefined) ?? all[0] ?? panel;
      target.focus();
    }

    return () => {
      stack.splice(stack.indexOf(id), 1);
      unlockScroll();
      // Si ya no existe, enfocarlo no hace nada.
      previous?.focus();
    };
  }, [open, id]);

  const onKeyDown = (event: KeyboardEvent<HTMLElement>) => {
    if (event.key === 'Escape') {
      if (stack[stack.length - 1] !== id) return;
      event.stopPropagation();
      if (!dismissible) return;
      event.preventDefault();
      onClose('escape');
    }
    if (event.key !== 'Tab') return;
    const all = focusables(panelRef.current as HTMLElement);
    if (all.length === 0) {
      event.preventDefault();
      return;
    }
    const first = all[0];
    const last = all[all.length - 1];
    const active = document.activeElement;
    if (event.shiftKey && (active === first || active === panelRef.current)) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && active === last) {
      event.preventDefault();
      first.focus();
    }
  };

  const backdropProps = {
    onMouseDown: (event: MouseEvent<HTMLElement>) => {
      downOnBackdrop.current = event.target === event.currentTarget;
    },
    onClick: (event: MouseEvent<HTMLElement>) => {
      // Seleccionar texto adentro y soltar en el fondo no es cerrar. El segundo clic de un doble clic tampoco: el
      // primero fue el que abrió.
      const onBackdrop = event.target === event.currentTarget && downOnBackdrop.current;
      if (onBackdrop && event.detail <= 1 && dismissible) onClose('backdrop');
      downOnBackdrop.current = false;
    },
  };

  return { id, panelRef, onKeyDown, backdropProps };
}
