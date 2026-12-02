/**
 * Contrato de los avisos de la familia DEVA: el Snackbar/Alert de MUI que usa DEVA (188 archivos), Sonner de Nexus
 * y los avisos del portal. Escrito contra lo que garantizan: se anuncian sin robar el foco, se cierran solos o a
 * mano, se pausan al mirarlos, el mismo id actualiza en vez de duplicar y no tapan la pantalla con una pila infinita.
 */
import '@testing-library/jest-dom/vitest';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { act, cleanup, fireEvent, render, screen } from '@testing-library/react';
import { ToastProvider, useToast } from '../src/ui';

type Api = ReturnType<typeof useToast>;
let api: Api;
function Capture() {
  api = useToast();
  return null;
}

function setup(props: Partial<Parameters<typeof ToastProvider>[0]> = {}) {
  return render(
    <ToastProvider {...props}>
      <Capture />
    </ToastProvider>,
  );
}

const show = (options: Parameters<Api['toast']>[0]) => {
  let id = '';
  act(() => {
    id = api.toast(options);
  });
  return id;
};
const advance = (ms: number) => act(() => void vi.advanceTimersByTime(ms));

beforeEach(() => {
  vi.useFakeTimers();
});
afterEach(() => {
  cleanup();
  vi.useRealTimers();
});

describe('Toast: mostrar', () => {
  it('muestra el mensaje en un aviso que cuelga del body, no de la pantalla', () => {
    const { container } = setup();
    show({ message: 'Guardado' });
    const notice = screen.getByRole('status');
    expect(notice).toHaveTextContent('Guardado');
    expect(container).not.toContainElement(notice);
    expect(document.body).toContainElement(notice);
  });

  it('sin avisos no hay nada anunciándose', () => {
    setup();
    expect(screen.queryByRole('status')).toBeNull();
    expect(screen.queryByRole('alert')).toBeNull();
  });

  it('con título lo muestra aparte del mensaje; sin título no hay título', () => {
    setup();
    show({ title: 'Listo', message: 'Se guardó la orden' });
    expect(screen.getByText('Listo')).toBeInTheDocument();
    expect(screen.getByText('Se guardó la orden')).toBeInTheDocument();
    expect(screen.getByRole('status').querySelector('[data-toast-title]')).toHaveTextContent('Listo');
    show({ message: 'Sin título' });
    expect(document.querySelectorAll('[data-toast-title]')).toHaveLength(1);
  });

  it('el mensaje puede ser contenido, no sólo texto', () => {
    setup();
    show({ message: <strong>negrita</strong> });
    expect(screen.getByText('negrita').tagName).toBe('STRONG');
  });

  it('devuelve un id y cada aviso tiene el suyo', () => {
    setup();
    const a = show({ message: 'a' });
    const b = show({ message: 'b' });
    expect(typeof a).toBe('string');
    expect(a).not.toBe('');
    expect(a).not.toBe(b);
  });

  it('con id propio devuelve ese id', () => {
    setup();
    expect(show({ id: 'guardado', message: 'x' })).toBe('guardado');
  });

  it('el aviso nuevo no le saca el foco a lo que la persona estaba haciendo', () => {
    render(
      <ToastProvider>
        <Capture />
        <input aria-label="campo" />
      </ToastProvider>,
    );
    const input = screen.getByLabelText('campo');
    input.focus();
    show({ message: 'x' });
    expect(document.activeElement).toBe(input);
  });

  it('los avisos van en orden: el más viejo primero', () => {
    setup();
    show({ message: 'primero' });
    show({ message: 'segundo' });
    const texts = screen.getAllByRole('status').map((node) => node.textContent);
    expect(texts[0]).toContain('primero');
    expect(texts[1]).toContain('segundo');
  });

  it('la región se llama «Avisos»', () => {
    setup();
    expect(screen.getByRole('region', { name: 'Avisos' })).toBeInTheDocument();
  });
});

