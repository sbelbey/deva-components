import '@testing-library/jest-dom/vitest';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { act, cleanup, fireEvent, render, screen } from '@testing-library/react';
import { createRef } from 'react';
import { IconButton } from '../src/ui';

afterEach(() => {
  cleanup();
  vi.useRealTimers();
  vi.restoreAllMocks();
});

const icon = <svg data-testid="icono" />;
const button = () => screen.getByRole('button');
const hover = () => {
  vi.useFakeTimers();
  vi.setSystemTime(Date.now() + 60_000);
  fireEvent.pointerEnter(button().parentElement!, { pointerType: 'mouse' });
  act(() => vi.advanceTimersByTime(300));
};

describe('IconButton', () => {
  it('se llama como su label, es type="button", redondo, con ref y atributos', () => {
    const ref = createRef<HTMLButtonElement>();
    render(<IconButton ref={ref} label="Editar orden 245" icon={icon} data-x="1" />);
    expect(screen.getByRole('button', { name: 'Editar orden 245' })).toBe(ref.current);
    expect(button()).toHaveAttribute('type', 'button');
    expect(button()).toHaveAttribute('data-x', '1');
    expect(button()).toHaveClass('rounded-full', 'focus-visible:outline-3', 'focus-visible:outline-deva-brand');
    expect(button()).toHaveClass('not-disabled:active:scale-[0.97]', 'motion-reduce:not-disabled:active:scale-100');
    expect(screen.getByTestId('icono').parentElement).toHaveAttribute('aria-hidden', 'true');
  });

  it('type submit si se pide', () => {
    render(<IconButton type="submit" label="Buscar" icon={icon} />);
    expect(button()).toHaveAttribute('type', 'submit');
  });

  it.each([
    [undefined, 'size-10', '[&>svg]:size-5'],
    ['sm', 'size-8', '[&>svg]:size-4.5'],
    ['md', 'size-10', '[&>svg]:size-5'],
    ['lg', 'size-12', '[&>svg]:size-6'],
  ] as const)('tamaño %s', (size, box, glyph) => {
    render(<IconButton size={size} label="x" icon={icon} />);
    expect(button()).toHaveClass(box);
    expect(screen.getByTestId('icono').parentElement).toHaveClass(glyph);
  });

  it('por defecto es quiet y neutro', () => {
    render(<IconButton label="x" icon={icon} />);
    expect(button()).toHaveClass('text-deva-ink-soft', 'not-disabled:hover:bg-deva-surface-2');
    expect(button()).not.toHaveClass('border');
  });

  it.each([
    ['quiet', 'action', 'text-deva-action'],
    ['quiet', 'danger', 'text-deva-danger'],
    ['outline', 'neutral', 'border-deva-ink-soft/50'],
    ['outline', 'danger', 'border-deva-danger/50'],
    ['solid', 'action', 'bg-deva-action'],
    ['solid', 'danger', 'bg-deva-danger'],
    ['quiet', 'inherit', 'focus-visible:outline-current'],
  ] as const)('%s + %s', (variant, tone, expected) => {
    render(<IconButton variant={variant} tone={tone} label="x" icon={icon} />);
    expect(button()).toHaveClass(expected);
  });

  it('el globito muestra el label sin repetirlo como descripción', () => {
    render(<IconButton label="Reimprimir etiquetas" icon={icon} />);
    hover();
    expect(screen.getByRole('tooltip')).toHaveTextContent('Reimprimir etiquetas');
    expect(button()).not.toHaveAttribute('aria-describedby');
  });

  it('con el mismo texto que el label tampoco describe', () => {
    render(<IconButton label="Editar" tooltip="Editar" icon={icon} />);
    hover();
    expect(button()).not.toHaveAttribute('aria-describedby');
  });

  it('con otro texto lo muestra y describe', () => {
    render(<IconButton label="Editar" tooltip="Sólo si no está validada" icon={icon} />);
    hover();
    const tip = screen.getByRole('tooltip');
    expect(tip).toHaveTextContent('Sólo si no está validada');
    expect(button()).toHaveAttribute('aria-describedby', tip.id);
    expect(button()).toHaveAccessibleName('Editar');
  });

  it('tooltip={false} lo apaga', () => {
    render(<IconButton label="Editar" tooltip={false} icon={icon} />);
    hover();
    expect(screen.queryByRole('tooltip')).toBeNull();
  });

  it('tooltipPlacement', () => {
    // Con lugar de sobra a la izquierda, para que no se dé vuelta.
    const rect = { top: 300, left: 500, width: 40, height: 40 } as DOMRect;
    vi.spyOn(HTMLElement.prototype, 'getBoundingClientRect').mockReturnValue(rect);
    render(<IconButton label="Editar" icon={icon} tooltipPlacement="left" />);
    hover();
    expect(screen.getByRole('tooltip').parentElement).toHaveAttribute('data-side', 'left');
  });

  it('pressed: dos estados, con aspecto de encendido; sin la prop no lleva aria-pressed', () => {
    const { rerender } = render(<IconButton label="Fijar" icon={icon} />);
    expect(button()).not.toHaveAttribute('aria-pressed');
    rerender(<IconButton label="Fijar" icon={icon} pressed={false} />);
    expect(button()).toHaveAttribute('aria-pressed', 'false');
    expect(button()).not.toHaveClass('bg-deva-chip-bg');
    expect(button()).toHaveClass('text-deva-ink-soft');
    rerender(<IconButton label="Fijar" icon={icon} pressed />);
    expect(button()).toHaveAttribute('aria-pressed', 'true');
    expect(button()).toHaveClass('bg-deva-chip-bg', 'text-deva-chip-ink');
    expect(button()).not.toHaveClass('text-deva-ink-soft');
  });

  it('cargando: spinner en lugar del ícono, ocupado, bloqueado y con el mismo nombre', () => {
    const onClick = vi.fn();
    render(<IconButton label="Actualizar" icon={icon} loading onClick={onClick} />);
    expect(screen.queryByTestId('icono')).toBeNull();
    expect(button().querySelector('.animate-spin')).not.toBeNull();
    expect(button()).toHaveAccessibleName('Actualizar');
    expect(button()).toHaveAttribute('aria-busy', 'true');
    expect(button()).toBeDisabled();
    fireEvent.click(button());
    expect(onClick).not.toHaveBeenCalled();
  });

  it.each([false, true])('deshabilitado no reacciona al mouse ni al apretar (pressed=%s)', (pressed) => {
    for (const variant of ['quiet', 'outline', 'solid'] as const) {
      render(<IconButton label="x" icon={icon} variant={variant} pressed={pressed} disabled />);
      const found = button()
        .className.split(' ')
        .filter((c) => /(hover|active):/.test(c));
      expect(found.length).toBeGreaterThan(2);
      expect(found.filter((c) => !c.includes('not-disabled:'))).toEqual([]);
      cleanup();
    }
  });

  it('deshabilitado no está ocupado', () => {
    render(<IconButton label="x" icon={icon} disabled />);
    expect(button()).toBeDisabled();
    expect(button()).toHaveClass('disabled:opacity-60');
    expect(button()).not.toHaveAttribute('aria-busy');
  });

  it('className ubica el conjunto (el contenedor del globito)', () => {
    render(<IconButton label="x" icon={icon} className="ml-auto" />);
    expect(button().parentElement).toHaveClass('ml-auto');
    expect(button()).not.toHaveClass('ml-auto');
  });

  it('el clic sigue subiendo a la fila salvo que quien lo usa lo frene', () => {
    const onRow = vi.fn();
    const onClick = vi.fn();
    render(
      <div onClick={onRow}>
        <IconButton label="x" icon={icon} onClick={onClick} />
      </div>,
    );
    fireEvent.click(button());
    expect(onClick).toHaveBeenCalledTimes(1);
    expect(onRow).toHaveBeenCalledTimes(1);
  });
});
