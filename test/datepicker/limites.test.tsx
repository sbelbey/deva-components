import '@testing-library/jest-dom/vitest';
import { useState } from 'react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { act, cleanup, fireEvent, render, screen, within } from '@testing-library/react';
import { dateError, DatePicker, Dialog, type DatePickerProps } from '../../src/ui';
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
}: { initial?: string; spy?: (v: string) => void } & Partial<DatePickerProps>) {
  const [value, setValue] = useState(initial);
  return (
    <DatePicker
      label="Fecha"
      outputFormat="date"
      {...props}
      value={value}
      onChange={(next) => {
        spy?.(next);
        setValue(next);
      }}
    />
  );
}
const group = () => screen.getByRole('group', { name: 'Fecha' });
const shown = () => ['Día, Fecha', 'Mes, Fecha', 'Año, Fecha'].map((n) => spin(n).textContent).join('-');
const open = () => click('Elegir fecha');
const grid = () => screen.getByRole('grid');
const title = (name: RegExp) => screen.getByRole('button', { name });
const focused = () => document.activeElement?.getAttribute('aria-label');

describe('RePág y AvPág con días que el otro mes no tiene', () => {
  it.each([
    ['2026-03-31', 'PageUp', '28 de febrero de 2026'],
    ['2026-05-31', 'PageUp', '30 de abril de 2026'],
    ['2026-01-31', 'PageDown', '28 de febrero de 2026'],
    ['2028-01-31', 'PageDown', '29 de febrero de 2028'],
    ['2026-12-31', 'PageDown', '31 de enero de 2027'],
  ])('%s con %s va al %s', (value, key, expected) => {
    render(<Field initial={value} />);
    open();
    fireEvent.keyDown(grid(), { key });
    expect(focused()).toBe(expected);
  });

  it('las flechas pasan del 31 de diciembre al 1 de enero', () => {
    render(<Field initial="2026-12-31" />);
    open();
    fireEvent.keyDown(grid(), { key: 'ArrowRight' });
    expect(focused()).toBe('1 de enero de 2027');
  });
});

describe('días apagados', () => {
  it('se puede parar en ellos (aria-disabled) pero no elegirlos', () => {
    const spy = vi.fn();
    render(<Field initial="2026-12-22" disableFuture spy={spy} />);
    open();
    fireEvent.keyDown(grid(), { key: 'PageDown' });
    expect(focused()).toBe('22 de enero de 2027');
    const day = cell('22 de enero de 2027');
    expect(day).toHaveAttribute('aria-disabled', 'true');
    expect(day).not.toBeDisabled();
    fireEvent.click(day);
    expect(spy).not.toHaveBeenCalled();
    expect(screen.getByRole('dialog')).toBeInTheDocument();
    press('ArrowRight');
    expect(focused()).toBe('23 de enero de 2027');
    press('Escape');
    expect(screen.queryByRole('dialog')).toBeNull();
    expect(focused()).toBe('Elegir fecha');
  });

  it('un día posible no lleva aria-disabled', () => {
    render(<Field initial="2026-12-21" disableFuture />);
    open();
    expect(cell('22 de diciembre de 2026')).not.toHaveAttribute('aria-disabled');
    expect(cell('23 de diciembre de 2026')).toHaveAttribute('aria-disabled', 'true');
  });
});

describe('lista de años', () => {
  const openYears = () => {
    open();
    fireEvent.click(title(/Diciembre 2026/));
  };
  const option = (year: number) => screen.getByRole('option', { name: String(year) });

  it('es una sola parada de Tab y arranca en el año que se ve', () => {
    render(<Field initial="2026-12-22" />);
    openYears();
    const options = screen.getAllByRole('option');
    expect(options.filter((o) => o.tabIndex === 0)).toEqual([option(2026)]);
    expect(document.activeElement).toBe(option(2026));
  });

  it('se recorre con flechas, Inicio y Fin', () => {
    render(<Field initial="2026-12-22" />);
    openYears();
    press('ArrowRight');
    expect(document.activeElement).toBe(option(2027));
    press('ArrowDown');
    expect(document.activeElement).toBe(option(2031));
    press('ArrowLeft');
    press('ArrowUp');
    expect(document.activeElement).toBe(option(2026));
    expect(option(2026).tabIndex).toBe(0);
    press('Home');
    expect(document.activeElement).toBe(option(1900));
    press('ArrowLeft');
    expect(document.activeElement).toBe(option(1900));
    press('End');
    expect(document.activeElement).toBe(option(2099));
    press('ArrowDown');
    expect(document.activeElement).toBe(option(2099));
  });

  it('al elegir un año el foco vuelve a la grilla', () => {
    render(<Field initial="2026-12-22" />);
    openYears();
    fireEvent.click(option(2024));
    expect(focused()).toBe('1 de diciembre de 2024');
    press('ArrowRight');
    expect(focused()).toBe('2 de diciembre de 2024');
  });

  it('muestra sólo los años con algún día posible y acomoda el mes', () => {
    const spy = vi.fn();
    render(<Field initial="2026-12-22" minDate="2025-06-10" maxDate="2027-02-05" spy={spy} />);
    openYears();
    expect(screen.getAllByRole('option').map((o) => o.textContent)).toEqual(['2025', '2026', '2027']);
    fireEvent.click(option(2027));
    expect(title(/Febrero 2027/)).toBeInTheDocument();
  });
});

