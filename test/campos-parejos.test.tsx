/**
 * Los campos de texto, contraseña, área, lista, fecha y autocompletes comparten tamaños, nombres de props,
 * obligatorio y forma de avisar un error (DEVA-936).
 */
import '@testing-library/jest-dom/vitest';
import type { ComponentType } from 'react';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import {
  DatePicker,
  DoctorAutocomplete,
  InsuranceMultiAutocomplete,
  PasswordField,
  PasswordInput,
  Select,
  Switch,
  Checkbox,
  Textarea,
  TextField,
} from '../src/ui';

afterEach(cleanup);

const noop = () => undefined;
const OPTIONS = [{ value: 'a', label: 'Suero' }];
const INSURANCES = [{ _id: 'o1', code: 1, shortName: 'OSDE', name: 'OSDE' }];

type CommonProps = {
  size?: 'md' | 'sm';
  hideLabel?: boolean;
  required?: boolean;
  helperText?: React.ReactNode;
  error?: boolean;
};

interface Field {
  name: string;
  Component: ComponentType<CommonProps>;
  control: () => HTMLElement;
  /** El elemento que dibuja la caja: de su clase sale el alto. */
  box: () => HTMLElement;
  heights: { md: string; sm: string };
}

const textbox = () => screen.getByRole('textbox');
const combobox = () => screen.getByRole('combobox');

const FIELDS: Field[] = [
  {
    name: 'TextField',
    Component: (props) => <TextField label="Dato" {...props} />,
    control: textbox,
    box: textbox,
    heights: { md: 'h-14', sm: 'h-10' },
  },
  {
    name: 'PasswordInput',
    Component: (props) => <PasswordInput label="Dato" {...(props as object)} />,
    control: () => screen.getByLabelText(/^Dato/, { selector: 'input' }),
    box: () => screen.getByLabelText(/^Dato/, { selector: 'input' }),
    heights: { md: 'h-14', sm: 'h-10' },
  },
  {
    name: 'PasswordField',
    Component: (props) => <PasswordField label="Dato" {...(props as object)} />,
    control: () => screen.getByLabelText(/^Dato/, { selector: 'input' }),
    box: () => screen.getByLabelText(/^Dato/, { selector: 'input' }),
    heights: { md: 'h-14', sm: 'h-10' },
  },
  {
    name: 'Textarea',
    Component: (props) => <Textarea label="Dato" value="" onChange={noop} rows={1} {...props} />,
    control: textbox,
    box: textbox,
    heights: { md: 'py-4', sm: 'py-[9px]' },
  },
  {
    name: 'Select',
    Component: (props) => <Select label="Dato" options={OPTIONS} value="" onChange={noop} {...props} />,
    control: combobox,
    box: combobox,
    heights: { md: 'h-14', sm: 'h-10' },
  },
  {
    name: 'DatePicker',
    Component: (props) => <DatePicker label="Dato" value="" onChange={noop} {...props} />,
    control: () => screen.getByRole('spinbutton', { name: 'Día, Dato' }),
    box: () => screen.getByRole('group', { name: 'Dato' }),
    heights: { md: 'h-14', sm: 'h-10' },
  },
  {
    name: 'Combobox',
    Component: (props) => <DoctorAutocomplete label="Dato" doctors={[]} value={null} onChange={noop} {...props} />,
    control: combobox,
    box: combobox,
    heights: { md: 'h-14', sm: 'h-10' },
  },
  {
    name: 'MultiCombobox',
    Component: (props) => (
      <InsuranceMultiAutocomplete label="Dato" insurances={INSURANCES} value={[]} onChange={noop} {...props} />
    ),
    control: combobox,
    box: () => combobox().parentElement as HTMLElement,
    heights: { md: 'min-h-14', sm: 'min-h-10' },
  },
];

/** La etiqueta que se ve; `DatePicker` con la etiqueta oculta no dibuja ninguna. */
const label = () => screen.queryByText('Dato');

