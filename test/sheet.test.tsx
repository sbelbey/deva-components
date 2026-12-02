/**
 * Contrato del panel lateral de la familia DEVA: el Drawer de MUI que usa DEVA (28 pantallas) y el Sheet de shadcn
 * (Radix Dialog) de Nexus. Mismo contrato de accesibilidad que el diálogo, anclado a un borde.
 */
import '@testing-library/jest-dom/vitest';
import { useState } from 'react';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import { Dialog, Sheet } from '../src/ui';

afterEach(cleanup);

describe('Sheet: abrir y cerrar', () => {
  it('cerrado no dibuja nada', () => {
    render(
      <Sheet open={false} title="Filtros" onClose={vi.fn()}>
        contenido
      </Sheet>,
    );
    expect(screen.queryByRole('dialog')).toBeNull();
    expect(screen.queryByText('contenido')).toBeNull();
  });

  it('abierto es un diálogo modal con nombre, que cuelga del body', () => {
    const { container } = render(
      <Sheet open title="Filtros" onClose={vi.fn()}>
        contenido
      </Sheet>,
    );
    const dialog = screen.getByRole('dialog', { name: 'Filtros' });
    expect(dialog).toHaveAttribute('aria-modal', 'true');
    expect(container).not.toContainElement(dialog);
    expect(document.body).toContainElement(dialog);
    expect(screen.getByText('contenido')).toBeInTheDocument();
  });

  it('el título es un encabezado', () => {
    render(
      <Sheet open title="Filtros" onClose={vi.fn()}>
        x
      </Sheet>,
    );
    expect(screen.getByRole('heading', { name: 'Filtros' })).toBeInTheDocument();
  });

  it('la descripción describe el panel para lectores de pantalla', () => {
    render(
      <Sheet open title="Filtros" description="Elegí qué ver" onClose={vi.fn()}>
        x
      </Sheet>,
    );
    expect(screen.getByRole('dialog')).toHaveAccessibleDescription('Elegí qué ver');
    expect(screen.getByText('Elegí qué ver')).toBeInTheDocument();
  });

  it('sin descripción no hay aria-describedby', () => {
    render(
      <Sheet open title="Filtros" onClose={vi.fn()}>
        x
      </Sheet>,
    );
    expect(screen.getByRole('dialog')).not.toHaveAttribute('aria-describedby');
  });

  it('Escape pide cerrar con el motivo y no sube al resto de la pantalla', () => {
    const onClose = vi.fn();
    const outer = vi.fn();
    render(
      <div onKeyDown={outer}>
        <Sheet open title="T" onClose={onClose}>
          <button type="button">uno</button>
        </Sheet>
      </div>,
    );
    fireEvent.keyDown(screen.getByRole('button', { name: 'uno' }), { key: 'Escape' });
    expect(onClose).toHaveBeenCalledTimes(1);
    expect(onClose).toHaveBeenCalledWith('escape');
    expect(outer).not.toHaveBeenCalled();
  });

  it('un clic en el fondo pide cerrar con el motivo; un clic adentro no', () => {
    const onClose = vi.fn();
    render(
      <Sheet open title="T" onClose={onClose}>
        <p>adentro</p>
      </Sheet>,
    );
    fireEvent.mouseDown(screen.getByText('adentro'));
    fireEvent.click(screen.getByText('adentro'));
    expect(onClose).not.toHaveBeenCalled();
    const backdrop = screen.getByTestId('sheet-backdrop');
    fireEvent.mouseDown(backdrop);
    fireEvent.click(backdrop);
    expect(onClose).toHaveBeenCalledTimes(1);
    expect(onClose).toHaveBeenCalledWith('backdrop');
  });

  it('arrastrar para seleccionar texto desde adentro y soltar en el fondo no cierra', () => {
    const onClose = vi.fn();
    render(
      <Sheet open title="T" onClose={onClose}>
        <p>texto</p>
      </Sheet>,
    );
    fireEvent.mouseDown(screen.getByText('texto'));
    fireEvent.click(screen.getByTestId('sheet-backdrop'));
    expect(onClose).not.toHaveBeenCalled();
  });

  it('el botón «Cerrar» de la cabecera pide cerrar con el motivo «close»', () => {
    const onClose = vi.fn();
    render(
      <Sheet open title="T" onClose={onClose}>
        x
      </Sheet>,
    );
    fireEvent.click(screen.getByRole('button', { name: 'Cerrar' }));
    expect(onClose).toHaveBeenCalledTimes(1);
    expect(onClose).toHaveBeenCalledWith('close');
  });

  it('dismissible={false} ignora Escape, el fondo y la cruz, y no muestra la cruz', () => {
    const onClose = vi.fn();
    const outer = vi.fn();
    render(
      <div onKeyDown={outer}>
        <Sheet open title="T" onClose={onClose} dismissible={false}>
          <button type="button">uno</button>
        </Sheet>
      </div>,
    );
    fireEvent.keyDown(screen.getByRole('button', { name: 'uno' }), { key: 'Escape' });
    fireEvent.mouseDown(screen.getByTestId('sheet-backdrop'));
    fireEvent.click(screen.getByTestId('sheet-backdrop'));
    expect(onClose).not.toHaveBeenCalled();
    expect(outer).not.toHaveBeenCalled();
    expect(screen.queryByRole('button', { name: 'Cerrar' })).toBeNull();
  });
});

