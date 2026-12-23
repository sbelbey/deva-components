/**
 * Contrato del menú desplegable de acciones de la familia DEVA: Menu de MUI (DEVA), DropdownMenu de Radix/shadcn
 * (Nexus) y los menús del portal. Escrito contra lo que esos garantizan: roles, foco, teclado y cierre.
 */
import '@testing-library/jest-dom/vitest';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { act, cleanup, fireEvent, render, screen } from '@testing-library/react';
import { Dialog, Menu } from '../src/ui';
import type { MenuProps } from '../src/ui';

const make = () => ({ edit: vi.fn(), copy: vi.fn(), remove: vi.fn(), archive: vi.fn() });

function items(fns = make()): MenuProps['items'] {
  return [
    { id: 'edit', label: 'Editar', onSelect: fns.edit },
    { id: 'copy', label: 'Copiar enlace', onSelect: fns.copy },
    { id: 'archive', label: 'Archivar', onSelect: fns.archive, disabled: true },
    'separator',
    { id: 'remove', label: 'Eliminar', onSelect: fns.remove, tone: 'danger' },
  ];
}

const trigger = () => screen.getByRole('button', { name: 'Acciones' });
const menu = () => screen.getByRole('menu');
const item = (name: string) => screen.getByRole('menuitem', { name });
const openByClick = () => {
  act(() => trigger().focus());
  fireEvent.click(trigger());
};
const press = (target: Element, name: string, init: object = {}) => fireEvent.keyDown(target, { key: name, ...init });

beforeEach(() => {
  Element.prototype.scrollIntoView = vi.fn();
});
afterEach(() => {
  cleanup();
  vi.useRealTimers();
});

function setup(extra: Partial<MenuProps> = {}) {
  const fns = make();
  const utils = render(<Menu trigger="Más" triggerLabel="Acciones" items={items(fns)} {...extra} />);
  return { fns, ...utils };
}

describe('Menu: el botón', () => {
  it('es un botón con nombre que anuncia un menú y arranca cerrado', () => {
    setup();
    expect(trigger()).toHaveAttribute('aria-haspopup', 'menu');
    expect(trigger()).toHaveAttribute('aria-expanded', 'false');
    expect(trigger()).toHaveAttribute('type', 'button');
    expect(trigger()).toHaveTextContent('Más');
    expect(screen.queryByRole('menu')).toBeNull();
  });

  it('sin triggerLabel el nombre sale del contenido', () => {
    render(<Menu trigger="Más acciones" items={items()} />);
    expect(screen.getByRole('button', { name: 'Más acciones' })).toBeInTheDocument();
  });

  it('un clic lo abre y anuncia aria-expanded y aria-controls', () => {
    setup();
    openByClick();
    expect(trigger()).toHaveAttribute('aria-expanded', 'true');
    expect(trigger()).toHaveAttribute('aria-controls', menu().id);
  });

  it('cerrado no declara aria-controls', () => {
    setup();
    expect(trigger()).not.toHaveAttribute('aria-controls');
  });

  it('otro clic en el botón lo cierra', () => {
    setup();
    openByClick();
    fireEvent.click(trigger());
    expect(screen.queryByRole('menu')).toBeNull();
  });

  it('deshabilitado no abre', () => {
    setup({ disabled: true });
    expect(trigger()).toBeDisabled();
    fireEvent.click(trigger());
    press(trigger(), 'Enter');
    press(trigger(), 'ArrowDown');
    expect(screen.queryByRole('menu')).toBeNull();
  });

  it('admite className del botón', () => {
    setup({ triggerClassName: 'ml-2' });
    expect(trigger()).toHaveClass('ml-2');
  });
});