describe('Toast: tonos y lectores de pantalla', () => {
  it('por defecto es informativo y se anuncia con cortesía', () => {
    setup();
    show({ message: 'x' });
    const notice = screen.getByRole('status');
    expect(notice).toHaveAttribute('aria-live', 'polite');
    expect(notice).toHaveAttribute('data-tone', 'info');
  });

  it.each(['info', 'success', 'warn'] as const)('%s es role=status y polite', (tone) => {
    setup();
    show({ message: 'x', tone });
    const notice = screen.getByRole('status');
    expect(notice).toHaveAttribute('aria-live', 'polite');
    expect(notice).toHaveAttribute('data-tone', tone);
    expect(screen.queryByRole('alert')).toBeNull();
  });

  it('danger es role=alert y assertive: se anuncia ya', () => {
    setup();
    show({ message: 'Falló', tone: 'danger' });
    const notice = screen.getByRole('alert');
    expect(notice).toHaveAttribute('aria-live', 'assertive');
    expect(notice).toHaveAttribute('data-tone', 'danger');
    expect(screen.queryByRole('status')).toBeNull();
  });

  it('cada tono usa su color de los tokens deva', () => {
    setup();
    show({ id: 'i', message: 'x', tone: 'info' });
    show({ id: 's', message: 'x', tone: 'success' });
    show({ id: 'w', message: 'x', tone: 'warn' });
    show({ id: 'd', message: 'x', tone: 'danger' });
    const byTone = (tone: string) => document.querySelector(`[data-tone="${tone}"]`)!.className;
    expect(byTone('info')).toContain('bg-deva-chip-bg');
    expect(byTone('info')).toContain('text-deva-chip-ink');
    expect(byTone('success')).toContain('bg-deva-ok-bg');
    expect(byTone('success')).toContain('text-deva-ok');
    expect(byTone('warn')).toContain('bg-deva-warn-bg');
    expect(byTone('warn')).toContain('text-deva-warn');
    expect(byTone('danger')).toContain('bg-deva-danger-bg');
    expect(byTone('danger')).toContain('text-deva-danger');
  });

  it('actualizar un aviso con otro tono cambia cómo se anuncia', () => {
    setup();
    show({ id: 'x', message: 'Guardando', tone: 'info' });
    expect(screen.getByRole('status')).toBeInTheDocument();
    show({ id: 'x', message: 'Falló', tone: 'danger' });
    expect(screen.queryByRole('status')).toBeNull();
    expect(screen.getByRole('alert')).toHaveTextContent('Falló');
  });
});

describe('Toast: cerrar a mano', () => {
  it('el botón «Cerrar aviso» lo saca', () => {
    setup();
    show({ message: 'Guardado' });
    fireEvent.click(screen.getByRole('button', { name: 'Cerrar aviso' }));
    expect(screen.queryByText('Guardado')).toBeNull();
  });

  it('cerrar uno no toca a los demás', () => {
    setup();
    show({ message: 'uno' });
    show({ message: 'dos' });
    fireEvent.click(screen.getAllByRole('button', { name: 'Cerrar aviso' })[0]);
    expect(screen.queryByText('uno')).toBeNull();
    expect(screen.getByText('dos')).toBeInTheDocument();
  });

  it('dismiss(id) saca sólo ese aviso', () => {
    setup();
    const a = show({ message: 'uno' });
    show({ message: 'dos' });
    act(() => api.dismiss(a));
    expect(screen.queryByText('uno')).toBeNull();
    expect(screen.getByText('dos')).toBeInTheDocument();
  });

  it('dismiss() sin id saca todos', () => {
    setup();
    show({ message: 'uno' });
    show({ message: 'dos' });
    act(() => api.dismiss());
    expect(screen.queryByRole('status')).toBeNull();
  });

  it('dismiss de un id que no existe no hace nada ni falla', () => {
    setup();
    show({ message: 'uno' });
    expect(() => act(() => api.dismiss('nada'))).not.toThrow();
    expect(screen.getByText('uno')).toBeInTheDocument();
  });

  it('Escape no cierra los avisos (no son un diálogo)', () => {
    setup();
    show({ message: 'Guardado' });
    fireEvent.keyDown(screen.getByRole('status'), { key: 'Escape' });
    fireEvent.keyDown(screen.getByRole('button', { name: 'Cerrar aviso' }), { key: 'Escape' });
    fireEvent.keyDown(document.body, { key: 'Escape' });
    fireEvent.keyDown(document, { key: 'Escape' });
    expect(screen.getByText('Guardado')).toBeInTheDocument();
  });
});

