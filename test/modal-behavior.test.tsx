/**
 * Núcleo común de Dialog y Sheet (`useModalBehavior`): pila de modales, Escape, clic en el fondo, trampa y
 * devolución del foco y scroll trabado. Se prueba con un panel mínimo, sin depender de ningún diseño.
 */
import '@testing-library/jest-dom/vitest';
import { useState } from 'react';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import { useModalBehavior, type ModalCloseReason } from '../src/ui/primitives/useModalBehavior';

afterEach(cleanup);

function Modal({
  open = true,
  dismissible = true,
  onClose = vi.fn(),
  name = 'modal',
  children,
}: {
  open?: boolean;
  dismissible?: boolean;
  onClose?: (reason: ModalCloseReason) => void;
  name?: string;
  children?: React.ReactNode;
}) {
  const modal = useModalBehavior({ open, dismissible, onClose });
  if (!open) return null;
  return (
    <div data-testid={`${name}-backdrop`} {...modal.backdropProps}>
      <div ref={modal.panelRef} role="dialog" aria-label={name} tabIndex={-1} onKeyDown={modal.onKeyDown}>
        <span data-testid={`${name}-id`}>{modal.id}</span>
        {children}
      </div>
    </div>
  );
}

describe('useModalBehavior: Escape', () => {
  it('Escape pide cerrar con el motivo «escape» y no sube al resto', () => {
    const onClose = vi.fn();
    const outer = vi.fn();
    render(
      <div onKeyDown={outer}>
        <Modal onClose={onClose}>
          <button type="button">uno</button>
        </Modal>
      </div>,
    );
    fireEvent.keyDown(screen.getByRole('button', { name: 'uno' }), { key: 'Escape' });
    expect(onClose).toHaveBeenCalledTimes(1);
    expect(onClose).toHaveBeenCalledWith('escape');
    expect(outer).not.toHaveBeenCalled();
  });

  it('Escape se cancela (preventDefault) cuando cierra', () => {
    render(
      <Modal>
        <button type="button">uno</button>
      </Modal>,
    );
    expect(fireEvent.keyDown(screen.getByRole('button', { name: 'uno' }), { key: 'Escape' })).toBe(false);
  });

  it('sin dismissible no cierra, pero igual no sube al resto', () => {
    const onClose = vi.fn();
    const outer = vi.fn();
    render(
      <div onKeyDown={outer}>
        <Modal onClose={onClose} dismissible={false}>
          <button type="button">uno</button>
        </Modal>
      </div>,
    );
    expect(fireEvent.keyDown(screen.getByRole('button', { name: 'uno' }), { key: 'Escape' })).toBe(true);
    expect(onClose).not.toHaveBeenCalled();
    expect(outer).not.toHaveBeenCalled();
  });

  it('otras teclas no cierran', () => {
    const onClose = vi.fn();
    render(
      <Modal onClose={onClose}>
        <button type="button">uno</button>
      </Modal>,
    );
    fireEvent.keyDown(screen.getByRole('button', { name: 'uno' }), { key: 'Enter' });
    fireEvent.keyDown(screen.getByRole('button', { name: 'uno' }), { key: 'a' });
    expect(onClose).not.toHaveBeenCalled();
  });

  it('con dos apilados responde sólo el de arriba, y al cerrar el de arriba vuelve a responder el de abajo', () => {
    const closeBottom = vi.fn();
    const closeTop = vi.fn();
    const { rerender } = render(
      <>
        <Modal name="abajo" onClose={closeBottom}>
          <button type="button">a</button>
        </Modal>
        <Modal name="arriba" onClose={closeTop}>
          <button type="button">b</button>
        </Modal>
      </>,
    );
    fireEvent.keyDown(screen.getByRole('button', { name: 'a' }), { key: 'Escape' });
    expect(closeBottom).not.toHaveBeenCalled();
    fireEvent.keyDown(screen.getByRole('button', { name: 'b' }), { key: 'Escape' });
    expect(closeTop).toHaveBeenCalledTimes(1);

    rerender(
      <>
        <Modal name="abajo" onClose={closeBottom}>
          <button type="button">a</button>
        </Modal>
        <Modal name="arriba" open={false} onClose={closeTop}>
          <button type="button">b</button>
        </Modal>
      </>,
    );
    fireEvent.keyDown(screen.getByRole('button', { name: 'a' }), { key: 'Escape' });
    expect(closeBottom).toHaveBeenCalledWith('escape');
  });

  it('el de arriba lo es por orden de apertura, no de montaje', () => {
    const closeFirst = vi.fn();
    const closeSecond = vi.fn();
    const { rerender } = render(
      <>
        <Modal name="primero" open={false} onClose={closeFirst}>
          <button type="button">a</button>
        </Modal>
        <Modal name="segundo" onClose={closeSecond}>
          <button type="button">b</button>
        </Modal>
      </>,
    );
    rerender(
      <>
        <Modal name="primero" open onClose={closeFirst}>
          <button type="button">a</button>
        </Modal>
        <Modal name="segundo" onClose={closeSecond}>
          <button type="button">b</button>
        </Modal>
      </>,
    );
    fireEvent.keyDown(screen.getByRole('button', { name: 'b' }), { key: 'Escape' });
    expect(closeSecond).not.toHaveBeenCalled();
    fireEvent.keyDown(screen.getByRole('button', { name: 'a' }), { key: 'Escape' });
    expect(closeFirst).toHaveBeenCalledTimes(1);
  });
});

