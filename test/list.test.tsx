/** Las listas de DEVA: estudios para imprimir (casillas), elegir un paciente y columnas con flechas. */
import '@testing-library/jest-dom/vitest';
import { useState } from 'react';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { cleanup, fireEvent, render, screen, within } from '@testing-library/react';
import { List, ListGroup, ListItem } from '../src/ui';

afterEach(cleanup);

const items = () => screen.getAllByRole('listitem');

describe('List', () => {
  it('es una lista con nombre', () => {
    render(
      <List label="Estudios">
        <ListItem primary="Hemograma" />
        <ListItem primary="Glucemia" />
      </List>,
    );
    expect(screen.getByRole('list', { name: 'Estudios' }).tagName).toBe('UL');
    expect(items()).toHaveLength(2);
    expect(screen.queryByRole('button')).toBeNull();
  });

  it('sin ítems muestra `empty`', () => {
    const { rerender } = render(
      <List label="Estudios" empty="No hay estudios">
        {[]}
      </List>,
    );
    expect(screen.getByText('No hay estudios')).toBeInTheDocument();
    expect(screen.queryByRole('list')).toBeNull();
    rerender(
      <List label="Estudios" empty="No hay estudios">
        {false}
        <ListItem primary="Uno" />
      </List>,
    );
    expect(screen.queryByText('No hay estudios')).toBeNull();
    expect(items()).toHaveLength(1);
  });

  it('sin `empty` la lista vacía queda', () => {
    render(<List label="Estudios">{null}</List>);
    expect(screen.getByRole('list', { name: 'Estudios' })).toBeEmptyDOMElement();
  });

  it('`dense` y `dividers` llegan a los ítems', () => {
    const list = (extra: object) => (
      <List label="L" {...extra}>
        <ListItem primary="Uno" />
      </List>
    );
    const { rerender } = render(list({}));
    const row = () => items()[0];
    expect(row()).not.toHaveClass('border-b');
    expect(row().firstElementChild).toHaveClass('py-2.5', 'min-h-12');
    rerender(list({ dense: true, dividers: true }));
    expect(row()).toHaveClass('border-b', 'border-deva-line', 'last:border-b-0');
    expect(row().firstElementChild).toHaveClass('py-1', 'min-h-8');
  });

  it('`maxHeight` le da scroll propio y, sin nada enfocable, se puede recorrer con el teclado', () => {
    const list = (maxHeight?: number, onClick?: () => void) => (
      <List label="L" maxHeight={maxHeight}>
        <ListItem primary="Uno" onClick={onClick} />
      </List>
    );
    const { rerender } = render(list());
    expect(screen.getByRole('list')).not.toHaveAttribute('tabindex');
    expect(screen.getByRole('list')).not.toHaveClass('overflow-auto');
    rerender(list(200));
    expect(screen.getByRole('list').style.maxHeight).toBe('200px');
    expect(screen.getByRole('list')).toHaveClass('overflow-auto');
    expect(screen.getByRole('list')).toHaveAttribute('tabindex', '0');
    rerender(list(200, () => undefined));
    expect(screen.getByRole('list')).not.toHaveAttribute('tabindex');
  });
});

