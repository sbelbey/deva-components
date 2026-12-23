/** Lectura y escritura de números es-AR, `NumberField` y `MoneyField` (DEVA-936). */
import '@testing-library/jest-dom/vitest';
import { createRef, useState } from 'react';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { act, cleanup, createEvent, fireEvent, render, screen } from '@testing-library/react';
import { formatLocaleNumber, parseLocaleNumber } from '../src';
import { MoneyField, NumberField, type NumberFieldProps } from '../src/ui';

afterEach(cleanup);

describe('parseLocaleNumber', () => {
  it.each([
    ['785,16', 785.16],
    ['785.16', 785.16],
    ['1.785,16', 1785.16],
    ['1.785', 1785],
    ['1785', 1785],
    ['1.500,50', 1500.5],
    ['1500,50', 1500.5],
    ['1.500', 1500],
    ['1.234.567', 1234567],
    ['1.234.567,8', 1234567.8],
    ['1500.5', 1500.5],
    ['1.50', 1.5],
    ['15.0000', 15],
    ['1234.567', 1234.567],
    ['0.125', 0.125],
    ['0,125', 0.125],
    ['$ 1.500,50', 1500.5],
    ['$\u00a01.500,50', 1500.5],
    [' 1500.5 ', 1500.5],
    ['12,5 %', 12.5],
    ['-3', -3],
    ['-1.500,5', -1500.5],
    ['$ -5', -5],
    [',5', 0.5],
    ['.5', 0.5],
    ['5,', 5],
    ['5.', 5],
    ['0', 0],
    ['007', 7],
  ])('«%s» es %s', (text, value) => {
    expect(parseLocaleNumber(text)).toBe(value);
  });

  it.each([
    '',
    ' ',
    '$',
    '-',
    ',',
    '.',
    'hola',
    '12a',
    '1,2,3',
    '1,500.50',
    '1..5',
    '1.234.56',
    '--5',
    '5-',
    '+5',
    '1e3',
    'Infinity',
    'NaN',
    '0x10',
    '9'.repeat(400),
  ])('«%s» no es un número', (text) => {
    expect(parseLocaleNumber(text)).toBeNull();
  });

  it('redondea a los decimales pedidos sin errores de coma flotante', () => {
    expect(parseLocaleNumber('1,005', { decimals: 2 })).toBe(1.01);
    expect(parseLocaleNumber('-1,005', { decimals: 2 })).toBe(-1.01);
    expect(parseLocaleNumber('1,004', { decimals: 2 })).toBe(1);
    expect(parseLocaleNumber('12,5', { decimals: 0 })).toBe(13);
    expect(parseLocaleNumber('0,0000001', { decimals: 2 })).toBe(0);
  });

  it('con tres decimales o más, un único punto seguido de tres cifras es el decimal', () => {
    expect(parseLocaleNumber('1.500', { decimals: 3 })).toBe(1.5);
    expect(parseLocaleNumber('1.500', { decimals: 4 })).toBe(1.5);
    expect(parseLocaleNumber('1.500', { decimals: 2 })).toBe(1500);
    expect(parseLocaleNumber('1.234.567', { decimals: 3 })).toBe(1234567);
    expect(parseLocaleNumber('1.500,25', { decimals: 3 })).toBe(1500.25);
  });

  it('no devuelve cero negativo', () => {
    expect(Object.is(parseLocaleNumber('-0'), 0)).toBe(true);
  });
});

describe('formatLocaleNumber', () => {
  it('escribe en es-AR con miles', () => {
    expect(formatLocaleNumber(1500.5, { minDecimals: 2 })).toBe('1.500,50');
    expect(formatLocaleNumber(1500.5)).toBe('1.500,5');
    expect(formatLocaleNumber(1234567)).toBe('1.234.567');
    expect(formatLocaleNumber(-1500)).toBe('-1.500');
    expect(formatLocaleNumber(100)).toBe('100');
  });

  it('sin agrupar, para editar', () => {
    expect(formatLocaleNumber(1500.5, { grouping: false })).toBe('1500,5');
  });

  it('respeta máximo y mínimo de decimales', () => {
    expect(formatLocaleNumber(1.005, { decimals: 2 })).toBe('1,01');
    expect(formatLocaleNumber(1.23456)).toBe('1,23456');
    expect(formatLocaleNumber(0.1 + 0.2)).toBe('0,3');
    expect(formatLocaleNumber(7, { decimals: 0, minDecimals: 2 })).toBe('7');
    expect(formatLocaleNumber(-0.001, { decimals: 2 })).toBe('0');
  });

  it('sin valor no escribe nada', () => {
    expect(formatLocaleNumber(null)).toBe('');
    expect(formatLocaleNumber(undefined as unknown as null)).toBe('');
    expect(formatLocaleNumber(Number.NaN)).toBe('');
  });
});