describe.each(FIELDS)('$name', ({ Component, control, box, heights }) => {
  it('por defecto es alto; en sm es bajo y la etiqueta sigue a la vista, chica en reposo', () => {
    const { rerender } = render(<Component />);
    expect(box()).toHaveClass(heights.md);
    expect(label()).toHaveClass('text-base');
    rerender(<Component size="sm" />);
    expect(box()).toHaveClass(heights.sm);
    expect(label()).not.toHaveClass('sr-only');
    expect(label()).toHaveClass('text-sm');
    expect(label()).not.toHaveClass('text-base');
  });

  it('con hideLabel la etiqueta no se ve pero el campo se sigue llamando igual', () => {
    render(<Component size="sm" hideLabel />);
    const shown = label();
    if (shown) expect(shown).toHaveClass('sr-only');
    expect(box()).toHaveClass(heights.sm);
    const name = control().getAttribute('role') === 'spinbutton' ? 'Día, Dato' : /^Dato/;
    expect(control()).toHaveAccessibleName(name);
  });

  it('obligatorio: asterisco que no se lee y el control lo dice', () => {
    render(<Component required />);
    const mark = screen.getByText('*');
    expect(mark).toHaveAttribute('aria-hidden', 'true');
    expect(control()).toBeRequired();
    expect(control()).not.toHaveAccessibleName(/\*|asterisco/);
  });

  it('sin obligatorio no hay asterisco', () => {
    render(<Component />);
    expect(screen.queryByText('*')).not.toBeInTheDocument();
    expect(control()).not.toBeRequired();
  });

  it('la ayuda describe al campo y no interrumpe', () => {
    render(<Component helperText={<>Como figura en la orden</>} />);
    expect(control()).toHaveAccessibleDescription('Como figura en la orden');
    expect(control()).not.toHaveAttribute('aria-invalid');
    expect(screen.queryByRole('alert')).not.toBeInTheDocument();
  });

  it('con error queda inválido, descripto, y el texto se anuncia', () => {
    const { rerender } = render(<Component helperText="Revisá este dato" />);
    rerender(<Component error helperText="Revisá este dato" />);
    expect(screen.getByRole('alert')).toHaveTextContent('Revisá este dato');
    expect(screen.getByRole('alert')).toHaveClass('text-deva-danger');
    expect(control()).toHaveAttribute('aria-invalid', 'true');
    expect(control()).toHaveAccessibleDescription('Revisá este dato');
  });

  it('el foco no se pierde al aparecer o irse la ayuda o el error', () => {
    const { rerender } = render(<Component />);
    const focused = control();
    focused.focus();
    for (const props of [{ error: true, helperText: 'Mal' }, { helperText: 'Ayuda' }, { error: true }, {}]) {
      rerender(<Component {...props} />);
      expect(control()).toBe(focused);
      expect(focused).toHaveFocus();
    }
  });

  it('error sin texto no deja un aviso vacío', () => {
    render(<Component error />);
    expect(screen.queryByRole('alert')).not.toBeInTheDocument();
    expect(control()).toHaveAttribute('aria-invalid', 'true');
  });

  it('con error la etiqueta queda gris, también con el foco', () => {
    render(<Component error />);
    fireEvent.focus(control());
    const classes = label()!.className.split(' ');
    expect(classes).toContain('text-deva-ink-soft');
    expect(classes).not.toContain('text-deva-action');
    expect(classes).not.toContain('peer-focus:text-deva-action');
  });
});