describe('ListItem', () => {
  it('muestra texto principal, secundario, inicio y final', () => {
    render(
      <List label="L">
        <ListItem primary="Hemograma" secondary="14 determinaciones" start={<svg data-testid="s" />} end="Completo" />
      </List>,
    );
    expect(items()[0].textContent).toBe('Hemograma14 determinacionesCompleto');
    expect(items()[0]).toContainElement(screen.getByTestId('s'));
  });

  it('con onClick toda la fila es un botón, y las acciones quedan al lado', () => {
    const onClick = vi.fn();
    const onDelete = vi.fn();
    render(
      <List label="L">
        <ListItem
          primary="Pérez Ana"
          secondary="DNI 1"
          onClick={onClick}
          actions={
            <button type="button" onClick={onDelete}>
              Quitar
            </button>
          }
        />
      </List>,
    );
    const row = screen.getByRole('button', { name: /Pérez Ana/ });
    expect(row).toHaveAttribute('type', 'button');
    expect(row).toHaveTextContent('DNI 1');
    const remove = screen.getByRole('button', { name: 'Quitar' });
    expect(row).not.toContainElement(remove);
    fireEvent.click(remove);
    expect(onClick).not.toHaveBeenCalled();
    fireEvent.click(row);
    expect(onClick).toHaveBeenCalledTimes(1);
    expect(items()[0]).toHaveClass('hover:bg-deva-surface-2');
  });

  it('la que sólo se lee no se resalta al pasar el mouse', () => {
    render(
      <List label="L">
        <ListItem primary="Uno" />
      </List>,
    );
    expect(items()[0]).not.toHaveClass('hover:bg-deva-surface-2');
  });

  it('elegida: aria-current, color y negrita', () => {
    render(
      <List label="L">
        <ListItem primary="Uno" selected onClick={() => undefined} />
        <ListItem primary="Dos" selected />
        <ListItem primary="Tres" onClick={() => undefined} />
      </List>,
    );
    expect(screen.getByRole('button', { name: 'Uno' })).toHaveAttribute('aria-current', 'true');
    expect(screen.getByRole('button', { name: 'Tres' })).not.toHaveAttribute('aria-current');
    expect(items()[1]).toHaveAttribute('aria-current', 'true');
    expect(items()[0]).not.toHaveAttribute('aria-current');
    expect(items()[0]).toHaveClass('bg-deva-action/10');
    expect(items()[0]).not.toHaveClass('hover:bg-deva-surface-2');
    expect(screen.getByText('Uno')).toHaveClass('font-semibold');
    expect(screen.getByText('Tres')).not.toHaveClass('font-semibold');
  });

  it('apagada: el botón no anda y no se resalta', () => {
    const onClick = vi.fn();
    render(
      <List label="L">
        <ListItem primary="Uno" disabled onClick={onClick} />
        <ListItem primary="Dos" disabled />
      </List>,
    );
    const row = screen.getByRole('button', { name: 'Uno' });
    expect(row).toBeDisabled();
    fireEvent.click(row);
    expect(onClick).not.toHaveBeenCalled();
    expect(items()[0]).not.toHaveClass('hover:bg-deva-surface-2');
    expect(row).toHaveClass('opacity-60');
    expect(items()[1].firstElementChild).toHaveClass('opacity-60');
  });

  it('con `href` es un link; `renderLink` recibe todo para dibujarlo', () => {
    const onClick = vi.fn((event: React.MouseEvent) => event.preventDefault());
    const renderLink = vi.fn((props: React.AnchorHTMLAttributes<HTMLAnchorElement>) => <a data-router {...props} />);
    render(
      <List label="L">
        <ListItem primary="Uno" href="/uno" selected />
        <ListItem primary="Dos" href="/dos" renderLink={renderLink} onClick={onClick} />
      </List>,
    );
    const one = screen.getByRole('link', { name: 'Uno' });
    expect(one).toHaveAttribute('href', '/uno');
    expect(one).toHaveAttribute('aria-current', 'page');
    const two = screen.getByRole('link', { name: 'Dos' });
    expect(two).toHaveAttribute('data-router');
    expect(two).toHaveAttribute('href', '/dos');
    expect(two).not.toHaveAttribute('aria-current');
    expect(two.className).toContain('flex');
    fireEvent.click(two);
    expect(onClick).toHaveBeenCalledTimes(1);
  });

  it('`renderLink` alcanza solo, para routers que no usan `href`', () => {
    render(
      <List label="L">
        <ListItem primary="Uno" renderLink={(props) => <a {...props} href="/por-el-router" />} />
      </List>,
    );
    expect(screen.getByRole('link', { name: 'Uno' })).toHaveAttribute('href', '/por-el-router');
  });

  it('un link apagado no navega: queda como texto', () => {
    render(
      <List label="L">
        <ListItem primary="Uno" href="/uno" disabled />
      </List>,
    );
    expect(screen.queryByRole('link')).toBeNull();
    expect(items()[0]).toHaveTextContent('Uno');
  });

  function Checks({ disabled, indeterminate }: { disabled?: boolean; indeterminate?: boolean }) {
    const [checked, setChecked] = useState(false);
    return (
      <List label="Estudios">
        <ListItem
          primary="Hemograma"
          secondary="Compuesto"
          end="Completo"
          checked={checked}
          onCheckedChange={setChecked}
          disabled={disabled}
          indeterminate={indeterminate}
          actions={<button type="button">Ver</button>}
        />
      </List>
    );
  }

  it('con casilla, toda la fila la marca; el nombre es el principal y lo demás la describe', () => {
    render(<Checks />);
    const box = screen.getByRole('checkbox', { name: 'Hemograma' });
    expect(box).toHaveAccessibleDescription('Compuesto Completo');
    fireEvent.click(screen.getByText('Compuesto'));
    expect(box).toBeChecked();
    fireEvent.click(screen.getByText('Completo'));
    expect(box).not.toBeChecked();
    const label = box.closest('label')!;
    expect(label).toHaveClass('w-full');
    // El texto ocupa lo que sobra: la insignia queda al borde derecho.
    expect(screen.getByText('Compuesto').closest('label > span')).toHaveClass('flex', 'flex-1');
    expect(label).not.toContainElement(screen.getByRole('button', { name: 'Ver' }));
    expect(items()[0]).toHaveClass('hover:bg-deva-surface-2');
  });

  it('casilla a medias y apagada', () => {
    render(<Checks disabled indeterminate />);
    const box = screen.getByRole('checkbox') as HTMLInputElement;
    expect(box).toBeDisabled();
    expect(box.indeterminate).toBe(true);
    expect(items()[0]).not.toHaveClass('hover:bg-deva-surface-2');
  });

  it('sin secundario ni final la casilla no tiene descripción', () => {
    render(
      <List label="L">
        <ListItem primary="Uno" checked onCheckedChange={() => undefined} />
      </List>,
    );
    expect(screen.getByRole('checkbox', { name: 'Uno' })).toBeChecked();
    expect(screen.getByRole('checkbox')).not.toHaveAttribute('aria-describedby');
  });

  it('el texto largo baja de renglón; con `noWrap` se corta y queda entero en `title`', () => {
    render(
      <List label="L">
        <ListItem primary="Nombre muy largo" secondary={12} />
        <ListItem primary="Otro nombre largo" secondary="Detalle" noWrap />
      </List>,
    );
    expect(screen.getByText('Nombre muy largo')).toHaveClass('break-words');
    expect(screen.getByText('Nombre muy largo')).not.toHaveAttribute('title');
    for (const text of ['Otro nombre largo', 'Detalle']) {
      expect(screen.getByText(text)).toHaveClass('truncate');
      expect(screen.getByText(text)).toHaveAttribute('title', text);
    }
  });

  it('`noWrap` no inventa título cuando el texto no es texto', () => {
    render(
      <List label="L">
        <ListItem primary={<b>Negrita</b>} secondary={12} noWrap />
      </List>,
    );
    expect(screen.getByText('Negrita').parentElement).not.toHaveAttribute('title');
    expect(screen.getByText('12')).toHaveAttribute('title', '12');
  });
});

describe('ListGroup', () => {
  it('es un grupo con nombre, con su título pegado arriba', () => {
    render(
      <List label="Análisis">
        <ListGroup label="Hematología">
          <ListItem primary="Hemograma" />
        </ListGroup>
        <ListGroup label="Química">
          <ListItem primary="Glucemia" />
          <ListItem primary="Urea" />
        </ListGroup>
      </List>,
    );
    const group = screen.getByRole('group', { name: 'Química' });
    expect(within(group).getAllByRole('listitem')).toHaveLength(2);
    expect(screen.getByText('Química')).toHaveClass('sticky', 'top-0');
  });
});