describe('Toast: se cierra solo', () => {
  it('a los 5 segundos por defecto, ni un instante antes', () => {
    setup();
    show({ message: 'Guardado' });
    advance(4999);
    expect(screen.getByText('Guardado')).toBeInTheDocument();
    advance(1);
    expect(screen.queryByText('Guardado')).toBeNull();
  });

  it('respeta la duración que se pide', () => {
    setup();
    show({ message: 'rápido', duration: 1000 });
    show({ message: 'lento', duration: 8000 });
    advance(1000);
    expect(screen.queryByText('rápido')).toBeNull();
    expect(screen.getByText('lento')).toBeInTheDocument();
    advance(7000);
    expect(screen.queryByText('lento')).toBeNull();
  });

  it('cada aviso corre su propio reloj', () => {
    setup();
    show({ message: 'uno', duration: 2000 });
    advance(1500);
    show({ message: 'dos', duration: 2000 });
    advance(500);
    expect(screen.queryByText('uno')).toBeNull();
    expect(screen.getByText('dos')).toBeInTheDocument();
    advance(1500);
    expect(screen.queryByText('dos')).toBeNull();
  });

  it('duration 0: no se cierra solo, sólo a mano', () => {
    setup();
    show({ message: 'fijo', duration: 0 });
    advance(10 * 60 * 1000);
    expect(screen.getByText('fijo')).toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: 'Cerrar aviso' }));
    expect(screen.queryByText('fijo')).toBeNull();
  });

  it('una duración negativa o infinita tampoco lo cierra solo', () => {
    setup();
    show({ message: 'negativo', duration: -1 });
    show({ message: 'infinito', duration: Infinity });
    advance(60 * 1000);
    expect(screen.getByText('negativo')).toBeInTheDocument();
    expect(screen.getByText('infinito')).toBeInTheDocument();
  });

  it('cerrado a mano no queda ningún reloj pendiente', () => {
    setup();
    show({ message: 'x' });
    fireEvent.click(screen.getByRole('button', { name: 'Cerrar aviso' }));
    expect(vi.getTimerCount()).toBe(0);
  });

  it('al desmontar el proveedor no quedan relojes pendientes', () => {
    const { unmount } = setup();
    show({ message: 'x' });
    show({ message: 'y', duration: 9000 });
    unmount();
    expect(vi.getTimerCount()).toBe(0);
  });
});

