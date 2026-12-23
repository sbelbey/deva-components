/** Contrato de `EditableCell`. */
import '@testing-library/jest-dom/vitest';
import { describe, expect, it, vi } from 'vitest';
import { act, fireEvent, render, screen } from '@testing-library/react';
import { DataTable, EditableCell, type DataTableProps } from '../src/ui';
import { bodyRows } from './support/tabla';

const LABEL = 'Orden de impresión de Glucemia';
const rest = () => screen.getByRole('button', { name: new RegExp(`^${LABEL}`) });
const input = () => screen.getByRole('textbox', { name: LABEL }) as HTMLInputElement;
const editing = () => screen.queryByRole('textbox') !== null;

const focus = (element: HTMLElement) => act(() => element.focus());
const press = (name: string, init: object = {}) => fireEvent.keyDown(document.activeElement!, { key: name, ...init });
const type = (value: string) => fireEvent.change(input(), { target: { value } });
/** Espera a que terminen las promesas pendientes. */
const flush = () => act(async () => {});

const edit = () => {
  focus(rest());
  press('Enter');
};

const text = (onSave = vi.fn(), extra: Partial<Parameters<typeof EditableCell>[0]> = {}) => {
  const view = render(<EditableCell label={LABEL} value="Sangre" onSave={onSave} {...(extra as object)} />);
  return { onSave, ...view };
};

function deferred() {
  let resolve!: () => void;
  let reject!: (reason: unknown) => void;
  const promise = new Promise<void>((ok, fail) => {
    resolve = ok;
    reject = fail;
  });
  return { promise, resolve, reject };
}

describe('en reposo', () => {
  it('es un botón con el valor y subrayado punteado; el nombre dice qué es y cuánto vale', () => {
    text();
    expect(rest()).toHaveAccessibleName(`${LABEL}: Sangre`);
    expect(screen.getByText('Sangre')).toHaveClass('decoration-dotted', 'underline');
    expect(rest()).toHaveAttribute('type', 'button');
    expect(editing()).toBe(false);
  });

  it('sin valor muestra una raya y lo dice', () => {
    render(<EditableCell label={LABEL} type="number" value={null} onSave={vi.fn()} />);
    expect(rest()).toHaveAccessibleName(`${LABEL}: vacío`);
    expect(rest()).toHaveTextContent('—');
  });

  it('los números se muestran con coma y punto de miles', () => {
    render(<EditableCell label={LABEL} type="number" value={1785.5} onSave={vi.fn()} />);
    expect(rest()).toHaveTextContent('1.785,5');
  });

  it('un clic simple sólo enfoca', () => {
    text();
    fireEvent.click(rest(), { detail: 1 });
    expect(rest()).toHaveFocus();
    expect(editing()).toBe(false);
  });

  it('doble clic, Enter y la activación de un lector de pantalla pasan a campo con lo que había seleccionado', () => {
    for (const open of [() => fireEvent.doubleClick(rest()), () => press('Enter'), () => fireEvent.click(rest())]) {
      const view = text();
      focus(rest());
      open();
      expect(input()).toHaveFocus();
      expect(input().value).toBe('Sangre');
      expect([input().selectionStart, input().selectionEnd]).toEqual([0, 6]);
      view.unmount();
    }
  });

  it('empezar a escribir reemplaza y deja el cursor al final', () => {
    text();
    focus(rest());
    expect(press('O')).toBe(false);
    expect(input().value).toBe('O');
    expect([input().selectionStart, input().selectionEnd]).toEqual([1, 1]);
  });

  it('en un número, un dígito, el menos o la coma empiezan a escribir; una letra no', () => {
    for (const [name, value] of [
      ['7', '7'],
      ['-', '-'],
      [',', ','],
      ['.', '.'],
    ]) {
      const view = render(<EditableCell label={LABEL} type="number" value={12} onSave={vi.fn()} />);
      focus(rest());
      press(name);
      expect(input().value, name).toBe(value);
      view.unmount();
    }
    render(<EditableCell label={LABEL} type="number" value={12} onSave={vi.fn()} />);
    focus(rest());
    expect(press('a')).toBe(true);
    expect(editing()).toBe(false);
  });

  it('Espacio, atajos y teclas que no escriben no editan', () => {
    text();
    focus(rest());
    expect(press(' ')).toBe(false);
    expect(editing()).toBe(false);
    for (const [name, init] of [
      ['c', { ctrlKey: true }],
      ['c', { metaKey: true }],
      ['c', { altKey: true }],
      ['Tab', {}],
      ['ArrowDown', {}],
      ['Escape', {}],
    ] as const) {
      press(name, init);
      expect(editing(), name).toBe(false);
    }
  });

  it('deshabilitada no se edita', () => {
    render(<EditableCell label={LABEL} value="Sangre" disabled onSave={vi.fn()} />);
    expect(screen.queryByRole('button')).toBeNull();
    expect(screen.getByText('Sangre')).not.toHaveClass('underline');
    fireEvent.doubleClick(screen.getByText('Sangre'));
    expect(editing()).toBe(false);
  });
});

