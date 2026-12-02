/**
 * Contrato del Select de la familia DEVA: el Select de MUI que usa DEVA, el Select de Radix/shadcn de Nexus y los
 * <select> del portal. Escrito contra lo que esos garantizan: roles, teclado, foco y valor por id.
 */
import '@testing-library/jest-dom/vitest';
import { useState } from 'react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { act, cleanup, fireEvent, render, screen } from '@testing-library/react';
import { Dialog, Select } from '../src/ui';
import type { SelectProps } from '../src/ui';

const OPTIONS = [
  { value: 'ar', label: 'Argentina' },
  { value: 'br', label: 'Brasil' },
  { value: 'bo', label: 'Bolivia', disabled: true },
  { value: 'cl', label: 'Chile' },
  { value: 'cr', label: 'Costa Rica' },
  { value: 'uy', label: 'Uruguay' },
];

type Extra = Partial<Omit<SelectProps, 'value' | 'onChange'>> & { initial?: string; onChange?: (v: string) => void };

function Controlled({ initial = '', onChange, ...rest }: Extra) {
  const [value, setValue] = useState(initial);
  return (
    <Select
      label="País"
      options={OPTIONS}
      {...rest}
      value={value}
      onChange={(next) => {
        setValue(next);
        onChange?.(next);
      }}
    />
  );
}

const button = () => screen.getByRole('combobox');
const focusButton = () => act(() => button().focus());
const open = () => {
  focusButton();
  fireEvent.click(button());
};
const key = (name: string, init: object = {}) => fireEvent.keyDown(button(), { key: name, ...init });
const activeText = () => {
  const id = button().getAttribute('aria-activedescendant');
  return id ? document.getElementById(id)?.textContent : null;
};

beforeEach(() => {
  Element.prototype.scrollIntoView = vi.fn();
});
afterEach(() => {
  cleanup();
  vi.useRealTimers();
});

describe('Select: el botón', () => {
  it('es un combobox con nombre, que anuncia una lista y arranca cerrado', () => {
    render(<Controlled />);
    expect(button()).toHaveAttribute('aria-haspopup', 'listbox');
    expect(button()).toHaveAttribute('aria-expanded', 'false');
    expect(button()).toHaveAttribute('type', 'button');
    expect(screen.getByRole('combobox', { name: /País/ })).toBe(button());
    expect(screen.queryByRole('listbox')).toBeNull();
  });

  it('muestra la etiqueta de la opción elegida y la anuncia junto al nombre del campo', () => {
    render(<Controlled initial="cl" />);
    expect(button()).toHaveTextContent('Chile');
    expect(screen.getByRole('combobox', { name: 'País Chile' })).toBe(button());
  });

  it('sin valor muestra el placeholder una vez que el campo está activo', () => {
    render(<Controlled placeholder="Elegí un país" />);
    expect(screen.queryByText('Elegí un país')).toBeNull();
    focusButton();
    expect(screen.getByText('Elegí un país')).toBeInTheDocument();
  });

  it('un valor que no está en la lista no muestra nada', () => {
    render(<Controlled initial="zz" />);
    expect(button()).not.toHaveTextContent('Argentina');
    expect(button().textContent?.trim()).toBe('');
  });

  it('es controlado: lo que muestra sale siempre de `value`', () => {
    const { rerender } = render(<Select label="País" options={OPTIONS} value="ar" onChange={vi.fn()} />);
    expect(button()).toHaveTextContent('Argentina');
    rerender(<Select label="País" options={OPTIONS} value="uy" onChange={vi.fn()} />);
    expect(button()).toHaveTextContent('Uruguay');
    open();
    fireEvent.click(screen.getByRole('option', { name: 'Chile' }));
    expect(button()).toHaveTextContent('Uruguay');
  });

  it('la etiqueta flota cuando hay valor y descansa en el medio cuando no', () => {
    const { rerender } = render(<Select label="País" options={OPTIONS} value="" onChange={vi.fn()} />);
    const label = screen.getByText('País');
    expect(label).toHaveClass('top-1/2');
    rerender(<Select label="País" options={OPTIONS} value="ar" onChange={vi.fn()} />);
    expect(screen.getByText('País')).toHaveClass('top-0', 'text-xs');
  });

  it('la etiqueta también flota con la lista abierta', () => {
    render(<Controlled />);
    open();
    expect(screen.getByText('País')).toHaveClass('top-0');
  });

  it('versión compact: baja, con la etiqueta sólo para lectores de pantalla y el placeholder a la vista', () => {
    render(<Controlled compact placeholder="Todos" />);
    expect(button()).toHaveClass('h-10');
    expect(screen.getByText('País')).toHaveClass('sr-only');
    expect(screen.getByText('Todos')).toBeInTheDocument();
    expect(screen.getByRole('combobox', { name: /País/ })).toBe(button());
  });

  it('versión normal: alta (h-14)', () => {
    render(<Controlled />);
    expect(button()).toHaveClass('h-14');
  });

  it('admite className del contenedor', () => {
    const { container } = render(<Controlled className="w-64" />);
    expect(container.firstElementChild).toHaveClass('w-64');
  });
});

