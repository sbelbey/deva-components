import '@testing-library/jest-dom/vitest';
import { useState } from 'react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { act, cleanup, fireEvent, render, screen, within } from '@testing-library/react';
import {
  Dialog,
  TimeField,
  TimeRangeField,
  timeRangeInfo,
  type TimeFieldProps,
  type TimeRangeFieldProps,
} from '../../src/ui';
import { click, fixNow, leave, paste, press, spin, typeKeys } from './ayudas';

beforeEach(fixNow);
afterEach(() => {
  cleanup();
  vi.useRealTimers();
});

function Field({
  initial = '',
  spy,
  ...props
}: { initial?: string; spy?: (v: string) => void } & Partial<TimeFieldProps>) {
  const [value, setValue] = useState(initial);
  return (
    <TimeField
      label="Desde"
      {...props}
      value={value}
      onChange={(next) => {
        spy?.(next);
        setValue(next);
      }}
    />
  );
}
const hour = () => spin('Hora, Desde');
const minute = () => spin('Minutos, Desde');
const shown = () => `${hour().textContent}:${minute().textContent}`;
const focusHour = () => act(() => hour().focus());

describe('TimeField: escribir', () => {
  it('cuatro dígitos completan la hora y avisa sólo cuando está entera', () => {
    const spy = vi.fn();
    render(<Field spy={spy} />);
    expect(shown()).toBe('HH:mm');
    focusHour();
    typeKeys('08');
    expect(document.activeElement).toBe(minute());
    expect(spy).not.toHaveBeenCalled();
    typeKeys('45');
    expect(shown()).toBe('08:45');
    expect(spy).toHaveBeenLastCalledWith('08:45');
  });

  it.each([
    ['3', '03', true],
    ['9', '09', true],
    ['2', '02', false],
    ['23', '23', true],
    ['24', '04', true],
    ['00', '00', true],
  ])('en la hora, «%s» queda %s', (keys, text, advances) => {
    render(<Field />);
    focusHour();
    typeKeys(keys);
    expect(hour()).toHaveTextContent(text);
    expect(document.activeElement).toBe(advances ? minute() : hour());
  });

  it('en los minutos un 6 a 9 completa, y del 0 al 5 espera el segundo', () => {
    render(<Field initial="08:00" />);
    act(() => minute().focus());
    press('5');
    expect(minute()).toHaveTextContent('05');
    press('9');
    expect(minute()).toHaveTextContent('59');
    act(() => hour().focus());
    act(() => minute().focus());
    press('7');
    expect(minute()).toHaveTextContent('07');
    press('1');
    expect(minute()).toHaveTextContent('01');
  });

  it('«:» pasa a los minutos, y las flechas izquierda y derecha cambian de parte', () => {
    render(<Field />);
    focusHour();
    typeKeys('1:');
    expect(document.activeElement).toBe(minute());
    expect(hour()).toHaveTextContent('01');
    press('ArrowLeft');
    expect(document.activeElement).toBe(hour());
    press('ArrowRight');
    expect(document.activeElement).toBe(minute());
  });

  it('arriba y abajo van de a uno y dan la vuelta, sin mover la otra parte', () => {
    const spy = vi.fn();
    render(<Field initial="23:59" spy={spy} />);
    focusHour();
    press('ArrowUp');
    expect(spy).toHaveBeenLastCalledWith('00:59');
    press('ArrowDown');
    expect(spy).toHaveBeenLastCalledWith('23:59');
    act(() => minute().focus());
    press('ArrowUp');
    expect(spy).toHaveBeenLastCalledWith('23:00');
    press('ArrowDown');
    expect(spy).toHaveBeenLastCalledWith('23:59');
    press('ArrowDown');
    expect(spy).toHaveBeenLastCalledWith('23:58');
  });

  it('una parte vacía arranca en la hora actual', () => {
    render(<Field />);
    focusHour();
    press('ArrowUp');
    act(() => minute().focus());
    press('ArrowDown');
    expect(shown()).toBe('10:32');
  });

  it('Retroceso vacía la parte y avisa «» recién al vaciar las dos', () => {
    const spy = vi.fn();
    render(<Field initial="08:30" spy={spy} />);
    focusHour();
    press('Backspace');
    expect(spy).not.toHaveBeenCalled();
    act(() => minute().focus());
    press('Delete');
    expect(spy).toHaveBeenCalledWith('');
    expect(shown()).toBe('HH:mm');
  });

  it('sigue el valor de afuera y anuncia cada parte', () => {
    const { rerender } = render(<TimeField label="Desde" value="07:05" onChange={vi.fn()} />);
    expect(shown()).toBe('07:05');
    expect(hour()).toHaveAttribute('aria-valuenow', '7');
    expect(hour()).toHaveAttribute('aria-valuemin', '0');
    expect(hour()).toHaveAttribute('aria-valuemax', '23');
    expect(minute()).toHaveAttribute('aria-valuemax', '59');
    rerender(<TimeField label="Desde" value="" onChange={vi.fn()} />);
    expect(shown()).toBe('HH:mm');
    expect(hour()).toHaveAttribute('aria-valuetext', 'Vacío');
    rerender(<TimeField label="Desde" value="25:00" onChange={vi.fn()} />);
    expect(shown()).toBe('HH:mm');
  });

  it.each([
    ['8:30', '08:30'],
    ['08:30', '08:30'],
    ['0830', '08:30'],
    ['830', '08:30'],
    ['8.30', '08:30'],
    [' 23:59 ', '23:59'],
  ])('pegar «%s» deja %s', (text, expected) => {
    const spy = vi.fn();
    render(<Field spy={spy} />);
    paste(hour(), text);
    expect(spy).toHaveBeenCalledWith(expected);
  });

  it.each(['24:00', '12:60', 'las ocho', '8', '8:3', '123456'])('pegar «%s» no hace nada', (text) => {
    const spy = vi.fn();
    render(<Field spy={spy} />);
    paste(hour(), text);
    expect(spy).not.toHaveBeenCalled();
    expect(shown()).toBe('HH:mm');
  });

  it('copiar, campo escondido, borrar, obligatorio y deshabilitado', () => {
    const spy = vi.fn();
    const { container } = render(<Field initial="08:30" name="inicio" clearable required spy={spy} />);
    const setData = vi.fn();
    fireEvent.copy(hour(), { clipboardData: { setData } });
    expect(setData).toHaveBeenCalledWith('text/plain', '08:30');
    expect(container.querySelector<HTMLInputElement>('input[name="inicio"]')?.value).toBe('08:30');
    expect(hour()).toHaveAttribute('aria-required', 'true');
    click('Borrar la hora');
    expect(spy).toHaveBeenCalledWith('');
    cleanup();
    render(<Field initial="08:30" disabled />);
    expect(hour().tabIndex).toBe(-1);
    expect(screen.getByRole('button', { name: 'Elegir hora' })).toBeDisabled();
  });
});