describe('guardar y descartar', () => {
  it('Enter guarda y devuelve el foco a la celda', () => {
    const { onSave } = text();
    edit();
    type('Orina');
    expect(press('Enter')).toBe(false);
    expect(onSave).toHaveBeenCalledExactlyOnceWith('Orina');
    expect(editing()).toBe(false);
    expect(rest()).toHaveFocus();
  });

  it('Tab guarda y deja que el foco siga de largo desde la celda', () => {
    const { onSave } = text();
    edit();
    type('Orina');
    // Sin `preventDefault`: el navegador mueve el foco desde la celda, que ya lo tiene.
    expect(press('Tab')).toBe(true);
    expect(onSave).toHaveBeenCalledExactlyOnceWith('Orina');
    expect(rest()).toHaveFocus();
  });

  it('Escape descarta, vuelve a la celda y no llega al diálogo de afuera', () => {
    const onSave = vi.fn();
    const outer = vi.fn();
    render(
      <div onKeyDown={outer}>
        <EditableCell label={LABEL} value="Sangre" onSave={onSave} />
      </div>,
    );
    edit();
    outer.mockClear();
    type('Orina');
    expect(press('Escape')).toBe(false);
    expect(onSave).not.toHaveBeenCalled();
    expect(outer).not.toHaveBeenCalled();
    expect(rest()).toHaveFocus();
    expect(rest()).toHaveTextContent('Sangre');
  });

  it('salir del campo guarda sin traer el foco de vuelta', () => {
    const { onSave } = text();
    edit();
    type('Orina');
    act(() => input().blur());
    expect(onSave).toHaveBeenCalledExactlyOnceWith('Orina');
    expect(document.body).toHaveFocus();
  });

  it('sin cambios no llama a `onSave`', () => {
    const { onSave } = text();
    edit();
    press('Enter');
    edit();
    type('Orina');
    type('Sangre');
    act(() => input().blur());
    expect(onSave).not.toHaveBeenCalled();
  });

  it('cambiar de ventana no es salir del campo', () => {
    const { onSave } = text();
    edit();
    type('Orina');
    fireEvent.blur(input());
    expect(input()).toHaveFocus();
    expect(onSave).not.toHaveBeenCalled();
  });

  it.each([
    [3, ','],
    [null, '-'],
  ])('un número a medias no vacía el valor (%s)', (value, typed) => {
    const onSave = vi.fn();
    render(<EditableCell label={LABEL} type="number" value={value} onSave={onSave} />);
    edit();
    type(typed);
    press('Enter');
    expect(screen.getByRole('alert')).toHaveTextContent('Número incompleto');
    expect(onSave).not.toHaveBeenCalled();
    expect(editing()).toBe(true);
  });

  it('en un número guarda un número, o `null` al vaciarlo', () => {
    const onSave = vi.fn();
    const view = render(<EditableCell label={LABEL} type="number" value={3} onSave={onSave} />);
    edit();
    expect(input()).toHaveAttribute('inputmode', 'decimal');
    type('4,5');
    press('Enter');
    expect(onSave).toHaveBeenLastCalledWith(4.5);
    view.rerender(<EditableCell label={LABEL} type="number" value={3} decimals={0} onSave={onSave} />);
    edit();
    expect(input()).toHaveAttribute('inputmode', 'numeric');
    type('');
    press('Enter');
    expect(onSave).toHaveBeenLastCalledWith(null);
    onSave.mockClear();
    edit();
    press('Enter');
    expect(onSave).not.toHaveBeenCalled();
  });

  it('las flechas dentro del campo no llegan a la tabla', () => {
    const outer = vi.fn();
    render(
      <div onKeyDown={outer}>
        <EditableCell label={LABEL} value="Sangre" onSave={vi.fn()} />
      </div>,
    );
    edit();
    outer.mockClear();
    for (const name of ['ArrowDown', 'ArrowUp', 'Home', 'End', 'Enter']) {
      if (name === 'Enter') continue;
      expect(press(name), name).toBe(true);
    }
    press('Enter');
    expect(outer).not.toHaveBeenCalled();
  });
});