type Props = Partial<NumberFieldProps> & { initial?: number | null; spy?: (value: number | null) => void };

function Controlled({ initial = null, spy, ...props }: Props) {
  const [value, setValue] = useState<number | null>(initial);
  return (
    <NumberField
      label="Demora"
      {...props}
      value={value}
      onChange={(next) => {
        spy?.(next);
        setValue(next);
      }}
    />
  );
}

const input = () => screen.getByLabelText(/^(Demora|Importe)/, { selector: 'input' }) as HTMLInputElement;
const focus = () => fireEvent.focus(input());
const blur = () => fireEvent.blur(input());
const type = (text: string) => fireEvent.change(input(), { target: { value: text } });
const paste = (text: string) => fireEvent.paste(input(), { clipboardData: { getData: () => text } });
const key = (name: string, init: object = {}) => {
  const event = createEvent.keyDown(input(), { key: name, ...init });
  fireEvent(input(), event);
  return event;
};

describe('NumberField', () => {
  it('es un campo de texto con teclado numérico', () => {
    const { rerender } = render(<Controlled />);
    expect(input()).toHaveAttribute('type', 'text');
    expect(input()).toHaveAttribute('inputmode', 'decimal');
    rerender(<Controlled decimals={0} />);
    expect(input()).toHaveAttribute('inputmode', 'numeric');
  });

  it('informa el número mientras se escribe y null al vaciar', () => {
    const spy = vi.fn();
    render(<Controlled spy={spy} />);
    focus();
    type('1');
    type('12');
    type('12,');
    type('12,5');
    expect(input()).toHaveValue('12,5');
    expect(spy).toHaveBeenLastCalledWith(12.5);
    type('');
    expect(spy).toHaveBeenLastCalledWith(null);
  });

  it('no avisa si el número no cambió', () => {
    const spy = vi.fn();
    render(<Controlled spy={spy} initial={12} />);
    focus();
    type('12,');
    blur();
    expect(spy).not.toHaveBeenCalled();
  });

  it('al enfocar muestra la versión para editar, toda seleccionada; al salir, la formateada', () => {
    render(<Controlled initial={1500.5} minDecimals={2} />);
    expect(input()).toHaveValue('1.500,50');
    focus();
    expect(input()).toHaveValue('1500,5');
    expect(input().selectionStart).toBe(0);
    expect(input().selectionEnd).toBe(6);
    blur();
    expect(input()).toHaveValue('1.500,50');
  });

  it('el clic que enfoca no deshace la selección; el siguiente sí mueve el cursor', () => {
    render(<Controlled initial={15} />);
    focus();
    const first = createEvent.mouseUp(input());
    fireEvent(input(), first);
    expect(first.defaultPrevented).toBe(true);
    const second = createEvent.mouseUp(input());
    fireEvent(input(), second);
    expect(second.defaultPrevented).toBe(false);
  });

  it('si se entró con el teclado, el primer clic ya mueve el cursor', () => {
    render(<Controlled initial={15} />);
    focus();
    key('ArrowRight');
    const click = createEvent.mouseUp(input());
    fireEvent(input(), click);
    expect(click.defaultPrevented).toBe(false);
  });

  it.each(['a', '12a', '1 2', '-1', '1,2,3', '1,5.', '1.5,2', '1..'])('no deja escribir «%s»', (text) => {
    const spy = vi.fn();
    render(<Controlled initial={7} min={0} spy={spy} />);
    focus();
    type(text);
    expect(input()).toHaveValue('7');
    expect(spy).not.toHaveBeenCalled();
  });

  it('una tecla que no va no mueve el cursor ni borra lo seleccionado', () => {
    render(<Controlled initial={1234} />);
    focus();
    input().setSelectionRange(1, 3);
    key('a');
    type('1a4');
    expect(input()).toHaveValue('1234');
    expect([input().selectionStart, input().selectionEnd]).toEqual([1, 3]);
  });

  it('admite el menos sólo si min deja negativos', () => {
    const spy = vi.fn();
    const { rerender } = render(<Controlled spy={spy} />);
    focus();
    type('-');
    expect(input()).toHaveValue('-');
    type('-4');
    expect(spy).toHaveBeenLastCalledWith(-4);
    type('');
    rerender(<Controlled min={-10} />);
    type('-2');
    expect(input()).toHaveValue('-2');
    type('');
    rerender(<Controlled min={0} />);
    type('-');
    expect(input()).toHaveValue('');
  });

  it('con decimals={0} no entra ningún separador al escribir', () => {
    render(<Controlled decimals={0} />);
    focus();
    type('15');
    type('15,');
    type('15.');
    expect(input()).toHaveValue('15');
  });

  it('no deja más decimales que decimals', () => {
    render(<Controlled decimals={2} />);
    focus();
    type('3,25');
    type('3,256');
    expect(input()).toHaveValue('3,25');
    type('3.25');
    type('3.256');
    expect(input()).toHaveValue('3.256');
    type('');
    type('1500.50');
    type('1500.505');
    expect(input()).toHaveValue('1500.50');
  });

  it('deja escribir los puntos de miles a mano sin guardar vacío en el medio', () => {
    const spy = vi.fn();
    render(<Controlled decimals={2} spy={spy} />);
    focus();
    for (const text of ['1', '1.', '1.5', '1.50', '1.500', '1.500.', '1.500.0', '1.500.00', '1.500.000']) {
      type(text);
      expect(input()).toHaveValue(text);
    }
    expect(spy).toHaveBeenLastCalledWith(1500000);
    expect(spy).not.toHaveBeenCalledWith(null);
    type('1.500.000,5');
    blur();
    expect(input()).toHaveValue('1.500.000,5');
  });

  it.each([
    ['$ 1.500,50', 1500.5, '1500,5'],
    [' 1500.5 ', 1500.5, '1500,5'],
    ['1.500', 1500, '1500'],
  ])('pegar «%s» funciona', (text, value, shown) => {
    const spy = vi.fn();
    render(<Controlled decimals={2} spy={spy} />);
    focus();
    paste(text);
    expect(spy).toHaveBeenLastCalledWith(value);
    expect(input()).toHaveValue(shown);
  });

  it('pegar en el medio inserta donde está el cursor', () => {
    render(<Controlled initial={19} />);
    focus();
    input().setSelectionRange(1, 1);
    paste('23');
    expect(input()).toHaveValue('1239');
  });

  it.each([
    ['hola', {}],
    ['-5', { min: 0 }],
    ['1,234', { decimals: 2 }],
    ['1,5', { decimals: 0 }],
  ])('pegar «%s» no hace nada', (text, props) => {
    const spy = vi.fn();
    render(<Controlled initial={7} spy={spy} {...props} />);
    focus();
    paste(text);
    expect(input()).toHaveValue('7');
    expect(spy).not.toHaveBeenCalled();
  });

  it('con tres decimales, pegar 1.500 es uno y medio', () => {
    const spy = vi.fn();
    render(<Controlled decimals={3} spy={spy} />);
    focus();
    paste('1.500');
    expect(spy).toHaveBeenLastCalledWith(1.5);
  });

  it.each([
    [{ min: 0, max: 60 }, 'Entre 0 y 60', '61'],
    [{ min: 0, max: 60 }, 'Entre 0 y 60', '-1'],
    [{ min: 1 }, 'Desde 1', '0'],
    [{ max: 20 }, 'Hasta 20', '21'],
    [{ max: 1500 }, 'Hasta 1.500', '1501'],
    [{ min: 1000, max: 1500 }, 'Entre 1.000 y 1.500', '1501'],
  ])('fuera de rango %o avisa «%s» recién al salir, e informa igual', (range, message, typed) => {
    const spy = vi.fn();
    render(<Controlled initial={typed === '-1' ? -1 : null} spy={spy} {...range} />);
    focus();
    if (typed !== '-1') {
      type(typed);
      expect(spy).toHaveBeenLastCalledWith(Number(typed));
    }
    expect(screen.queryByRole('alert')).not.toBeInTheDocument();
    blur();
    expect(screen.getByRole('alert')).toHaveTextContent(message);
    expect(input()).toHaveAttribute('aria-invalid', 'true');
  });

  it('los bordes del rango y el vacío no son error', () => {
    render(<Controlled min={0} max={60} />);
    for (const text of ['0', '60', '']) {
      focus();
      type(text);
      blur();
      expect(screen.queryByRole('alert')).not.toBeInTheDocument();
    }
  });

  it('el foco no se pierde al irse y volver el mensaje de rango', () => {
    render(<Controlled initial={99} max={60} />);
    const field = input();
    expect(screen.getByRole('alert')).toHaveTextContent('Hasta 60');
    field.focus();
    fireEvent.focus(field);
    expect(screen.queryByRole('alert')).not.toBeInTheDocument();
    expect(input()).toBe(field);
    expect(field).toHaveFocus();
    fireEvent.blur(field);
    expect(screen.getByRole('alert')).toBeInTheDocument();
    expect(input()).toBe(field);
  });

  it('el error propio manda sobre el de rango; la ayuda común no', () => {
    const { rerender } = render(<Controlled initial={99} max={60} helperText="En minutos" />);
    expect(screen.getByRole('alert')).toHaveTextContent('Hasta 60');
    rerender(<Controlled initial={99} max={60} helper="Falta guardar" helperTone="error" />);
    expect(screen.getByRole('alert')).toHaveTextContent('Falta guardar');
    rerender(<Controlled initial={99} max={60} helperText="No se pudo guardar" error />);
    expect(screen.getByRole('alert')).toHaveTextContent('No se pudo guardar');
  });

  it('con step las flechas suman y restan sin salir del rango', () => {
    const spy = vi.fn();
    render(<Controlled initial={9} min={0} max={10} step={5} spy={spy} />);
    focus();
    expect(key('ArrowUp').defaultPrevented).toBe(true);
    expect(input()).toHaveValue('10');
    expect(spy).toHaveBeenLastCalledWith(10);
    key('ArrowUp');
    expect(spy).toHaveBeenCalledTimes(1);
    key('ArrowDown');
    key('ArrowDown');
    key('ArrowDown');
    expect(input()).toHaveValue('0');
  });

  it('step con decimales no arrastra errores y desde vacío arranca en cero', () => {
    const spy = vi.fn();
    render(<Controlled step={0.1} spy={spy} />);
    focus();
    key('ArrowUp');
    key('ArrowUp');
    key('ArrowUp');
    expect(spy).toHaveBeenLastCalledWith(0.3);
    expect(input()).toHaveValue('0,3');
  });

  it('sin step, deshabilitado, de sólo lectura o con Ctrl las flechas no hacen nada', () => {
    const spy = vi.fn();
    const { rerender } = render(<Controlled initial={5} spy={spy} />);
    focus();
    expect(key('ArrowUp').defaultPrevented).toBe(false);
    rerender(<Controlled initial={5} spy={spy} step={1} readOnly />);
    key('ArrowUp');
    rerender(<Controlled initial={5} spy={spy} step={1} disabled />);
    key('ArrowUp');
    rerender(<Controlled initial={5} spy={spy} step={1} />);
    key('ArrowUp', { ctrlKey: true });
    expect(spy).not.toHaveBeenCalled();
  });

  it('un cambio de afuera mientras se edita se ve; el eco de lo escrito no pisa', () => {
    const { rerender } = render(<NumberField label="Demora" value={1} onChange={vi.fn()} />);
    focus();
    type('1,50');
    rerender(<NumberField label="Demora" value={1.5} onChange={vi.fn()} />);
    expect(input()).toHaveValue('1,50');
    rerender(<NumberField label="Demora" value={40} onChange={vi.fn()} />);
    expect(input()).toHaveValue('40');
    rerender(<NumberField label="Demora" value={null} onChange={vi.fn()} />);
    expect(input()).toHaveValue('');
  });

  it('prefijo y sufijo se ven adentro, describen al campo y no son parte del valor', () => {
    render(<Controlled initial={15} suffix="min" prefix="≈" helperText="Desde que llega" />);
    expect(input()).toHaveValue('15');
    expect(input()).toHaveAccessibleDescription('≈ min Desde que llega');
    expect(screen.getByText('min')).toHaveClass('pointer-events-none');
    expect(input().style.paddingLeft).not.toBe('');
    expect(input().style.paddingRight).not.toBe('');
  });

  it('con sufijo o prefijo la etiqueta queda arriba para no montarse', () => {
    const { rerender } = render(<Controlled suffix="min" />);
    expect(screen.getByText('Demora')).toHaveClass('top-0');
    expect(screen.getByText('Demora')).not.toHaveClass('top-1/2');
    rerender(<Controlled />);
    expect(screen.getByText('Demora')).toHaveClass('top-1/2');
  });

  it('el lugar del sufijo sale de su ancho', () => {
    const width = vi.spyOn(HTMLElement.prototype, 'offsetWidth', 'get').mockReturnValue(70);
    render(<Controlled suffix="bioquímico" />);
    expect(input().style.paddingRight).toBe('90px');
    expect(input().style.paddingLeft).toBe('');
    cleanup();
    render(<MoneyField value={null} onChange={vi.fn()} />);
    expect(input().style.paddingLeft).toBe('90px');
    width.mockRestore();
  });

  it('si el texto fijo cambia de tamaño (carga la tipografía) se vuelve a medir', () => {
    const observers: { run: () => void; element?: Element; off: boolean }[] = [];
    vi.stubGlobal(
      'ResizeObserver',
      class {
        entry: (typeof observers)[number];
        constructor(run: () => void) {
          this.entry = { run, off: false };
          observers.push(this.entry);
        }
        observe(element: Element) {
          this.entry.element = element;
        }
        disconnect() {
          this.entry.off = true;
        }
      },
    );
    const width = vi.spyOn(HTMLElement.prototype, 'offsetWidth', 'get').mockReturnValue(70);
    const { unmount } = render(<Controlled suffix="bioquímico" />);
    const observer = observers.find((item) => item.element?.textContent === 'bioquímico')!;
    width.mockReturnValue(76);
    act(() => observer.run());
    expect(input().style.paddingRight).toBe('96px');
    unmount();
    expect(observer.off).toBe(true);
    width.mockRestore();
    vi.unstubAllGlobals();
  });

  it('el pegado lo maneja el campo; deshabilitado o de sólo lectura no cambia nada', () => {
    const spy = vi.fn();
    const { rerender } = render(<Controlled initial={7} spy={spy} readOnly />);
    focus();
    const event = createEvent.paste(input(), { clipboardData: { getData: () => '12' } });
    fireEvent(input(), event);
    expect(event.defaultPrevented).toBe(true);
    rerender(<Controlled initial={7} spy={spy} disabled />);
    paste('12');
    expect(spy).not.toHaveBeenCalled();
  });

  it('alineado a la izquierda, o a la derecha para tablas; cifras parejas', () => {
    const { rerender } = render(<Controlled />);
    expect(input()).toHaveClass('tabular-nums');
    expect(input()).not.toHaveClass('text-end');
    rerender(<Controlled align="end" />);
    expect(input()).toHaveClass('text-end');
  });

  it('pasan compact, disabled, required, name, id, ref y los eventos', () => {
    const ref = createRef<HTMLInputElement>();
    const onFocus = vi.fn();
    const onBlur = vi.fn();
    const onKeyDown = vi.fn();
    const onPaste = vi.fn();
    render(
      <NumberField
        ref={ref}
        label="Demora"
        value={null}
        onChange={vi.fn()}
        compact
        required
        name="demora"
        id="campo"
        onFocus={onFocus}
        onBlur={onBlur}
        onKeyDown={onKeyDown}
        onPaste={onPaste}
      />,
    );
    expect(ref.current).toBe(input());
    expect(input()).toHaveClass('h-10');
    expect(input()).toBeRequired();
    expect(input()).toHaveAttribute('name', 'demora');
    expect(input()).toHaveAttribute('id', 'campo');
    focus();
    key('1');
    paste('1');
    blur();
    for (const handler of [onFocus, onBlur, onKeyDown, onPaste]) expect(handler).toHaveBeenCalledTimes(1);
    cleanup();
    render(<Controlled disabled />);
    expect(input()).toBeDisabled();
  });
});

describe('MoneyField', () => {
  it('trae $, dos decimales, desde 0 y «Importe»', () => {
    const spy = vi.fn();
    render(<MoneyField value={1500.5} onChange={spy} />);
    expect(input()).toHaveValue('1.500,50');
    expect(input()).toHaveAccessibleName('Importe');
    expect(input()).toHaveAccessibleDescription('$');
    focus();
    type('1,234');
    type('-1');
    expect(spy).not.toHaveBeenCalled();
    type('0');
    expect(spy).toHaveBeenLastCalledWith(0);
  });

  it('cero vale y vacío es null; la etiqueta se puede cambiar', () => {
    const { rerender } = render(<MoneyField label="Importe del coseguro" value={0} onChange={vi.fn()} />);
    expect(input()).toHaveValue('0,00');
    expect(screen.queryByRole('alert')).not.toBeInTheDocument();
    rerender(<MoneyField label="Importe del coseguro" value={null} onChange={vi.fn()} />);
    expect(input()).toHaveValue('');
  });
});
