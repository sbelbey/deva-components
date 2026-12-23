/** Contrato de los retoques finales: márgenes, doble clic en el fondo, foco al limpiar y detalles sueltos. */
import '@testing-library/jest-dom/vitest';
import { createRef, useState, type ReactNode } from 'react';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { act, cleanup, fireEvent, render, screen } from '@testing-library/react';
import {
  Button,
  DatePicker,
  DetailDrawer,
  Dialog,
  FilterBar,
  FilterToolbar,
  Sheet,
  Switch,
  UserBadge,
} from '../src/ui';

afterEach(cleanup);

describe('Dialog y Sheet: margen de abajo', () => {
  const modal = {
    Dialog: (footer?: ReactNode) => (
      <Dialog open title="T" onClose={vi.fn()} footer={footer}>
        texto
      </Dialog>
    ),
    Sheet: (footer?: ReactNode) => (
      <Sheet open title="T" onClose={vi.fn()} footer={footer}>
        texto
      </Sheet>
    ),
  };

  for (const [name, testId] of [
    ['Dialog', 'dialog-body'],
    ['Sheet', 'sheet-body'],
  ] as const) {
    it(`${name} sin botones deja 24 px abajo, en el mismo bloque que scrollea`, () => {
      render(modal[name]());
      expect(screen.getByTestId(testId)).toHaveClass('pt-2', 'pb-6', 'overflow-y-auto');
    });

    it(`${name} con botones queda como estaba`, () => {
      render(modal[name](<button type="button">Guardar</button>));
      expect(screen.getByTestId(testId)).toHaveClass('py-2');
      expect(screen.getByTestId(testId)).not.toHaveClass('pb-6');
    });
  }
});

describe('el doble clic que abre no cierra', () => {
  const clickOn = (node: Element, detail: number) => {
    fireEvent.mouseDown(node, { detail });
    fireEvent.click(node, { detail });
  };
  const modals: [string, (onClose: () => void) => ReactNode][] = [
    [
      'Dialog',
      (onClose) => (
        <Dialog open title="T" onClose={onClose}>
          x
        </Dialog>
      ),
    ],
    [
      'Sheet',
      (onClose) => (
        <Sheet open title="T" onClose={onClose}>
          x
        </Sheet>
      ),
    ],
    ['DetailDrawer', (onClose) => <DetailDrawer open title="T" onClose={onClose} />],
  ];

  for (const [name, modal] of modals) {
    it(`${name}: el fondo ignora el segundo y el tercer clic; un clic simple posterior cierra`, () => {
      const onClose = vi.fn();
      render(<>{modal(onClose)}</>);
      const backdrop = screen.getByRole('dialog').parentElement!;
      clickOn(backdrop, 2);
      clickOn(backdrop, 3);
      expect(onClose).not.toHaveBeenCalled();
      clickOn(backdrop, 1);
      expect(onClose).toHaveBeenCalledTimes(1);
      expect(onClose).toHaveBeenCalledWith('backdrop');
    });
  }
});

