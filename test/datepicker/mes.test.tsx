import '@testing-library/jest-dom/vitest';
import { useState } from 'react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { act, cleanup, fireEvent, render, screen } from '@testing-library/react';
import { Dialog, MonthField, monthError, type MonthFieldProps } from '../../src/ui';
import { cell, click, fixNow, leave, noFocusWhileHidden, paste, press, spin, typeKeys } from './ayudas';

beforeEach(fixNow);
afterEach(() => {
  cleanup();
  vi.useRealTimers();
});

function Field({
  initial = '',
  spy,
  ...props
}: { initial?: string; spy?: (v: string) => void } & Partial<MonthFieldProps>) {
  const [value, setValue] = useState(initial);
  return (
    <MonthField
      label="Mes"
      {...props}
      value={value}
      onChange={(next) => {
        spy?.(next);
        setValue(next);
      }}
    />
  );
}
const month = () => spin('Mes, Mes');
const year = () => spin('Año, Mes');
const focusMonth = () => act(() => month().focus());

describe('MonthField: escribir', () => {
  it('muestra el mes con su nombre', () => {
    render(<Field initial="2026-12" />);
    expect(screen.getByRole('group', { name: 'Mes' })).toHaveTextContent('diciembre de 2026');
    expect(month()).toHaveAttribute('aria-valuetext', 'diciembre');
    expect(month()).toHaveAttribute('aria-valuenow', '12');
  });

  it('con números: 12 y el año avisan AAAA-MM', () => {
    const spy = vi.fn();
    render(<Field spy={spy} />);
    focusMonth();
    typeKeys('12');
    expect(month()).toHaveTextContent('diciembre');
    expect(document.activeElement).toBe(year());
    typeKeys('202');
    expect(spy).not.toHaveBeenCalled();
    typeKeys('6');
    expect(spy).toHaveBeenLastCalledWith('2026-12');
  });

  it('con letras: la primera elige y repetirla pasa al siguiente que empieza igual', () => {
    render(<Field initial="2026-12" />);
    focusMonth();
    press('j');
    expect(month()).toHaveTextContent('junio');
    press('J');
    expect(month()).toHaveTextContent('julio');
    press('j');
    expect(month()).toHaveTextContent('junio');
    press('m');
    expect(month()).toHaveTextContent('marzo');
    press('m');
    expect(month()).toHaveTextContent('mayo');
    press('a');
    expect(month()).toHaveTextContent('abril');
    press('x');
    expect(month()).toHaveTextContent('abril');
    expect(document.activeElement).toBe(month());
  });

  it('una letra elige el primero del año aunque el campo esté en otro que empieza igual', () => {
    render(<Field initial="2026-07" />);
    focusMonth();
    press('j');
    expect(month()).toHaveTextContent('junio');
  });

  it('flechas: el mes da la vuelta, una parte vacía arranca en la de hoy', () => {
    const spy = vi.fn();
    render(<Field spy={spy} />);
    focusMonth();
    press('ArrowUp');
    act(() => year().focus());
    press('ArrowUp');
    expect(spy).toHaveBeenLastCalledWith('2026-12');
    focusMonth();
    press('ArrowUp');
    expect(spy).toHaveBeenLastCalledWith('2026-01');
    press('ArrowDown');
    expect(spy).toHaveBeenLastCalledWith('2026-12');
    press('ArrowRight');
    expect(document.activeElement).toBe(year());
  });

  it('vaciar las dos partes avisa «», y sigue el valor de afuera', () => {
    const spy = vi.fn();
    render(<Field initial="2026-12" spy={spy} />);
    focusMonth();
    press('Backspace');
    expect(spy).not.toHaveBeenCalled();
    expect(month()).toHaveTextContent('Mes');
    act(() => year().focus());
    press('Backspace');
    expect(spy).toHaveBeenCalledWith('');
    cleanup();
    const { rerender } = render(<MonthField label="Mes" value="2026-01" onChange={vi.fn()} />);
    rerender(<MonthField label="Mes" value="2027-05" onChange={vi.fn()} />);
    expect(month()).toHaveTextContent('mayo');
    rerender(<MonthField label="Mes" value="2027-13" onChange={vi.fn()} />);
    rerender(<MonthField label="Mes" value="" onChange={vi.fn()} />);
    expect(month()).toHaveTextContent('Mes');
  });

  it.each([
    ['2026-12', '2026-12'],
    ['12/2026', '2026-12'],
    ['12-2026', '2026-12'],
    [' 3/2026 ', '2026-03'],
  ])('pegar «%s» deja %s', (text, expected) => {
    const spy = vi.fn();
    render(<Field spy={spy} />);
    paste(month(), text);
    expect(spy).toHaveBeenCalledWith(expected);
  });

  it.each(['13/2026', '2026-00', 'diciembre', '12/26', '22/12/2026'])('pegar «%s» no hace nada', (text) => {
    const spy = vi.fn();
    render(<Field spy={spy} />);
    paste(month(), text);
    expect(spy).not.toHaveBeenCalled();
  });

  it('copiar y borrar', () => {
    const spy = vi.fn();
    render(<Field initial="2026-12" clearable spy={spy} />);
    const setData = vi.fn();
    fireEvent.copy(month(), { clipboardData: { setData } });
    expect(setData).toHaveBeenCalledWith('text/plain', '12-2026');
    click('Borrar el mes');
    expect(spy).toHaveBeenCalledWith('');
  });
});