describe('useModalBehavior: clic en el fondo', () => {
  it('apretar y soltar en el fondo pide cerrar con «backdrop»; adentro no', () => {
    const onClose = vi.fn();
    render(
      <Modal onClose={onClose}>
        <p>adentro</p>
      </Modal>,
    );
    fireEvent.mouseDown(screen.getByText('adentro'));
    fireEvent.click(screen.getByText('adentro'));
    expect(onClose).not.toHaveBeenCalled();
    const backdrop = screen.getByTestId('modal-backdrop');
    fireEvent.mouseDown(backdrop);
    fireEvent.click(backdrop);
    expect(onClose).toHaveBeenCalledTimes(1);
    expect(onClose).toHaveBeenCalledWith('backdrop');
  });

  it('un clic sin haber apretado antes en el fondo (arrastre desde adentro) no cierra', () => {
    const onClose = vi.fn();
    render(
      <Modal onClose={onClose}>
        <p>texto</p>
      </Modal>,
    );
    fireEvent.mouseDown(screen.getByText('texto'));
    fireEvent.click(screen.getByTestId('modal-backdrop'));
    expect(onClose).not.toHaveBeenCalled();
  });

  it('el apretado en el fondo vale una sola vez: el segundo clic suelto no cierra', () => {
    const onClose = vi.fn();
    render(<Modal onClose={onClose} />);
    const backdrop = screen.getByTestId('modal-backdrop');
    fireEvent.mouseDown(backdrop);
    fireEvent.click(backdrop);
    fireEvent.click(backdrop);
    expect(onClose).toHaveBeenCalledTimes(1);
  });

  it('apretar en el fondo y soltar sobre algo de adentro no cierra', () => {
    const onClose = vi.fn();
    render(
      <Modal onClose={onClose}>
        <p>adentro</p>
      </Modal>,
    );
    fireEvent.mouseDown(screen.getByTestId('modal-backdrop'));
    fireEvent.click(screen.getByText('adentro'));
    expect(onClose).not.toHaveBeenCalled();
  });

  it('sin dismissible el fondo no cierra', () => {
    const onClose = vi.fn();
    render(<Modal onClose={onClose} dismissible={false} />);
    const backdrop = screen.getByTestId('modal-backdrop');
    fireEvent.mouseDown(backdrop);
    fireEvent.click(backdrop);
    expect(onClose).not.toHaveBeenCalled();
  });
});