describe('Select: ayuda, error y formulario', () => {
  it('muestra el texto de ayuda y lo enlaza al botón', () => {
    render(<Controlled helperText="Obligatorio" />);
    const helper = screen.getByText('Obligatorio');
    expect(helper).toHaveClass('text-deva-ink-soft');
    expect(button()).toHaveAttribute('aria-describedby', helper.id);
    expect(button()).not.toHaveAttribute('aria-invalid');
  });

  it('con error: aria-invalid, borde y ayuda en rojo', () => {
    render(<Controlled error helperText="Elegí un país" />);
    expect(button()).toHaveAttribute('aria-invalid', 'true');
    expect(button()).toHaveClass('border-deva-danger');
    expect(screen.getByText('Elegí un país')).toHaveClass('text-deva-danger');
  });

  it('sin ayuda no declara descripción', () => {
    render(<Controlled />);
    expect(button()).not.toHaveAttribute('aria-describedby');
  });

  it('con `name` manda el valor en un campo oculto, para formularios', () => {
    const { container } = render(<Controlled name="pais" initial="br" />);
    const hidden = container.querySelector('input[type="hidden"]') as HTMLInputElement;
    expect(hidden).toHaveAttribute('name', 'pais');
    expect(hidden.value).toBe('br');
  });

  it('sin `name` no hay campo oculto', () => {
    const { container } = render(<Controlled />);
    expect(container.querySelector('input')).toBeNull();
  });

  it('`id` se usa en el botón', () => {
    render(<Controlled id="pais-id" />);
    expect(button()).toHaveAttribute('id', 'pais-id');
  });
});