describe('monthError', () => {
  it.each([
    ['2027-01', { disableFuture: true }, 'Tiene que ser hasta el mes actual'],
    ['2026-12', { disableFuture: true }, null],
    ['2026-02', { minMonth: '2026-03' }, 'Tiene que ser desde marzo de 2026'],
    ['2026-03', { minMonth: '2026-03' }, null],
    ['2026-07', { maxMonth: '2026-06' }, 'Tiene que ser hasta junio de 2026'],
    ['2026-06', { maxMonth: '2026-06' }, null],
    ['2027-03', { maxMonth: '2027-06', disableFuture: true }, 'Tiene que ser hasta el mes actual'],
    ['2026-11', { maxMonth: '2026-06', disableFuture: true }, 'Tiene que ser hasta junio de 2026'],
    ['', { disableFuture: true }, null],
  ])('%s con %o → %s', (value, limits, expected) => {
    expect(monthError(value, limits)).toBe(expected);
  });

  it('el campo lo muestra al salir', () => {
    render(<Field disableFuture />);
    focusMonth();
    typeKeys('012027');
    expect(screen.queryByRole('alert')).toBeNull();
    act(() => leave());
    expect(screen.getByRole('alert')).toHaveTextContent('Tiene que ser hasta el mes actual');
  });
});

