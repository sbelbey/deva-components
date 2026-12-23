/** Contrato de `FilterToolbar` (lo nuevo) y `FilterBar`. */
import '@testing-library/jest-dom/vitest';
import { createPortal } from 'react-dom';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { cleanup, createEvent, fireEvent, render, screen, within } from '@testing-library/react';
import { Button, DatePicker, FilterBar, FilterToolbar, SearchField, Select, TextField } from '../src/ui';

afterEach(cleanup);

const sector = (
  <label>
    Sector
    <input />
  </label>
);
const follows = (a: Node, b: Node) => Boolean(a.compareDocumentPosition(b) & Node.DOCUMENT_POSITION_FOLLOWING);

describe('FilterToolbar: completo', () => {
  it('plegado controlado desde afuera y botones propios', () => {
    const onOpenChange = vi.fn();
    const { rerender } = render(
      <FilterToolbar
        search={<span>buscador</span>}
        actions={<button type="button">Buscar</button>}
        moreFilters={sector}
        activeMoreFilters={2}
        moreFiltersOpen={false}
        onMoreFiltersOpenChange={onOpenChange}
      />,
    );
    expect(screen.getByRole('button', { name: 'Buscar' })).toBeInTheDocument();
    expect(screen.queryByLabelText('Sector')).not.toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: 'Filtros (2 en uso)' }));
    expect(onOpenChange).toHaveBeenCalledWith(true);
    // Controlado: hasta que no cambia la prop, no se abre.
    expect(screen.queryByLabelText('Sector')).toBeNull();
    rerender(
      <FilterToolbar
        search={<span>buscador</span>}
        moreFilters={sector}
        moreFiltersOpen
        onMoreFiltersOpenChange={onOpenChange}
      />,
    );
    expect(screen.getByLabelText('Sector')).toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: 'Filtros' }));
    expect(onOpenChange).toHaveBeenLastCalledWith(false);
  });

  it('sin controlar, `onMoreFiltersOpenChange` avisa y la barra se abre igual', () => {
    const onOpenChange = vi.fn();
    render(<FilterToolbar moreFilters={sector} onMoreFiltersOpenChange={onOpenChange} />);
    fireEvent.click(screen.getByRole('button', { name: 'Filtros' }));
    expect(onOpenChange).toHaveBeenCalledWith(true);
    expect(screen.getByLabelText('Sector')).toBeInTheDocument();
  });

  it('cerrado no apunta a un panel que no existe', () => {
    render(<FilterToolbar moreFilters={sector} />);
    expect(screen.getByRole('button')).not.toHaveAttribute('aria-controls');
  });

  it('el buscador pasa las teclas (Enter busca)', () => {
    const onKeyDown = vi.fn();
    render(
      <FilterToolbar
        search={<SearchField label="Buscar orden" value="12" onChange={vi.fn()} onKeyDown={onKeyDown} />}
      />,
    );
    fireEvent.keyDown(screen.getByRole('searchbox'), { key: 'Enter' });
    expect(onKeyDown).toHaveBeenCalled();
  });

  it('los botones propios van entre los filtros y «Filtros», que queda al final a la derecha', () => {
    render(
      <FilterToolbar
        search={<span>buscador</span>}
        primaryFilter={<span>estado</span>}
        actions={<button type="button">Buscar</button>}
        moreFilters={sector}
      />,
    );
    const buscar = screen.getByRole('button', { name: 'Buscar' });
    const filtros = screen.getByRole('button', { name: 'Filtros' });
    expect(follows(screen.getByText('estado'), buscar)).toBe(true);
    expect(follows(buscar, filtros)).toBe(true);
    expect(buscar.parentElement).not.toHaveClass('ml-auto');
    expect(filtros).toHaveClass('ml-auto');
  });

  it('sin buscador, los botones se van a la derecha junto con «Filtros»', () => {
    render(<FilterToolbar actions={<button type="button">Buscar</button>} moreFilters={sector} />);
    expect(screen.getByRole('button', { name: 'Buscar' }).parentElement).toHaveClass('ml-auto');
    expect(screen.getByRole('button', { name: 'Filtros' })).not.toHaveClass('ml-auto');
  });

  it('sin botones propios no hay caja de botones', () => {
    render(<FilterToolbar moreFilters={sector} />);
    expect(screen.getByRole('button', { name: 'Filtros' })).toHaveClass('ml-auto');
    expect(screen.getByRole('button', { name: 'Filtros' }).parentElement!.children).toHaveLength(1);
  });

  it('el número sale de `CounterBadge`, con tono de acción, y «Filtros» mide 40 px', () => {
    render(<FilterToolbar moreFilters={sector} activeMoreFilters={2} />);
    const toggle = screen.getByRole('button', { name: 'Filtros (2 en uso)' });
    expect(within(toggle).getByText('2')).toHaveAttribute('data-tone', 'action');
    expect(toggle).toHaveClass('min-h-10');
  });

  it('el foco queda en el botón al abrir y el panel viene justo después (Tab entra al primero)', () => {
    render(<FilterToolbar search={<span>b</span>} moreFilters={sector} />);
    const toggle = screen.getByRole('button', { name: 'Filtros' });
    toggle.focus();
    fireEvent.click(toggle, { detail: 0 });
    expect(toggle).toHaveFocus();
    const panel = document.getElementById(toggle.getAttribute('aria-controls')!)!;
    expect(panel.parentElement).toBe(toggle.closest('[data-toolbar-row]')!.parentElement);
    expect(follows(toggle, panel)).toBe(true);
  });

  it('suma `className`', () => {
    const { container } = render(<FilterToolbar className="mt-2" />);
    expect(container.firstChild).toHaveClass('mt-2', 'mb-4');
  });
});