describe('Select: la lista', () => {
  it('un clic abre una lista de opciones que cuelga del body, con el nombre del campo', () => {
    const { container } = render(<Controlled />);
    open();
    const list = screen.getByRole('listbox', { name: 'País' });
    expect(container).not.toContainElement(list);
    expect(document.body).toContainElement(list);
    expect(button()).toHaveAttribute('aria-expanded', 'true');
    expect(button()).toHaveAttribute('aria-controls', list.id);
    expect(screen.getAllByRole('option').map((node) => node.textContent)).toEqual([
      'Argentina',
      'Brasil',
      'Bolivia',
      'Chile',
      'Costa Rica',
      'Uruguay',
    ]);
  });

  it('cerrada no declara aria-controls', () => {
    render(<Controlled />);
    expect(button()).not.toHaveAttribute('aria-controls');
  });

  it('marca con aria-selected la opción elegida y nada más', () => {
    render(<Controlled initial="cl" />);
    open();
    expect(screen.getByRole('option', { name: 'Chile' })).toHaveAttribute('aria-selected', 'true');
    expect(screen.getByRole('option', { name: 'Brasil' })).toHaveAttribute('aria-selected', 'false');
    expect(screen.getByRole('option', { name: 'Chile' })).toHaveClass('text-deva-action');
  });

  it('las deshabilitadas se anuncian con aria-disabled', () => {
    render(<Controlled />);
    open();
    expect(screen.getByRole('option', { name: 'Bolivia' })).toHaveAttribute('aria-disabled', 'true');
    expect(screen.getByRole('option', { name: 'Chile' })).not.toHaveAttribute('aria-disabled');
  });

  it('otro clic en el botón la cierra', () => {
    render(<Controlled />);
    open();
    fireEvent.click(button());
    expect(screen.queryByRole('listbox')).toBeNull();
    expect(button()).toHaveAttribute('aria-expanded', 'false');
  });

  it('al abrir resalta la opción elegida; sin elegida, la primera habilitada', () => {
    const first = render(<Controlled initial="cl" />);
    open();
    expect(activeText()).toBe('Chile');
    first.unmount();
    cleanup();
    render(<Controlled />);
    open();
    expect(activeText()).toBe('Argentina');
  });

  it('la opción resaltada se acerca con scroll si hace falta', () => {
    render(<Controlled initial="uy" />);
    open();
    expect(Element.prototype.scrollIntoView).toHaveBeenCalledWith({ block: 'nearest' });
  });

  it('pasar el mouse resalta la opción (salvo las deshabilitadas)', () => {
    render(<Controlled />);
    open();
    fireEvent.mouseMove(screen.getByRole('option', { name: 'Uruguay' }));
    expect(activeText()).toBe('Uruguay');
    fireEvent.mouseMove(screen.getByRole('option', { name: 'Bolivia' }));
    expect(activeText()).toBe('Uruguay');
  });

  it('mouseDown en la lista no le saca el foco al botón', () => {
    render(<Controlled />);
    open();
    const notCancelled = fireEvent.mouseDown(screen.getByRole('listbox'));
    expect(notCancelled).toBe(false);
  });

  it('si el contenedor tiene scroll o se redimensiona, la lista sigue al campo', () => {
    render(<Controlled />);
    const wrapper = button().parentElement as HTMLElement;
    const spy = vi.spyOn(wrapper, 'getBoundingClientRect');
    spy.mockReturnValue({ left: 100, right: 300, top: 50, bottom: 100, width: 200, height: 50 } as DOMRect);
    open();
    const popup = screen.getByRole('listbox').parentElement as HTMLElement;
    expect(popup.style.position).toBe('fixed');
    expect(popup.style.left).toBe('100px');
    expect(popup.style.top).toBe('104px');
    expect(popup.style.minWidth).toBe('200px');
    spy.mockReturnValue({ left: 120, right: 320, top: 70, bottom: 120, width: 200, height: 50 } as DOMRect);
    act(() => {
      window.dispatchEvent(new Event('resize'));
    });
    expect(popup.style.left).toBe('120px');
    expect(popup.style.top).toBe('124px');
  });

  it('si abajo no hay lugar, se abre hacia arriba', () => {
    render(<Controlled />);
    const wrapper = button().parentElement as HTMLElement;
    vi.spyOn(wrapper, 'getBoundingClientRect').mockReturnValue({
      left: 10,
      right: 210,
      top: 700,
      bottom: 740,
      width: 200,
      height: 40,
    } as DOMRect);
    open();
    const popup = screen.getByRole('listbox').parentElement as HTMLElement;
    expect(popup.style.bottom).toBe(`${window.innerHeight - 700 + 4}px`);
    expect(popup.style.top).toBe('');
  });
});