describe('límites', () => {
  it('apaga los días antes de minDate y después de maxDate', () => {
    render(<Field initial="2026-12-15" minDate="2026-12-10" maxDate="2026-12-20T03:00:00.000Z" />);
    open();
    const off = (d: number) => cell(`${d} de diciembre de 2026`).getAttribute('aria-disabled');
    expect([off(9), off(10), off(20), off(21)]).toEqual(['true', null, null, 'true']);
  });

  it('con varios límites vale el más estricto', () => {
    render(<Field initial="2026-12-22" minDate="2026-12-01" maxDate="2027-01-10" disablePast disableFuture />);
    open();
    const off = (d: number) => cell(`${d} de diciembre de 2026`).getAttribute('aria-disabled');
    expect([off(21), off(22), off(23)]).toEqual(['true', null, 'true']);
  });

  it('isDateDisabled recibe AAAA-MM-DD y apaga esos días', () => {
    const seen: string[] = [];
    render(
      <Field
        initial="2026-12-22"
        isDateDisabled={(date) => {
          seen.push(date);
          return date === '2026-12-27';
        }}
      />,
    );
    open();
    expect(seen).toContain('2026-12-05');
    expect(cell('27 de diciembre de 2026')).toHaveAttribute('aria-disabled', 'true');
    expect(cell('26 de diciembre de 2026')).not.toHaveAttribute('aria-disabled');
  });

  it('el mes anterior y el siguiente se apagan si el mes queda afuera entero', () => {
    render(<Field initial="2026-12-22" minDate="2026-12-10" maxDate="2027-01-01" />);
    open();
    const prev = () => screen.getByRole('button', { name: 'Mes anterior' });
    const next = () => screen.getByRole('button', { name: 'Mes siguiente' });
    expect(prev()).toHaveAttribute('aria-disabled', 'true');
    expect(next()).not.toHaveAttribute('aria-disabled');
    fireEvent.click(prev());
    expect(title(/Diciembre 2026/)).toBeInTheDocument();
    fireEvent.click(next());
    expect(title(/Enero 2027/)).toBeInTheDocument();
    expect(next()).toHaveAttribute('aria-disabled', 'true');
  });

  it('al pasar de mes con el botón el foco cae en un día posible', () => {
    render(<Field initial="2026-11-20" minDate="2026-11-01" maxDate="2027-03-01" />);
    open();
    click('Mes siguiente');
    expect(focused()).toBe('1 de diciembre de 2026');
    cleanup();
    render(<Field initial="2027-01-20" minDate="2026-12-10" />);
    open();
    click('Mes anterior');
    expect(focused()).toBe('10 de diciembre de 2026');
  });

  it('sin fecha y con el mínimo más adelante, el calendario abre en el mes del mínimo', () => {
    render(<Field minDate="2027-03-15" />);
    open();
    expect(title(/Marzo 2027/)).toBeInTheDocument();
    expect(focused()).toBe('15 de marzo de 2027');
  });
});

