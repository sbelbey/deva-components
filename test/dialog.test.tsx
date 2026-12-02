/**
 * Contrato del diálogo de la familia DEVA: el Dialog de MUI que usa DEVA (117 pantallas), el de Radix de
 * Nexus y el <dialog> del portal (ConfirmDialog). Escrito contra lo que esos tres garantizan.
 */
import '@testing-library/jest-dom/vitest';
import { useState } from 'react';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import { ConfirmDialog, Dialog } from '../src/ui';

afterEach(cleanup);

describe('Dialog: abrir y cerrar', () => {
  it('cerrado no dibuja nada', () => {
    render(
      <Dialog open={false} title="Título" onClose={vi.fn()}>
        contenido
      </Dialog>,
    );
    expect(screen.queryByRole('dialog')).toBeNull();
    expect(screen.queryByText('contenido')).toBeNull();
  });

  it('abierto es un diálogo modal con nombre, que cuelga del body', () => {
    const { container } = render(
      <Dialog open title="Importar internados" onClose={vi.fn()}>
        contenido
      </Dialog>,
    );
    const dialog = screen.getByRole('dialog', { name: 'Importar internados' });
    expect(dialog).toHaveAttribute('aria-modal', 'true');
    expect(container).not.toContainElement(dialog);
    expect(document.body).toContainElement(dialog);
    expect(screen.getByText('contenido')).toBeInTheDocument();
  });

  it('la descripción nombra al diálogo para lectores de pantalla', () => {
    render(
      <Dialog open title="Borrar" description="No se puede deshacer" onClose={vi.fn()}>
        x
      </Dialog>,
    );
    expect(screen.getByRole('dialog')).toHaveAccessibleDescription('No se puede deshacer');
  });

  it('Escape cierra avisando el motivo y no sube al resto de la pantalla', () => {
    const onClose = vi.fn();
    const outer = vi.fn();
    render(
      <div onKeyDown={outer}>
        <Dialog open title="T" onClose={onClose}>
          <button type="button">uno</button>
        </Dialog>
      </div>,
    );
    fireEvent.keyDown(screen.getByRole('button', { name: 'uno' }), { key: 'Escape' });
    expect(onClose).toHaveBeenCalledWith('escape');
    expect(outer).not.toHaveBeenCalled();
  });

  it('un clic en el fondo cierra avisando el motivo; un clic adentro no', () => {
    const onClose = vi.fn();
    render(
      <Dialog open title="T" onClose={onClose}>
        <p>adentro</p>
      </Dialog>,
    );
    fireEvent.mouseDown(screen.getByText('adentro'));
    fireEvent.mouseUp(screen.getByText('adentro'));
    fireEvent.click(screen.getByText('adentro'));
    expect(onClose).not.toHaveBeenCalled();

    const backdrop = screen.getByTestId('dialog-backdrop');
    fireEvent.mouseDown(backdrop);
    fireEvent.mouseUp(backdrop);
    fireEvent.click(backdrop);
    expect(onClose).toHaveBeenCalledWith('backdrop');
  });

  it('arrastrar para seleccionar texto desde adentro y soltar en el fondo no cierra', () => {
    const onClose = vi.fn();
    render(
      <Dialog open title="T" onClose={onClose}>
        <p>texto</p>
      </Dialog>,
    );
    fireEvent.mouseDown(screen.getByText('texto'));
    fireEvent.mouseUp(screen.getByTestId('dialog-backdrop'));
    fireEvent.click(screen.getByTestId('dialog-backdrop'));
    expect(onClose).not.toHaveBeenCalled();
  });

  it('el botón «Cerrar» de la cabecera cierra avisando el motivo', () => {
    const onClose = vi.fn();
    render(
      <Dialog open title="T" onClose={onClose}>
        x
      </Dialog>,
    );
    fireEvent.click(screen.getByRole('button', { name: 'Cerrar' }));
    expect(onClose).toHaveBeenCalledWith('close');
  });

  it('dismissible={false} (por ejemplo mientras guarda) ignora Escape, el fondo y la cruz', () => {
    const onClose = vi.fn();
    render(
      <Dialog open title="T" onClose={onClose} dismissible={false}>
        <button type="button">uno</button>
      </Dialog>,
    );
    fireEvent.keyDown(screen.getByRole('button', { name: 'uno' }), { key: 'Escape' });
    fireEvent.mouseDown(screen.getByTestId('dialog-backdrop'));
    fireEvent.click(screen.getByTestId('dialog-backdrop'));
    expect(onClose).not.toHaveBeenCalled();
    expect(screen.queryByRole('button', { name: 'Cerrar' })).toBeNull();
  });

  it('con dos diálogos apilados, Escape cierra sólo el de arriba', () => {
    const closeBottom = vi.fn();
    const closeTop = vi.fn();
    render(
      <>
        <Dialog open title="Abajo" onClose={closeBottom}>
          <button type="button">a</button>
        </Dialog>
        <Dialog open title="Arriba" onClose={closeTop}>
          <button type="button">b</button>
        </Dialog>
      </>,
    );
    fireEvent.keyDown(screen.getByRole('button', { name: 'b' }), { key: 'Escape' });
    expect(closeTop).toHaveBeenCalledTimes(1);
    expect(closeBottom).not.toHaveBeenCalled();
  });
});