describe('Select: casos de borde', () => {
  it('una tecla apretada con el campo deshabilitado no deja la lista «pendiente» para cuando se habilite', () => {
    const { rerender } = render(<Select label="País" options={OPTIONS} value="" onChange={vi.fn()} disabled />);
    key('Enter');
    rerender(<Select label="País" options={OPTIONS} value="" onChange={vi.fn()} />);
    expect(screen.queryByRole('listbox')).toBeNull();
  });

  it('la flecha del botón gira al abrir', () => {
    render(<Controlled />);
    const arrow = () => button().querySelector('svg') as SVGElement;
    expect(arrow()).not.toHaveClass('rotate-180');
    open();
    expect(arrow()).toHaveClass('rotate-180');
  });

  it('un clic en el botón le da el foco (Safari y Firefox de Mac no lo hacen solos)', () => {
    render(<Controlled />);
    fireEvent.click(button());
    expect(button()).toHaveFocus();
  });

  it('si el campo se deshabilita con la lista abierta, la lista se cierra', () => {
    const { rerender } = render(<Select label="País" options={OPTIONS} value="" onChange={vi.fn()} />);
    open();
    rerender(<Select label="País" options={OPTIONS} value="" onChange={vi.fn()} disabled />);
    expect(screen.queryByRole('listbox')).toBeNull();
  });

  it('si lo elegido está deshabilitado, al abrir resalta la primera habilitada', () => {
    render(<Controlled initial="bo" />);
    open();
    expect(activeText()).toBe('Argentina');
  });

  it('con la lista cerrada, una letra sin coincidencias abre resaltando la primera', () => {
    render(<Controlled />);
    focusButton();
    key('z');
    expect(activeText()).toBe('Argentina');
  });
});

describe('Select: elegir', () => {
  it('un clic en una opción avisa su valor, cierra y devuelve el foco al botón', () => {
    const onChange = vi.fn();
    render(<Controlled onChange={onChange} />);
    open();
    fireEvent.click(screen.getByRole('option', { name: 'Brasil' }));
    expect(onChange).toHaveBeenCalledTimes(1);
    expect(onChange).toHaveBeenCalledWith('br');
    expect(screen.queryByRole('listbox')).toBeNull();
    expect(button()).toHaveFocus();
    expect(button()).toHaveTextContent('Brasil');
  });

  it('elegir la que ya estaba elegida cierra pero no avisa', () => {
    const onChange = vi.fn();
    render(<Controlled initial="cl" onChange={onChange} />);
    open();
    fireEvent.click(screen.getByRole('option', { name: 'Chile' }));
    expect(onChange).not.toHaveBeenCalled();
    expect(screen.queryByRole('listbox')).toBeNull();
  });

  it('una opción deshabilitada no se elige y la lista sigue abierta', () => {
    const onChange = vi.fn();
    render(<Controlled onChange={onChange} />);
    open();
    fireEvent.click(screen.getByRole('option', { name: 'Bolivia' }));
    expect(onChange).not.toHaveBeenCalled();
    expect(screen.getByRole('listbox')).toBeInTheDocument();
  });

  it('al reabrir resalta lo último elegido', () => {
    render(<Controlled />);
    open();
    fireEvent.click(screen.getByRole('option', { name: 'Chile' }));
    fireEvent.click(button());
    expect(activeText()).toBe('Chile');
  });

  it('opción vacía: aparece primero, se elige con valor vacío y se ve elegida cuando no hay valor', () => {
    const onChange = vi.fn();
    render(<Controlled initial="ar" emptyOption="Todos" onChange={onChange} />);
    open();
    expect(screen.getAllByRole('option')[0]).toHaveTextContent('Todos');
    expect(screen.getByRole('option', { name: 'Todos' })).toHaveAttribute('aria-selected', 'false');
    fireEvent.click(screen.getByRole('option', { name: 'Todos' }));
    expect(onChange).toHaveBeenCalledWith('');
    expect(button()).toHaveTextContent('Todos');
    fireEvent.click(button());
    expect(screen.getByRole('option', { name: 'Todos' })).toHaveAttribute('aria-selected', 'true');
    expect(activeText()).toBe('Todos');
  });
});