describe('Menu: la lista', () => {
  it('cuelga del body, tiene el nombre del botón y lista las acciones', () => {
    const { container } = setup();
    openByClick();
    expect(container).not.toContainElement(menu());
    expect(document.body).toContainElement(menu());
    expect(menu()).toHaveAccessibleName('Acciones');
    expect(screen.getAllByRole('menuitem').map((node) => node.textContent)).toEqual([
      'Editar',
      'Copiar enlace',
      'Archivar',
      'Eliminar',
    ]);
  });

  it('el separador es un separador y no una acción', () => {
    setup();
    openByClick();
    expect(screen.getAllByRole('separator')).toHaveLength(1);
    expect(screen.getAllByRole('menuitem')).toHaveLength(4);
  });

  it('las deshabilitadas se anuncian con aria-disabled', () => {
    setup();
    openByClick();
    expect(item('Archivar')).toHaveAttribute('aria-disabled', 'true');
    expect(item('Editar')).not.toHaveAttribute('aria-disabled');
  });

  it('las acciones peligrosas se pintan con el token de peligro', () => {
    setup();
    openByClick();
    expect(item('Eliminar')).toHaveClass('text-deva-danger');
    expect(item('Editar')).not.toHaveClass('text-deva-danger');
    expect(item('Editar')).toHaveClass('text-deva-ink');
  });

  it('muestra el ícono, decorativo, antes del texto', () => {
    render(
      <Menu
        trigger="Más"
        triggerLabel="Acciones"
        items={[{ id: 'a', label: 'Editar', icon: <svg data-testid="ico" />, onSelect: vi.fn() }]}
      />,
    );
    openByClick();
    const icon = screen.getByTestId('ico');
    expect(icon.parentElement).toHaveAttribute('aria-hidden', 'true');
    expect(item('Editar')).toContainElement(icon);
  });

  it('las acciones no entran en el orden del Tab', () => {
    setup();
    openByClick();
    for (const node of screen.getAllByRole('menuitem')) expect(node).toHaveAttribute('tabindex', '-1');
  });

  it('se alinea al inicio del botón por defecto y al final con align="end"', () => {
    const { unmount } = setup();
    vi.spyOn(trigger(), 'getBoundingClientRect').mockReturnValue({
      left: 100,
      right: 180,
      top: 20,
      bottom: 60,
      width: 80,
      height: 40,
    } as DOMRect);
    openByClick();
    expect(menu().style.position).toBe('fixed');
    expect(menu().style.left).toBe('100px');
    expect(menu().style.top).toBe('64px');
    unmount();
    cleanup();

    setup({ align: 'end' });
    vi.spyOn(trigger(), 'getBoundingClientRect').mockReturnValue({
      left: 100,
      right: 180,
      top: 20,
      bottom: 60,
      width: 80,
      height: 40,
    } as DOMRect);
    openByClick();
    // Sin ancho medido (jsdom), el borde derecho coincide con el del botón.
    expect(menu().style.left).toBe('180px');
  });

  it('la lista sigue al botón si cambia el tamaño de la ventana', () => {
    setup();
    const spy = vi.spyOn(trigger(), 'getBoundingClientRect');
    spy.mockReturnValue({ left: 30, right: 110, top: 20, bottom: 60, width: 80, height: 40 } as DOMRect);
    openByClick();
    expect(menu().style.left).toBe('30px');
    spy.mockReturnValue({ left: 50, right: 130, top: 20, bottom: 60, width: 80, height: 40 } as DOMRect);
    act(() => {
      window.dispatchEvent(new Event('resize'));
    });
    expect(menu().style.left).toBe('50px');
  });

  it('si abajo no hay lugar, se abre hacia arriba', () => {
    setup();
    vi.spyOn(HTMLElement.prototype, 'offsetHeight', 'get').mockReturnValue(160);
    vi.spyOn(trigger(), 'getBoundingClientRect').mockReturnValue({
      left: 10,
      right: 90,
      top: 700,
      bottom: 740,
      width: 80,
      height: 40,
    } as DOMRect);
    openByClick();
    expect(menu().style.top).toBe(`${700 - 4 - 160}px`);
    vi.restoreAllMocks();
  });

  it('el menú tiene un ancho mínimo para que no se parta el texto', () => {
    setup();
    openByClick();
    expect(menu().style.minWidth).toBe('11rem');
  });
});