describe('Sheet: pila', () => {
  it('con dos paneles apilados, Escape cierra sólo el de arriba', () => {
    const closeBottom = vi.fn();
    const closeTop = vi.fn();
    render(
      <>
        <Sheet open title="Abajo" onClose={closeBottom}>
          <button type="button">a</button>
        </Sheet>
        <Sheet open side="left" title="Arriba" onClose={closeTop}>
          <button type="button">b</button>
        </Sheet>
      </>,
    );
    fireEvent.keyDown(screen.getByRole('button', { name: 'a' }), { key: 'Escape' });
    expect(closeBottom).not.toHaveBeenCalled();
    fireEvent.keyDown(screen.getByRole('button', { name: 'b' }), { key: 'Escape' });
    expect(closeTop).toHaveBeenCalledTimes(1);
    expect(closeBottom).not.toHaveBeenCalled();
  });

  it('un Sheet abierto sobre un Dialog: Escape cierra sólo el Sheet', () => {
    const closeDialog = vi.fn();
    const closeSheet = vi.fn();
    render(
      <>
        <Dialog open title="Diálogo" onClose={closeDialog}>
          <button type="button">d</button>
        </Dialog>
        <Sheet open title="Panel" onClose={closeSheet}>
          <button type="button">s</button>
        </Sheet>
      </>,
    );
    fireEvent.keyDown(screen.getByRole('button', { name: 's' }), { key: 'Escape' });
    expect(closeSheet).toHaveBeenCalledTimes(1);
    fireEvent.keyDown(screen.getByRole('button', { name: 'd' }), { key: 'Escape' });
    expect(closeDialog).not.toHaveBeenCalled();
  });

  it('un Dialog abierto sobre un Sheet: el Sheet de abajo no responde', () => {
    const closeSheet = vi.fn();
    render(
      <>
        <Sheet open title="Panel" onClose={closeSheet}>
          <button type="button">s</button>
        </Sheet>
        <Dialog open title="Diálogo" onClose={vi.fn()}>
          <button type="button">d</button>
        </Dialog>
      </>,
    );
    fireEvent.keyDown(screen.getByRole('button', { name: 's' }), { key: 'Escape' });
    expect(closeSheet).not.toHaveBeenCalled();
  });
});