describe('dateError', () => {
  it.each([
    ['2026-12-23', { disableFuture: true }, 'Tiene que ser hasta hoy'],
    ['2026-12-22', { disableFuture: true }, null],
    ['2026-12-21', { disablePast: true }, 'Tiene que ser desde hoy'],
    ['2026-12-22', { disablePast: true }, null],
    ['2026-11-30', { minDate: '2026-12-01' }, 'Tiene que ser desde el 01-12-2026'],
    ['2026-12-01', { minDate: '2026-12-01' }, null],
    ['2027-01-01', { maxDate: '2026-12-31' }, 'Tiene que ser hasta el 31-12-2026'],
    ['2026-12-31', { maxDate: '2026-12-31' }, null],
    ['2026-12-27', { isDateDisabled: (d: string) => d === '2026-12-27' }, 'Ese día no se puede elegir'],
    ['2026-12-27T03:00:00.000Z', { isDateDisabled: (d: string) => d === '2026-12-27' }, 'Ese día no se puede elegir'],
    ['2026-12-01', { minDate: '2026-12-10', disablePast: true }, 'Tiene que ser desde hoy'],
    ['2026-12-23', { minDate: '2026-12-30', disablePast: true }, 'Tiene que ser desde el 30-12-2026'],
    ['2026-12-23', { maxDate: '2026-12-10', disableFuture: true }, 'Tiene que ser hasta el 10-12-2026'],
    ['2026-12-23', { maxDate: '2026-12-30', disableFuture: true }, 'Tiene que ser hasta hoy'],
    ['', { disableFuture: true }, null],
    ['cualquier cosa', { disableFuture: true }, null],
  ])('%s con %o → %s', (date, limits, expected) => {
    expect(dateError(date, limits)).toBe(expected);
  });
});

describe('fecha fuera de rango escrita a mano', () => {
  it('avisa la fecha igual, no molesta mientras se escribe y marca el error al salir', () => {
    const spy = vi.fn();
    render(<Field disableFuture spy={spy} />);
    act(() => spin('Día, Fecha').focus());
    typeKeys('01012099');
    expect(spy).toHaveBeenLastCalledWith('2099-01-01');
    expect(screen.queryByText('Tiene que ser hasta hoy')).toBeNull();
    expect(spin('Año, Fecha')).not.toHaveAttribute('aria-invalid');
    act(() => leave());
    expect(screen.getByRole('alert')).toHaveTextContent('Tiene que ser hasta hoy');
    expect(group()).toHaveAccessibleDescription('Tiene que ser hasta hoy');
    expect(spin('Año, Fecha')).toHaveAttribute('aria-invalid', 'true');
    act(() => spin('Día, Fecha').focus());
    expect(screen.queryByRole('alert')).toBeNull();
  });

  it('pasar de una parte a otra no es salir del campo, y abrir el calendario tampoco', () => {
    render(<Field initial="2099-01-01" disableFuture />);
    act(() => spin('Día, Fecha').focus());
    act(() => spin('Mes, Fecha').focus());
    expect(screen.queryByRole('alert')).toBeNull();
    act(() => screen.getByRole('button', { name: 'Elegir fecha' }).focus());
    open();
    expect(screen.queryByRole('alert')).toBeNull();
    press('Escape');
    act(() => leave());
    expect(screen.getByRole('alert')).toHaveTextContent('Tiene que ser hasta hoy');
  });

  it('una fecha que ya venía fuera de rango no se reclama sin haber entrado al campo', () => {
    render(<Field initial="2099-01-01" disableFuture />);
    expect(screen.queryByRole('alert')).toBeNull();
  });

  it('el motivo reemplaza a la ayuda común, y al corregir vuelve la ayuda', () => {
    render(<Field initial="2099-01-01" disableFuture helperText="Fecha del turno" />);
    expect(group()).toHaveAccessibleDescription('Fecha del turno');
    act(() => spin('Día, Fecha').focus());
    act(() => leave());
    expect(group()).toHaveAccessibleDescription('Tiene que ser hasta hoy');
    expect(screen.queryByText('Fecha del turno')).toBeNull();
    expect(spin('Día, Fecha')).toHaveAttribute('aria-invalid', 'true');
    act(() => spin('Año, Fecha').focus());
    typeKeys('2020');
    act(() => leave());
    expect(group()).toHaveAccessibleDescription('Fecha del turno');
    expect(spin('Día, Fecha')).not.toHaveAttribute('aria-invalid');
  });

  it('con `error` manda el texto de la app; sin texto, se ve el motivo', () => {
    render(<Field initial="2099-01-01" disableFuture error helperText="Ese turno ya está dado" />);
    act(() => spin('Día, Fecha').focus());
    act(() => leave());
    expect(group()).toHaveAccessibleDescription('Ese turno ya está dado');
    expect(screen.queryByText('Tiene que ser hasta hoy')).toBeNull();
    cleanup();
    render(<Field initial="2099-01-01" disableFuture error />);
    expect(screen.queryByRole('alert')).toBeNull();
    act(() => spin('Día, Fecha').focus());
    act(() => leave());
    expect(screen.getByRole('alert')).toHaveTextContent('Tiene que ser hasta hoy');
    expect(spin('Día, Fecha')).toHaveAttribute('aria-invalid', 'true');
  });
});