describe('useModalBehavior: foco', () => {
  it('al abrir el foco entra al primer elemento que se puede usar', () => {
    render(
      <Modal>
        <input aria-label="nombre" />
        <button type="button">ok</button>
      </Modal>,
    );
    expect(document.activeElement).toBe(screen.getByLabelText('nombre'));
  });

  it('saltea el botón marcado data-dialog-close si hay otra cosa; si es lo único, va a él', () => {
    const { unmount } = render(
      <Modal>
        <button type="button" data-dialog-close>
          cruz
        </button>
        <input aria-label="nombre" />
      </Modal>,
    );
    expect(document.activeElement).toBe(screen.getByLabelText('nombre'));
    unmount();
    render(
      <Modal>
        <button type="button" data-dialog-close>
          cruz
        </button>
      </Modal>,
    );
    expect(document.activeElement).toBe(screen.getByRole('button', { name: 'cruz' }));
  });

  it('no mueve el foco si ya está adentro (autoFocus)', () => {
    render(
      <Modal>
        <input aria-label="uno" />
        <input aria-label="dos" autoFocus />
      </Modal>,
    );
    expect(document.activeElement).toBe(screen.getByLabelText('dos'));
  });

  it('ignora lo deshabilitado, lo oculto, tabindex -1 y los input hidden', () => {
    render(
      <Modal>
        <button type="button" disabled>
          off
        </button>
        <button type="button" hidden>
          oculto
        </button>
        <input type="hidden" />
        <input aria-label="apagado" disabled />
        <span tabIndex={-1}>no</span>
        <a href="#x">enlace</a>
      </Modal>,
    );
    expect(document.activeElement).toBe(screen.getByRole('link', { name: 'enlace' }));
  });

  it('encuentra enlaces, selects, textareas y tabindex 0', () => {
    const { unmount } = render(
      <Modal>
        <select aria-label="s" />
      </Modal>,
    );
    expect(document.activeElement).toBe(screen.getByLabelText('s'));
    unmount();
    const second = render(
      <Modal>
        <textarea aria-label="t" />
      </Modal>,
    );
    expect(document.activeElement).toBe(screen.getByLabelText('t'));
    second.unmount();
    render(
      <Modal>
        <div tabIndex={0} aria-label="d" />
      </Modal>,
    );
    expect(document.activeElement).toBe(screen.getByLabelText('d'));
  });

  it('sin nada que enfocar queda en el propio panel', () => {
    render(<Modal>sólo texto</Modal>);
    expect(document.activeElement).toBe(screen.getByRole('dialog'));
  });

  it('Tab y Mayús+Tab dan la vuelta; en el medio siguen su camino', () => {
    render(
      <Modal>
        <button type="button">a</button>
        <button type="button">b</button>
        <button type="button">c</button>
      </Modal>,
    );
    const [a, b, c] = ['a', 'b', 'c'].map((name) => screen.getByRole('button', { name }));
    c.focus();
    expect(fireEvent.keyDown(c, { key: 'Tab' })).toBe(false);
    expect(document.activeElement).toBe(a);
    expect(fireEvent.keyDown(a, { key: 'Tab', shiftKey: true })).toBe(false);
    expect(document.activeElement).toBe(c);
    b.focus();
    expect(fireEvent.keyDown(b, { key: 'Tab' })).toBe(true);
    expect(fireEvent.keyDown(b, { key: 'Tab', shiftKey: true })).toBe(true);
  });

  it('Tab sobre el primero y Mayús+Tab sobre el último siguen su camino; otras teclas no mueven el foco', () => {
    render(
      <Modal>
        <button type="button">a</button>
        <button type="button">z</button>
      </Modal>,
    );
    const a = screen.getByRole('button', { name: 'a' });
    const z = screen.getByRole('button', { name: 'z' });
    a.focus();
    expect(fireEvent.keyDown(a, { key: 'Tab' })).toBe(true);
    z.focus();
    expect(fireEvent.keyDown(z, { key: 'Tab', shiftKey: true })).toBe(true);
    expect(fireEvent.keyDown(z, { key: 'a' })).toBe(true);
    expect(document.activeElement).toBe(z);
    a.focus();
    expect(fireEvent.keyDown(a, { key: 'a', shiftKey: true })).toBe(true);
    expect(document.activeElement).toBe(a);
  });

  it('Mayús+Tab desde el propio panel salta al último', () => {
    render(
      <Modal>
        <button type="button">a</button>
        <button type="button">z</button>
      </Modal>,
    );
    const panel = screen.getByRole('dialog');
    panel.focus();
    expect(fireEvent.keyDown(panel, { key: 'Tab', shiftKey: true })).toBe(false);
    expect(document.activeElement).toBe(screen.getByRole('button', { name: 'z' }));
  });

  it('Tab sin nada enfocable adentro se frena (el foco no se escapa)', () => {
    render(<Modal>sólo texto</Modal>);
    expect(fireEvent.keyDown(screen.getByRole('dialog'), { key: 'Tab' })).toBe(false);
  });

  it('al cerrar devuelve el foco a lo que lo tenía antes de abrir', () => {
    function Screen() {
      const [open, setOpen] = useState(false);
      return (
        <>
          <button type="button" onClick={() => setOpen(true)}>
            abrir
          </button>
          <Modal open={open} onClose={() => setOpen(false)}>
            <button type="button">dentro</button>
          </Modal>
        </>
      );
    }
    render(<Screen />);
    const opener = screen.getByRole('button', { name: 'abrir' });
    opener.focus();
    fireEvent.click(opener);
    expect(document.activeElement).not.toBe(opener);
    fireEvent.keyDown(document.activeElement as HTMLElement, { key: 'Escape' });
    expect(screen.queryByRole('dialog')).toBeNull();
    expect(document.activeElement).toBe(opener);
  });

  it('si lo que tenía el foco ya no existe, no falla al cerrar', () => {
    function Screen() {
      const [open, setOpen] = useState(false);
      const [showOpener, setShowOpener] = useState(true);
      return (
        <>
          {showOpener && (
            <button type="button" onClick={() => setOpen(true)}>
              abrir
            </button>
          )}
          <button type="button" onClick={() => setShowOpener(false)}>
            quitar
          </button>
          <Modal open={open} onClose={() => setOpen(false)}>
            <button type="button">dentro</button>
          </Modal>
        </>
      );
    }
    render(<Screen />);
    const opener = screen.getByRole('button', { name: 'abrir' });
    opener.focus();
    fireEvent.click(opener);
    fireEvent.click(screen.getByRole('button', { name: 'quitar' }));
    expect(() => fireEvent.keyDown(screen.getByRole('button', { name: 'dentro' }), { key: 'Escape' })).not.toThrow();
    expect(screen.queryByRole('dialog')).toBeNull();
  });
});