describe('TimeField: límites', () => {
  it.each([
    ['07:59', 'Tiene que ser desde las 08:00'],
    ['20:01', 'Tiene que ser hasta las 20:00'],
  ])('%s se avisa igual y al salir dice «%s»', (text, message) => {
    const spy = vi.fn();
    render(<Field min="08:00" max="20:00" spy={spy} />);
    focusHour();
    typeKeys(text.replace(':', ''));
    expect(spy).toHaveBeenLastCalledWith(text);
    expect(screen.queryByRole('alert')).toBeNull();
    act(() => leave());
    expect(screen.getByRole('alert')).toHaveTextContent(message);
    expect(hour()).toHaveAttribute('aria-invalid', 'true');
  });

  it.each(['08:00', '20:00'])('%s está dentro del rango', (value) => {
    render(<Field initial={value} min="08:00" max="20:00" />);
    focusHour();
    act(() => leave());
    expect(screen.queryByRole('alert')).toBeNull();
  });
});

describe('TimeField: ventanita', () => {
  const open = () => click('Elegir hora');
  const list = (name: 'Hora' | 'Minutos') => screen.getByRole('listbox', { name });
  const option = (name: 'Hora' | 'Minutos', text: string) => within(list(name)).getByRole('option', { name: text });
  const texts = (name: 'Hora' | 'Minutos') =>
    within(list(name))
      .getAllByRole('option')
      .map((o) => o.textContent);

  it('tiene las 24 horas y los minutos de a 5, con lo elegido marcado y enfocado', () => {
    render(<Field initial="08:30" />);
    open();
    expect(texts('Hora')).toHaveLength(24);
    expect(texts('Minutos')).toEqual(['00', '05', '10', '15', '20', '25', '30', '35', '40', '45', '50', '55']);
    expect(option('Hora', '08')).toHaveAttribute('aria-selected', 'true');
    expect(option('Minutos', '30')).toHaveAttribute('aria-selected', 'true');
    expect(document.activeElement).toBe(option('Hora', '08'));
    for (const name of ['Hora', 'Minutos'] as const) {
      expect(
        within(list(name))
          .getAllByRole('option')
          .filter((o) => o.tabIndex === 0),
      ).toHaveLength(1);
    }
  });

  it('un minuto que no está en el paso se muestra igual, en su lugar; minuteStep cambia el paso', () => {
    render(<Field initial="08:07" minuteStep={15} />);
    open();
    expect(texts('Minutos')).toEqual(['00', '07', '15', '30', '45']);
  });

  it('sin valor arranca en la hora actual, sin nada elegido', () => {
    render(<Field />);
    open();
    expect(document.activeElement).toBe(option('Hora', '10'));
    expect(option('Minutos', '30').tabIndex).toBe(0);
    expect(within(list('Hora')).queryByRole('option', { selected: true })).toBeNull();
  });

  it('elegir la hora no cierra; elegir los minutos cierra y vuelve al botón', () => {
    const spy = vi.fn();
    render(<Field spy={spy} />);
    open();
    fireEvent.click(option('Hora', '14'));
    expect(spy).toHaveBeenLastCalledWith('14:00');
    expect(screen.getByRole('dialog')).toBeInTheDocument();
    fireEvent.click(option('Minutos', '45'));
    expect(spy).toHaveBeenLastCalledWith('14:45');
    expect(screen.queryByRole('dialog')).toBeNull();
    expect(document.activeElement).toBe(screen.getByRole('button', { name: 'Elegir hora' }));
  });

  it('elegir los minutos sin hora usa la actual', () => {
    const spy = vi.fn();
    render(<Field spy={spy} />);
    open();
    fireEvent.click(option('Minutos', '15'));
    expect(spy).toHaveBeenLastCalledWith('10:15');
  });

  it('todo con teclado: flechas, cambio de columna, Enter, Espacio y Escape', () => {
    const spy = vi.fn();
    render(<Field initial="08:30" spy={spy} />);
    open();
    press('ArrowDown');
    expect(document.activeElement).toBe(option('Hora', '09'));
    press('ArrowUp');
    press('ArrowUp');
    expect(document.activeElement).toBe(option('Hora', '07'));
    press('Home');
    press('ArrowUp');
    expect(document.activeElement).toBe(option('Hora', '00'));
    press('End');
    press('ArrowDown');
    expect(document.activeElement).toBe(option('Hora', '23'));
    press('Enter');
    expect(spy).toHaveBeenLastCalledWith('23:30');
    expect(screen.getByRole('dialog')).toBeInTheDocument();
    press('ArrowRight');
    expect(document.activeElement).toBe(option('Minutos', '30'));
    press('ArrowLeft');
    expect(document.activeElement).toBe(option('Hora', '23'));
    press('ArrowRight');
    press('ArrowDown');
    press(' ');
    expect(spy).toHaveBeenLastCalledWith('23:35');
    expect(screen.queryByRole('dialog')).toBeNull();
    open();
    press('Escape');
    expect(screen.queryByRole('dialog')).toBeNull();
    expect(spy).toHaveBeenCalledTimes(2);
  });

  it('lo que queda fuera de min y max no se puede elegir', () => {
    const spy = vi.fn();
    render(<Field initial="08:30" min="08:15" max="20:00" spy={spy} />);
    open();
    expect(option('Hora', '07')).toHaveAttribute('aria-disabled', 'true');
    expect(option('Hora', '08')).not.toHaveAttribute('aria-disabled');
    expect(option('Hora', '20')).not.toHaveAttribute('aria-disabled');
    expect(option('Hora', '21')).toHaveAttribute('aria-disabled', 'true');
    expect(option('Minutos', '10')).toHaveAttribute('aria-disabled', 'true');
    expect(option('Minutos', '15')).not.toHaveAttribute('aria-disabled');
    fireEvent.click(option('Hora', '07'));
    fireEvent.click(option('Minutos', '10'));
    expect(spy).not.toHaveBeenCalled();
  });

  it('elegir una hora cuyo minuto queda afuera lo lleva al límite', () => {
    const spy = vi.fn();
    render(<Field initial="09:00" min="08:15" max="20:00" spy={spy} />);
    open();
    fireEvent.click(option('Hora', '08'));
    expect(spy).toHaveBeenLastCalledWith('08:15');
  });

  it('dentro de un diálogo, Escape cierra sólo la ventanita', () => {
    const onClose = vi.fn();
    render(
      <Dialog open title="Turno" onClose={onClose}>
        <Field initial="08:30" />
      </Dialog>,
    );
    open();
    press('Escape');
    expect(screen.queryByRole('listbox')).toBeNull();
    expect(onClose).not.toHaveBeenCalled();
  });
});