describe('feriados', () => {
  const holidays = [{ date: '2026-12-25', name: 'Navidad' }, '2026-12-08', { date: '2027-01-01', name: 'Año Nuevo' }];

  it('el día lo dice, no queda apagado y abajo está la lista del mes', () => {
    const spy = vi.fn();
    render(<Field initial="2026-12-22" holidays={holidays} spy={spy} />);
    open();
    const list = screen.getByRole('list', { name: 'Feriados del mes' });
    expect(
      within(list)
        .getAllByRole('listitem')
        .map((i) => i.textContent),
    ).toEqual(['8 · Feriado', '25 · Navidad']);
    expect(cell('8 de diciembre de 2026, feriado')).toBeInTheDocument();
    const christmas = cell('25 de diciembre de 2026, feriado: Navidad');
    expect(christmas).toHaveAttribute('data-holiday');
    expect(christmas).not.toHaveAttribute('aria-disabled');
    expect(cell('24 de diciembre de 2026')).not.toHaveAttribute('data-holiday');
    fireEvent.click(christmas);
    expect(spy).toHaveBeenCalledWith('2026-12-25');
  });

  it('la lista sigue al mes que se ve y sin feriados no aparece', () => {
    render(<Field initial="2026-12-22" holidays={holidays} />);
    open();
    click('Mes siguiente');
    expect(screen.getByRole('list', { name: 'Feriados del mes' })).toHaveTextContent('1 · Año Nuevo');
    click('Mes siguiente');
    expect(screen.queryByRole('list')).toBeNull();
  });
});

describe('pegar y copiar', () => {
  it.each([
    ['22/12/2026', '2026-12-22'],
    ['22-12-2026', '2026-12-22'],
    ['22.12.2026', '2026-12-22'],
    [' 2/3/2026 ', '2026-03-02'],
    ['2026-12-22', '2026-12-22'],
    ['22/12/26', '2026-12-22'],
    ['22/12/36', '2036-12-22'],
    ['22/12/37', '1937-12-22'],
    ['22/12/75', '1975-12-22'],
    ['29/02/2028', '2028-02-29'],
  ])('pegar «%s» deja %s', (text, expected) => {
    const spy = vi.fn();
    render(<Field spy={spy} />);
    expect(paste(spin('Mes, Fecha'), text)).toBe(false);
    expect(spy).toHaveBeenCalledWith(expected);
  });

  it.each(['hola', '29/02/2026', '31/04/2026', '22/12', '22/12-2026', '22/13/2026', '1/1/1800', '22/12/202'])(
    'pegar «%s» no hace nada',
    (text) => {
      const spy = vi.fn();
      render(<Field initial="2026-11-09" spy={spy} />);
      paste(spin('Día, Fecha'), text);
      expect(spy).not.toHaveBeenCalled();
      expect(shown()).toBe('09-11-2026');
    },
  );

  it('pegar sobre el botón del campo también vale, y deshabilitado no', () => {
    const spy = vi.fn();
    render(<Field spy={spy} />);
    paste(screen.getByRole('button', { name: 'Elegir fecha' }), '22/12/2026');
    expect(spy).toHaveBeenCalledWith('2026-12-22');
    cleanup();
    spy.mockClear();
    render(<Field spy={spy} disabled />);
    paste(spin('Día, Fecha'), '22/12/2026');
    expect(spy).not.toHaveBeenCalled();
  });

  it('copiar lleva la fecha entera', () => {
    render(<Field initial="2026-12-22" />);
    const setData = vi.fn();
    expect(fireEvent.copy(spin('Mes, Fecha'), { clipboardData: { setData } })).toBe(false);
    expect(setData).toHaveBeenCalledWith('text/plain', '22-12-2026');
  });

  it('con la fecha a medias no se copia nada propio', () => {
    render(<Field />);
    const setData = vi.fn();
    expect(fireEvent.copy(spin('Mes, Fecha'), { clipboardData: { setData } })).toBe(true);
    expect(setData).not.toHaveBeenCalled();
  });
});

