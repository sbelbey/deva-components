import '@testing-library/jest-dom/vitest';
import { useState } from 'react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { act, cleanup, fireEvent, render, screen, within } from '@testing-library/react';
import {
  DateRangeField,
  dateRangeError,
  MonthRangeField,
  monthRangeError,
  type DateRangeFieldProps,
  type MonthRangeFieldProps,
} from '../../src/ui';
import { cell, click, fixNow, press, spin, typeKeys } from './ayudas';

beforeEach(fixNow);
afterEach(() => {
  cleanup();
  vi.useRealTimers();
});

type Range = { from: string; to: string };
const empty = { from: '', to: '' };
function Dates({
  initial = empty,
  spy,
  ...props
}: { initial?: Range; spy?: (v: Range) => void } & Partial<DateRangeFieldProps>) {
  const [value, setValue] = useState(initial);
  return (
    <DateRangeField
      label="Período"
      {...props}
      value={value}
      onChange={(next) => {
        spy?.(next);
        setValue(next);
      }}
    />
  );
}
function Months({
  initial = empty,
  spy,
  ...props
}: { initial?: Range; spy?: (v: Range) => void } & Partial<MonthRangeFieldProps>) {
  const [value, setValue] = useState(initial);
  return (
    <MonthRangeField
      label="Meses"
      {...props}
      value={value}
      onChange={(next) => {
        spy?.(next);
        setValue(next);
      }}
    />
  );
}
const BACKWARDS = 'La fecha «hasta» es anterior a «desde»';
const TOO_LONG = 'El rango puede ser de hasta 31 días.';
const focusFrom = () => act(() => spin('Día, Desde').focus());

describe('dateRangeError', () => {
  it.each([
    ['2026-12-01', '2026-12-31', { maxDays: 31 }, null],
    ['2026-12-01', '2027-01-01', { maxDays: 31 }, TOO_LONG],
    ['2026-12-05', '2026-12-05', { maxDays: 1 }, null],
    ['2026-12-05', '2026-12-06', { maxDays: 1 }, 'El rango puede ser de hasta 1 día.'],
    ['2026-12-31', '2027-01-01', { maxDays: 2 }, null],
    ['2028-02-28', '2028-03-01', { maxDays: 2 }, 'El rango puede ser de hasta 2 días.'],
    ['2026-02-28', '2026-03-01', { maxDays: 2 }, null],
    ['2026-12-02', '2026-12-01', {}, BACKWARDS],
    ['2000-01-01', '2026-12-01', undefined, null],
    ['', '2026-12-01', { maxDays: 1 }, null],
    ['2026-12-01', '', { maxDays: 1 }, null],
    ['2026-12-01T03:00:00.000Z', '2026-12-31T03:00:00.000Z', { maxDays: 31 }, null],
  ])('%s a %s con %o → %s', (from, to, options, expected) => {
    expect(dateRangeError(from, to, options)).toBe(expected);
  });

  it('no depende del cambio de hora de otros países', () => {
    process.env.TZ = 'America/Santiago';
    expect(dateRangeError('2026-04-04', '2026-04-05', { maxDays: 2 })).toBeNull();
    expect(dateRangeError('2026-09-05', '2026-09-06', { maxDays: 1 })).not.toBeNull();
    process.env.TZ = 'America/Argentina/Buenos_Aires';
  });
});

describe('monthRangeError', () => {
  const long = 'El rango puede ser de hasta 12 meses.';
  it.each([
    ['2026-01', '2026-12', { maxMonths: 12 }, null],
    ['2026-01', '2027-01', { maxMonths: 12 }, long],
    ['2026-12', '2026-12', { maxMonths: 1 }, null],
    ['2026-12', '2027-01', { maxMonths: 1 }, 'El rango puede ser de hasta 1 mes.'],
    ['2026-12', '2026-11', {}, 'El mes «hasta» es anterior a «desde»'],
    ['', '2026-11', {}, null],
    ['2026-11', '', {}, null],
  ])('%s a %s con %o → %s', (from, to, options, expected) => {
    expect(monthRangeError(from, to, options)).toBe(expected);
  });
});