describe('validar', () => {
  const validate = (value: string) => (value.length < 3 ? 'Mínimo 3 letras' : null);

  it('no deja guardar y dice por qué, también al salir', () => {
    const { onSave } = text(vi.fn(), { validate } as never);
    edit();
    type('ab');
    expect(screen.queryByText('Mínimo 3 letras')).toBeNull();
    press('Enter');
    expect(onSave).not.toHaveBeenCalled();
    expect(screen.getByRole('alert')).toHaveTextContent('Mínimo 3 letras');
    expect(input()).toHaveAttribute('aria-invalid', 'true');
    expect(input()).toHaveAccessibleDescription('Mínimo 3 letras');
    expect(input()).toHaveFocus();
    // Al corregir se va el aviso.
    type('abc');
    expect(screen.queryByRole('alert')).toBeNull();
    expect(input()).not.toHaveAttribute('aria-invalid');
    press('Enter');
    expect(onSave).toHaveBeenCalledExactlyOnceWith('abc');
  });

  it('con un valor inválido, Tab no se va y Escape descarta', () => {
    const { onSave } = text(vi.fn(), { validate } as never);
    edit();
    type('ab');
    expect(press('Tab')).toBe(false);
    expect(input()).toHaveFocus();
    press('Escape');
    expect(screen.queryByRole('alert')).toBeNull();
    expect(rest()).toHaveTextContent('Sangre');
    expect(onSave).not.toHaveBeenCalled();
  });

  it('al salir con un valor inválido vuelve al anterior y muestra el motivo', () => {
    const { onSave } = text(vi.fn(), { validate } as never);
    edit();
    type('ab');
    act(() => input().blur());
    expect(onSave).not.toHaveBeenCalled();
    expect(rest()).toHaveTextContent('Sangre');
    expect(screen.getByRole('alert')).toHaveTextContent('Mínimo 3 letras');
    edit();
    expect(screen.queryByRole('alert')).toBeNull();
  });
});

describe('validar sin cambios', () => {
  it('lo que no se tocó no se valida: se puede salir aunque el dato viejo no cumpla', () => {
    const validate = vi.fn(() => 'No cumple');
    render(<EditableCell label={LABEL} value="ab" validate={validate} onSave={vi.fn()} />);
    edit();
    press('Enter');
    expect(editing()).toBe(false);
    expect(screen.queryByRole('alert')).toBeNull();
    expect(validate).not.toHaveBeenCalled();
  });
});

describe('guardar de a poco', () => {
  it('mientras guarda se ve el valor nuevo apagado con spinner y no se puede volver a editar', async () => {
    const save = deferred();
    const { rerender } = text(vi.fn(() => save.promise));
    edit();
    type('Orina');
    press('Enter');
    expect(rest()).toHaveTextContent('Orina');
    expect(rest()).toHaveAttribute('aria-busy', 'true');
    expect(rest()).toHaveAttribute('aria-disabled', 'true');
    expect(screen.getByText('Orina')).toHaveClass('opacity-60');
    expect(screen.getByRole('img', { name: 'Guardando' })).toBeInTheDocument();
    expect(rest()).toHaveFocus();
    fireEvent.doubleClick(rest());
    press('Enter');
    press('x');
    fireEvent.click(rest());
    expect(editing()).toBe(false);
    rerender(<EditableCell label={LABEL} value="Orina" onSave={vi.fn()} />);
    await act(async () => save.resolve());
    expect(rest()).not.toHaveAttribute('aria-busy');
    expect(rest()).not.toHaveAttribute('aria-disabled');
    expect(screen.queryByRole('img')).toBeNull();
    expect(screen.getByText('Orina')).not.toHaveClass('opacity-60');
  });

  it('si los datos no cambian todavía, sigue mostrando lo guardado hasta que lleguen', async () => {
    const { rerender, onSave } = text(vi.fn(() => Promise.resolve()));
    edit();
    type('Orina');
    press('Enter');
    await flush();
    expect(rest()).toHaveTextContent('Orina');
    rerender(<EditableCell label={LABEL} value="Plasma" onSave={onSave} />);
    expect(rest()).toHaveTextContent('Plasma');
  });

  it('lo guardado se olvida cuando llegan datos nuevos, aunque después vuelvan a ser los de antes', async () => {
    const { rerender, onSave } = text(vi.fn(() => Promise.resolve()));
    edit();
    type('Orina');
    press('Enter');
    await flush();
    rerender(<EditableCell label={LABEL} value="Plasma" onSave={onSave} />);
    rerender(<EditableCell label={LABEL} value="Sangre" onSave={onSave} />);
    expect(rest()).toHaveTextContent('Sangre');
  });

  it('volver a editar borra el motivo del fallo, también si se descarta', async () => {
    text(vi.fn(() => Promise.reject(new Error('Sin conexión'))));
    edit();
    type('Orina');
    press('Enter');
    await flush();
    edit();
    press('Escape');
    expect(screen.queryByRole('alert')).toBeNull();
  });

  it('si falla vuelve al valor anterior y muestra el motivo en rojo', async () => {
    const save = deferred();
    text(vi.fn(() => save.promise));
    edit();
    type('Orina');
    press('Enter');
    await act(async () => save.reject(new Error('Sin conexión')));
    expect(rest()).toHaveTextContent('Sangre');
    expect(rest()).not.toHaveAttribute('aria-busy');
    expect(screen.getByRole('alert')).toHaveTextContent('Sin conexión');
    expect(screen.getByRole('alert')).toHaveClass('text-deva-danger');
    expect(rest()).toHaveAccessibleDescription('Sin conexión');
    edit();
    expect(screen.queryByRole('alert')).toBeNull();
    expect(input().value).toBe('Sangre');
  });

  it.each([
    ['un texto', 'No autorizado', 'No autorizado'],
    ['un error sin mensaje', new Error(''), 'No se pudo guardar'],
    ['cualquier otra cosa', { code: 500 }, 'No se pudo guardar'],
  ])('el motivo puede ser %s', async (_, reason, shown) => {
    text(vi.fn(() => Promise.reject(reason)));
    edit();
    type('Orina');
    press('Enter');
    await flush();
    expect(screen.getByRole('alert')).toHaveTextContent(shown);
  });

  it('un `onSave` que tira de una también vuelve atrás', () => {
    text(
      vi.fn(() => {
        throw new Error('Explotó');
      }),
    );
    edit();
    type('Orina');
    press('Enter');
    expect(rest()).toHaveTextContent('Sangre');
    expect(screen.getByRole('alert')).toHaveTextContent('Explotó');
  });
});