describe('borrar', () => {
  it('con clearable y valor hay un botón que vacía y deja el foco en el campo', () => {
    const spy = vi.fn();
    render(<Field initial="2026-12-22" clearable spy={spy} />);
    click('Borrar la fecha');
    expect(spy).toHaveBeenCalledWith('');
    expect(shown()).toBe('DD-MM-AAAA');
    expect(document.activeElement).toBe(spin('Día, Fecha'));
    expect(screen.queryByRole('button', { name: 'Borrar la fecha' })).toBeNull();
  });

  it('sin clearable, vacío o deshabilitado no está', () => {
    render(<Field initial="2026-12-22" />);
    expect(screen.queryByRole('button', { name: /Borrar/ })).toBeNull();
    cleanup();
    render(<Field clearable />);
    expect(screen.queryByRole('button', { name: /Borrar/ })).toBeNull();
    cleanup();
    render(<Field initial="2026-12-22" clearable disabled />);
    expect(screen.queryByRole('button', { name: /Borrar/ })).toBeNull();
  });
});

describe('dentro de un fieldset deshabilitado', () => {
  const Blocked = ({ off, spy }: { off: boolean; spy?: (v: string) => void }) => (
    <fieldset disabled={off}>
      <Field initial="2026-12-22" clearable spy={spy} />
    </fieldset>
  );

  it('las partes no reciben foco ni teclas, y no se puede pegar ni borrar', () => {
    const spy = vi.fn();
    render(<Blocked off spy={spy} />);
    const day = spin('Día, Fecha');
    expect(day.tabIndex).toBe(-1);
    expect(day).toHaveAttribute('aria-disabled', 'true');
    fireEvent.keyDown(day, { key: 'ArrowUp' });
    paste(day, '01/01/2026');
    expect(spy).not.toHaveBeenCalled();
    expect(screen.queryByRole('button', { name: /Borrar/ })).toBeNull();
    expect(screen.getByRole('button', { name: 'Elegir fecha' })).toBeDisabled();
  });

  it('al habilitarse vuelve a andar, y al deshabilitarse con el calendario abierto se cierra', () => {
    const { rerender } = render(<Blocked off />);
    rerender(<Blocked off={false} />);
    expect(spin('Día, Fecha').tabIndex).toBe(0);
    open();
    rerender(<Blocked off />);
    expect(screen.queryByRole('dialog')).toBeNull();
    expect(spin('Día, Fecha').tabIndex).toBe(-1);
  });
});

describe('dentro de un diálogo', () => {
  it('Escape con el calendario abierto cierra el calendario y no el diálogo', () => {
    const onClose = vi.fn();
    render(
      <Dialog open title="Turno" onClose={onClose}>
        <Field initial="2026-12-22" />
      </Dialog>,
    );
    open();
    press('Escape');
    expect(screen.queryByRole('dialog', { name: 'Calendario' })).toBeNull();
    expect(onClose).not.toHaveBeenCalled();
    open();
    act(() => spin('Día, Fecha').focus());
    press('Escape');
    expect(screen.queryByRole('dialog', { name: 'Calendario' })).toBeNull();
    expect(onClose).not.toHaveBeenCalled();
    press('Escape');
    expect(onClose).toHaveBeenCalledTimes(1);
  });

  it('salir del calendario con Tab lo cierra y el foco queda en el botón', () => {
    render(<Field initial="2026-12-22" />);
    open();
    press('Tab');
    expect(screen.queryByRole('dialog')).toBeNull();
    expect(focused()).toBe('Elegir fecha');
  });
});