describe('DateRangeField', () => {
  it('un grupo con nombre y dos campos; con Tab se escribe el rango entero', () => {
    const spy = vi.fn();
    render(<Dates spy={spy} />);
    const group = screen.getByRole('group', { name: 'Período' });
    expect(within(group).getByRole('group', { name: 'Desde' })).toBeInTheDocument();
    focusFrom();
    typeKeys('01122026');
    expect(spy).toHaveBeenLastCalledWith({ from: '2026-12-01', to: '' });
    act(() => spin('Día, Hasta').focus());
    typeKeys('15122026');
    expect(spy).toHaveBeenLastCalledWith({ from: '2026-12-01', to: '2026-12-15' });
    expect(screen.queryByRole('alert')).toBeNull();
  });

  it('avisa el rango aunque no sea válido y muestra el error una sola vez, con los dos en rojo', () => {
    const spy = vi.fn();
    render(<Dates initial={{ from: '2026-12-10', to: '' }} spy={spy} />);
    act(() => spin('Día, Hasta').focus());
    typeKeys('01122026');
    expect(spy).toHaveBeenLastCalledWith({ from: '2026-12-10', to: '2026-12-01' });
    expect(screen.getAllByRole('alert')).toHaveLength(1);
    expect(screen.getByRole('alert')).toHaveTextContent(BACKWARDS);
    for (const name of ['Desde', 'Hasta']) {
      expect(screen.getByRole('group', { name })).toHaveAccessibleDescription(BACKWARDS);
      expect(spin(`Día, ${name}`)).toHaveAttribute('aria-invalid', 'true');
    }
    expect(screen.getByRole('group', { name: 'Período' })).toHaveAccessibleDescription(BACKWARDS);
  });

  it('respeta maxDays, y un error propio tiene prioridad', () => {
    const initial = { from: '2026-12-01', to: '2027-01-01' };
    render(<Dates initial={initial} maxDays={31} />);
    expect(screen.getByRole('alert')).toHaveTextContent(TOO_LONG);
    cleanup();
    render(<Dates initial={initial} maxDays={31} error="Sin datos en ese período" />);
    expect(screen.getAllByRole('alert')).toHaveLength(1);
    expect(screen.getByRole('alert')).toHaveTextContent('Sin datos en ese período');
  });

  it('la ayuda del grupo y los nombres propios', () => {
    render(<Dates fromLabel="Sale" toLabel="Vuelve" helperText="Hasta 31 días" />);
    expect(spin('Día, Sale')).toBeInTheDocument();
    expect(spin('Día, Vuelve')).toBeInTheDocument();
    expect(screen.getByRole('group', { name: 'Período' })).toHaveAccessibleDescription('Hasta 31 días');
    expect(spin('Día, Sale')).not.toHaveAttribute('aria-invalid');
  });

  it('el calendario sombrea los días del medio y marca los extremos', () => {
    render(<Dates initial={{ from: '2026-12-10', to: '2026-12-13' }} />);
    for (const name of ['Desde', 'Hasta']) {
      click(`Elegir fecha, ${name}`);
      const marks = [9, 10, 11, 12, 13, 14].map((d) => cell(`${d} de diciembre de 2026`).getAttribute('data-range'));
      expect(marks).toEqual([null, 'end', 'middle', 'middle', 'end', null]);
      expect(cell('11 de diciembre de 2026')).toHaveAttribute('aria-selected', 'true');
      expect(cell('14 de diciembre de 2026')).toHaveAttribute('aria-selected', 'false');
      press('Escape');
    }
  });

  it('con el rango al revés o a medias no sombrea', () => {
    render(<Dates initial={{ from: '2026-12-13', to: '2026-12-10' }} />);
    click('Elegir fecha, Desde');
    expect(document.querySelector('[data-range]')).toBeNull();
    press('Escape');
    cleanup();
    render(<Dates initial={{ from: '2026-12-13', to: '' }} />);
    click('Elegir fecha, Desde');
    expect(document.querySelector('[data-range]')).toBeNull();
  });

  it('«hasta» vacío abre en el mes de «desde»', () => {
    render(<Dates initial={{ from: '2027-03-05', to: '' }} />);
    click('Elegir fecha, Hasta');
    expect(screen.getByRole('button', { name: /Marzo 2027/ })).toBeInTheDocument();
  });

  it('elegir «desde» con «hasta» vacío pasa el foco a «hasta», sin abrirlo', () => {
    const spy = vi.fn();
    render(<Dates spy={spy} />);
    click('Elegir fecha, Desde');
    fireEvent.click(cell('10 de diciembre de 2026'));
    expect(spy).toHaveBeenCalledWith({ from: '2026-12-10', to: '' });
    expect(screen.queryByRole('dialog')).toBeNull();
    expect(document.activeElement).toBe(spin('Día, Hasta'));
  });

  it('con «hasta» cargado, o al elegir «hasta», el foco vuelve a su botón', () => {
    render(<Dates initial={{ from: '2026-12-01', to: '2026-12-20' }} />);
    click('Elegir fecha, Desde');
    fireEvent.click(cell('10 de diciembre de 2026'));
    expect(document.activeElement).toBe(screen.getByRole('button', { name: 'Elegir fecha, Desde' }));
    click('Elegir fecha, Hasta');
    fireEvent.click(cell('11 de diciembre de 2026'));
    expect(document.activeElement).toBe(screen.getByRole('button', { name: 'Elegir fecha, Hasta' }));
  });

  it('pasa las opciones a los dos campos', () => {
    render(
      <Dates
        required
        disableFuture
        minDate="2026-12-05"
        maxDate="2026-12-30"
        holidays={[{ date: '2026-12-08', name: 'Inmaculada' }]}
        initial={{ from: '2026-12-10', to: '2026-12-12' }}
      />,
    );
    for (const name of ['Desde', 'Hasta']) {
      expect(spin(`Día, ${name}`)).toHaveAttribute('aria-required', 'true');
      click(`Elegir fecha, ${name}`);
      expect(cell('4 de diciembre de 2026')).toHaveAttribute('aria-disabled', 'true');
      expect(cell('23 de diciembre de 2026')).toHaveAttribute('aria-disabled', 'true');
      expect(cell('8 de diciembre de 2026, feriado: Inmaculada')).toBeInTheDocument();
      press('Escape');
    }
    cleanup();
    render(<Dates disabled />);
    expect(spin('Día, Desde').tabIndex).toBe(-1);
    expect(screen.getByRole('button', { name: 'Elegir fecha, Hasta' })).toBeDisabled();
  });

  it('outputFormat iso avisa la medianoche local', () => {
    const spy = vi.fn();
    render(<Dates outputFormat="iso" spy={spy} />);
    focusFrom();
    typeKeys('01122026');
    expect(spy).toHaveBeenLastCalledWith({ from: '2026-12-01T03:00:00.000Z', to: '' });
  });

  it('presets: sin la prop no hay nada; con ella cargan el rango', () => {
    const { container } = render(<Dates />);
    expect(container.querySelectorAll('button')).toHaveLength(2);
    cleanup();
    const spy = vi.fn();
    const presets = [
      { label: 'Hoy', range: () => ({ from: '2026-12-22', to: '2026-12-22' }) },
      { label: 'Este mes', range: () => ({ from: '2026-12-01', to: '2026-12-31' }) },
    ];
    render(<Dates presets={presets} spy={spy} />);
    click('Este mes');
    expect(spy).toHaveBeenLastCalledWith({ from: '2026-12-01', to: '2026-12-31' });
    expect(spin('Día, Hasta')).toHaveTextContent('31');
    cleanup();
    render(<Dates presets={presets} disabled />);
    expect(screen.getByRole('button', { name: 'Hoy' })).toBeDisabled();
    cleanup();
    spy.mockClear();
    render(<Dates presets={presets} spy={spy} outputFormat="iso" />);
    click('Hoy');
    expect(spy).toHaveBeenLastCalledWith({ from: '2026-12-22T03:00:00.000Z', to: '2026-12-22T03:00:00.000Z' });
  });
});