describe('Select: abrir con el teclado', () => {
  it.each(['Enter', ' ', 'ArrowDown', 'ArrowUp'])('%j abre la lista', (name) => {
    render(<Controlled />);
    focusButton();
    const notPrevented = fireEvent.keyDown(button(), { key: name });
    expect(notPrevented).toBe(false);
    expect(screen.getByRole('listbox')).toBeInTheDocument();
    expect(button()).toHaveAttribute('aria-expanded', 'true');
  });

  it('otras teclas no abren', () => {
    render(<Controlled />);
    focusButton();
    key('Home');
    key('Escape');
    key('Shift');
    expect(screen.queryByRole('listbox')).toBeNull();
  });

  it('Espacio en el teclado no dispara además el clic nativo (al soltar)', () => {
    render(<Controlled />);
    focusButton();
    const notPrevented = fireEvent.keyUp(button(), { key: ' ' });
    expect(notPrevented).toBe(false);
  });

  it('abre con el foco en la opción elegida', () => {
    render(<Controlled initial="cr" />);
    focusButton();
    key('Enter');
    expect(activeText()).toBe('Costa Rica');
  });

  it('con el campo deshabilitado no hay modo de abrirlo', () => {
    render(<Controlled disabled />);
    expect(button()).toBeDisabled();
    fireEvent.click(button());
    key('Enter');
    key('ArrowDown');
    expect(screen.queryByRole('listbox')).toBeNull();
  });
});

describe('Select: moverse con el teclado', () => {
  it('ArrowDown y ArrowUp recorren las opciones salteando las deshabilitadas', () => {
    render(<Controlled />);
    open();
    expect(activeText()).toBe('Argentina');
    key('ArrowDown');
    expect(activeText()).toBe('Brasil');
    key('ArrowDown');
    expect(activeText()).toBe('Chile');
    key('ArrowUp');
    expect(activeText()).toBe('Brasil');
  });

  it('las flechas dan la vuelta en los extremos', () => {
    render(<Controlled />);
    open();
    key('ArrowUp');
    expect(activeText()).toBe('Uruguay');
    key('ArrowDown');
    expect(activeText()).toBe('Argentina');
  });

  it('Home y End van a la primera y a la última habilitada', () => {
    render(<Controlled initial="cl" />);
    open();
    key('End');
    expect(activeText()).toBe('Uruguay');
    key('Home');
    expect(activeText()).toBe('Argentina');
  });

  it('Home y End saltean deshabilitadas en los extremos', () => {
    const options = [
      { value: 'a', label: 'Primera', disabled: true },
      { value: 'b', label: 'Segunda' },
      { value: 'c', label: 'Tercera' },
      { value: 'd', label: 'Cuarta', disabled: true },
    ];
    render(<Controlled options={options} initial="c" />);
    open();
    key('Home');
    expect(activeText()).toBe('Segunda');
    key('End');
    expect(activeText()).toBe('Tercera');
  });

  it('RePág y AvPág saltan de a diez y se frenan en los extremos', () => {
    const many = Array.from({ length: 25 }, (_, index) => ({ value: `v${index}`, label: `Opción ${index}` }));
    render(<Controlled options={many} />);
    open();
    key('PageDown');
    expect(activeText()).toBe('Opción 10');
    key('PageDown');
    key('PageDown');
    expect(activeText()).toBe('Opción 24');
    key('PageUp');
    expect(activeText()).toBe('Opción 14');
    key('PageUp');
    key('PageUp');
    expect(activeText()).toBe('Opción 0');
  });

  it('las teclas de movimiento no mueven la página', () => {
    render(<Controlled />);
    open();
    for (const name of ['ArrowDown', 'ArrowUp', 'Home', 'End', 'PageDown', 'PageUp']) {
      expect(fireEvent.keyDown(button(), { key: name })).toBe(false);
    }
  });

  it('el foco se queda en el botón mientras se navega', () => {
    render(<Controlled />);
    open();
    key('ArrowDown');
    expect(button()).toHaveFocus();
  });

  it('la opción resaltada se acerca con scroll al moverse', () => {
    render(<Controlled />);
    open();
    vi.mocked(Element.prototype.scrollIntoView).mockClear();
    key('ArrowDown');
    expect(Element.prototype.scrollIntoView).toHaveBeenCalled();
  });
});