describe('useModalBehavior: scroll de la página', () => {
  it('traba mientras hay uno abierto y devuelve lo que había al cerrar', () => {
    document.body.style.overflow = 'auto';
    const { rerender } = render(<Modal />);
    expect(document.body.style.overflow).toBe('hidden');
    rerender(<Modal open={false} />);
    expect(document.body.style.overflow).toBe('auto');
  });

  it('con dos, vuelve recién al cerrar el último', () => {
    document.body.style.overflow = '';
    const { rerender } = render(
      <>
        <Modal name="a" />
        <Modal name="b" />
      </>,
    );
    rerender(
      <>
        <Modal name="a" />
        <Modal name="b" open={false} />
      </>,
    );
    expect(document.body.style.overflow).toBe('hidden');
    rerender(
      <>
        <Modal name="a" open={false} />
        <Modal name="b" open={false} />
      </>,
    );
    expect(document.body.style.overflow).toBe('');
  });

  it('cerrado de entrada no traba nada', () => {
    document.body.style.overflow = 'scroll';
    render(<Modal open={false} />);
    expect(document.body.style.overflow).toBe('scroll');
  });

  it('desmontar abierto también devuelve el scroll', () => {
    document.body.style.overflow = 'auto';
    const { unmount } = render(<Modal />);
    unmount();
    expect(document.body.style.overflow).toBe('auto');
  });
});

describe('useModalBehavior: identidad', () => {
  it('cada modal tiene su id y no cambia entre renders', () => {
    const { rerender } = render(
      <>
        <Modal name="a" />
        <Modal name="b" />
      </>,
    );
    const idA = screen.getByTestId('a-id').textContent;
    const idB = screen.getByTestId('b-id').textContent;
    expect(idA).toBeTruthy();
    expect(idA).not.toBe(idB);
    rerender(
      <>
        <Modal name="a" dismissible={false} />
        <Modal name="b" />
      </>,
    );
    expect(screen.getByTestId('a-id').textContent).toBe(idA);
  });

  it('usa el onClose más nuevo', () => {
    const first = vi.fn();
    const second = vi.fn();
    const { rerender } = render(
      <Modal onClose={first}>
        <button type="button">x</button>
      </Modal>,
    );
    rerender(
      <Modal onClose={second}>
        <button type="button">x</button>
      </Modal>,
    );
    fireEvent.keyDown(screen.getByRole('button', { name: 'x' }), { key: 'Escape' });
    expect(first).not.toHaveBeenCalled();
    expect(second).toHaveBeenCalledTimes(1);
  });
});