describe('MonthRangeField', () => {
  it('dos meses en un grupo, con su error una sola vez', () => {
    const spy = vi.fn();
    render(<Months initial={{ from: '2026-12', to: '' }} spy={spy} />);
    expect(screen.getByRole('group', { name: 'Meses' })).toBeInTheDocument();
    act(() => spin('Mes, Hasta').focus());
    typeKeys('112026');
    expect(spy).toHaveBeenLastCalledWith({ from: '2026-12', to: '2026-11' });
    expect(screen.getAllByRole('alert')).toHaveLength(1);
    expect(screen.getByRole('alert')).toHaveTextContent('El mes «hasta» es anterior a «desde»');
    expect(spin('Mes, Desde')).toHaveAttribute('aria-invalid', 'true');
  });

  it('respeta maxMonths y pasa los límites', () => {
    render(
      <Months initial={{ from: '2026-01', to: '2027-01' }} maxMonths={12} minMonth="2025-03" disableFuture required />,
    );
    expect(screen.getByRole('alert')).toHaveTextContent('El rango puede ser de hasta 12 meses.');
    expect(spin('Mes, Hasta')).toHaveAttribute('aria-required', 'true');
    click('Elegir mes, Desde');
    expect(screen.getByRole('button', { name: 'Año siguiente' })).toHaveAttribute('aria-disabled', 'true');
    fireEvent.click(screen.getByRole('button', { name: 'Año anterior' }));
    expect(cell('febrero de 2025')).toHaveAttribute('aria-disabled', 'true');
  });

  it('elegir «desde» con «hasta» vacío pasa el foco a «hasta», y éste abre en el año de «desde»', () => {
    render(<Months />);
    click('Elegir mes, Desde');
    fireEvent.click(screen.getByRole('button', { name: 'Año anterior' }));
    fireEvent.click(cell('marzo de 2025'));
    expect(document.activeElement).toBe(spin('Mes, Hasta'));
    click('Elegir mes, Hasta');
    expect(document.activeElement).toBe(cell('marzo de 2025'));
  });
});