describe('Toast: pausa al mirarlo', () => {
  it('con el mouse encima el reloj se detiene y al salir sigue con el tiempo que le quedaba', () => {
    setup();
    show({ message: 'Guardado' });
    advance(3000);
    fireEvent.mouseEnter(screen.getByRole('status'));
    advance(60000);
    expect(screen.getByText('Guardado')).toBeInTheDocument();
    fireEvent.mouseLeave(screen.getByRole('status'));
    advance(1999);
    expect(screen.getByText('Guardado')).toBeInTheDocument();
    advance(1);
    expect(screen.queryByText('Guardado')).toBeNull();
  });

  it('con el foco adentro (teclado) también se detiene, y al salir el foco sigue', () => {
    setup();
    show({ message: 'Guardado' });
    advance(1000);
    const close = screen.getByRole('button', { name: 'Cerrar aviso' });
    fireEvent.focus(close);
    advance(60000);
    expect(screen.getByText('Guardado')).toBeInTheDocument();
    fireEvent.blur(close);
    advance(3999);
    expect(screen.getByText('Guardado')).toBeInTheDocument();
    advance(1);
    expect(screen.queryByText('Guardado')).toBeNull();
  });

  it('mover el foco de un botón a otro del mismo aviso no lo reanuda', () => {
    setup();
    show({ message: 'Guardado', action: { label: 'Deshacer', onClick: vi.fn() } });
    const close = screen.getByRole('button', { name: 'Cerrar aviso' });
    const undo = screen.getByRole('button', { name: 'Deshacer' });
    fireEvent.focus(undo);
    fireEvent.blur(undo, { relatedTarget: close });
    advance(60000);
    expect(screen.getByText('Guardado')).toBeInTheDocument();
    fireEvent.blur(close);
    advance(5000);
    expect(screen.queryByText('Guardado')).toBeNull();
  });

  it('mouse y foco son independientes: soltar el mouse con el foco adentro sigue pausado', () => {
    setup();
    show({ message: 'Guardado' });
    const notice = screen.getByRole('status');
    fireEvent.mouseEnter(notice);
    fireEvent.focus(screen.getByRole('button', { name: 'Cerrar aviso' }));
    fireEvent.mouseLeave(notice);
    advance(60000);
    expect(screen.getByText('Guardado')).toBeInTheDocument();
    fireEvent.blur(screen.getByRole('button', { name: 'Cerrar aviso' }));
    advance(5000);
    expect(screen.queryByText('Guardado')).toBeNull();
  });

  it('cerrar un aviso no le pasa su pausa al que queda', () => {
    setup();
    show({ message: 'uno', duration: 0 });
    show({ message: 'dos' });
    fireEvent.mouseEnter(screen.getAllByRole('status')[1]);
    fireEvent.click(screen.getAllByRole('button', { name: 'Cerrar aviso' })[0]);
    advance(60000);
    expect(screen.getByText('dos')).toBeInTheDocument();
  });

  it('pausar uno no pausa a los demás', () => {
    setup();
    show({ message: 'uno' });
    show({ message: 'dos' });
    fireEvent.mouseEnter(screen.getAllByRole('status')[0]);
    advance(5000);
    expect(screen.getByText('uno')).toBeInTheDocument();
    expect(screen.queryByText('dos')).toBeNull();
  });

  it('pausado no queda un reloj corriendo', () => {
    setup();
    show({ message: 'x' });
    fireEvent.mouseEnter(screen.getByRole('status'));
    expect(vi.getTimerCount()).toBe(0);
  });

  it('un aviso fijo (duration 0) pausado y reanudado sigue fijo', () => {
    setup();
    show({ message: 'fijo', duration: 0 });
    fireEvent.mouseEnter(screen.getByRole('status'));
    fireEvent.mouseLeave(screen.getByRole('status'));
    advance(60000);
    expect(screen.getByText('fijo')).toBeInTheDocument();
  });
});

