/** Contrato de `DetailDrawer`, `DetailHeader`, `DetailSection` y `DetailList`. */
import '@testing-library/jest-dom/vitest';
import { createRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { cleanup, fireEvent, render, screen, within } from '@testing-library/react';
import { DetailDrawer, DetailHeader, DetailList, DetailSection, Dialog, Menu, type DetailDrawerProps } from '../src/ui';

afterEach(cleanup);

const panel = () => screen.getByRole('complementary');
const close = () => screen.getByRole('button', { name: 'Cerrar' });
const escape = (node: Element) => fireEvent.keyDown(node, { key: 'Escape' });
const base: DetailDrawerProps = { open: true, onClose: () => {}, title: 'Orden 123A' };

/** La lista con su ficha, como en las pantallas. */
function Screen({ drawer = {} }: { drawer?: Partial<DetailDrawerProps> }) {
  const [id, setId] = useState<string | null>(null);
  return (
    <>
      <button type="button" onClick={() => setId('1')}>
        fila 1
      </button>
      <button type="button" onClick={() => setId('2')}>
        fila 2
      </button>
      <DetailDrawer
        variant="persistent"
        open={id !== null}
        onClose={() => setId(null)}
        title={`Ficha ${id}`}
        contentKey={id ?? ''}
        {...drawer}
      >
        <button type="button">adentro</button>
        <p>texto</p>
      </DetailDrawer>
    </>
  );
}
const openRow = (n: 1 | 2) => {
  const row = screen.getByRole('button', { name: `fila ${n}` });
  row.focus();
  fireEvent.click(row);
  return row;
};

describe('DetailDrawer: contenido', () => {
  it('ficha lateral con título, acciones, secciones y cerrar', () => {
    const onClose = vi.fn();
    render(
      <DetailDrawer
        open
        onClose={onClose}
        title="Orden 123A"
        subtitle="Ana Pérez"
        titleAdornment={<span>Urgente</span>}
        actions={<button type="button">Editar</button>}
      >
        <DetailSection title="Estudios">contenido</DetailSection>
      </DetailDrawer>,
    );
    expect(screen.getByRole('heading', { level: 2, name: 'Orden 123A' })).toBeInTheDocument();
    expect(screen.getByRole('dialog', { name: 'Orden 123A' })).toBeInTheDocument();
    expect(screen.getByText('Ana Pérez')).toBeInTheDocument();
    expect(screen.getByText('Urgente')).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Editar' })).toBeInTheDocument();
    expect(screen.getByRole('heading', { level: 3, name: 'Estudios' })).toBeInTheDocument();
    fireEvent.click(close());
    expect(onClose).toHaveBeenCalled();
  });

  it.each(['temporary', 'persistent'] as const)('%s cerrada no dibuja nada', (variant) => {
    render(<DetailDrawer {...base} variant={variant} open={false} />);
    expect(screen.queryByRole('heading')).toBeNull();
  });

  it('el pie queda fuera de lo que scrollea', () => {
    render(
      <DetailDrawer {...base} footer={<button type="button">Imprimir</button>}>
        cuerpo
      </DetailDrawer>,
    );
    const body = screen.getByTestId('detail-body');
    expect(body).toHaveTextContent('cuerpo');
    expect(body).not.toContainElement(screen.getByRole('button', { name: 'Imprimir' }));
    expect(body).not.toContainElement(screen.getByRole('heading'));
    expect(body).toHaveClass('overflow-y-auto', 'flex-1');
  });

  it('sin pie no hay pie', () => {
    render(<DetailDrawer {...base} />);
    expect(document.querySelector('footer')).toBeNull();
  });

  it('cargando: la cabecera a la vista y un esqueleto en lugar del contenido', () => {
    const { rerender } = render(
      <DetailDrawer {...base} loading>
        cuerpo
      </DetailDrawer>,
    );
    expect(screen.getByRole('heading')).toBeInTheDocument();
    expect(screen.getByRole('status')).toHaveTextContent('Cargando');
    expect(screen.queryByText('cuerpo')).toBeNull();
    rerender(<DetailDrawer {...base}>cuerpo</DetailDrawer>);
    expect(screen.queryByRole('status')).toBeNull();
    expect(screen.getByText('cuerpo')).toBeInTheDocument();
  });

  it('al pasar a otra ficha (`contentKey`) vuelve arriba; con la misma no', () => {
    const { rerender } = render(<DetailDrawer {...base} contentKey="1" />);
    const body = screen.getByTestId('detail-body');
    body.scrollTop = 120;
    rerender(<DetailDrawer {...base} contentKey="1" subtitle="x" />);
    expect(body.scrollTop).toBe(120);
    rerender(<DetailDrawer {...base} contentKey="2" />);
    expect(body.scrollTop).toBe(0);
  });

  it('`titleRef` deja llevar el foco al título', () => {
    const titleRef = createRef<HTMLHeadingElement>();
    const { rerender } = render(<DetailDrawer {...base} titleRef={titleRef} />);
    expect(titleRef.current).toBe(screen.getByRole('heading'));
    expect(titleRef.current).toHaveAttribute('tabindex', '-1');
    titleRef.current!.focus();
    expect(titleRef.current).toHaveFocus();
    rerender(<DetailDrawer {...base} />);
    expect(screen.getByRole('heading')).not.toHaveAttribute('tabindex');
  });

  it('`navigation` va antes de «Cerrar»', () => {
    render(<DetailDrawer {...base} navigation={<button type="button">mapa</button>} />);
    const names = screen.getAllByRole('button').map((b) => b.getAttribute('aria-label') ?? b.textContent);
    expect(names).toEqual(['mapa', 'Cerrar']);
  });
});

describe('‹ ›', () => {
  const previous = () => screen.getByRole('button', { name: 'Ficha anterior' });
  const next = () => screen.getByRole('button', { name: 'Ficha siguiente' });

  it('sin `onPrevious` ni `onNext` no están', () => {
    render(<DetailDrawer {...base} />);
    expect(screen.queryByRole('button', { name: /^Ficha/ })).toBeNull();
  });

  it('pasan de ficha, y en la punta el que falta queda apagado', () => {
    const onPrevious = vi.fn();
    const onNext = vi.fn();
    const { rerender } = render(<DetailDrawer {...base} onPrevious={onPrevious} onNext={onNext} />);
    fireEvent.click(previous());
    fireEvent.click(next());
    expect(onPrevious).toHaveBeenCalledTimes(1);
    expect(onNext).toHaveBeenCalledTimes(1);
    rerender(<DetailDrawer {...base} onNext={onNext} />);
    expect(previous()).toBeDisabled();
    expect(next()).toBeEnabled();
    rerender(<DetailDrawer {...base} onPrevious={onPrevious} />);
    expect(previous()).toBeEnabled();
    expect(next()).toBeDisabled();
  });

  function Stepper3() {
    const [index, setIndex] = useState(1);
    return (
      <DetailDrawer
        {...base}
        variant="persistent"
        title={`Ficha ${index}`}
        onPrevious={index > 0 ? () => setIndex(index - 1) : undefined}
        onNext={index < 2 ? () => setIndex(index + 1) : undefined}
      />
    );
  }

  it('si el botón apretado queda apagado, el foco pasa al otro (no se pierde)', () => {
    render(<Stepper3 />);
    next().focus();
    fireEvent.click(next());
    expect(screen.getByRole('heading')).toHaveTextContent('Ficha 2');
    expect(previous()).toHaveFocus();
    fireEvent.click(previous());
    expect(previous()).toHaveFocus();
    fireEvent.click(previous());
    expect(screen.getByRole('heading')).toHaveTextContent('Ficha 0');
    expect(next()).toHaveFocus();
  });

  it('si el paso cierra la ficha no falla', () => {
    function Closing() {
      const [open, setOpen] = useState(true);
      return <DetailDrawer {...base} open={open} variant="persistent" onNext={() => setOpen(false)} />;
    }
    render(<Closing />);
    fireEvent.click(next());
    expect(screen.queryByRole('complementary')).toBeNull();
  });
});

describe('`temporary` (por defecto): como `Sheet`', () => {
  it('es un diálogo modal con fondo, el foco entra (no en la cruz) y el clic afuera cierra', () => {
    const onClose = vi.fn();
    render(
      <DetailDrawer {...base} onClose={onClose}>
        <button type="button">adentro</button>
      </DetailDrawer>,
    );
    expect(screen.getByRole('dialog')).toHaveAttribute('aria-modal', 'true');
    expect(screen.queryByRole('complementary')).toBeNull();
    expect(screen.getByRole('button', { name: 'adentro' })).toHaveFocus();
    const backdrop = screen.getByRole('dialog').parentElement!;
    fireEvent.mouseDown(backdrop);
    fireEvent.click(backdrop);
    expect(onClose).toHaveBeenLastCalledWith('backdrop');
    fireEvent.click(close());
    expect(onClose).toHaveBeenLastCalledWith('close');
    escape(screen.getByRole('button', { name: 'adentro' }));
    expect(onClose).toHaveBeenLastCalledWith('escape');
  });
});

describe('`temporary` con ‹ ›', () => {
  it('mide 460 px, o lo que se le pida, y suma `className`', () => {
    const { rerender } = render(<DetailDrawer {...base} />);
    expect(screen.getByRole('dialog').style.getPropertyValue('--deva-drawer-w')).toBe('460px');
    rerender(<DetailDrawer {...base} width={520} className="x" />);
    expect(screen.getByRole('dialog').style.getPropertyValue('--deva-drawer-w')).toBe('520px');
    expect(screen.getByRole('dialog')).toHaveClass('x');
  });

  it('el foco no arranca en las flechas ni en la cruz: va a lo primero de la ficha', () => {
    render(
      <DetailDrawer
        {...base}
        onPrevious={() => {}}
        onNext={() => {}}
        actions={<button type="button">Editar</button>}
      />,
    );
    expect(screen.getByRole('button', { name: 'Editar' })).toHaveFocus();
  });
});

describe('`persistent`', () => {
  it('es complementario con el nombre del título, sin fondo, y no roba el foco', () => {
    render(<Screen />);
    const row = openRow(1);
    expect(panel()).toHaveAccessibleName('Ficha 1');
    expect(screen.queryByRole('dialog')).toBeNull();
    expect(panel().parentElement).toBe(document.body);
    expect(row).toHaveFocus();
    expect(document.body.style.overflow).toBe('');
  });

  it('la lista sigue usable: otro clic cambia de ficha', () => {
    render(<Screen />);
    openRow(1);
    openRow(2);
    expect(panel()).toHaveAccessibleName('Ficha 2');
  });

  it('Escape con el foco afuera no la cierra', () => {
    render(<Screen />);
    const row = openRow(1);
    escape(row);
    escape(document.body);
    expect(panel()).toBeInTheDocument();
  });

  it('Escape con el foco adentro la cierra, avisa el motivo y el foco vuelve a la fila', () => {
    const onClose = vi.fn();
    render(<DetailDrawer {...base} variant="persistent" onClose={onClose} />);
    escape(close());
    expect(onClose).toHaveBeenCalledWith('escape');
    cleanup();

    render(<Screen />);
    const row = openRow(1);
    const inside = screen.getByRole('button', { name: 'adentro' });
    inside.focus();
    escape(inside);
    expect(screen.queryByRole('complementary')).toBeNull();
    expect(row).toHaveFocus();
  });

  it('vuelve a la última fila usada, no a la que la abrió', () => {
    render(<Screen />);
    openRow(1);
    screen.getByRole('button', { name: 'adentro' }).focus();
    const second = openRow(2);
    close().focus();
    fireEvent.click(close());
    expect(second).toHaveFocus();
  });

  it('un clic en el texto de la ficha deja el foco adentro (Escape anda)', () => {
    render(<Screen />);
    const row = openRow(1);
    expect(panel()).toHaveAttribute('tabindex', '-1');
    panel().focus();
    escape(panel());
    expect(row).toHaveFocus();
  });

  it('cerrarla desde afuera con el foco afuera no lo mueve', () => {
    const screenWith = (open: boolean) => (
      <>
        <button type="button">fila</button>
        <input aria-label="otro" />
        <DetailDrawer {...base} variant="persistent" open={open} />
      </>
    );
    const { rerender } = render(screenWith(true));
    // Entra a la ficha desde la fila y después se va a otro lado.
    screen.getByRole('button', { name: 'fila' }).focus();
    close().focus();
    screen.getByLabelText('otro').focus();
    rerender(screenWith(false));
    expect(screen.getByLabelText('otro')).toHaveFocus();
  });

  it('cerrarla desde afuera sin nada enfocado no manda el foco a la fila', () => {
    const screenWith = (open: boolean) => (
      <>
        <button type="button">fila</button>
        <DetailDrawer {...base} variant="persistent" open={open} />
      </>
    );
    const { rerender } = render(screenWith(true));
    screen.getByRole('button', { name: 'fila' }).focus();
    close().focus();
    close().blur();
    rerender(screenWith(false));
    expect(screen.getByRole('button', { name: 'fila' })).not.toHaveFocus();
  });

  it('otra tecla no la cierra', () => {
    const onClose = vi.fn();
    render(<DetailDrawer {...base} variant="persistent" onClose={onClose} />);
    fireEvent.keyDown(close(), { key: 'a' });
    fireEvent.keyDown(close(), { key: 'Enter' });
    expect(onClose).not.toHaveBeenCalled();
  });

  it('Escape en algo que cuelga de un portal (una ventanita propia) no cierra la ficha', () => {
    const onClose = vi.fn();
    render(
      <DetailDrawer {...base} variant="persistent" onClose={onClose}>
        {createPortal(<input aria-label="ventanita" />, document.body)}
      </DetailDrawer>,
    );
    escape(screen.getByLabelText('ventanita'));
    expect(onClose).not.toHaveBeenCalled();
  });

  it('Escape de un menú o un diálogo abiertos desde la ficha cierra eso y no la ficha', () => {
    const onClose = vi.fn();
    function Inner() {
      const [dialog, setDialog] = useState(false);
      return (
        <DetailDrawer
          {...base}
          variant="persistent"
          onClose={onClose}
          actions={
            <Menu trigger="Más" items={[{ id: 'a', label: 'Abrir diálogo', onSelect: () => setDialog(true) }]} />
          }
        >
          <input aria-label="campo" onKeyDown={(event) => event.preventDefault()} />
          <Dialog open={dialog} title="Confirmar" onClose={() => setDialog(false)}>
            x
          </Dialog>
        </DetailDrawer>
      );
    }
    render(<Inner />);
    const trigger = screen.getByRole('button', { name: 'Más' });
    trigger.focus();
    fireEvent.click(trigger);
    escape(screen.getByRole('menu'));
    expect(screen.queryByRole('menu')).toBeNull();
    fireEvent.click(trigger);
    fireEvent.click(screen.getByRole('menuitem', { name: 'Abrir diálogo' }));
    escape(within(screen.getByRole('dialog')).getByRole('button', { name: 'Cerrar' }));
    expect(screen.queryByRole('dialog')).toBeNull();
    escape(screen.getByLabelText('campo'));
    expect(onClose).not.toHaveBeenCalled();
  });

  it('al volver de un menú propio sigue acordándose de la fila', () => {
    render(
      <Screen drawer={{ actions: <Menu trigger="Más" items={[{ id: 'a', label: 'Nada', onSelect: () => {} }]} /> }} />,
    );
    const row = openRow(1);
    const trigger = screen.getByRole('button', { name: 'Más' });
    trigger.focus();
    fireEvent.click(trigger);
    escape(screen.getByRole('menu'));
    expect(trigger).toHaveFocus();
    escape(trigger);
    expect(row).toHaveFocus();
  });

  it('capa 1200, 460 px de ancho sin pasar la ventana, y debajo de la barra con `topOffset`', () => {
    const { rerender } = render(<DetailDrawer {...base} variant="persistent" />);
    expect(panel()).toHaveClass('z-[1200]', 'fixed', 'w-full');
    expect(panel().style.getPropertyValue('--deva-drawer-w')).toBe('460px');
    expect(panel().style.top).toBe('0px');
    rerender(<DetailDrawer {...base} variant="persistent" width={520} topOffset={60} className="x" />);
    expect(panel().style.getPropertyValue('--deva-drawer-w')).toBe('520px');
    expect(panel().style.top).toBe('60px');
    expect(panel()).toHaveClass('x', 'sm:w-[min(var(--deva-drawer-w),100vw)]');
  });
});

describe('DetailHeader, DetailSection y DetailList', () => {
  it('la cabecera sola: sin `onClose` no hay cruz', () => {
    render(<DetailHeader title="Orden" />);
    expect(screen.queryByRole('button')).toBeNull();
    expect(screen.getByRole('heading', { level: 2 })).toBeInTheDocument();
  });

  it('la sección muestra su contenido', () => {
    render(<DetailSection title="Estudios">Glucemia</DetailSection>);
    expect(screen.getByRole('region')).toHaveTextContent('Glucemia');
  });

  it('la sección es un h3 con su acción al lado', () => {
    render(
      <DetailSection title="Estudios" action={<button type="button">Agregar</button>} className="mt-1">
        x
      </DetailSection>,
    );
    expect(screen.getByRole('heading', { level: 3, name: 'Estudios' })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Agregar' })).toBeInTheDocument();
    expect(screen.getByRole('region', { name: 'Estudios' })).toHaveClass('mt-1');
  });

  it('pares dato y valor en una lista de definiciones; «—» si falta, y el cero se ve', () => {
    const { container } = render(
      <DetailList
        items={[
          { label: 'DNI', value: '30.111.222' },
          { label: 'Teléfono', value: '' },
          { label: 'Afiliado', value: null },
          { label: 'Dirección' },
          { label: 'Deuda', value: 0 },
          { label: 'Comentario', value: 'largo', wide: true },
        ]}
      />,
    );
    expect(container.querySelector('dl')).not.toBeNull();
    expect(Array.from(container.querySelectorAll('dt')).map((n) => n.textContent)).toEqual([
      'DNI',
      'Teléfono',
      'Afiliado',
      'Dirección',
      'Deuda',
      'Comentario',
    ]);
    expect(Array.from(container.querySelectorAll('dd')).map((n) => n.textContent)).toEqual([
      '30.111.222',
      '—',
      '—',
      '—',
      '0',
      'largo',
    ]);
    expect(container.querySelectorAll('dl > div')[5]).toHaveClass('col-span-full');
    expect(container.querySelectorAll('dl > div')[0]).not.toHaveClass('col-span-full');
  });

  it('en una o dos columnas', () => {
    const { container, rerender } = render(<DetailList items={[]} />);
    expect(container.querySelector('dl')).toHaveClass('grid-cols-2');
    rerender(<DetailList columns={1} items={[]} className="mt-2" />);
    expect(container.querySelector('dl')).toHaveClass('grid-cols-1', 'mt-2');
    expect(container.querySelector('dl')).not.toHaveClass('grid-cols-2');
  });
});