describe('detalles de los rangos', () => {
  it('el calendario es de selección múltiple sólo con el rango armado', () => {
    render(<Dates initial={{ from: '2026-12-10', to: '2026-12-13' }} />);
    click('Elegir fecha, Desde');
    expect(screen.getByRole('grid')).toHaveAttribute('aria-multiselectable', 'true');
    cleanup();
    render(<Dates initial={{ from: '2026-12-13', to: '2026-12-10' }} />);
    click('Elegir fecha, Desde');
    expect(screen.getByRole('grid')).not.toHaveAttribute('aria-multiselectable');
  });

  it('maxDate solo también llega a los dos calendarios', () => {
    render(<Dates maxDate="2026-12-20" />);
    for (const name of ['Desde', 'Hasta']) {
      click(`Elegir fecha, ${name}`);
      expect(cell('21 de diciembre de 2026')).toHaveAttribute('aria-disabled', 'true');
      press('Escape');
    }
  });

  it('cuenta los días igual donde el cambio de hora cruza la medianoche de Greenwich', () => {
    process.env.TZ = 'Europe/London';
    expect(dateRangeError('2026-03-29', '2026-03-30', { maxDays: 1 })).not.toBeNull();
    process.env.TZ = 'America/Argentina/Buenos_Aires';
  });

  it('meses: un error propio tiene prioridad', () => {
    render(<Months initial={{ from: '2026-12', to: '2026-01' }} error="Sin datos" />);
    expect(screen.getByRole('alert')).toHaveTextContent('Sin datos');
  });

  it('meses: con «hasta» cargado, elegir «desde» vuelve a su botón, y «desde» vacío abre en el año de «hasta»', () => {
    render(<Months initial={{ from: '', to: '2025-08' }} />);
    click('Elegir mes, Desde');
    expect(document.activeElement).toBe(cell('agosto de 2025'));
    fireEvent.click(cell('marzo de 2025'));
    expect(document.activeElement).toBe(screen.getByRole('button', { name: 'Elegir mes, Desde' }));
  });

  it('meses: los presets cargan el rango', () => {
    const spy = vi.fn();
    render(<Months spy={spy} presets={[{ label: 'Este año', range: () => ({ from: '2026-01', to: '2026-12' }) }]} />);
    click('Este año');
    expect(spy).toHaveBeenCalledWith({ from: '2026-01', to: '2026-12' });
  });
});