describe('Toast: mismo id actualiza', () => {
  it('no duplica: cambia el mensaje del que ya está', () => {
    setup();
    show({ id: 'guardando', message: 'Guardando…' });
    show({ id: 'guardando', message: 'Guardado', tone: 'success' });
    expect(screen.getAllByRole('status')).toHaveLength(1);
    expect(screen.getByRole('status')).toHaveTextContent('Guardado');
    expect(screen.queryByText('Guardando…')).toBeNull();
  });

  it('conserva su lugar en la fila', () => {
    setup();
    show({ id: 'a', message: 'a1' });
    show({ id: 'b', message: 'b1' });
    show({ id: 'a', message: 'a2' });
    const texts = screen.getAllByRole('status').map((node) => node.textContent);
    expect(texts[0]).toContain('a2');
    expect(texts[1]).toContain('b1');
  });

  it('reinicia el reloj', () => {
    setup();
    show({ id: 'x', message: 'uno' });
    advance(3000);
    show({ id: 'x', message: 'dos' });
    advance(3000);
    expect(screen.getByText('dos')).toBeInTheDocument();
    advance(2000);
    expect(screen.queryByText('dos')).toBeNull();
  });

  it('un aviso fijo puede pasar a cerrarse solo', () => {
    setup();
    show({ id: 'x', message: 'Procesando', duration: 0 });
    advance(60000);
    show({ id: 'x', message: 'Listo', duration: 1000 });
    advance(1000);
    expect(screen.queryByText('Listo')).toBeNull();
  });

  it('actualizar un aviso pausado reinicia el tiempo pero sigue pausado', () => {
    setup();
    show({ id: 'x', message: 'uno' });
    advance(4000);
    fireEvent.mouseEnter(screen.getByRole('status'));
    show({ id: 'x', message: 'dos' });
    advance(60000);
    expect(screen.getByText('dos')).toBeInTheDocument();
    fireEvent.mouseLeave(screen.getByRole('status'));
    advance(4999);
    expect(screen.getByText('dos')).toBeInTheDocument();
    advance(1);
    expect(screen.queryByText('dos')).toBeNull();
  });

  it('actualizar la acción y el título', () => {
    setup();
    const first = vi.fn();
    const second = vi.fn();
    show({ id: 'x', title: 'A', message: 'm', action: { label: 'Uno', onClick: first } });
    show({ id: 'x', title: 'B', message: 'm', action: { label: 'Dos', onClick: second } });
    expect(screen.queryByText('A')).toBeNull();
    expect(screen.getByText('B')).toBeInTheDocument();
    expect(screen.queryByRole('button', { name: 'Uno' })).toBeNull();
    fireEvent.click(screen.getByRole('button', { name: 'Dos' }));
    expect(second).toHaveBeenCalledTimes(1);
    expect(first).not.toHaveBeenCalled();
  });

  it('un id que ya se cerró vuelve a mostrarse como nuevo', () => {
    setup();
    show({ id: 'x', message: 'uno' });
    act(() => api.dismiss('x'));
    show({ id: 'x', message: 'otra vez' });
    expect(screen.getByText('otra vez')).toBeInTheDocument();
  });
});

describe('Toast: acción', () => {
  it('muestra el botón, lo ejecuta y cierra el aviso', () => {
    setup();
    const undo = vi.fn();
    show({ message: 'Orden borrada', action: { label: 'Deshacer', onClick: undo } });
    fireEvent.click(screen.getByRole('button', { name: 'Deshacer' }));
    expect(undo).toHaveBeenCalledTimes(1);
    expect(screen.queryByText('Orden borrada')).toBeNull();
  });

  it('sin acción sólo está el botón de cerrar', () => {
    setup();
    show({ message: 'x' });
    expect(screen.getAllByRole('button')).toHaveLength(1);
  });
});

describe('Toast: límite en pantalla', () => {
  it('muestra 4 a lo sumo: al llegar el quinto sale el más viejo', () => {
    setup();
    for (const n of [1, 2, 3, 4]) show({ message: `aviso ${n}`, duration: 0 });
    expect(screen.getAllByRole('status')).toHaveLength(4);
    show({ message: 'aviso 5', duration: 0 });
    expect(screen.getAllByRole('status')).toHaveLength(4);
    expect(screen.queryByText('aviso 1')).toBeNull();
    expect(screen.getByText('aviso 2')).toBeInTheDocument();
    expect(screen.getByText('aviso 5')).toBeInTheDocument();
  });

  it('el límite se puede cambiar', () => {
    setup({ limit: 2 });
    show({ message: 'a', duration: 0 });
    show({ message: 'b', duration: 0 });
    show({ message: 'c', duration: 0 });
    expect(screen.getAllByRole('status')).toHaveLength(2);
    expect(screen.queryByText('a')).toBeNull();
  });

  it('actualizar uno que ya está no expulsa a ninguno', () => {
    setup({ limit: 2 });
    show({ id: 'a', message: 'a', duration: 0 });
    show({ id: 'b', message: 'b', duration: 0 });
    show({ id: 'a', message: 'a2', duration: 0 });
    expect(screen.getAllByRole('status')).toHaveLength(2);
    expect(screen.getByText('a2')).toBeInTheDocument();
    expect(screen.getByText('b')).toBeInTheDocument();
  });

  it('el aviso expulsado no deja un reloj pendiente', () => {
    setup({ limit: 1 });
    show({ message: 'a' });
    show({ message: 'b' });
    expect(vi.getTimerCount()).toBe(1);
  });
});