describe('FilterBar: el foco al limpiar', () => {
  function Bar({
    children,
    clears = true,
    onCleared,
    submit,
  }: {
    children: ReactNode;
    clears?: boolean;
    onCleared?: () => void;
    submit?: boolean;
  }) {
    const [changed, setChanged] = useState(1);
    return (
      <FilterBar
        data-testid="barra"
        onSubmit={submit ? vi.fn() : undefined}
        changedFilters={changed}
        onClear={() => {
          if (clears) setChanged(0);
          onCleared?.();
        }}
        primaryAction={<Button>Consultar</Button>}
        actions={<Button>Exportar</Button>}
      >
        {children}
      </FilterBar>
    );
  }
  const clear = () => screen.getByRole('button', { name: 'Limpiar filtros (1)' });
  const use = () => {
    clear().focus();
    fireEvent.click(clear());
  };

  it('pasa al primer campo habilitado', () => {
    render(
      <Bar>
        <input type="hidden" />
        <input aria-label="apagado" disabled />
        <fieldset disabled>
          <input aria-label="bloqueado" />
        </fieldset>
        <DatePicker label="Fecha apagada" value="" onChange={vi.fn()} disabled />
        <button type="button" tabIndex={-1}>
          fuera del recorrido de Tab
        </button>
        <input aria-label="primero" />
        <input aria-label="segundo" />
      </Bar>,
    );
    use();
    expect(screen.queryByRole('button', { name: /Limpiar/ })).toBeNull();
    expect(screen.getByLabelText('primero')).toHaveFocus();
  });

  it('el primer campo puede ser una fecha', () => {
    render(
      <Bar submit>
        <DatePicker label="Desde" value="" onChange={vi.fn()} />
      </Bar>,
    );
    use();
    expect(screen.getByRole('spinbutton', { name: 'Día, Desde' })).toHaveFocus();
  });

  for (const submit of [false, true]) {
    it(`sin campos va a la barra, no a sus botones (${submit ? 'formulario' : 'sin formulario'})`, () => {
      render(
        <Bar submit={submit}>
          <span>nada</span>
        </Bar>,
      );
      expect(screen.getByTestId('barra')).not.toHaveAttribute('tabindex');
      use();
      expect(screen.getByTestId('barra')).toHaveFocus();
      expect(screen.getByTestId('barra')).toHaveAttribute('tabindex', '-1');
    });
  }

  it('respeta el `tabIndex` que puso la app', () => {
    const Own = () => {
      const [changed, setChanged] = useState(1);
      return (
        <FilterBar data-testid="barra" tabIndex={0} changedFilters={changed} onClear={() => setChanged(0)}>
          x
        </FilterBar>
      );
    };
    render(<Own />);
    use();
    expect(screen.getByTestId('barra')).toHaveFocus();
    expect(screen.getByTestId('barra')).toHaveAttribute('tabindex', '0');
  });

  it('si la app limpia más tarde, el foco se mueve cuando el botón desaparece', () => {
    const bar = (changed: number) => (
      <FilterBar changedFilters={changed} onClear={vi.fn()}>
        <input aria-label="campo" />
      </FilterBar>
    );
    const { rerender } = render(bar(1));
    use();
    expect(clear()).toHaveFocus();
    rerender(bar(0));
    expect(screen.getByLabelText('campo')).toHaveFocus();
  });

  it('si la app no limpia, el foco no se mueve', () => {
    render(
      <Bar clears={false}>
        <input aria-label="campo" />
      </Bar>,
    );
    use();
    expect(clear()).toHaveFocus();
  });

  it('si la app llevó el foco a otro lado, se respeta', () => {
    render(
      <>
        <input aria-label="afuera" />
        <Bar onCleared={() => screen.getByLabelText('afuera').focus()}>
          <input aria-label="campo" />
        </Bar>
      </>,
    );
    use();
    expect(screen.getByLabelText('afuera')).toHaveFocus();
  });

  it('también si la app lo mueve recién cuando ya se dibujó el campo nuevo (`autoFocus`)', () => {
    const Own = () => {
      const [changed, setChanged] = useState(1);
      return (
        <FilterBar changedFilters={changed} onClear={() => setChanged(0)}>
          <input aria-label="campo" />
          {changed === 0 && <input aria-label="nuevo" autoFocus />}
        </FilterBar>
      );
    };
    render(<Own />);
    use();
    expect(screen.getByLabelText('nuevo')).toHaveFocus();
  });

  it('si el botón no tenía el foco, no se mueve nada', () => {
    render(
      <Bar>
        <input aria-label="campo" />
      </Bar>,
    );
    fireEvent.click(clear());
    expect(document.body).toHaveFocus();
  });

  it('después de haber llevado el foco, no lo vuelve a llevar solo', () => {
    const Own = ({ tick }: { tick: number }) => {
      const [changed, setChanged] = useState(1);
      return (
        <FilterBar data-tick={tick} changedFilters={changed} onClear={() => setChanged(0)}>
          <input aria-label="campo" />
        </FilterBar>
      );
    };
    const { rerender } = render(<Own tick={1} />);
    use();
    act(() => screen.getByLabelText('campo').blur());
    rerender(<Own tick={2} />);
    expect(document.body).toHaveFocus();
  });
});

