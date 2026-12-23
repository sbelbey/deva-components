import '@testing-library/jest-dom/vitest';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import type { ReactElement } from 'react';
import { Alert, CheckCircleIcon, ErrorIcon, InfoIcon, WarnIcon } from '../src/ui';

afterEach(cleanup);

const root = () => screen.getByTestId('aviso');
const drawing = (element: ReactElement) => {
  const { container, unmount } = render(element);
  const html = container.querySelector('svg')!.innerHTML;
  unmount();
  return html;
};

describe('Alert', () => {
  it.each([
    ['soft', 'info', ['bg-deva-chip-bg', 'text-deva-chip-ink']],
    ['soft', 'ok', ['bg-deva-ok-bg', 'text-deva-ok']],
    ['soft', 'warn', ['bg-deva-warn-bg', 'text-deva-warn']],
    ['soft', 'error', ['bg-deva-danger-bg', 'text-deva-danger']],
    ['outline', 'info', ['border', 'border-deva-chip-ink', 'bg-deva-surface', 'text-deva-chip-ink']],
    ['outline', 'ok', ['border', 'border-deva-ok', 'bg-deva-surface', 'text-deva-ok']],
    ['outline', 'warn', ['border', 'border-deva-warn', 'bg-deva-surface', 'text-deva-warn']],
    ['outline', 'error', ['border', 'border-deva-danger', 'bg-deva-surface', 'text-deva-danger']],
    ['solid', 'info', ['bg-deva-action', 'text-deva-on-action']],
    ['solid', 'ok', ['bg-deva-ok', 'text-deva-surface']],
    ['solid', 'warn', ['bg-deva-warn', 'text-deva-surface']],
    ['solid', 'error', ['bg-deva-danger', 'text-deva-surface']],
  ] as const)('%s + %s', (variant, tone, expected) => {
    render(
      <Alert data-testid="aviso" variant={variant} tone={tone}>
        x
      </Alert>,
    );
    expect(root()).toHaveClass(...expected);
  });

  it('por defecto es error suave, y es un div con los atributos que le pasen', () => {
    render(
      <Alert data-testid="aviso" id="a1" style={{ marginTop: 4 }} className="w-80">
        x
      </Alert>,
    );
    expect(root().tagName).toBe('DIV');
    expect(root()).toBe(screen.getByRole('alert'));
    expect(root()).toHaveClass('bg-deva-danger-bg', 'w-80');
    expect(root()).toHaveAttribute('id', 'a1');
    expect(root()).toHaveStyle({ marginTop: '4px' });
  });

  it('info es status y role pisa el de por defecto', () => {
    render(
      <>
        <Alert tone="info">i</Alert>
        <Alert role="note">n</Alert>
      </>,
    );
    expect(screen.getByRole('status')).toHaveTextContent('i');
    expect(screen.getByRole('note')).toHaveTextContent('n');
    expect(screen.queryByRole('alert')).toBeNull();
  });

  it('el título va en negrita arriba del texto, y admite bloques', () => {
    render(
      <Alert data-testid="aviso" title="No se pudo sincronizar">
        <ul>
          <li>Orden 245</li>
        </ul>
      </Alert>,
    );
    const title = screen.getByText('No se pudo sincronizar');
    expect(title).toHaveClass('font-semibold');
    expect(title.nextElementSibling).toBe(screen.getByRole('list'));
  });

  it('sin título no deja un renglón vacío', () => {
    render(<Alert data-testid="aviso">x</Alert>);
    expect(root().querySelector('.font-semibold')).toBeNull();
  });

  it.each([
    ['info', <InfoIcon key="i" />],
    ['ok', <CheckCircleIcon key="o" />],
    ['warn', <WarnIcon key="w" />],
    ['error', <ErrorIcon key="e" />],
  ] as const)('ícono por defecto de %s, decorativo y a la altura del primer renglón', (tone, element) => {
    const expected = drawing(element);
    render(
      <Alert data-testid="aviso" tone={tone}>
        x
      </Alert>,
    );
    const svg = root().querySelector('svg')!;
    expect(svg.innerHTML).toBe(expected);
    expect(svg.parentElement).toHaveAttribute('aria-hidden', 'true');
    expect(svg.parentElement).toHaveClass('h-5', 'shrink-0', 'items-center');
    expect(root()).toHaveClass('items-start', 'text-sm');
  });

  it('icon={false} lo saca y uno propio lo reemplaza', () => {
    const { rerender } = render(
      <Alert data-testid="aviso" icon={false}>
        x
      </Alert>,
    );
    expect(root().querySelector('[aria-hidden]')).toBeNull();
    rerender(
      <Alert data-testid="aviso" icon={<i data-testid="propio" />}>
        x
      </Alert>,
    );
    expect(screen.getByTestId('propio').parentElement).toHaveAttribute('aria-hidden', 'true');
    expect(root().querySelector('svg')).toBeNull();
  });

  it('action queda después del texto y puede bajar debajo en angosto', () => {
    render(
      <Alert data-testid="aviso" action={<button type="button">Reintentar</button>}>
        Sin conexión
      </Alert>,
    );
    const text = screen.getByText('Sin conexión');
    const action = screen.getByRole('button', { name: 'Reintentar' }).parentElement!;
    expect(text.nextElementSibling).toBe(action);
    expect(text.parentElement).toHaveClass('flex-wrap');
    expect(text).toHaveClass('basis-56', 'flex-1');
  });

  it('onClose muestra «Cerrar» y avisa; sin él no hay botón', () => {
    const onClose = vi.fn();
    const { rerender } = render(<Alert>x</Alert>);
    expect(screen.queryByRole('button')).toBeNull();
    rerender(<Alert onClose={onClose}>x</Alert>);
    const close = screen.getByRole('button', { name: 'Cerrar' });
    expect(close).toHaveClass('size-8', 'focus-visible:outline-current');
    fireEvent.click(close);
    expect(onClose).toHaveBeenCalledTimes(1);
    rerender(
      <Alert onClose={onClose} closeLabel="Descartar aviso">
        x
      </Alert>,
    );
    expect(screen.getByRole('button', { name: 'Descartar aviso' })).toBeInTheDocument();
  });
});