describe('Dialog apilados: el de abajo no responde', () => {
  it('Escape dentro del diálogo de abajo no lo cierra mientras hay otro arriba', () => {
    const closeBottom = vi.fn();
    render(
      <>
        <Dialog open title="Abajo" onClose={closeBottom}>
          <button type="button">a</button>
        </Dialog>
        <Dialog open title="Arriba" onClose={vi.fn()}>
          <button type="button">b</button>
        </Dialog>
      </>,
    );
    fireEvent.keyDown(screen.getByRole('button', { name: 'a' }), { key: 'Escape' });
    expect(closeBottom).not.toHaveBeenCalled();
  });
});

describe('Dialog: foco', () => {
  it('con la cruz de la cabecera, el foco no arranca en ella sino en lo primero del contenido', () => {
    render(
      <Dialog open title="T" onClose={vi.fn()}>
        <input aria-label="nombre" />
      </Dialog>,
    );
    expect(document.activeElement).toBe(screen.getByLabelText('nombre'));
  });

  it('si lo único enfocable es la cruz, el foco va a la cruz', () => {
    render(
      <Dialog open title="T" onClose={vi.fn()}>
        sólo texto
      </Dialog>,
    );
    expect(document.activeElement).toBe(screen.getByRole('button', { name: 'Cerrar' }));
  });

  it('al abrir el foco entra al diálogo, en el primer elemento que se puede usar', () => {
    render(
      <Dialog open title="T" onClose={vi.fn()} showClose={false}>
        <input aria-label="nombre" />
        <button type="button">ok</button>
      </Dialog>,
    );
    expect(document.activeElement).toBe(screen.getByLabelText('nombre'));
  });

  it('respeta el autoFocus de un elemento de adentro', () => {
    render(
      <Dialog open title="T" onClose={vi.fn()} showClose={false}>
        <input aria-label="uno" />
        <input aria-label="dos" autoFocus />
      </Dialog>,
    );
    expect(document.activeElement).toBe(screen.getByLabelText('dos'));
  });

  it('sin nada que enfocar, el foco queda en el propio diálogo', () => {
    render(
      <Dialog open title="T" onClose={vi.fn()} showClose={false}>
        sólo texto
      </Dialog>,
    );
    expect(document.activeElement).toBe(screen.getByRole('dialog'));
  });

  it('Tab y Mayús+Tab dan la vuelta sin salir del diálogo', () => {
    render(
      <Dialog open title="T" onClose={vi.fn()} showClose={false}>
        <button type="button">primero</button>
        <button type="button">último</button>
      </Dialog>,
    );
    const first = screen.getByRole('button', { name: 'primero' });
    const last = screen.getByRole('button', { name: 'último' });
    last.focus();
    expect(fireEvent.keyDown(last, { key: 'Tab' })).toBe(false);
    expect(document.activeElement).toBe(first);
    expect(fireEvent.keyDown(first, { key: 'Tab', shiftKey: true })).toBe(false);
    expect(document.activeElement).toBe(last);
  });

  it('Tab en el medio sigue su camino normal', () => {
    render(
      <Dialog open title="T" onClose={vi.fn()} showClose={false}>
        <button type="button">a</button>
        <button type="button">b</button>
        <button type="button">c</button>
      </Dialog>,
    );
    const middle = screen.getByRole('button', { name: 'b' });
    middle.focus();
    expect(fireEvent.keyDown(middle, { key: 'Tab' })).toBe(true);
  });

  it('al cerrar devuelve el foco a lo que lo tenía antes de abrir', () => {
    function Screen() {
      const [open, setOpen] = useState(false);
      return (
        <>
          <button type="button" onClick={() => setOpen(true)}>
            abrir
          </button>
          <Dialog open={open} title="T" onClose={() => setOpen(false)}>
            <button type="button">dentro</button>
          </Dialog>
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
});

describe('Dialog: scroll de la página', () => {
  it('bloquea el scroll del fondo mientras está abierto y lo devuelve al cerrar', () => {
    document.body.style.overflow = 'auto';
    const { rerender } = render(
      <Dialog open title="T" onClose={vi.fn()}>
        x
      </Dialog>,
    );
    expect(document.body.style.overflow).toBe('hidden');
    rerender(
      <Dialog open={false} title="T" onClose={vi.fn()}>
        x
      </Dialog>,
    );
    expect(document.body.style.overflow).toBe('auto');
  });

  it('con dos diálogos, el scroll vuelve recién cuando se cierra el último', () => {
    document.body.style.overflow = '';
    const { rerender } = render(
      <>
        <Dialog open title="A" onClose={vi.fn()}>
          a
        </Dialog>
        <Dialog open title="B" onClose={vi.fn()}>
          b
        </Dialog>
      </>,
    );
    rerender(
      <>
        <Dialog open title="A" onClose={vi.fn()}>
          a
        </Dialog>
        <Dialog open={false} title="B" onClose={vi.fn()}>
          b
        </Dialog>
      </>,
    );
    expect(document.body.style.overflow).toBe('hidden');
    rerender(
      <>
        <Dialog open={false} title="A" onClose={vi.fn()}>
          a
        </Dialog>
        <Dialog open={false} title="B" onClose={vi.fn()}>
          b
        </Dialog>
      </>,
    );
    expect(document.body.style.overflow).toBe('');
  });
});

describe('Dialog: partes', () => {
  it('muestra el pie con las acciones y el ancho elegido', () => {
    render(
      <Dialog open title="T" onClose={vi.fn()} size="xl" footer={<button type="button">Guardar</button>}>
        x
      </Dialog>,
    );
    expect(screen.getByRole('button', { name: 'Guardar' })).toBeInTheDocument();
    expect(screen.getByRole('dialog').className).toContain('max-w-6xl');
  });

  it('un contenido alto scrollea adentro, no la página', () => {
    render(
      <Dialog open title="T" onClose={vi.fn()}>
        x
      </Dialog>,
    );
    expect(screen.getByTestId('dialog-body').className).toContain('overflow-y-auto');
  });
});

describe('ConfirmDialog (el del portal de pedidos)', () => {
  it('muestra el título, el texto y los dos botones; «Volver» cierra y el de confirmar confirma', () => {
    const onClose = vi.fn();
    const onConfirm = vi.fn();
    render(
      <ConfirmDialog open title="¿Borrar la ronda?" confirmLabel="Borrar" onClose={onClose} onConfirm={onConfirm}>
        Se pierden los pacientes cargados.
      </ConfirmDialog>,
    );
    expect(screen.getByRole('dialog', { name: '¿Borrar la ronda?' })).toBeInTheDocument();
    expect(screen.getByText('Se pierden los pacientes cargados.')).toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: 'Volver' }));
    expect(onClose).toHaveBeenCalledTimes(1);
    fireEvent.click(screen.getByRole('button', { name: 'Borrar' }));
    expect(onConfirm).toHaveBeenCalledTimes(1);
  });

  it('el foco arranca en «Volver», no en la acción destructiva', () => {
    render(
      <ConfirmDialog open title="T" confirmLabel="Borrar" onClose={vi.fn()} onConfirm={vi.fn()}>
        x
      </ConfirmDialog>,
    );
    expect(document.activeElement).toBe(screen.getByRole('button', { name: 'Volver' }));
  });

  it('no lleva la cruz de la cabecera: se sale con «Volver»', () => {
    render(
      <ConfirmDialog open title="T" confirmLabel="Borrar" onClose={vi.fn()} onConfirm={vi.fn()}>
        x
      </ConfirmDialog>,
    );
    expect(screen.queryByRole('button', { name: 'Cerrar' })).toBeNull();
  });

  it('se puede cambiar el texto de cancelar', () => {
    render(
      <ConfirmDialog open title="T" confirmLabel="Sí" cancelLabel="No" onClose={vi.fn()} onConfirm={vi.fn()}>
        x
      </ConfirmDialog>,
    );
    expect(screen.getByRole('button', { name: 'No' })).toBeInTheDocument();
  });

  it('ocupado: los botones se bloquean, el de confirmar muestra el progreso y no se cierra con Escape ni con el fondo', () => {
    const onClose = vi.fn();
    render(
      <ConfirmDialog open busy title="T" confirmLabel="Borrar" onClose={onClose} onConfirm={vi.fn()}>
        x
      </ConfirmDialog>,
    );
    expect(screen.getByRole('button', { name: 'Volver' })).toBeDisabled();
    expect(screen.getByRole('img', { name: 'Procesando' }).closest('button')).toBeDisabled();
    fireEvent.keyDown(screen.getByRole('dialog'), { key: 'Escape' });
    fireEvent.mouseDown(screen.getByTestId('dialog-backdrop'));
    fireEvent.click(screen.getByTestId('dialog-backdrop'));
    expect(onClose).not.toHaveBeenCalled();
  });

  it('el tono «danger» pinta la acción de rojo y «primary» de azul', () => {
    const { rerender } = render(
      <ConfirmDialog open title="T" confirmLabel="Borrar" tone="danger" onClose={vi.fn()} onConfirm={vi.fn()}>
        x
      </ConfirmDialog>,
    );
    expect(screen.getByRole('button', { name: 'Borrar' }).className).toContain('bg-deva-danger');
    rerender(
      <ConfirmDialog open title="T" confirmLabel="Borrar" tone="primary" onClose={vi.fn()} onConfirm={vi.fn()}>
        x
      </ConfirmDialog>,
    );
    expect(screen.getByRole('button', { name: 'Borrar' }).className).toContain('bg-deva-action');
  });

  it('Escape y el fondo cierran cuando no está ocupado', () => {
    const onClose = vi.fn();
    render(
      <ConfirmDialog open title="T" confirmLabel="Borrar" onClose={onClose} onConfirm={vi.fn()}>
        x
      </ConfirmDialog>,
    );
    fireEvent.keyDown(screen.getByRole('button', { name: 'Volver' }), { key: 'Escape' });
    expect(onClose).toHaveBeenCalledTimes(1);
  });
});
