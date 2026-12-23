import { fireEvent, screen } from '@testing-library/react';
import { vi } from 'vitest';

/** Las pruebas de fecha y hora corren en Argentina y "hoy" es el martes 22/12/2026 a las 10:32. */
export function fixNow() {
  process.env.TZ = 'America/Argentina/Buenos_Aires';
  vi.useFakeTimers({ toFake: ['Date'] });
  vi.setSystemTime(new Date(2026, 11, 22, 10, 32));
}

export const press = (key: string, extra: object = {}) =>
  fireEvent.keyDown(document.activeElement as HTMLElement, { key, ...extra });
export const typeKeys = (text: string) => [...text].forEach((key) => press(key));
export const spin = (name: string | RegExp) => screen.getByRole('spinbutton', { name });
export const cell = (name: string | RegExp) => screen.getByRole('gridcell', { name });
export const click = (name: string | RegExp) => fireEvent.click(screen.getByRole('button', { name }));
export const paste = (target: Element, text: string) =>
  fireEvent.paste(target, { clipboardData: { getData: () => text } });
/** Sale del campo: el foco va a otro lado. */
export const leave = () => {
  const outside = document.createElement('button');
  document.body.append(outside);
  fireEvent.focus(outside);
  outside.focus();
  outside.remove();
};

/** Como un navegador de verdad: lo que está oculto (una ventanita todavía sin ubicar) no recibe el foco. */
export function noFocusWhileHidden() {
  const focus = HTMLElement.prototype.focus;
  return vi.spyOn(HTMLElement.prototype, 'focus').mockImplementation(function (this: HTMLElement, options) {
    if (!this.closest('[style*="visibility: hidden"]')) focus.call(this, options);
  });
}