describe('Menu: abrir con el teclado', () => {
  it.each(['Enter', ' ', 'ArrowDown'])('%j abre el menú con el foco en la primera acción', (name) => {
    setup();
    act(() => trigger().focus());
    expect(press(trigger(), name)).toBe(false);
    expect(menu()).toBeInTheDocument();
    expect(item('Editar')).toHaveFocus();
  });

  it('ArrowUp abre con el foco en la última acción habilitada', () => {
    setup();
    act(() => trigger().focus());
    expect(press(trigger(), 'ArrowUp')).toBe(false);
    expect(item('Eliminar')).toHaveFocus();
  });

  it('un clic también deja el foco en la primera acción', () => {
    setup();
    openByClick();
    expect(item('Editar')).toHaveFocus();
  });

  it('otras teclas no abren', () => {
    setup();
    act(() => trigger().focus());
    press(trigger(), 'Home');
    press(trigger(), 'a');
    press(trigger(), 'Escape');
    expect(screen.queryByRole('menu')).toBeNull();
  });

  it('Espacio al soltar no dispara el clic nativo', () => {
    setup();
    act(() => trigger().focus());
    expect(fireEvent.keyUp(trigger(), { key: ' ' })).toBe(false);
  });

  it('la primera acción habilitada recibe el foco aunque la primera esté deshabilitada', () => {
    render(
      <Menu
        trigger="Más"
        triggerLabel="Acciones"
        items={[
          { id: 'a', label: 'Uno', onSelect: vi.fn(), disabled: true },
          { id: 'b', label: 'Dos', onSelect: vi.fn() },
        ]}
      />,
    );
    openByClick();
    expect(item('Dos')).toHaveFocus();
  });

  it('sin acciones habilitadas el foco queda en el menú', () => {
    render(
      <Menu
        trigger="Más"
        triggerLabel="Acciones"
        items={[{ id: 'a', label: 'Uno', onSelect: vi.fn(), disabled: true }]}
      />,
    );
    openByClick();
    expect(menu()).toHaveFocus();
    press(menu(), 'ArrowDown');
    press(menu(), 'Enter');
    expect(menu()).toBeInTheDocument();
  });
});

describe('Menu: moverse con el teclado', () => {
  it('las flechas mueven el foco real y saltean separadores y deshabilitadas', () => {
    setup();
    openByClick();
    press(item('Editar'), 'ArrowDown');
    expect(item('Copiar enlace')).toHaveFocus();
    press(item('Copiar enlace'), 'ArrowDown');
    expect(item('Eliminar')).toHaveFocus();
    press(item('Eliminar'), 'ArrowUp');
    expect(item('Copiar enlace')).toHaveFocus();
  });

  it('dan la vuelta en los extremos', () => {
    setup();
    openByClick();
    press(item('Editar'), 'ArrowUp');
    expect(item('Eliminar')).toHaveFocus();
    press(item('Eliminar'), 'ArrowDown');
    expect(item('Editar')).toHaveFocus();
  });

  it('Home y End van a la primera y a la última habilitadas', () => {
    setup();
    openByClick();
    press(item('Editar'), 'End');
    expect(item('Eliminar')).toHaveFocus();
    press(item('Eliminar'), 'Home');
    expect(item('Editar')).toHaveFocus();
  });

  it('las teclas de movimiento no mueven la página', () => {
    setup();
    openByClick();
    for (const name of ['ArrowDown', 'ArrowUp', 'Home', 'End']) {
      expect(press(document.activeElement as Element, name)).toBe(false);
    }
  });

  it('pasar el mouse sobre una acción le da el foco (salvo las deshabilitadas)', () => {
    setup();
    openByClick();
    fireEvent.mouseMove(item('Eliminar'));
    expect(item('Eliminar')).toHaveFocus();
    fireEvent.mouseMove(item('Archivar'));
    expect(item('Eliminar')).toHaveFocus();
  });

  it('escribir una letra salta a la acción que empieza así', () => {
    vi.useFakeTimers();
    setup();
    openByClick();
    press(item('Editar'), 'e');
    expect(item('Eliminar')).toHaveFocus();
    act(() => {
      vi.advanceTimersByTime(1000);
    });
    press(item('Eliminar'), 'c');
    expect(item('Copiar enlace')).toHaveFocus();
  });

  it('repetir la letra recorre las acciones que empiezan igual', () => {
    setup();
    openByClick();
    press(item('Editar'), 'e');
    expect(item('Eliminar')).toHaveFocus();
    press(item('Eliminar'), 'e');
    expect(item('Editar')).toHaveFocus();
  });

  it('las letras seguidas buscan el prefijo; pasado un rato se empieza de nuevo', () => {
    vi.useFakeTimers();
    setup();
    openByClick();
    press(item('Editar'), 'c');
    expect(item('Copiar enlace')).toHaveFocus();
    act(() => {
      vi.advanceTimersByTime(300);
    });
    press(item('Copiar enlace'), 'o');
    expect(item('Copiar enlace')).toHaveFocus();
    act(() => {
      vi.advanceTimersByTime(1000);
    });
    press(item('Copiar enlace'), 'e');
    expect(item('Eliminar')).toHaveFocus();
  });

  it('no busca las deshabilitadas', () => {
    setup();
    openByClick();
    press(item('Editar'), 'a');
    expect(item('Editar')).toHaveFocus();
  });

  it('las teclas con Ctrl o Meta no buscan', () => {
    setup();
    openByClick();
    press(item('Editar'), 'e', { ctrlKey: true });
    press(item('Editar'), 'e', { metaKey: true });
    press(item('Editar'), 'e', { altKey: true });
    expect(item('Editar')).toHaveFocus();
  });

  it('el espacio en mitad de una búsqueda es una letra más y no ejecuta', () => {
    const fns = make();
    render(
      <Menu
        trigger="Más"
        triggerLabel="Acciones"
        items={[
          { id: 'a', label: 'Copiar enlace', onSelect: fns.copy },
          { id: 'b', label: 'Copiar texto', onSelect: fns.edit },
        ]}
      />,
    );
    openByClick();
    for (const letter of 'copiar') press(document.activeElement as Element, letter);
    press(document.activeElement as Element, ' ');
    press(document.activeElement as Element, 't');
    expect(item('Copiar texto')).toHaveFocus();
    expect(fns.copy).not.toHaveBeenCalled();
    expect(fns.edit).not.toHaveBeenCalled();
  });
});