describe('Toast: ubicación y movimiento', () => {
  it('por defecto abajo a la derecha, fijo y sin tapar los clics de la pantalla', () => {
    setup();
    const region = screen.getByRole('region', { name: 'Avisos' });
    expect(region).toHaveAttribute('data-placement', 'bottom-right');
    expect(region.className).toContain('fixed');
    expect(region.className).toContain('bottom-4');
    expect(region.className).toContain('right-4');
    expect(region.className).toContain('pointer-events-none');
    show({ message: 'x' });
    expect(screen.getByRole('status').className).toContain('pointer-events-auto');
  });

  it.each([
    ['top-right', ['top-4', 'right-4']],
    ['top-left', ['top-4', 'left-4']],
    ['bottom-left', ['bottom-4', 'left-4']],
    ['top-center', ['top-4', 'left-1/2']],
    ['bottom-center', ['bottom-4', 'left-1/2']],
  ] as const)('placement %s', (placement, classes) => {
    setup({ placement });
    const region = screen.getByRole('region', { name: 'Avisos' });
    expect(region).toHaveAttribute('data-placement', placement);
    for (const name of classes) expect(region.className).toContain(name);
    expect(region.className).not.toContain(placement.startsWith('top') ? 'bottom-4' : 'top-4');
  });

  it('arriba el más nuevo queda arriba; abajo, abajo', () => {
    const top = setup({ placement: 'top-right' });
    expect(screen.getByRole('region', { name: 'Avisos' }).className).toContain('flex-col-reverse');
    top.unmount();
    setup({ placement: 'bottom-right' });
    const className = screen.getByRole('region', { name: 'Avisos' }).className;
    expect(className).toContain('flex-col');
    expect(className).not.toContain('flex-col-reverse');
  });

  it('se anima al entrar y no se anima con «menos movimiento»', () => {
    setup();
    show({ message: 'x' });
    const className = screen.getByRole('status').className;
    expect(className).toContain('starting:opacity-0');
    expect(className).toContain('motion-reduce:transition-none');
  });

  it('flota por encima de los diálogos', () => {
    setup();
    expect(screen.getByRole('region', { name: 'Avisos' }).className).toContain('z-[1600]');
  });
});

describe('useToast', () => {
  it('fuera de un ToastProvider avisa claro qué falta', () => {
    const spy = vi.spyOn(console, 'error').mockImplementation(() => undefined);
    expect(() => render(<Capture />)).toThrow('useToast debe usarse dentro de un <ToastProvider>');
    spy.mockRestore();
  });

  it('toast y dismiss son estables: no cambian entre renders', () => {
    const { rerender } = render(
      <ToastProvider>
        <Capture />
      </ToastProvider>,
    );
    const first = api;
    show({ message: 'x' });
    rerender(
      <ToastProvider limit={3}>
        <Capture />
      </ToastProvider>,
    );
    expect(api).toBe(first);
    expect(api.toast).toBe(first.toast);
    expect(api.dismiss).toBe(first.dismiss);
  });

  it('el límite nuevo vale para los avisos que vienen', () => {
    const { rerender } = render(
      <ToastProvider limit={4}>
        <Capture />
      </ToastProvider>,
    );
    rerender(
      <ToastProvider limit={1}>
        <Capture />
      </ToastProvider>,
    );
    show({ message: 'a', duration: 0 });
    show({ message: 'b', duration: 0 });
    expect(screen.getAllByRole('status')).toHaveLength(1);
    expect(screen.getByText('b')).toBeInTheDocument();
  });

  it('los hijos del proveedor se dibujan', () => {
    render(
      <ToastProvider>
        <p>pantalla</p>
      </ToastProvider>,
    );
    expect(screen.getByText('pantalla')).toBeInTheDocument();
  });
});