describe('TextField: nombres viejos y nuevos', () => {
  it.each(['', false, null])('helperText %o no dibuja nada ni describe', (empty) => {
    render(<TextField label="Dato" helperText={empty} />);
    expect(textbox()).not.toHaveAttribute('aria-describedby');
    expect(textbox().parentElement!.nextElementSibling).toBeNull();
  });

  it('un 0 como ayuda sí se ve', () => {
    render(<TextField label="Dato" helperText={0} />);
    expect(textbox()).toHaveAccessibleDescription('0');
  });

  it('al pasar a error la ayuda es un elemento nuevo, para que se anuncie', () => {
    const { rerender } = render(<TextField label="Dato" helperText="Revisá" />);
    const before = screen.getByText('Revisá');
    rerender(<TextField label="Dato" helperText="Revisá" error />);
    expect(screen.getByRole('alert')).not.toBe(before);
  });

  it('helper y helperTone siguen andando', () => {
    render(<TextField label="Dato" helper="mal" helperTone="error" />);
    expect(screen.getByRole('alert')).toHaveTextContent('mal');
    expect(textbox()).toHaveAttribute('aria-invalid', 'true');
  });

  it('el aviso (warn) no interrumpe ni invalida', () => {
    render(<TextField label="Dato" helperText="ojo" helperTone="warn" />);
    expect(screen.getByText('ojo')).toHaveClass('text-deva-warn');
    expect(screen.queryByRole('alert')).not.toBeInTheDocument();
    expect(textbox()).not.toHaveAttribute('aria-invalid');
  });

  it('si vienen los dos textos manda helperText', () => {
    render(<TextField label="Dato" helper="viejo" helperText="nuevo" />);
    expect(screen.getByText('nuevo')).toBeInTheDocument();
    expect(screen.queryByText('viejo')).not.toBeInTheDocument();
  });

  it('suma su descripción a la que ya traiga el campo', () => {
    render(
      <>
        <span id="extra">Antes</span>
        <TextField label="Dato" helperText="Después" aria-describedby="extra" />
      </>,
    );
    expect(textbox()).toHaveAccessibleDescription('Antes Después');
  });

  it('compact equivale a sm con la etiqueta oculta; size y hideLabel mandan si vienen', () => {
    const { rerender } = render(<TextField label="Dato" compact />);
    expect(textbox()).toHaveClass('h-10');
    expect(label()).toHaveClass('sr-only');
    rerender(<TextField label="Dato" compact hideLabel={false} />);
    expect(label()).not.toHaveClass('sr-only');
    rerender(<TextField label="Dato" compact size="md" />);
    expect(textbox()).toHaveClass('h-14');
  });

  it('con la etiqueta oculta se ve el placeholder, también en el alto', () => {
    render(<TextField label="Dato" hideLabel placeholder="Buscar" />);
    expect(textbox()).toHaveAttribute('placeholder', 'Buscar');
  });
});

describe('PasswordField y PasswordInput', () => {
  it('un texto en hideLabel es el nombre del ojo para ocultar, también en PasswordInput', () => {
    render(<PasswordInput label="Dato" hideLabel="Tapar" />);
    expect(label()).not.toHaveClass('sr-only');
    fireEvent.click(screen.getByRole('button', { name: 'Mostrar contraseña' }));
    expect(screen.getByRole('button', { name: 'Tapar' })).toBeInTheDocument();
  });

  it('un error manda sobre el aviso de Bloq Mayús, con cualquiera de los dos nombres', () => {
    render(<PasswordField label="Dato" error helperText="Clave incorrecta" />);
    const input = screen.getByLabelText('Dato', { selector: 'input' });
    fireEvent.keyUp(input, { key: 'A', getModifierState: () => true, modifierCapsLock: true });
    expect(screen.getByRole('alert')).toHaveTextContent('Clave incorrecta');
  });

  it('el aviso de Bloq Mayús tapa la ayuda', () => {
    render(<PasswordField label="Dato" helperText="Mínimo 8 caracteres" />);
    const input = screen.getByLabelText('Dato', { selector: 'input' });
    fireEvent.keyUp(input, { key: 'A', modifierCapsLock: true });
    expect(screen.getByText('Bloq Mayús está activado')).toBeInTheDocument();
    expect(screen.queryByText('Mínimo 8 caracteres')).not.toBeInTheDocument();
  });

  it('hideLabel booleano oculta la etiqueta del campo y el ojo conserva su nombre', () => {
    render(<PasswordInput label="Dato" hideLabel />);
    expect(label()).toHaveClass('sr-only');
    fireEvent.click(screen.getByRole('button', { name: 'Mostrar contraseña' }));
    expect(screen.getByRole('button', { name: 'Ocultar contraseña' })).toBeInTheDocument();
  });

  it('sin etiqueta, PasswordInput sigue siendo el campo bajo con su placeholder', () => {
    render(<PasswordInput aria-label="Clave" placeholder="Nueva" />);
    const input = screen.getByLabelText('Clave');
    expect(input).toHaveClass('h-10');
    expect(input).toHaveAttribute('placeholder', 'Nueva');
    expect(input).toHaveAccessibleName('Clave');
    expect(document.querySelector('label')).toBeNull();
  });
});