describe('Select: elegir y cerrar con el teclado', () => {
  it('Enter elige la opción resaltada', () => {
    const onChange = vi.fn();
    render(<Controlled onChange={onChange} />);
    open();
    key('ArrowDown');
    key('ArrowDown');
    expect(fireEvent.keyDown(button(), { key: 'Enter' })).toBe(false);
    expect(onChange).toHaveBeenCalledWith('cl');
    expect(screen.queryByRole('listbox')).toBeNull();
    expect(button()).toHaveFocus();
  });

  it('Espacio elige la opción resaltada', () => {
    const onChange = vi.fn();
    render(<Controlled onChange={onChange} />);
    open();
    key('ArrowDown');
    key(' ');
    expect(onChange).toHaveBeenCalledWith('br');
    expect(screen.queryByRole('listbox')).toBeNull();
  });

  it('Escape cierra, devuelve el foco al botón y no sube al resto de la pantalla', () => {
    const outer = vi.fn();
    const onChange = vi.fn();
    render(
      <div onKeyDown={outer}>
        <Controlled onChange={onChange} />
      </div>,
    );
    open();
    key('ArrowDown');
    outer.mockClear();
    const notPrevented = fireEvent.keyDown(button(), { key: 'Escape' });
    expect(notPrevented).toBe(false);
    expect(screen.queryByRole('listbox')).toBeNull();
    expect(button()).toHaveFocus();
    expect(onChange).not.toHaveBeenCalled();
    expect(outer).not.toHaveBeenCalled();
  });

  it('con la lista cerrada, Escape sí sube (cierra el diálogo de afuera)', () => {
    const outer = vi.fn();
    render(
      <div onKeyDown={outer}>
        <Controlled />
      </div>,
    );
    focusButton();
    key('Escape');
    expect(outer).toHaveBeenCalled();
  });

  it('dentro de un diálogo, Escape cierra la lista y no el diálogo', () => {
    const onClose = vi.fn();
    render(
      <Dialog open title="Nuevo" onClose={onClose}>
        <Controlled />
      </Dialog>,
    );
    open();
    key('Escape');
    expect(screen.queryByRole('listbox')).toBeNull();
    expect(onClose).not.toHaveBeenCalled();
    key('Escape');
    expect(onClose).toHaveBeenCalledWith('escape');
  });

  it('Tab cierra la lista sin elegir nada y sin trabar el paso del foco', () => {
    const onChange = vi.fn();
    render(<Controlled onChange={onChange} />);
    open();
    key('ArrowDown');
    expect(fireEvent.keyDown(button(), { key: 'Tab' })).toBe(true);
    expect(screen.queryByRole('listbox')).toBeNull();
    expect(onChange).not.toHaveBeenCalled();
  });

  it('un clic afuera cierra sin elegir', () => {
    const onChange = vi.fn();
    render(
      <>
        <p>afuera</p>
        <Controlled onChange={onChange} />
      </>,
    );
    open();
    fireEvent.mouseDown(screen.getByText('afuera'));
    expect(screen.queryByRole('listbox')).toBeNull();
    expect(onChange).not.toHaveBeenCalled();
  });

  it('un clic adentro de la lista no la cierra', () => {
    render(<Controlled />);
    open();
    fireEvent.mouseDown(screen.getByRole('listbox'));
    expect(screen.getByRole('listbox')).toBeInTheDocument();
    fireEvent.mouseDown(button());
    expect(screen.getByRole('listbox')).toBeInTheDocument();
  });

  it('si el foco se va a otro lado, la lista se cierra', () => {
    render(
      <>
        <button type="button">otro</button>
        <Controlled />
      </>,
    );
    open();
    act(() => screen.getByRole('button', { name: 'otro' }).focus());
    expect(screen.queryByRole('listbox')).toBeNull();
  });

  it('con Enter sin opción habilitada no pasa nada', () => {
    const onChange = vi.fn();
    render(<Controlled options={[{ value: 'a', label: 'A', disabled: true }]} onChange={onChange} />);
    open();
    expect(activeText()).toBeNull();
    key('Enter');
    expect(onChange).not.toHaveBeenCalled();
  });
});