describe('timeRangeInfo', () => {
  it.each([
    ['08:00', '16:00', 480, false, 'Dura 8 h'],
    ['22:00', '06:00', 480, true, 'Dura 8 h y termina al día siguiente'],
    ['08:00', '12:30', 270, false, 'Dura 4 h 30 min'],
    ['08:00', '08:45', 45, false, 'Dura 45 min'],
    ['08:00', '08:00', 1440, true, 'Dura 24 h y termina al día siguiente'],
  ])('de %s a %s', (start, end, minutes, crossesMidnight, text) => {
    expect(timeRangeInfo(start, end)).toEqual({ minutes, crossesMidnight, text });
  });

  it.each([
    ['', '08:00'],
    ['08:00', ''],
    ['x', '08:00'],
  ])('incompleto (%s, %s) → null', (start, end) => {
    expect(timeRangeInfo(start, end)).toBeNull();
  });
});

describe('TimeRangeField', () => {
  function Range({
    initial = { start: '', end: '' },
    spy,
    ...props
  }: { initial?: { start: string; end: string }; spy?: (v: unknown) => void } & Partial<TimeRangeFieldProps>) {
    const [value, setValue] = useState(initial);
    return (
      <TimeRangeField
        label="Turno"
        {...props}
        value={value}
        onChange={(next) => {
          spy?.(next);
          setValue(next);
        }}
      />
    );
  }
  const message = 'La hora de fin tiene que ser posterior a la de inicio';

  it('es un grupo con nombre y dos campos; escribir con Tab arma el rango', () => {
    const spy = vi.fn();
    render(<Range spy={spy} />);
    const group = screen.getByRole('group', { name: 'Turno' });
    expect(within(group).getByRole('group', { name: 'Desde' })).toBeInTheDocument();
    expect(within(group).getByRole('group', { name: 'Hasta' })).toBeInTheDocument();
    act(() => spin('Hora, Desde').focus());
    typeKeys('0800');
    act(() => spin('Hora, Hasta').focus());
    typeKeys('1230');
    expect(spy).toHaveBeenLastCalledWith({ start: '08:00', end: '12:30' });
    expect(screen.queryByRole('alert')).toBeNull();
    expect(screen.queryByText(/Dura/)).toBeNull();
  });

  it.each(['08:00', '07:00'])('sin cruzar la medianoche, terminar %s no vale: se avisa en «hasta»', (end) => {
    render(<Range initial={{ start: '08:00', end }} showDuration />);
    expect(screen.getByRole('alert')).toHaveTextContent(message);
    expect(screen.getByRole('group', { name: 'Hasta' })).toHaveAccessibleDescription(message);
    expect(spin('Hora, Hasta')).toHaveAttribute('aria-invalid', 'true');
    expect(spin('Hora, Desde')).not.toHaveAttribute('aria-invalid');
    expect(screen.queryByText(/Dura/)).toBeNull();
  });

  it('con allowOvernight cruza la medianoche y dice cuánto dura', () => {
    render(<Range initial={{ start: '22:00', end: '06:00' }} allowOvernight showDuration />);
    expect(screen.queryByRole('alert')).toBeNull();
    expect(screen.getByText('Dura 8 h y termina al día siguiente')).toBeInTheDocument();
    expect(screen.getByRole('group', { name: 'Turno' })).toHaveAccessibleDescription(
      'Dura 8 h y termina al día siguiente',
    );
  });

  it('startLabel, endLabel, obligatorio con final optativo y deshabilitado', () => {
    render(<Range startLabel="Empieza" endLabel="Termina" required endRequired={false} />);
    expect(spin('Hora, Empieza')).toHaveAttribute('aria-required', 'true');
    expect(spin('Hora, Termina')).not.toHaveAttribute('aria-required');
    cleanup();
    render(<Range required />);
    expect(spin('Hora, Hasta')).toHaveAttribute('aria-required', 'true');
    cleanup();
    render(<Range endRequired />);
    expect(spin('Hora, Desde')).not.toHaveAttribute('aria-required');
    expect(spin('Hora, Hasta')).toHaveAttribute('aria-required', 'true');
    cleanup();
    render(<Range disabled />);
    expect(spin('Hora, Desde').tabIndex).toBe(-1);
    expect(spin('Hora, Hasta').tabIndex).toBe(-1);
  });

  it('un error propio se ve una vez y pone los dos en rojo', () => {
    render(<Range initial={{ start: '08:00', end: '07:00' }} error="Se pisa con otro turno" />);
    expect(screen.getAllByRole('alert')).toHaveLength(1);
    expect(screen.getByRole('alert')).toHaveTextContent('Se pisa con otro turno');
    expect(screen.queryByText(message)).toBeNull();
    expect(spin('Hora, Desde')).toHaveAttribute('aria-invalid', 'true');
    expect(spin('Hora, Hasta')).toHaveAccessibleDescription('Se pisa con otro turno');
  });

  it('pasa min, max, minuteStep y los botones de cada reloj se distinguen', () => {
    render(<Range initial={{ start: '07:00', end: '' }} min="08:00" minuteStep={30} />);
    click('Elegir hora, Hasta');
    expect(within(screen.getByRole('listbox', { name: 'Minutos' })).getAllByRole('option')).toHaveLength(2);
    press('Escape');
    act(() => spin('Hora, Desde').focus());
    act(() => leave());
    expect(screen.getByRole('alert')).toHaveTextContent('Tiene que ser desde las 08:00');
  });
});

describe('detalles de la hora', () => {
  it('una letra no escribe nada, y después de completar los minutos se empieza de nuevo', () => {
    render(<Field initial="08:30" />);
    focusHour();
    press('a');
    expect(shown()).toBe('08:30');
    act(() => minute().focus());
    typeKeys('592');
    expect(shown()).toBe('08:02');
  });

  it('elegir una hora cuyo minuto pasa el máximo lo lleva al límite', () => {
    const spy = vi.fn();
    render(<Field initial="09:30" max="20:00" spy={spy} />);
    click('Elegir hora');
    fireEvent.click(within(screen.getByRole('listbox', { name: 'Hora' })).getByRole('option', { name: '20' }));
    expect(spy).toHaveBeenLastCalledWith('20:00');
  });

  it('la ayuda propia y la duración se ven juntas', () => {
    render(
      <TimeRangeField
        label="Turno"
        value={{ start: '08:00', end: '16:00' }}
        onChange={vi.fn()}
        helperText="Horario habitual"
        showDuration
      />,
    );
    expect(screen.getByRole('group', { name: 'Turno' })).toHaveAccessibleDescription(/Horario habitual\s*Dura 8 h/);
  });
});