describe('FilterBar', () => {
  it('muestra los filtros siempre, la acción principal y las acciones a la derecha, en ese orden', () => {
    render(
      <FilterBar primaryAction={<Button>Consultar</Button>} actions={<Button>Exportar</Button>}>
        <span>desde</span>
      </FilterBar>,
    );
    const consult = screen.getByRole('button', { name: 'Consultar' });
    const exportar = screen.getByRole('button', { name: 'Exportar' });
    expect(follows(screen.getByText('desde'), consult)).toBe(true);
    expect(follows(consult, exportar)).toBe(true);
    expect(exportar.parentElement).toHaveClass('ml-auto');
  });

  it('«Limpiar filtros (n)» sólo con filtros cambiados y con `onClear`', () => {
    const onClear = vi.fn();
    const { rerender } = render(<FilterBar onClear={onClear}>x</FilterBar>);
    expect(screen.queryByRole('button')).toBeNull();
    rerender(
      <FilterBar onClear={onClear} changedFilters={0}>
        x
      </FilterBar>,
    );
    expect(screen.queryByRole('button')).toBeNull();
    rerender(<FilterBar changedFilters={2}>x</FilterBar>);
    expect(screen.queryByRole('button')).toBeNull();
    rerender(
      <FilterBar onClear={onClear} changedFilters={2}>
        x
      </FilterBar>,
    );
    fireEvent.click(screen.getByRole('button', { name: 'Limpiar filtros (2)' }));
    expect(onClear).toHaveBeenCalledTimes(1);
  });

  it('pasa el resto de los atributos, con `onSubmit` y sin él', () => {
    const { container, rerender } = render(<FilterBar data-x="1">x</FilterBar>);
    expect(container.firstChild).toHaveAttribute('data-x', '1');
    rerender(
      <FilterBar data-x="2" onSubmit={vi.fn()}>
        x
      </FilterBar>,
    );
    expect(container.firstChild).toHaveAttribute('data-x', '2');
  });

  it('el `onKeyDown` de la app sigue andando, y si frena el Enter no se consulta', () => {
    const onSubmit = vi.fn();
    const onKeyDown = vi.fn((event: { key: string; preventDefault: () => void }) => {
      if (event.key === 'Enter') event.preventDefault();
    });
    render(
      <FilterBar onSubmit={onSubmit} onKeyDown={onKeyDown}>
        <input aria-label="campo" />
      </FilterBar>,
    );
    fireEvent.keyDown(screen.getByLabelText('campo'), { key: 'Enter' });
    expect(onKeyDown).toHaveBeenCalledTimes(1);
    expect(onSubmit).not.toHaveBeenCalled();
  });

  it('Enter en un campo de una ventanita que cuelga de un filtro no consulta', () => {
    const onSubmit = vi.fn();
    render(<FilterBar onSubmit={onSubmit}>{createPortal(<input aria-label="suelto" />, document.body)}</FilterBar>);
    fireEvent.keyDown(screen.getByLabelText('suelto'), { key: 'Enter' });
    expect(onSubmit).not.toHaveBeenCalled();
  });

  it('sin `onSubmit` no es un formulario', () => {
    const { container } = render(<FilterBar>x</FilterBar>);
    expect(container.querySelector('form')).toBeNull();
    expect(screen.queryByRole('search')).toBeNull();
  });

  const form = (onSubmit = vi.fn(), onClear = vi.fn()) => {
    render(
      <FilterBar
        aria-label="Consulta"
        onSubmit={onSubmit}
        changedFilters={1}
        onClear={onClear}
        primaryAction={<Button type="submit">Consultar</Button>}
      >
        <TextField label="Desde" />
        <TextField label="Hasta" />
        <input type="checkbox" aria-label="Sólo urgentes" />
        <input type="button" value="Botón viejo" />
        <Select label="Obra social" options={[{ value: '1', label: 'OSDE' }]} value="" onChange={vi.fn()} />
        <DatePicker label="Fecha" value="" onChange={vi.fn()} />
        <textarea aria-label="Nota" />
      </FilterBar>,
    );
    return { onSubmit, onClear };
  };

  it('con `onSubmit` es un formulario de búsqueda', () => {
    form();
    expect(screen.getByRole('search', { name: 'Consulta' }).tagName).toBe('FORM');
  });

  it('Enter en un campo de texto, en una casilla o en una fecha consulta una vez y no recarga la página', () => {
    const { onSubmit } = form();
    for (const [index, field] of [
      screen.getByLabelText('Desde'),
      screen.getByLabelText('Hasta'),
      screen.getByRole('checkbox'),
      screen.getByRole('spinbutton', { name: 'Día, Fecha' }),
    ].entries()) {
      const enter = createEvent.keyDown(field, { key: 'Enter' });
      fireEvent(field, enter);
      expect(enter.defaultPrevented).toBe(true);
      expect(onSubmit).toHaveBeenCalledTimes(index + 1);
    }
    expect(onSubmit.mock.calls[0][0].defaultPrevented).toBe(true);
  });

  it('Enter en un botón, una lista, un área de texto u otra tecla no consulta', () => {
    const { onSubmit } = form();
    for (const field of [
      screen.getByRole('button', { name: 'Limpiar filtros (1)' }),
      screen.getByRole('button', { name: 'Botón viejo' }),
      screen.getByRole('combobox'),
      screen.getByLabelText('Nota'),
    ]) {
      fireEvent.keyDown(field, { key: 'Enter' });
    }
    fireEvent.keyDown(screen.getByLabelText('Desde'), { key: 'a' });
    expect(onSubmit).not.toHaveBeenCalled();
  });

  it('un Enter que ya usó el campo (elegir de una lista) o que confirma un acento no consulta', () => {
    const onSubmit = vi.fn();
    render(
      <FilterBar onSubmit={onSubmit}>
        <input aria-label="lista" onKeyDown={(event) => event.preventDefault()} />
        <input aria-label="texto" />
      </FilterBar>,
    );
    fireEvent.keyDown(screen.getByLabelText('lista'), { key: 'Enter' });
    fireEvent.keyDown(screen.getByLabelText('texto'), { key: 'Enter', isComposing: true });
    expect(onSubmit).not.toHaveBeenCalled();
  });

  it('el botón de consultar (`type="submit"`) consulta, y limpiar no', () => {
    const { onSubmit, onClear } = form();
    fireEvent.click(screen.getByRole('button', { name: 'Limpiar filtros (1)' }));
    expect(onClear).toHaveBeenCalled();
    expect(onSubmit).not.toHaveBeenCalled();
    fireEvent.click(screen.getByRole('button', { name: 'Consultar' }));
    expect(onSubmit).toHaveBeenCalledTimes(1);
  });

  it('alinea por arriba: un error debajo de un campo no mueve a los demás', () => {
    const { container } = render(
      <FilterBar primaryAction={<Button>Consultar</Button>}>
        <TextField label="a" />
      </FilterBar>,
    );
    const row = container.querySelector('[data-filter-row]')!;
    expect(row).toHaveClass('items-start');
    // Los botones se centran en el alto de un campo bajo (40 px).
    expect(screen.getByRole('button').parentElement).toHaveClass('h-10', 'items-center');
  });

  it('suma `className`; con margen propio no suma el suyo', () => {
    const { container, rerender } = render(<FilterBar className="mt-2">x</FilterBar>);
    expect(container.firstChild).toHaveClass('mt-2', 'mb-4');
    rerender(<FilterBar className="mb-0">x</FilterBar>);
    expect(container.firstChild).toHaveClass('mb-0');
    expect(container.firstChild).not.toHaveClass('mb-4');
  });
});
