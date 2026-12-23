/** Los avisos de toda la aplicación: licencia vencida, versión del servidor y descarga de una actualización. */
import '@testing-library/jest-dom/vitest';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import { Alert, Banner } from '../src/ui';

afterEach(cleanup);

const root = () => document.querySelector('[data-placement]') as HTMLElement;

describe('Banner', () => {
  it('por defecto informa sin interrumpir, arriba, de lado a lado y sin esquinas redondas', () => {
    render(<Banner>El servidor tiene otra versión</Banner>);
    const message = screen.getByRole('status');
    expect(message).toHaveTextContent('El servidor tiene otra versión');
    expect(message).not.toHaveClass('rounded-deva');
    expect(message).toHaveClass('bg-deva-chip-bg', 'py-3');
    expect(message).not.toHaveAttribute('aria-atomic');
    expect(root()).toHaveAttribute('data-placement', 'top');
    expect(root()).toHaveClass('relative', 'w-full', 'z-[1300]');
    expect(root()).not.toHaveClass('fixed');
  });

  it('un `Alert` suelto sigue como antes: redondeado y con su alto', () => {
    render(<Alert>x</Alert>);
    expect(screen.getByRole('alert')).toHaveClass('rounded-deva', 'py-3');
  });

  it('el error se anuncia como alerta; los demás tonos, no', () => {
    const { rerender } = render(<Banner tone="error">Licencia vencida</Banner>);
    expect(screen.getByRole('alert')).toHaveTextContent('Licencia vencida');
    rerender(<Banner tone="warn">Licencia vencida</Banner>);
    expect(screen.queryByRole('alert')).toBeNull();
    expect(screen.getByRole('status')).toHaveClass('bg-deva-warn-bg');
  });

  it('título, acciones y cerrar', () => {
    const onClose = vi.fn();
    const retry = vi.fn();
    render(
      <Banner
        title="No se pudo descargar"
        actions={
          <button type="button" onClick={retry}>
            Reintentar
          </button>
        }
        onClose={onClose}
        closeLabel="Descartar"
      >
        Revisá la conexión
      </Banner>,
    );
    expect(screen.getByText('No se pudo descargar')).toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: 'Reintentar' }));
    fireEvent.click(screen.getByRole('button', { name: 'Descartar' }));
    expect(retry).toHaveBeenCalledTimes(1);
    expect(onClose).toHaveBeenCalledTimes(1);
  });

  it('abajo queda fijo, de lado a lado y con poca altura', () => {
    render(<Banner placement="bottom">Descargando</Banner>);
    expect(root()).toHaveClass('fixed', 'inset-x-0', 'bottom-0', 'z-[1300]', 'starting:opacity-0');
    expect(screen.getByRole('status')).toHaveClass('py-1');
    expect(screen.getByRole('status')).not.toHaveClass('py-3', 'rounded-deva');
  });

  it('flotante queda abajo al centro, con sombra, redondeado y lleno', () => {
    render(
      <Banner placement="floating" tone="error">
        Licencia vencida
      </Banner>,
    );
    expect(root()).toHaveClass(
      'fixed',
      'bottom-4',
      'left-1/2',
      '-translate-x-1/2',
      'w-[min(760px,calc(100vw-32px))]',
      'rounded-deva',
      'overflow-hidden',
      'shadow-deva-lg',
      'z-[1300]',
    );
    expect(screen.getByRole('alert')).toHaveClass('bg-deva-danger');
    expect(screen.getByRole('alert')).not.toHaveClass('rounded-deva');
  });

  it('se puede pedir otra variante', () => {
    render(
      <Banner placement="floating" variant="soft">
        x
      </Banner>,
    );
    expect(screen.getByRole('status')).toHaveClass('bg-deva-chip-bg');
  });

  it('sin `progress` no hay barra', () => {
    render(<Banner>x</Banner>);
    expect(screen.queryByRole('progressbar')).toBeNull();
  });

  it('con `progress` la barra va fuera del mensaje, y el mensaje no se relee entero', () => {
    render(<Banner progress={{ value: 45, label: 'Descarga de la versión 1.4.3' }}>Descargando</Banner>);
    const bar = screen.getByRole('progressbar', { name: 'Descarga de la versión 1.4.3' });
    expect(bar).toHaveAttribute('aria-valuenow', '45');
    const message = screen.getByRole('status');
    expect(message).not.toContainElement(bar);
    expect(message).toHaveAttribute('aria-atomic', 'false');
  });

  it('la barra va pegada al borde que da a la página, y toma el color del tono', () => {
    const view = (placement: 'top' | 'bottom' | 'floating', tone: 'info' | 'ok' | 'warn' | 'error') => (
      <Banner placement={placement} tone={tone} progress={{ label: 'Avance' }}>
        x
      </Banner>
    );
    const barFirst = () => !!root().firstElementChild!.querySelector('[role="progressbar"]');
    const { rerender } = render(view('top', 'info'));
    expect(barFirst()).toBe(false);
    expect(screen.getByRole('progressbar')).not.toHaveAttribute('aria-valuenow');
    expect(screen.getByRole('progressbar')).toHaveClass('bg-deva-action/20');
    rerender(view('bottom', 'ok'));
    expect(barFirst()).toBe(true);
    expect(screen.getByRole('progressbar')).toHaveClass('bg-deva-ok/20');
    rerender(view('floating', 'warn'));
    expect(barFirst()).toBe(false);
    expect(screen.getByRole('progressbar')).toHaveClass('bg-deva-warn/20');
    rerender(view('top', 'error'));
    expect(screen.getByRole('progressbar')).toHaveClass('bg-deva-danger/20');
  });

  it('pasa className y atributos al contenedor', () => {
    render(
      <Banner className="mt-2" data-testid="b">
        x
      </Banner>,
    );
    expect(screen.getByTestId('b')).toBe(root());
    expect(root()).toHaveClass('mt-2');
  });
});