describe('Sheet: foco', () => {
  it('el foco no arranca en la cruz sino en lo primero del contenido', () => {
    render(
      <Sheet open title="T" onClose={vi.fn()}>
        <input aria-label="nombre" />
      </Sheet>,
    );
    expect(document.activeElement).toBe(screen.getByLabelText('nombre'));
  });

  it('si lo único enfocable es la cruz, el foco va a la cruz', () => {
    render(
      <Sheet open title="T" onClose={vi.fn()}>
        sólo texto
      </Sheet>,
    );
    expect(document.activeElement).toBe(screen.getByRole('button', { name: 'Cerrar' }));
  });

  it('sin nada que enfocar (no se puede cerrar) el foco queda en el propio panel', () => {
    render(
      <Sheet open title="T" onClose={vi.fn()} dismissible={false}>
        sólo texto
      </Sheet>,
    );
    expect(document.activeElement).toBe(screen.getByRole('dialog'));
  });

  it('respeta el autoFocus de un elemento de adentro', () => {
    render(
      <Sheet open title="T" onClose={vi.fn()}>
        <input aria-label="uno" />
        <input aria-label="dos" autoFocus />
      </Sheet>,
    );
    expect(document.activeElement).toBe(screen.getByLabelText('dos'));
  });

  it('Tab y Mayús+Tab dan la vuelta sin salir del panel, pasando por el pie', () => {
    render(
      <Sheet open title="T" onClose={vi.fn()} dismissible={false} footer={<button type="button">Aplicar</button>}>
        <button type="button">primero</button>
      </Sheet>,
    );
    const first = screen.getByRole('button', { name: 'primero' });
    const last = screen.getByRole('button', { name: 'Aplicar' });
    last.focus();
    expect(fireEvent.keyDown(last, { key: 'Tab' })).toBe(false);
    expect(document.activeElement).toBe(first);
    expect(fireEvent.keyDown(first, { key: 'Tab', shiftKey: true })).toBe(false);
    expect(document.activeElement).toBe(last);
  });

  it('al cerrar devuelve el foco a lo que lo tenía antes de abrir', () => {
    function Screen() {
      const [open, setOpen] = useState(false);
      return (
        <>
          <button type="button" onClick={() => setOpen(true)}>
            abrir
          </button>
          <Sheet open={open} title="T" onClose={() => setOpen(false)}>
            <button type="button">dentro</button>
          </Sheet>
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

describe('Sheet: scroll de la página', () => {
  it('traba el scroll del fondo mientras está abierto y lo devuelve al cerrar', () => {
    document.body.style.overflow = 'auto';
    const { rerender } = render(
      <Sheet open title="T" onClose={vi.fn()}>
        x
      </Sheet>,
    );
    expect(document.body.style.overflow).toBe('hidden');
    rerender(
      <Sheet open={false} title="T" onClose={vi.fn()}>
        x
      </Sheet>,
    );
    expect(document.body.style.overflow).toBe('auto');
  });

  it('con un Dialog y un Sheet, el scroll vuelve recién cuando se cierra el último', () => {
    document.body.style.overflow = '';
    const { rerender } = render(
      <>
        <Dialog open title="D" onClose={vi.fn()}>
          d
        </Dialog>
        <Sheet open title="S" onClose={vi.fn()}>
          s
        </Sheet>
      </>,
    );
    rerender(
      <>
        <Dialog open title="D" onClose={vi.fn()}>
          d
        </Dialog>
        <Sheet open={false} title="S" onClose={vi.fn()}>
          s
        </Sheet>
      </>,
    );
    expect(document.body.style.overflow).toBe('hidden');
    rerender(
      <>
        <Dialog open={false} title="D" onClose={vi.fn()}>
          d
        </Dialog>
        <Sheet open={false} title="S" onClose={vi.fn()}>
          s
        </Sheet>
      </>,
    );
    expect(document.body.style.overflow).toBe('');
  });
});

describe('Sheet: lado y tamaño', () => {
  it('por defecto se ancla a la derecha', () => {
    render(
      <Sheet open title="T" onClose={vi.fn()}>
        x
      </Sheet>,
    );
    const panel = screen.getByRole('dialog');
    expect(panel).toHaveAttribute('data-side', 'right');
    expect(panel.className).toContain('ml-auto');
    expect(panel.className).toContain('h-full');
  });

  it('a la izquierda', () => {
    render(
      <Sheet open side="left" title="T" onClose={vi.fn()}>
        x
      </Sheet>,
    );
    const panel = screen.getByRole('dialog');
    expect(panel).toHaveAttribute('data-side', 'left');
    expect(panel.className).toContain('mr-auto');
    expect(panel.className).toContain('h-full');
    expect(panel.className).not.toContain('ml-auto');
  });

  it('abajo: ocupa todo el ancho y se pega al borde inferior', () => {
    render(
      <Sheet open side="bottom" title="T" onClose={vi.fn()}>
        x
      </Sheet>,
    );
    const panel = screen.getByRole('dialog');
    expect(panel).toHaveAttribute('data-side', 'bottom');
    expect(panel.className).toContain('mt-auto');
    expect(panel.className).toContain('w-full');
    expect(panel.className).not.toContain('h-full');
    expect(screen.getByTestId('sheet-backdrop').className).toContain('flex-col');
  });

  it('a los costados el fondo es una fila; el panel empieza en el borde correcto', () => {
    render(
      <Sheet open title="T" onClose={vi.fn()}>
        x
      </Sheet>,
    );
    expect(screen.getByTestId('sheet-backdrop').className).not.toContain('flex-col');
  });

  it('el tamaño cambia el ancho (costados) y el alto (abajo)', () => {
    const { rerender } = render(
      <Sheet open size="sm" title="T" onClose={vi.fn()}>
        x
      </Sheet>,
    );
    const widthOf = () => screen.getByRole('dialog').className;
    expect(widthOf()).toContain('max-w-sm');
    rerender(
      <Sheet open size="md" title="T" onClose={vi.fn()}>
        x
      </Sheet>,
    );
    expect(widthOf()).toContain('max-w-md');
    rerender(
      <Sheet open size="lg" title="T" onClose={vi.fn()}>
        x
      </Sheet>,
    );
    expect(widthOf()).toContain('max-w-2xl');
    rerender(
      <Sheet open side="bottom" size="sm" title="T" onClose={vi.fn()}>
        x
      </Sheet>,
    );
    expect(widthOf()).toContain('max-h-[40vh]');
    rerender(
      <Sheet open side="bottom" size="md" title="T" onClose={vi.fn()}>
        x
      </Sheet>,
    );
    expect(widthOf()).toContain('max-h-[60vh]');
    rerender(
      <Sheet open side="bottom" size="lg" title="T" onClose={vi.fn()}>
        x
      </Sheet>,
    );
    expect(widthOf()).toContain('max-h-[85vh]');
  });

  it('a la izquierda el tamaño también cambia el ancho', () => {
    const { rerender } = render(
      <Sheet open side="left" size="sm" title="T" onClose={vi.fn()}>
        x
      </Sheet>,
    );
    expect(screen.getByRole('dialog').className).toContain('max-w-sm');
    rerender(
      <Sheet open side="left" size="md" title="T" onClose={vi.fn()}>
        x
      </Sheet>,
    );
    expect(screen.getByRole('dialog').className).toContain('max-w-md');
    rerender(
      <Sheet open side="left" size="lg" title="T" onClose={vi.fn()}>
        x
      </Sheet>,
    );
    expect(screen.getByRole('dialog').className).toContain('max-w-2xl');
  });

  it('flota por encima de la pantalla', () => {
    render(
      <Sheet open title="T" onClose={vi.fn()}>
        x
      </Sheet>,
    );
    expect(screen.getByTestId('sheet-backdrop').className).toContain('z-[1400]');
  });

  it('el tamaño por defecto es md', () => {
    render(
      <Sheet open title="T" onClose={vi.fn()}>
        x
      </Sheet>,
    );
    expect(screen.getByRole('dialog').className).toContain('max-w-md');
  });

  it('entra con una transición que se apaga si la persona pidió menos movimiento', () => {
    const { rerender } = render(
      <Sheet open title="T" onClose={vi.fn()}>
        x
      </Sheet>,
    );
    const panel = () => screen.getByRole('dialog').className;
    expect(panel()).toContain('starting:translate-x-full');
    expect(panel()).toContain('motion-reduce:transition-none');
    expect(panel()).toContain('transition duration-200');
    rerender(
      <Sheet open side="left" title="T" onClose={vi.fn()}>
        x
      </Sheet>,
    );
    expect(panel()).toContain('starting:-translate-x-full');
    rerender(
      <Sheet open side="bottom" title="T" onClose={vi.fn()}>
        x
      </Sheet>,
    );
    expect(panel()).toContain('starting:translate-y-full');
  });

  it('acepta una clase propia sin perder las del panel', () => {
    render(
      <Sheet open title="T" onClose={vi.fn()} className="mi-clase">
        x
      </Sheet>,
    );
    const panel = screen.getByRole('dialog');
    expect(panel.className).toContain('mi-clase');
    expect(panel.className).toContain('bg-deva-surface');
  });
});

describe('Sheet: partes', () => {
  it('muestra el pie con las acciones', () => {
    render(
      <Sheet open title="T" onClose={vi.fn()} footer={<button type="button">Aplicar</button>}>
        x
      </Sheet>,
    );
    expect(screen.getByRole('button', { name: 'Aplicar' })).toBeInTheDocument();
  });

  it('sin pie no hay pie', () => {
    render(
      <Sheet open title="T" onClose={vi.fn()}>
        x
      </Sheet>,
    );
    expect(screen.queryByRole('contentinfo')).toBeNull();
    expect(screen.getByRole('dialog').querySelector('footer')).toBeNull();
  });

  it('un contenido alto scrollea adentro, no la página', () => {
    render(
      <Sheet open title="T" onClose={vi.fn()}>
        x
      </Sheet>,
    );
    const body = screen.getByTestId('sheet-body');
    expect(body.className).toContain('overflow-y-auto');
    expect(body.className).toContain('flex-1');
  });
});
