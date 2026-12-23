import '@testing-library/jest-dom/vitest';
import { useState } from 'react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { act, cleanup, fireEvent, render, screen } from '@testing-library/react';
import {
  DatePicker,
  DateRangeField,
  MonthField,
  MonthRangeField,
  TimeField,
  TimeRangeField,
  type DatePickerProps,
} from '../../src/ui';
import { cell, click, fixNow, leave, press, spin, typeKeys } from './ayudas';

beforeEach(fixNow);
afterEach(() => {
  cleanup();
  vi.useRealTimers();
});

function Dates({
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
function Times({ initial = '' }: { initial?: string }) {
  const [value, setValue] = useState(initial);
  return <TimeField label="Hora" value={value} onChange={setValue} />;
}
function Months({ initial = '' }: { initial?: string }) {
  const [value, setValue] = useState(initial);
  return <MonthField label="Período" value={value} onChange={setValue} />;
}
const enter = (name: string) => act(() => spin(name).focus());
const exit = () => act(() => leave());
const alert = () => screen.queryByRole('alert')?.textContent ?? null;

describe('algo escrito que no llega a ser un valor', () => {
  it.each([
    ['122026', 'Mes, Fecha', 'La fecha está incompleta'],
    ['31022026', 'Día, Fecha', 'Esa fecha no existe'],
    ['29022026', 'Día, Fecha', 'Esa fecha no existe'],
    ['3102', 'Día, Fecha', 'La fecha está incompleta'],
    ['101220', 'Día, Fecha', 'La fecha está incompleta'],
    ['1012202', 'Día, Fecha', 'La fecha está incompleta'],
    ['10121899', 'Día, Fecha', 'Esa fecha no existe'],
    ['10122100', 'Día, Fecha', 'Esa fecha no existe'],
  ])('fecha «%s» desde %s → «%s», recién al salir y en rojo', (keys, from, message) => {
    const spy = vi.fn();
    render(<Dates spy={spy} helperText="Fecha del turno" />);
    enter(from);
    typeKeys(keys);
    expect(alert()).toBeNull();
    exit();
    expect(alert()).toBe(message);
    expect(spin('Año, Fecha')).toHaveAttribute('aria-invalid', 'true');
    expect(spy).not.toHaveBeenCalled();
  });

  it.each(['00', '0'])('un día o un mes en «%s» está a medio escribir', (keys) => {
    for (const part of ['Día, Fecha', 'Mes, Fecha']) {
      render(<Dates initial="2026-12-10" />);
      enter(part);
      typeKeys(keys);
      exit();
      expect(alert()).toBe('La fecha está incompleta');
      cleanup();
    }
  });

  it('vaciar una parte de una fecha cargada avisa; completarla o vaciar todo lo saca', () => {
    render(<Dates initial="2026-12-10" />);
    enter('Día, Fecha');
    press('Backspace');
    exit();
    expect(alert()).toBe('La fecha está incompleta');
    enter('Día, Fecha');
    typeKeys('15');
    exit();
    expect(alert()).toBeNull();
    for (const part of ['Día, Fecha', 'Mes, Fecha', 'Año, Fecha']) {
      enter(part);
      press('Backspace');
    }
    exit();
    expect(alert()).toBeNull();
  });

  it('pasar sin escribir nada no reclama', () => {
    render(<Dates />);
    enter('Día, Fecha');
    exit();
    expect(alert()).toBeNull();
  });

  it('con `error` de la app manda su texto; sin texto, se ve «incompleta»', () => {
    render(<Dates error helperText="Falta la fecha del turno" />);
    enter('Día, Fecha');
    typeKeys('10');
    exit();
    expect(alert()).toBe('Falta la fecha del turno');
    cleanup();
    render(<Dates error />);
    enter('Día, Fecha');
    typeKeys('10');
    exit();
    expect(alert()).toBe('La fecha está incompleta');
  });

  it.each([
    ['08', 'La hora está incompleta'],
    ['', null],
  ])('hora «%s» → %s', (keys, message) => {
    render(<Times />);
    enter('Hora, Hora');
    typeKeys(keys);
    expect(alert()).toBeNull();
    exit();
    expect(alert()).toBe(message);
  });

  it.each([
    ['12', 'El mes está incompleto'],
    ['12202', 'El mes está incompleto'],
    ['001', 'El mes está incompleto'],
    ['121899', 'Ese mes no existe'],
    ['122100', 'Ese mes no existe'],
  ])('mes «%s» → %s', (keys, message) => {
    render(<Months />);
    enter('Mes, Período');
    typeKeys(keys);
    expect(alert()).toBeNull();
    exit();
    expect(alert()).toBe(message);
  });
});

describe('en los rangos, lo propio del campo se sigue viendo', () => {
  function Range({ from = '', to = '', error }: { from?: string; to?: string; error?: string }) {
    const [value, setValue] = useState({ from, to });
    return <DateRangeField label="Período" value={value} onChange={setValue} error={error} maxDate="2026-12-31" />;
  }

  it('una punta a medias se avisa en su campo, también si ya hay un error del rango', () => {
    render(<Range from="2026-12-20" to="2026-12-10" />);
    enter('Día, Desde');
    press('Backspace');
    exit();
    expect(screen.getAllByRole('alert').map((node) => node.textContent)).toEqual([
      'La fecha está incompleta',
      'La fecha «hasta» es anterior a «desde»',
    ]);
  });

  it('con un error del rango, el motivo de límites no se suma: el común va una sola vez', () => {
    render(<Range from="2027-02-01" to="2027-03-01" error="Sin datos" />);
    enter('Día, Desde');
    exit();
    expect(screen.getAllByRole('alert').map((node) => node.textContent)).toEqual(['Sin datos']);
  });

  it('en el horario, «hasta» a medias dice que está incompleta aunque las horas estén al revés', () => {
    function Shift() {
      const [value, setValue] = useState({ start: '12:00', end: '08:00' });
      return <TimeRangeField label="Turno" value={value} onChange={setValue} />;
    }
    render(<Shift />);
    enter('Minutos, Hasta');
    press('Backspace');
    expect(alert()).toBe('La hora de fin tiene que ser posterior a la de inicio');
    exit();
    expect(screen.getAllByRole('alert').map((node) => node.textContent)).toEqual(['La hora está incompleta']);
  });

  it('con error propio del horario, el motivo de límites no se suma', () => {
    render(
      <TimeRangeField
        label="Turno"
        value={{ start: '07:00', end: '09:00' }}
        onChange={vi.fn()}
        min="08:00"
        error="Se pisa"
      />,
    );
    enter('Hora, Desde');
    exit();
    expect(screen.getAllByRole('alert').map((node) => node.textContent)).toEqual(['Se pisa']);
  });
});

const tap = (target: Element, pointerType = 'touch') => {
  fireEvent.pointerDown(target, { pointerType });
  fireEvent.click(target);
};
const dialog = () => screen.queryByRole('dialog');

describe('toque con el dedo', () => {
  const group = () => screen.getByRole('group', { name: 'Fecha' });

  it.each([
    ['una parte', () => spin('Mes, Fecha')],
    ['el fondo del campo', () => group()],
  ])('en %s abre la ventanita, y otro toque no la cierra', (_, target) => {
    render(<Dates initial="2026-12-10" />);
    tap(target());
    expect(dialog()).not.toBeNull();
    tap(target());
    expect(dialog()).not.toBeNull();
    expect(screen.getByRole('button', { name: 'Elegir fecha' })).toHaveAttribute('aria-expanded', 'true');
  });

  it('hora y mes también', () => {
    render(<Times />);
    tap(spin('Hora, Hora'));
    expect(screen.getByRole('listbox', { name: 'Minutos' })).toBeInTheDocument();
    cleanup();
    render(<Months />);
    tap(spin('Año, Período'));
    expect(screen.getByRole('grid')).toBeInTheDocument();
  });

  it.each(['mouse', 'pen'])('con %s no abre', (pointerType) => {
    render(<Dates />);
    tap(spin('Día, Fecha'), pointerType);
    expect(dialog()).toBeNull();
  });

  it('un clic sin puntero (teclado) no abre, ni después de un toque anterior', () => {
    render(<Dates />);
    fireEvent.click(spin('Día, Fecha'));
    expect(dialog()).toBeNull();
    tap(spin('Día, Fecha'));
    press('Escape');
    fireEvent.click(spin('Día, Fecha'));
    expect(dialog()).toBeNull();
  });

  it('apoyar el dedo sin tocar (arrastrar la página) no abre', () => {
    render(<Dates />);
    fireEvent.pointerDown(spin('Día, Fecha'), { pointerType: 'touch' });
    expect(dialog()).toBeNull();
  });

  it('en el botón del calendario abre y cierra como siempre, y en «Borrar» sólo borra', () => {
    render(<Dates initial="2026-12-10" clearable />);
    const toggle = screen.getByRole('button', { name: 'Elegir fecha' });
    tap(toggle.querySelector('svg') as Element);
    expect(dialog()).not.toBeNull();
    tap(toggle);
    expect(dialog()).toBeNull();
    tap(screen.getByRole('button', { name: 'Borrar la fecha' }));
    expect(dialog()).toBeNull();
    expect(spin('Día, Fecha')).toHaveTextContent('DD');
  });

  it('deshabilitado no abre, tampoco dentro de un fieldset', () => {
    render(<Dates disabled />);
    tap(spin('Día, Fecha'));
    expect(dialog()).toBeNull();
    cleanup();
    render(
      <fieldset disabled>
        <Dates />
      </fieldset>,
    );
    tap(spin('Día, Fecha'));
    expect(dialog()).toBeNull();
  });

  it('elegir después de abrir con el dedo anda igual', () => {
    const spy = vi.fn();
    render(<Dates initial="2026-12-10" spy={spy} />);
    tap(spin('Día, Fecha'));
    fireEvent.click(cell('15 de diciembre de 2026'));
    expect(spy).toHaveBeenCalledWith('2026-12-15');
    expect(dialog()).toBeNull();
    click('Elegir fecha');
    expect(dialog()).not.toBeNull();
  });
});

describe('bordes de los arreglos', () => {
  it.each([
    ['', null],
    ['122026', null],
  ])('mes «%s» → %s', (keys, message) => {
    render(<Months />);
    enter('Mes, Período');
    typeKeys(keys);
    exit();
    expect(alert()).toBe(message);
  });

  it('un mes en «00» está a medio escribir, aunque el año esté entero', () => {
    render(<Months />);
    enter('Mes, Período');
    // El «00» no avanza solo: se pasa al año con la flecha.
    typeKeys('00');
    press('ArrowRight');
    typeKeys('2026');
    exit();
    expect(alert()).toBe('El mes está incompleto');
  });

  it('sólo los minutos también es una hora incompleta', () => {
    render(<Times />);
    enter('Minutos, Hora');
    typeKeys('30');
    exit();
    expect(alert()).toBe('La hora está incompleta');
  });

  it('un toque en un campo deshabilitado no deja la ventanita pendiente', () => {
    const { rerender } = render(<DatePicker label="Fecha" value="2026-12-10" onChange={vi.fn()} disabled />);
    tap(spin('Día, Fecha'));
    rerender(<DatePicker label="Fecha" value="2026-12-10" onChange={vi.fn()} />);
    expect(dialog()).toBeNull();
  });

  it('en el horario, el orden de las horas va antes que el motivo de límites', () => {
    render(<TimeRangeField label="Turno" value={{ start: '12:00', end: '07:00' }} onChange={vi.fn()} min="08:00" />);
    enter('Hora, Hasta');
    exit();
    expect(screen.getAllByRole('alert').map((node) => node.textContent)).toEqual([
      'La hora de fin tiene que ser posterior a la de inicio',
    ]);
  });

  it('con un error común, «hasta» también va en rojo y tampoco suma su motivo de límites', () => {
    render(
      <DateRangeField
        label="Período"
        value={{ from: '2027-02-01', to: '2027-03-01' }}
        onChange={vi.fn()}
        error="Sin datos"
        maxDate="2026-12-31"
      />,
    );
    enter('Día, Hasta');
    exit();
    expect(spin('Día, Hasta')).toHaveAttribute('aria-invalid', 'true');
    expect(screen.getAllByRole('alert').map((node) => node.textContent)).toEqual(['Sin datos']);
    cleanup();
    render(<MonthRangeField label="Meses" value={{ from: '2026-01', to: '2026-02' }} onChange={vi.fn()} error="No" />);
    expect(spin('Mes, Hasta')).toHaveAttribute('aria-invalid', 'true');
    cleanup();
    render(<TimeRangeField label="Turno" value={{ start: '08:00', end: '09:00' }} onChange={vi.fn()} error="No" />);
    expect(spin('Hora, Hasta')).toHaveAttribute('aria-invalid', 'true');
  });
});