describe('detalles del campo y del calendario', () => {
  const toggle = () => screen.getByRole('button', { name: 'Elegir fecha' });

  it('el botón dice si está abierto y vuelve a cerrar', () => {
    render(<Field initial="2026-12-22" />);
    expect(toggle()).toHaveAttribute('aria-expanded', 'false');
    open();
    expect(toggle()).toHaveAttribute('aria-expanded', 'true');
    open();
    expect(screen.queryByRole('dialog')).toBeNull();
    expect(toggle()).toHaveAttribute('aria-expanded', 'false');
  });

  it('si el foco se va a otro lado o hay un clic afuera, no vuelve al botón', () => {
    render(
      <>
        <Field initial="2026-12-22" />
        <button type="button">Otro</button>
      </>,
    );
    open();
    act(() => screen.getByRole('button', { name: 'Otro' }).focus());
    expect(screen.queryByRole('dialog')).toBeNull();
    expect(document.activeElement).toBe(screen.getByRole('button', { name: 'Otro' }));
    open();
    fireEvent.mouseDown(document.body);
    expect(screen.queryByRole('dialog')).toBeNull();
    expect(document.activeElement).not.toBe(toggle());
  });

  it('mientras el foco va de una parte a otra no se ha salido del campo: el error no parpadea', () => {
    render(<Field initial="2099-01-01" disableFuture />);
    act(() => spin('Día, Fecha').focus());
    // Sólo la mitad de la mudanza: se fue del día y todavía no llegó al mes.
    fireEvent.focusOut(spin('Día, Fecha'), { relatedTarget: spin('Mes, Fecha') });
    expect(screen.queryByRole('alert')).toBeNull();
  });

  it('un fieldset que se deshabilita sin que el campo se vuelva a dibujar también lo apaga', async () => {
    const { container } = render(
      <fieldset>
        <Field initial="2026-12-22" />
      </fieldset>,
    );
    const fieldset = container.querySelector('fieldset') as HTMLFieldSetElement;
    await act(async () => {
      fieldset.disabled = true;
    });
    expect(spin('Día, Fecha').tabIndex).toBe(-1);
  });

  it('vaciar lo que nunca fue una fecha no avisa, y el padre en vacío no pisa lo que se está escribiendo', () => {
    const spy = vi.fn();
    const { rerender } = render(<DatePicker label="Fecha" value={null} onChange={spy} />);
    act(() => spin('Día, Fecha').focus());
    typeKeys('15');
    rerender(<DatePicker label="Fecha" value="" onChange={spy} />);
    expect(spin('Día, Fecha')).toHaveTextContent('15');
    act(() => spin('Día, Fecha').focus());
    press('Backspace');
    expect(spy).not.toHaveBeenCalled();
  });

  it('una letra no vuelve a avisar la fecha', () => {
    const spy = vi.fn();
    render(<DatePicker label="Fecha" value="2026-12-22" outputFormat="date" onChange={spy} />);
    act(() => spin('Día, Fecha').focus());
    press('ArrowUp');
    press('a');
    expect(spy).toHaveBeenCalledTimes(1);
  });

  it('el campo escondido usa el mismo formato que se avisa', () => {
    const { container } = render(
      <DatePicker label="Fecha" name="retiro" value="2026-12-22" onChange={() => undefined} />,
    );
    expect(container.querySelector<HTMLInputElement>('input[name="retiro"]')?.value).toBe('2026-12-22T03:00:00.000Z');
  });

  it('con un navegador de verdad el foco entra igual al día', () => {
    const spy = noFocusWhileHidden();
    render(<Field initial="2026-12-22" />);
    open();
    expect(focused()).toBe('22 de diciembre de 2026');
    spy.mockRestore();
  });

  it('el botón de mes apagado no mueve el foco', () => {
    render(<Field initial="2026-12-22" minDate="2026-12-10" />);
    open();
    click('Mes anterior');
    expect(focused()).toBe('22 de diciembre de 2026');
  });

  it('la lista de años se recorta aunque el calendario esté viendo un año de afuera', () => {
    render(<Field initial="2026-01-15" minDate="2026-01-01" />);
    open();
    fireEvent.keyDown(grid(), { key: 'PageUp' });
    fireEvent.click(title(/Diciembre 2025/));
    const first = screen.getByRole('option', { name: '2026' });
    expect(document.activeElement).toBe(first);
    press('ArrowLeft');
    expect(first.tabIndex).toBe(0);
  });
});

describe('bordes de escritura', () => {
  it('«00» no es un mes: se queda esperando', () => {
    render(<Field />);
    act(() => spin('Mes, Fecha').focus());
    typeKeys('00');
    expect(document.activeElement).toBe(spin('Mes, Fecha'));
  });

  it('un valor de afuera que no se entiende no borra la fecha que se ve', () => {
    const { rerender } = render(<DatePicker label="Fecha" value="2026-12-22" onChange={() => undefined} />);
    rerender(<DatePicker label="Fecha" value="cualquier cosa" onChange={() => undefined} />);
    expect(shown()).toBe('22-12-2026');
  });

  it('compact es el campo bajo sin etiqueta a la vista', () => {
    render(<Field compact />);
    expect(group()).toHaveClass('h-10');
    expect(within(group()).queryByText('Fecha')).toBeNull();
  });
});