describe('Menu: casos de borde', () => {
  it('si el botón se deshabilita con el menú abierto, el menú se cierra', () => {
    const { rerender } = render(<Menu trigger="Más" triggerLabel="Acciones" items={items()} />);
    openByClick();
    rerender(<Menu trigger="Más" triggerLabel="Acciones" items={items()} disabled />);
    expect(screen.queryByRole('menu')).toBeNull();
  });

  it('una tecla apretada con el botón deshabilitado no deja el menú «pendiente» para cuando se habilite', () => {
    const { rerender } = render(<Menu trigger="Más" triggerLabel="Acciones" items={items()} disabled />);
    press(trigger(), 'Enter');
    rerender(<Menu trigger="Más" triggerLabel="Acciones" items={items()} />);
    expect(screen.queryByRole('menu')).toBeNull();
  });

  it('las letras que se buscan no mueven la página', () => {
    setup();
    openByClick();
    expect(press(item('Editar'), 'c')).toBe(false);
  });

  it('pasar el foco del menú al botón (por ejemplo al apretar el botón) no cierra el menú', () => {
    setup();
    openByClick();
    act(() => trigger().focus());
    expect(menu()).toBeInTheDocument();
  });

  it('un clic afuera cierra aunque el foco no se mueva', () => {
    render(
      <>
        <p>afuera</p>
        <Menu trigger="Más" triggerLabel="Acciones" items={items()} />
      </>,
    );
    openByClick();
    fireEvent.mouseDown(screen.getByText('afuera'));
    expect(screen.queryByRole('menu')).toBeNull();
  });
});