describe('Select: escribir para buscar', () => {
  const pause = () =>
    act(() => {
      vi.advanceTimersByTime(1000);
    });

  it('con la lista abierta, una letra resalta la opción que empieza así', () => {
    vi.useFakeTimers();
    render(<Controlled />);
    open();
    key('u');
    expect(activeText()).toBe('Uruguay');
    pause();
    key('c');
    expect(activeText()).toBe('Chile');
  });

  it('la misma letra de nuevo pasa a la siguiente que empieza igual (y saltea las deshabilitadas)', () => {
    render(<Controlled />);
    open();
    key('b');
    expect(activeText()).toBe('Brasil');
    key('b');
    expect(activeText()).toBe('Brasil');
  });

  it('repetir la letra recorre las que empiezan igual', () => {
    render(<Controlled />);
    open();
    key('c');
    expect(activeText()).toBe('Chile');
    key('c');
    expect(activeText()).toBe('Costa Rica');
  });

  it('varias letras seguidas buscan el prefijo completo', () => {
    render(<Controlled />);
    open();
    key('c');
    key('o');
    expect(activeText()).toBe('Costa Rica');
  });

  it('un espacio dentro de lo que se está escribiendo es una letra más, no elige', () => {
    const onChange = vi.fn();
    render(<Controlled onChange={onChange} />);
    open();
    for (const letter of 'costa') key(letter);
    key(' ');
    key('r');
    expect(activeText()).toBe('Costa Rica');
    expect(onChange).not.toHaveBeenCalled();
    expect(screen.getByRole('listbox')).toBeInTheDocument();
  });

  it('pasado un rato sin escribir, se empieza de nuevo', () => {
    vi.useFakeTimers();
    render(<Controlled />);
    open();
    key('c');
    expect(activeText()).toBe('Chile');
    act(() => {
      vi.advanceTimersByTime(1000);
    });
    key('u');
    expect(activeText()).toBe('Uruguay');
  });

  it('sin pausa larga las letras se juntan', () => {
    vi.useFakeTimers();
    render(<Controlled />);
    open();
    key('c');
    act(() => {
      vi.advanceTimersByTime(300);
    });
    key('o');
    expect(activeText()).toBe('Costa Rica');
  });

  it('no distingue mayúsculas', () => {
    render(<Controlled />);
    open();
    key('U');
    expect(activeText()).toBe('Uruguay');
  });

  it('con la lista cerrada, escribir una letra la abre resaltando esa opción', () => {
    render(<Controlled />);
    focusButton();
    key('u');
    expect(screen.getByRole('listbox')).toBeInTheDocument();
    expect(activeText()).toBe('Uruguay');
  });

  it('las teclas con Ctrl, Alt o Meta no buscan', () => {
    render(<Controlled />);
    open();
    key('u', { ctrlKey: true });
    key('u', { metaKey: true });
    key('u', { altKey: true });
    expect(activeText()).toBe('Argentina');
  });

  it('una letra sin coincidencias deja todo como estaba', () => {
    render(<Controlled />);
    open();
    key('z');
    expect(activeText()).toBe('Argentina');
  });

  it('una tecla con nombre (Shift, F1) no cuenta como letra', () => {
    render(<Controlled />);
    open();
    key('F1');
    key('Shift');
    expect(activeText()).toBe('Argentina');
  });
});
