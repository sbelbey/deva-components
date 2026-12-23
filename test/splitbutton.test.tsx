/** El «Guardar» de Nueva orden: el menú elige cuál queda en el botón y el botón grande la ejecuta. */
import '@testing-library/jest-dom/vitest';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { act, cleanup, fireEvent, render, screen } from '@testing-library/react';
import { SplitButton } from '../src/ui';
import type { SplitButtonOption, SplitButtonProps } from '../src/ui';

afterEach(cleanup);

const make = () => ({ print: vi.fn(), save: vi.fn(), send: vi.fn() });

function options(fns = make(), off: Record<string, string> = {}): SplitButtonOption[] {
  return [
    { id: 'print', label: 'Autorizar e imprimir', shortcut: 'F10', onAction: fns.print },
    { id: 'save', label: 'Guardar sin autorizar', onAction: fns.save },
    { id: 'send', label: 'Guardar y enviar', onAction: fns.send },
  ].map((option) => (option.id in off ? { ...option, disabled: true, disabledReason: off[option.id] } : option));
}

const arrow = () => screen.getByRole('button', { name: 'Elegir: Formas de guardar' });
const main = (name = 'Autorizar e imprimir') => screen.getByRole('button', { name });
const openMenu = () => {
  act(() => arrow().focus());
  fireEvent.click(arrow(), { detail: 1 });
};
const radio = (name: string) => screen.getByRole('menuitemradio', { name });

function setup(extra: Partial<SplitButtonProps> = {}, off: Record<string, string> = {}) {
  const fns = make();
  const props = { label: 'Formas de guardar', options: options(fns, off), ...extra };
  return { fns, props, ...render(<SplitButton {...props} />) };
}