describe('dentro de la tabla', () => {
  type Row = { id: string; name: string };
  const rows: Row[] = [
    { id: '1', name: 'Glucemia' },
    { id: '2', name: 'Urea' },
  ];
  const props = (onSave: () => void, onRowClick: () => void, data = rows): DataTableProps<Row> => ({
    label: 'Análisis',
    rows: data,
    rowKey: (r) => r.id,
    onRowClick,
    columns: [
      {
        key: 'name',
        header: 'Nombre',
        cell: (r) => <EditableCell label={`Nombre ${r.id}`} value={r.name} onSave={onSave} />,
      },
    ],
  });

  it('editar no abre la fila ni mueve las filas', () => {
    const onRowClick = vi.fn();
    render(<DataTable {...props(vi.fn(), onRowClick)} />);
    const button = screen.getByRole('button', { name: /Nombre 1/ });
    fireEvent.click(button, { detail: 1 });
    fireEvent.doubleClick(button);
    const field = screen.getByRole('textbox');
    fireEvent.click(field);
    fireEvent.keyDown(field, { key: 'ArrowDown' });
    expect(field).toHaveFocus();
    fireEvent.keyDown(field, { key: 'Enter' });
    expect(onRowClick).not.toHaveBeenCalled();
  });

  it('el hueco de la celda (y su aviso de error) tampoco abre la fila', () => {
    const onRowClick = vi.fn();
    render(<DataTable {...props(vi.fn(), onRowClick)} />);
    fireEvent.click(screen.getByRole('button', { name: /Nombre 1/ }).parentElement!);
    expect(onRowClick).not.toHaveBeenCalled();
  });

  it('las filas que cambian mientras una se edita no pisan lo escrito ni sacan el foco', () => {
    const onSave = vi.fn();
    const onRowClick = vi.fn();
    const { rerender } = render(<DataTable {...props(onSave, onRowClick)} />);
    fireEvent.doubleClick(screen.getByRole('button', { name: /Nombre 2/ }));
    fireEvent.change(screen.getByRole('textbox'), { target: { value: 'Uremia' } });
    rerender(
      <DataTable {...props(onSave, onRowClick, [{ id: '2', name: 'Urea!' }, rows[0], { id: '3', name: 'x' }])} />,
    );
    expect((screen.getByRole('textbox') as HTMLInputElement).value).toBe('Uremia');
    expect(screen.getByRole('textbox')).toHaveFocus();
    expect(onSave).not.toHaveBeenCalled();
    rerender(<DataTable {...props(onSave, onRowClick, [rows[0]])} />);
    expect(screen.queryByRole('textbox')).toBeNull();
    expect(bodyRows()[0]).toHaveFocus();
  });
});
