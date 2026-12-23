/** La tarjeta de Configuraciones: lápiz para editar, y el foco que hoy DEVA pierde al usarlo. */
import '@testing-library/jest-dom/vitest';
import { useState } from 'react';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { act, cleanup, fireEvent, render, screen } from '@testing-library/react';
import { SettingsCard } from '../src/ui';

afterEach(cleanup);

const pencil = () => screen.queryByRole('button', { name: 'Editar Datos del laboratorio' });

function Editable({ children }: { children?: (editing: boolean, done: () => void) => React.ReactNode }) {
  const [editing, setEditing] = useState(false);
  const done = () => setEditing(false);
  return (
    <>
      <input aria-label="Afuera" />
      <button type="button" onClick={() => setEditing((value) => !value)}>
        Alternar
      </button>
      <SettingsCard title="Datos del laboratorio" editing={editing} onStartEdit={() => setEditing(true)}>
        {children ? (
          children(editing, done)
        ) : (
          <>
            <input type="hidden" />
            <input aria-label="Apagado" disabled />
            <button type="button">Ayuda</button>
            <input aria-label="Nombre" disabled={!editing} />
            <input aria-label="CUIT" disabled={!editing} />
            {editing && (
              <button type="button" onClick={done}>
                Guardar
              </button>
            )}
          </>
        )}
      </SettingsCard>
    </>
  );
}

const startEditing = () => {
  act(() => pencil()!.focus());
  fireEvent.click(pencil()!);
};

describe('SettingsCard', () => {
  it('es una sección con nombre, con título, descripción e ícono decorativo', () => {
    render(
      <SettingsCard title="Firma" description="La que sale en los informes" icon={<svg data-testid="i" />}>
        contenido
      </SettingsCard>,
    );
    const section = screen.getByRole('region', { name: 'Firma' });
    expect(section.tagName).toBe('SECTION');
    expect(section).toHaveTextContent('La que sale en los informes');
    expect(section).toHaveTextContent('contenido');
    expect(screen.getByRole('heading', { level: 2, name: 'Firma' })).toBeInTheDocument();
    expect(screen.getByTestId('i').parentElement).toHaveAttribute('aria-hidden', 'true');
    expect(screen.queryByRole('button')).toBeNull();
  });

  it('admite otro nivel de encabezado y otra cosa a la derecha', () => {
    render(
      <SettingsCard title="Firma" headingLevel={3} actions={<button type="button">Probar</button>} className="mt-2">
        x
      </SettingsCard>,
    );
    expect(screen.getByRole('heading', { level: 3 })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Probar' })).toBeInTheDocument();
    expect(screen.getByRole('region')).toHaveClass('mt-2');
  });

  it('el lápiz sólo está si se puede editar y no se está editando', () => {
    const onStartEdit = vi.fn();
    const card = (editing: boolean) => (
      <SettingsCard title="Datos del laboratorio" onStartEdit={onStartEdit} editing={editing}>
        x
      </SettingsCard>
    );
    const { rerender } = render(card(false));
    fireEvent.click(pencil()!);
    expect(onStartEdit).toHaveBeenCalledTimes(1);
    rerender(card(true));
    expect(pencil()).toBeNull();
  });

  it('al empezar a editar el foco pasa al primer campo que se puede usar', () => {
    render(<Editable />);
    startEditing();
    expect(screen.getByRole('textbox', { name: 'Nombre' })).toHaveFocus();
  });

  it('si no hay campos, al primer control; y sirven listas e interruptores', () => {
    const { unmount } = render(
      <Editable>{(editing) => (editing ? <button type="button">Elegir archivo</button> : null)}</Editable>,
    );
    startEditing();
    expect(screen.getByRole('button', { name: 'Elegir archivo' })).toHaveFocus();
    unmount();
    render(
      <Editable>
        {(editing) => (
          <>
            <button type="button">Ayuda</button>
            {editing && <button type="button" role="combobox" aria-expanded="false" aria-label="Provincia" />}
          </>
        )}
      </Editable>,
    );
    startEditing();
    expect(screen.getByRole('combobox')).toHaveFocus();
  });

  it('en un grupo de opciones va a la que entra con Tab (la elegida)', () => {
    render(
      <Editable>
        {(editing) =>
          editing ? (
            <div role="radiogroup">
              <button type="button" role="radio" aria-checked="false" tabIndex={-1}>
                A4
              </button>
              <button type="button" role="radio" aria-checked="true" tabIndex={0}>
                A5
              </button>
            </div>
          ) : null
        }
      </Editable>,
    );
    startEditing();
    expect(screen.getByRole('radio', { name: 'A5' })).toHaveFocus();
  });

  it('al terminar, si el foco quedó en ningún lado, vuelve al lápiz', () => {
    render(<Editable />);
    startEditing();
    const save = screen.getByRole('button', { name: 'Guardar' });
    act(() => save.focus());
    fireEvent.click(save);
    expect(pencil()).toHaveFocus();
  });

  it('también si el campo con foco quedó apagado', () => {
    render(<Editable />);
    startEditing();
    const toggle = screen.getByRole('button', { name: 'Alternar' });
    fireEvent.click(toggle);
    expect(pencil()).toHaveFocus();
  });

  it('si la persona ya está en otro lado, no se le saca el foco', () => {
    render(<Editable />);
    const outside = screen.getByRole('textbox', { name: 'Afuera' });
    act(() => outside.focus());
    const toggle = screen.getByRole('button', { name: 'Alternar' });
    fireEvent.click(toggle);
    expect(outside).toHaveFocus();
    fireEvent.click(toggle);
    expect(outside).toHaveFocus();
  });

  it('el foco que ya está en un campo de la tarjeta no se mueve', () => {
    render(
      <Editable>
        {() => (
          <>
            <input aria-label="Uno" />
            <input aria-label="Dos" />
          </>
        )}
      </Editable>,
    );
    const two = screen.getByRole('textbox', { name: 'Dos' });
    act(() => two.focus());
    fireEvent.click(screen.getByRole('button', { name: 'Alternar' }));
    expect(two).toHaveFocus();
  });

  it('al montarse no toca el foco, tampoco si arranca editando', () => {
    render(
      <SettingsCard title="T" editing onStartEdit={() => undefined}>
        <input aria-label="Nombre" />
      </SettingsCard>,
    );
    expect(document.body).toHaveFocus();
  });
});