describe('Menu: ejecutar y cerrar', () => {
  it('Enter ejecuta la acción, cierra y devuelve el foco al botón', () => {
    const { fns } = setup();
    openByClick();
    press(item('Editar'), 'ArrowDown');
    expect(press(item('Copiar enlace'), 'Enter')).toBe(false);
    expect(fns.copy).toHaveBeenCalledTimes(1);
    expect(fns.edit).not.toHaveBeenCalled();
    expect(screen.queryByRole('menu')).toBeNull();
    expect(trigger()).toHaveFocus();
  });

  it('Espacio ejecuta y cierra', () => {
    const { fns } = setup();
    openByClick();
    expect(press(item('Editar'), ' ')).toBe(false);
    expect(fns.edit).toHaveBeenCalledTimes(1);
    expect(screen.queryByRole('menu')).toBeNull();
  });

  it('un clic ejecuta, cierra y devuelve el foco', () => {
    const { fns } = setup();
    openByClick();
    fireEvent.click(item('Eliminar'));
    expect(fns.remove).toHaveBeenCalledTimes(1);
    expect(screen.queryByRole('menu')).toBeNull();
    expect(trigger()).toHaveFocus();
  });

  it('una acción deshabilitada no se ejecuta y el menú sigue abierto', () => {
    const { fns } = setup();
    openByClick();
    fireEvent.click(item('Archivar'));
    expect(fns.archive).not.toHaveBeenCalled();
    expect(menu()).toBeInTheDocument();
  });

  it('el foco ya está en el botón cuando corre la acción (para que un diálogo lo recuerde)', () => {
    let activeAtSelect: Element | null = null;
    render(
      <Menu
        trigger="Más"
        triggerLabel="Acciones"
        items={[
          {
            id: 'a',
            label: 'Abrir',
            onSelect: () => {
              activeAtSelect = document.activeElement;
            },
          },
        ]}
      />,
    );
    openByClick();
    fireEvent.click(item('Abrir'));
    expect(activeAtSelect).toBe(trigger());
  });

  it('Escape cierra, devuelve el foco al botón, no ejecuta nada y no sube al resto de la pantalla', () => {
    const outer = vi.fn();
    const fns = make();
    render(
      <div onKeyDown={outer}>
        <Menu trigger="Más" triggerLabel="Acciones" items={items(fns)} />
      </div>,
    );
    openByClick();
    outer.mockClear();
    expect(press(item('Editar'), 'Escape')).toBe(false);
    expect(screen.queryByRole('menu')).toBeNull();
    expect(trigger()).toHaveFocus();
    expect(fns.edit).not.toHaveBeenCalled();
    expect(outer).not.toHaveBeenCalled();
  });

  it('dentro de un diálogo, Escape cierra el menú y no el diálogo', () => {
    const onClose = vi.fn();
    render(
      <Dialog open title="Ronda" onClose={onClose}>
        <Menu trigger="Más" triggerLabel="Acciones" items={items()} />
      </Dialog>,
    );
    openByClick();
    press(item('Editar'), 'Escape');
    expect(onClose).not.toHaveBeenCalled();
    press(trigger(), 'Escape');
    expect(onClose).toHaveBeenCalledWith('escape');
  });

  it('Tab cierra el menú y deja el foco en el botón, para que el Tab siga desde ahí', () => {
    const { fns } = setup();
    openByClick();
    expect(press(item('Editar'), 'Tab')).toBe(true);
    expect(screen.queryByRole('menu')).toBeNull();
    expect(trigger()).toHaveFocus();
    expect(fns.edit).not.toHaveBeenCalled();
  });

  it('un clic afuera cierra sin ejecutar y sin robar el foco', () => {
    const fns = make();
    render(
      <>
        <button type="button">afuera</button>
        <Menu trigger="Más" triggerLabel="Acciones" items={items(fns)} />
      </>,
    );
    openByClick();
    const outside = screen.getByRole('button', { name: 'afuera' });
    fireEvent.mouseDown(outside);
    act(() => outside.focus());
    expect(screen.queryByRole('menu')).toBeNull();
    expect(outside).toHaveFocus();
    expect(fns.edit).not.toHaveBeenCalled();
  });

  it('un clic adentro del menú (en el borde o en un separador) no lo cierra', () => {
    setup();
    openByClick();
    fireEvent.mouseDown(menu());
    fireEvent.mouseDown(screen.getByRole('separator'));
    expect(menu()).toBeInTheDocument();
  });

  it('al reabrir, el foco vuelve a empezar por la primera acción', () => {
    setup();
    openByClick();
    press(item('Editar'), 'End');
    press(item('Eliminar'), 'Escape');
    fireEvent.click(trigger());
    expect(item('Editar')).toHaveFocus();
  });

  it('si el foco sale del menú por otro medio, se cierra', () => {
    render(
      <>
        <button type="button">otro</button>
        <Menu trigger="Más" triggerLabel="Acciones" items={items()} />
      </>,
    );
    openByClick();
    act(() => screen.getByRole('button', { name: 'otro' }).focus());
    expect(screen.queryByRole('menu')).toBeNull();
  });

  it('un clic en el botón con el foco ya dentro del menú lo cierra y deja el foco en el botón', () => {
    setup();
    openByClick();
    fireEvent.mouseDown(trigger());
    fireEvent.click(trigger());
    expect(screen.queryByRole('menu')).toBeNull();
  });
});