describe('MonthField: ventanita', () => {
  const open = () => click('Elegir mes');
  const focused = () => document.activeElement?.getAttribute('aria-label');

  it('los doce meses abreviados, con el nombre completo para lectores; el elegido y el actual distinguidos', () => {
    render(<Field initial="2026-03" />);
    open();
    const cells = screen.getAllByRole('gridcell');
    expect(cells.map((c) => c.textContent)).toEqual([
      'Ene',
      'Feb',
      'Mar',
      'Abr',
      'May',
      'Jun',
      'Jul',
      'Ago',
      'Sep',
      'Oct',
      'Nov',
      'Dic',
    ]);
    expect(screen.getAllByRole('row')).toHaveLength(4);
    expect(cell('marzo de 2026')).toHaveAttribute('aria-selected', 'true');
    expect(cell('diciembre de 2026')).toHaveAttribute('aria-current', 'date');
    expect(focused()).toBe('marzo de 2026');
    expect(cells.filter((c) => c.tabIndex === 0)).toEqual([cell('marzo de 2026')]);
  });

  it('elegir avisa, cierra y vuelve al botón', () => {
    const spy = vi.fn();
    render(<Field spy={spy} />);
    open();
    expect(focused()).toBe('diciembre de 2026');
    fireEvent.click(cell('junio de 2026'));
    expect(spy).toHaveBeenCalledWith('2026-06');
    expect(screen.queryByRole('dialog')).toBeNull();
    expect(focused()).toBe('Elegir mes');
  });

  it('flechas, Inicio, Fin, RePág y AvPág', () => {
    render(<Field initial="2026-12" />);
    open();
    press('ArrowRight');
    expect(focused()).toBe('enero de 2027');
    press('ArrowLeft');
    expect(focused()).toBe('diciembre de 2026');
    press('ArrowUp');
    expect(focused()).toBe('septiembre de 2026');
    press('ArrowDown');
    press('ArrowDown');
    expect(focused()).toBe('marzo de 2027');
    press('PageUp');
    expect(focused()).toBe('marzo de 2026');
    press('PageDown');
    press('PageDown');
    expect(focused()).toBe('marzo de 2028');
    press('Home');
    expect(focused()).toBe('enero de 2028');
    press('End');
    expect(focused()).toBe('diciembre de 2028');
    press('Escape');
    expect(screen.queryByRole('dialog')).toBeNull();
  });

  it('los botones de año, y los límites apagan meses y botones', () => {
    const spy = vi.fn();
    render(<Field initial="2026-05" minMonth="2026-03" maxMonth="2027-02" spy={spy} />);
    open();
    const prev = () => screen.getByRole('button', { name: 'Año anterior' });
    const next = () => screen.getByRole('button', { name: 'Año siguiente' });
    expect(prev()).toHaveAttribute('aria-disabled', 'true');
    expect(cell('febrero de 2026')).toHaveAttribute('aria-disabled', 'true');
    expect(cell('marzo de 2026')).not.toHaveAttribute('aria-disabled');
    fireEvent.click(cell('febrero de 2026'));
    fireEvent.click(prev());
    expect(spy).not.toHaveBeenCalled();
    expect(screen.getByText('2026', { selector: '[aria-live]' })).toBeInTheDocument();
    fireEvent.click(next());
    expect(screen.getByText('2027', { selector: '[aria-live]' })).toBeInTheDocument();
    expect(next()).toHaveAttribute('aria-disabled', 'true');
    expect(focused()).toBe('febrero de 2027');
  });

  it('dentro de un diálogo, Escape cierra sólo la ventanita', () => {
    const onClose = vi.fn();
    render(
      <Dialog open title="Informe" onClose={onClose}>
        <Field initial="2026-12" />
      </Dialog>,
    );
    open();
    press('Escape');
    expect(screen.queryByRole('grid')).toBeNull();
    expect(onClose).not.toHaveBeenCalled();
  });
});

describe('detalles del mes', () => {
  it('en el año las letras no escriben, y 13 no es un mes', () => {
    render(<Field initial="2026-12" />);
    act(() => year().focus());
    press('m');
    expect(year()).toHaveTextContent('2026');
    focusMonth();
    typeKeys('13');
    expect(month()).toHaveTextContent('marzo');
  });

  it('moverse no cambia lo elegido, y el botón de año apagado no mueve el foco', () => {
    render(<Field initial="2026-05" minMonth="2026-03" />);
    click('Elegir mes');
    click('Año anterior');
    expect(document.activeElement).toBe(cell('mayo de 2026'));
    press('ArrowRight');
    expect(cell('mayo de 2026')).toHaveAttribute('aria-selected', 'true');
    expect(cell('junio de 2026')).toHaveAttribute('aria-selected', 'false');
  });

  it('con un navegador de verdad el foco entra igual al mes', () => {
    const spy = noFocusWhileHidden();
    render(<Field initial="2026-05" />);
    click('Elegir mes');
    expect(document.activeElement).toBe(cell('mayo de 2026'));
    spy.mockRestore();
  });
});