describe('Textarea y DatePicker', () => {
  it('Textarea con la etiqueta oculta muestra el placeholder', () => {
    render(<Textarea label="Dato" value="" onChange={noop} hideLabel placeholder="Observaciones" />);
    expect(textbox()).toHaveAttribute('placeholder', 'Observaciones');
  });

  it('Textarea en sm crece de a 20 px', () => {
    const height = vi.spyOn(HTMLTextAreaElement.prototype, 'scrollHeight', 'get').mockReturnValue(500);
    const { rerender } = render(<Textarea label="Dato" value="" onChange={noop} size="sm" autoGrow maxRows={3} />);
    expect((textbox() as HTMLTextAreaElement).style.height).toBe('78px');
    rerender(<Textarea label="Dato" value="x" onChange={noop} autoGrow maxRows={3} />);
    expect((textbox() as HTMLTextAreaElement).style.height).toBe('104px');
    height.mockRestore();
  });

  it('DatePicker con la etiqueta oculta muestra las partes aunque esté vacío y sin foco', () => {
    render(<DatePicker label="Dato" value="" onChange={noop} hideLabel />);
    expect(screen.getByText('DD').closest('.opacity-0')).toBeNull();
  });

  it('DatePicker bajo y vacío no encima la máscara con la etiqueta', () => {
    render(<DatePicker label="Dato" value="" onChange={noop} size="sm" />);
    expect(screen.getByText('DD').closest('.opacity-0')).not.toBeNull();
  });
});

describe('MultiCombobox', () => {
  const render1 = (props: Partial<React.ComponentProps<typeof InsuranceMultiAutocomplete>> = {}) =>
    render(
      <InsuranceMultiAutocomplete label="Dato" insurances={INSURANCES} value={['o1']} onChange={noop} {...props} />,
    );

  it('con la etiqueta a la vista y sin foco, el placeholder no se encima', () => {
    render1({ value: [], placeholder: 'Elegí' });
    expect(combobox()).not.toHaveAttribute('placeholder');
    fireEvent.focus(combobox());
    expect(combobox()).toHaveAttribute('placeholder', 'Elegí');
  });

  it('con la etiqueta oculta el placeholder se ve siempre', () => {
    render1({ value: [], placeholder: 'Elegí', size: 'sm', hideLabel: true });
    expect(combobox()).toHaveAttribute('placeholder', 'Elegí');
  });

  it('deja aire arriba de las fichas sin cambiar el alto mínimo', () => {
    render1();
    expect(combobox().parentElement).toHaveClass('min-h-14', 'pt-3', 'pb-1.5');
  });

  it('en sm el texto pide menos ancho, para que una ficha no lo mande a otro renglón', () => {
    const { rerender } = render1();
    expect(combobox()).toHaveClass('min-w-[6rem]');
    rerender(
      <InsuranceMultiAutocomplete label="Dato" insurances={INSURANCES} value={['o1']} onChange={noop} size="sm" />,
    );
    expect(combobox()).toHaveClass('min-w-[3rem]');
  });

  it('obligatorio sigue diciéndolo con fichas elegidas, sin frenar el formulario', () => {
    render1({ required: true });
    expect(combobox()).toHaveAttribute('aria-required', 'true');
    expect(combobox()).not.toHaveAttribute('required');
  });

  it('dentro de un fieldset deshabilitado la ficha no muestra la cruz ni se puede quitar', () => {
    const onChange = vi.fn();
    render(
      <fieldset disabled>
        <InsuranceMultiAutocomplete label="Dato" insurances={INSURANCES} value={['o1']} onChange={onChange} />
      </fieldset>,
    );
    const remove = screen.getByRole('button', { name: /Quitar/ });
    expect(remove).toHaveClass('disabled:hidden');
    fireEvent.click(remove);
    expect(onChange).not.toHaveBeenCalled();
  });
});

describe('Casilla e interruptor dentro de un fieldset deshabilitado', () => {
  it.each([
    ['Checkbox', <Checkbox key="c" label="Dato" checked={false} onChange={noop} />],
    ['Switch', <Switch key="s" label="Dato" checked={false} onChange={noop} />],
  ])('%s se apaga', (_name, element) => {
    render(<fieldset disabled>{element}</fieldset>);
    const wrapper = screen.getByText('Dato').closest('label')!;
    expect(wrapper).toHaveClass('has-[input:disabled]:opacity-60', 'has-[input:disabled]:cursor-not-allowed');
  });
});