describe('FilterToolbar: el foco al limpiar', () => {
  function Toolbar({
    fields = <input aria-label="sector" />,
    clears = true,
    closes = false,
    onCleared,
  }: {
    fields?: ReactNode;
    clears?: boolean;
    closes?: boolean;
    onCleared?: () => void;
  }) {
    const [active, setActive] = useState(1);
    const [open, setOpen] = useState(true);
    return (
      <FilterToolbar
        search={<input aria-label="buscar" />}
        moreFilters={fields}
        moreFiltersOpen={open}
        onMoreFiltersOpenChange={setOpen}
        activeMoreFilters={active}
        onClearMoreFilters={() => {
          if (clears) setActive(0);
          if (closes) setOpen(false);
          onCleared?.();
        }}
      />
    );
  }
  const use = () => {
    const button = screen.getByRole('button', { name: 'Limpiar filtros' });
    button.focus();
    fireEvent.click(button);
  };

  it('pasa al primer campo del panel desplegado, no al buscador', () => {
    render(<Toolbar />);
    use();
    expect(screen.getByLabelText('sector')).toHaveFocus();
  });

  it('sin campos en el panel va al botón «Filtros»', () => {
    render(<Toolbar fields={<span>nada</span>} />);
    use();
    expect(screen.getByRole('button', { name: 'Filtros' })).toHaveFocus();
  });

  it('si al limpiar se pliega el panel, va al botón «Filtros»', () => {
    render(<Toolbar closes />);
    use();
    expect(screen.getByRole('button', { name: 'Filtros' })).toHaveFocus();
  });

  it('si la app no limpia, el foco no se mueve', () => {
    render(<Toolbar clears={false} />);
    use();
    expect(screen.getByRole('button', { name: 'Limpiar filtros' })).toHaveFocus();
  });

  it('si la app llevó el foco a otro lado, se respeta', () => {
    render(<Toolbar onCleared={() => screen.getByLabelText('buscar').focus()} />);
    use();
    expect(screen.getByLabelText('buscar')).toHaveFocus();
  });
});

describe('FilterToolbar: aire entre el contador y «Filtros»', () => {
  const box = (count: number) => {
    const { container } = render(<FilterToolbar moreFilters={<span />} activeMoreFilters={count} />);
    return container.querySelector('button svg')!.parentElement!;
  };

  it.each([0, 1, 9])('con %i no se corre el texto', (count) => {
    expect(box(count).className).not.toMatch(/\bmr-/);
  });

  it.each([
    [10, 'mr-1'],
    [99, 'mr-1'],
    [100, 'mr-3'],
  ])('con %i deja lugar (%s)', (count, margin) => {
    expect(box(count)).toHaveClass(margin);
  });
});

describe('Switch: el texto a la altura del interruptor', () => {
  it('una línea mide lo mismo que el interruptor y con descripción sigue alineada la primera', () => {
    render(<Switch label="Avisos" description="Explicación larga" checked={false} onChange={vi.fn()} />);
    const text = screen.getByText('Avisos').parentElement!;
    const control = screen.getByRole('switch').parentElement!;
    expect(text).toHaveClass('py-0.5', 'text-sm');
    expect(control).not.toHaveClass('mt-0.5');
    expect(control.parentElement).toHaveClass('items-start');
  });
});

describe('UserBadge con menú: la `ref` de la app', () => {
  const menu = [{ id: 'salir', label: 'Cerrar sesión', onSelect: vi.fn() }];

  it('llega al botón y el menú sigue andando', () => {
    const ref = createRef<HTMLElement>();
    render(<UserBadge ref={ref} name="Ana Pérez" menu={menu} />);
    const button = screen.getByRole('button', { name: 'Sesión de Ana Pérez' });
    expect(ref.current).toBe(button);
    fireEvent.click(button);
    fireEvent.keyDown(screen.getByRole('menu'), { key: 'Escape' });
    expect(screen.queryByRole('menu')).toBeNull();
    expect(button).toHaveFocus();
  });

  it('una `ref` de función no se vuelve a llamar en cada dibujo y se suelta al desmontar', () => {
    const ref = vi.fn();
    const { rerender, unmount } = render(<UserBadge ref={ref} name="Ana Pérez" menu={menu} />);
    rerender(<UserBadge ref={ref} name="Ana Gómez" menu={menu} />);
    expect(ref).toHaveBeenCalledTimes(1);
    expect(ref).toHaveBeenCalledWith(screen.getByRole('button'));
    unmount();
    expect(ref).toHaveBeenLastCalledWith(null);
  });

  it('si la app cambia de `ref`, la nueva recibe el botón', () => {
    const first = createRef<HTMLElement>();
    const second = createRef<HTMLElement>();
    const { rerender } = render(<UserBadge ref={first} name="Ana Pérez" menu={menu} />);
    rerender(<UserBadge ref={second} name="Ana Pérez" menu={menu} />);
    expect(second.current).toBe(screen.getByRole('button'));
    expect(first.current).toBeNull();
  });
});