describe('SplitButton', () => {
  it('son dos botones dentro de un grupo con nombre, y arranca en la primera', () => {
    const { fns } = setup();
    expect(screen.getByRole('group', { name: 'Formas de guardar' })).toContainElement(main());
    expect(arrow()).toHaveAttribute('aria-haspopup', 'menu');
    fireEvent.click(main());
    expect(fns.print).toHaveBeenCalledTimes(1);
    expect(fns.save).not.toHaveBeenCalled();
  });

  it('arranca en la primera habilitada', () => {
    setup({}, { print: 'Falta el médico' });
    expect(main('Guardar sin autorizar')).toBeEnabled();
  });

  it('con todas apagadas queda la primera, apagada', () => {
    setup({}, { print: 'a', save: 'b', send: 'c' });
    expect(main()).toBeDisabled();
    expect(arrow()).toBeEnabled();
  });

  it('elegir en el menú no ejecuta: cambia el botón grande', () => {
    const { fns } = setup();
    openMenu();
    expect(radio('Autorizar e imprimir')).toHaveAttribute('aria-checked', 'true');
    expect(radio('Guardar sin autorizar')).toHaveAttribute('aria-checked', 'false');
    fireEvent.click(radio('Guardar sin autorizar'));
    expect(fns.save).not.toHaveBeenCalled();
    expect(arrow()).toHaveFocus();
    fireEvent.click(main('Guardar sin autorizar'));
    expect(fns.save).toHaveBeenCalledTimes(1);
    openMenu();
    expect(radio('Guardar sin autorizar')).toHaveAttribute('aria-checked', 'true');
  });

  it('muestra el atajo y el motivo de las apagadas, que no se pueden elegir', () => {
    setup({}, { save: 'Falta el paciente' });
    openMenu();
    expect(radio('Autorizar e imprimir')).toHaveAttribute('aria-keyshortcuts', 'F10');
    expect(radio('Guardar sin autorizar')).toHaveAttribute('aria-disabled', 'true');
    expect(radio('Guardar sin autorizar')).toHaveAccessibleDescription('Falta el paciente');
    fireEvent.click(radio('Guardar sin autorizar'));
    expect(screen.getByRole('menu')).toBeInTheDocument();
  });

  it('el motivo de una opción habilitada no se muestra', () => {
    const all = options().map((option) => ({ ...option, disabledReason: 'No corresponde' }));
    setup({ options: all });
    expect(screen.queryByText('No corresponde')).toBeNull();
    openMenu();
    expect(screen.queryByText('No corresponde')).toBeNull();
  });

  it('si la elegida pasa a estar apagada, el botón se apaga, dice por qué y el menú sigue', () => {
    const { fns, props, rerender } = setup();
    rerender(<SplitButton {...props} options={options(fns, { print: 'Falta el médico' })} />);
    expect(main()).toBeDisabled();
    expect(main()).toHaveAccessibleDescription('Falta el médico');
    expect(arrow()).toBeEnabled();
    fireEvent.pointerEnter(main().parentElement!, { pointerType: 'mouse' });
    fireEvent.focus(main().parentElement!);
    openMenu();
    fireEvent.click(radio('Guardar sin autorizar'));
    expect(main('Guardar sin autorizar')).toBeEnabled();
    expect(main('Guardar sin autorizar')).not.toHaveAttribute('aria-describedby');
    expect(screen.queryByText('Falta el médico')).toBeNull();
  });

  it('el motivo se ve en un globito al pasar el mouse', () => {
    vi.useFakeTimers();
    setup({}, { print: 'a', save: 'b', send: 'c' });
    expect(screen.queryByRole('tooltip')).toBeNull();
    fireEvent.pointerEnter(main().parentElement!, { pointerType: 'mouse' });
    act(() => void vi.advanceTimersByTime(500));
    expect(screen.getByRole('tooltip')).toHaveTextContent('a');
    vi.useRealTimers();
  });

  it('controlado: muestra `value` y avisa con `onValueChange` sin cambiar solo', () => {
    const onValueChange = vi.fn();
    const { props, rerender } = setup({ value: 'save', onValueChange });
    expect(main('Guardar sin autorizar')).toBeInTheDocument();
    openMenu();
    fireEvent.click(radio('Guardar y enviar'));
    expect(onValueChange).toHaveBeenCalledWith('send');
    expect(main('Guardar sin autorizar')).toBeInTheDocument();
    rerender(<SplitButton {...props} value="send" />);
    expect(main('Guardar y enviar')).toBeInTheDocument();
  });

  it('sin controlar también avisa, y volver a elegir la misma no avisa', () => {
    const onValueChange = vi.fn();
    setup({ onValueChange });
    openMenu();
    fireEvent.click(radio('Autorizar e imprimir'));
    expect(onValueChange).not.toHaveBeenCalled();
    openMenu();
    fireEvent.click(radio('Guardar y enviar'));
    expect(onValueChange).toHaveBeenCalledWith('send');
    expect(main('Guardar y enviar')).toBeInTheDocument();
  });

  it('un `value` que no existe cae en la primera habilitada', () => {
    setup({ value: 'nada' }, { print: 'x' });
    expect(main('Guardar sin autorizar')).toBeInTheDocument();
  });

  it('`loading` bloquea los dos y muestra el spinner en el grande', () => {
    setup({ loading: true, loadingLabel: 'Guardando' });
    const big = screen.getByRole('button', { name: 'Guardando' });
    expect(big).toBeDisabled();
    expect(big).toHaveAttribute('aria-busy', 'true');
    expect(big).toHaveTextContent('Autorizar e imprimir');
    expect(arrow()).toBeDisabled();
  });

  it('`disabled` apaga los dos', () => {
    setup({ disabled: true });
    expect(main()).toBeDisabled();
    expect(arrow()).toBeDisabled();
  });

  it('usa variante, tono y tamaño de Button en los dos', () => {
    setup({ variant: 'outline', tone: 'danger', size: 'sm' });
    for (const button of [main(), arrow()]) {
      expect(button).toHaveClass('h-9', 'border-deva-danger/50', 'text-deva-danger');
    }
    expect(arrow()).toHaveClass('-ml-px');
  });

  it('se ven como uno: sin redondeo en el medio y con una línea entre los dos', () => {
    setup();
    expect(main()).toHaveClass('rounded-r-none');
    expect(arrow()).toHaveClass('rounded-l-none', 'border-l', 'border-current/40');
    expect(arrow()).toHaveClass('h-11', 'bg-deva-action');
    expect(arrow()).not.toHaveClass('-ml-px');
  });

  it('los tamaños y el tono por defecto del estilo sin fondo', () => {
    const { unmount } = setup({ size: 'lg' });
    expect(arrow()).toHaveClass('h-12');
    unmount();
    setup({ variant: 'quiet' });
    expect(arrow()).toHaveClass('text-deva-ink-soft', 'border-l');
  });

  it('`className` ubica el grupo', () => {
    setup({ className: 'mt-2' });
    expect(screen.getByRole('group')).toHaveClass('mt-2');
  });
});
