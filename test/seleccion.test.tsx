/** Grupos de opciones y botones de selección (DEVA-936). */
import '@testing-library/jest-dom/vitest';
import { useState } from 'react';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import {
  Checkbox,
  FieldGroup,
  RadioGroup,
  SegmentedControl,
  ToggleButton,
  ToggleGroup,
  UserIcon,
  type RadioGroupProps,
  type ToggleGroupProps,
} from '../src/ui';

afterEach(cleanup);

const noop = () => undefined;

const TERMS = [
  { value: '1d', label: '1 día' },
  { value: 'permanent', label: 'Sin plazo', description: 'Hasta que se la quites' },
  { value: 'never', label: 'Nunca', disabled: true },
];

function Radios(props: Partial<RadioGroupProps<string>>) {
  const [value, setValue] = useState<string | null>(null);
  return (
    <RadioGroup
      label="Plazo"
      options={TERMS}
      {...props}
      value={value}
      onChange={(next) => {
        props.onChange?.(next);
        setValue(next);
      }}
    />
  );
}

const group = () => screen.getByRole('radiogroup');
const radio = (name: string) => screen.getByRole('radio', { name }) as HTMLInputElement;

describe('RadioGroup', () => {
  it('es un grupo de radios de verdad, con nombre, sin nada elegido', () => {
    render(<Radios />);
    expect(screen.getByRole('radiogroup', { name: 'Plazo' })).toBeInTheDocument();
    expect(screen.queryByRole('group')).not.toBeInTheDocument();
    const radios = screen.getAllByRole('radio') as HTMLInputElement[];
    expect(radios).toHaveLength(3);
    expect(radios.every((item) => item.type === 'radio' && !item.checked)).toBe(true);
    expect(new Set(radios.map((item) => item.name)).size).toBe(1);
    expect(radios[0].name).not.toBe('');
  });

  it('dos grupos no comparten nombre, y se puede pasar uno', () => {
    render(
      <>
        <Radios />
        <Radios />
        <Radios name="plazo" />
      </>,
    );
    const names = (screen.getAllByRole('radio') as HTMLInputElement[]).map((item) => item.name);
    expect(new Set(names).size).toBe(3);
    expect(names).toContain('plazo');
  });

  it('un clic en el texto elige y avisa el valor', () => {
    const onChange = vi.fn();
    render(<Radios onChange={onChange} />);
    fireEvent.click(screen.getByText('1 día'));
    expect(onChange).toHaveBeenCalledWith('1d');
    expect(radio('1 día')).toBeChecked();
  });

  it('la descripción acompaña a su opción sin formar parte del nombre', () => {
    render(<Radios />);
    expect(radio('Sin plazo')).toHaveAccessibleDescription('Hasta que se la quites');
    expect(radio('1 día')).not.toHaveAttribute('aria-describedby');
  });

  it('se deshabilita una opción o todo el grupo', () => {
    const { rerender } = render(<Radios />);
    expect(radio('Nunca')).toBeDisabled();
    expect(radio('1 día')).not.toBeDisabled();
    rerender(<Radios disabled />);
    for (const item of screen.getAllByRole('radio')) expect(item).toBeDisabled();
  });

  it('obligatorio, ayuda y error se anuncian en el grupo', () => {
    const { rerender } = render(<Radios helperText="Se puede cambiar después" />);
    expect(group()).toHaveAccessibleDescription('Se puede cambiar después');
    expect(group()).not.toHaveAttribute('aria-invalid');
    expect(group()).not.toHaveAttribute('aria-required');
    rerender(<Radios required error="Elegí un plazo" helperText="Se puede cambiar después" />);
    expect(group()).toHaveAttribute('aria-required', 'true');
    expect(group()).toHaveAttribute('aria-invalid', 'true');
    expect(group()).toHaveAccessibleName('Plazo');
    expect(group()).toHaveAccessibleDescription('Se puede cambiar después Elegí un plazo');
    expect(screen.getByRole('alert')).toHaveTextContent('Elegí un plazo');
    expect(radio('1 día')).toBeRequired();
  });

  it('error sin texto propio vuelve roja la ayuda', () => {
    render(<Radios error helperText="Elegí uno" />);
    expect(screen.getByRole('alert')).toHaveTextContent('Elegí uno');
    expect(group()).toHaveAttribute('aria-invalid', 'true');
    expect(screen.getAllByText('Elegí uno')).toHaveLength(1);
  });

  it('muestra como elegido lo que le pasan', () => {
    const { rerender } = render(<RadioGroup label="Plazo" options={TERMS} value="1d" onChange={noop} />);
    expect(radio('1 día')).toBeChecked();
    rerender(<RadioGroup label="Plazo" options={TERMS} value="permanent" onChange={noop} />);
    expect(radio('Sin plazo')).toBeChecked();
    expect(radio('1 día')).not.toBeChecked();
  });

  it('con hideLabel el título no se ve y sigue nombrando', () => {
    render(<Radios hideLabel />);
    expect(screen.getByText('Plazo')).toHaveClass('sr-only');
    expect(group()).toHaveAccessibleName('Plazo');
  });

  it('en vertical por defecto; en horizontal baja de renglón', () => {
    const { rerender } = render(<Radios />);
    const list = () => radio('1 día').closest('label')!.parentElement!;
    expect(list()).toHaveClass('flex-col');
    rerender(<Radios orientation="horizontal" />);
    expect(list()).toHaveClass('flex-wrap');
    expect(list()).not.toHaveClass('flex-col');
  });

  it('en tarjetas, toda la tarjeta se toca y la elegida queda encendida', () => {
    render(<Radios variant="card" />);
    const card = () => screen.getByText('Sin plazo').closest('label')!;
    expect(card()).toHaveClass('border', 'border-deva-ink-soft/50');
    fireEvent.click(screen.getByText('Hasta que se la quites'));
    expect(radio('Sin plazo')).toBeChecked();
    expect(card()).toHaveClass('border-deva-action');
    expect(screen.getByText('1 día').closest('label')).not.toHaveClass('border-deva-action');
  });

  it('tiene dos tamaños', () => {
    const { rerender } = render(<Radios />);
    const dot = () => radio('1 día').nextElementSibling!;
    expect(dot()).toHaveClass('size-5');
    rerender(<Radios size="sm" />);
    expect(dot()).toHaveClass('size-4');
  });
});

const STATES = [
  { value: 'a', label: 'Activos', icon: <UserIcon /> },
  { value: 'b', label: 'De baja', disabled: true },
  { value: 'c', label: 'Todos' },
];

describe('SegmentedControl: lo nuevo', () => {
  const button = (name: string) => screen.getByRole('button', { name });

  it('el ícono es decorativo y una opción deshabilitada no avisa', () => {
    const onChange = vi.fn();
    render(<SegmentedControl label="Estado" value="a" options={STATES} onChange={onChange} />);
    expect(button('Activos').querySelector('svg')!.closest('[aria-hidden]')).not.toBeNull();
    expect(button('De baja')).toBeDisabled();
    fireEvent.click(button('De baja'));
    expect(onChange).not.toHaveBeenCalled();
    fireEvent.click(button('Todos'));
    expect(onChange).toHaveBeenCalledWith('c');
  });

  it('un ícono propio tampoco entra en el nombre', () => {
    render(
      <>
        <SegmentedControl
          label="E"
          value="a"
          options={[{ value: 'a', label: 'Uno', icon: <i>★</i> }]}
          onChange={noop}
        />
        <ToggleButton pressed={false} onChange={noop} icon={<i>★</i>}>
          Dos
        </ToggleButton>
      </>,
    );
    expect(button('Uno')).toBeInTheDocument();
    expect(button('Dos')).toBeInTheDocument();
  });

  it('className ubica el control, con o sin mensajes debajo', () => {
    const { container, rerender } = render(
      <SegmentedControl label="E" value="a" options={STATES} onChange={noop} className="mt-4" />,
    );
    const wrapper = () => container.firstElementChild!;
    expect(wrapper()).toHaveClass('mt-4', 'inline-flex');
    expect(wrapper().firstElementChild).toBe(screen.getByRole('group'));
    rerender(
      <SegmentedControl label="E" value="a" options={STATES} onChange={noop} className="mt-4" helperText="Ayuda" />,
    );
    expect(wrapper()).toHaveClass('mt-4');
    expect(screen.getByRole('group')).not.toHaveClass('mt-4');
  });

  it('el ancho que pide la app, o fullWidth, llega a la barra', () => {
    const { container, rerender } = render(<SegmentedControl label="E" value="a" options={STATES} onChange={noop} />);
    expect(screen.getByRole('group')).not.toHaveClass('w-full');
    rerender(<SegmentedControl label="E" value="a" options={STATES} onChange={noop} className="w-64" />);
    expect(container.firstElementChild).toHaveClass('w-64');
    expect(screen.getByRole('group')).toHaveClass('w-full');
    rerender(<SegmentedControl label="E" value="a" options={STATES} onChange={noop} fullWidth />);
    expect(container.firstElementChild).toHaveClass('w-full', 'flex');
    expect(screen.getByRole('group')).toHaveClass('w-full');
  });

  it('deshabilitado entero', () => {
    render(<SegmentedControl label="Estado" value="a" options={STATES} onChange={noop} disabled />);
    for (const item of screen.getAllByRole('button')) expect(item).toBeDisabled();
  });

  it('sm por defecto, md de 44 px', () => {
    const { rerender } = render(<SegmentedControl label="Estado" value="a" options={STATES} onChange={noop} />);
    expect(button('Todos')).toHaveClass('h-8');
    rerender(<SegmentedControl label="Estado" value="a" options={STATES} onChange={noop} size="md" />);
    expect(button('Todos')).toHaveClass('h-9');
    expect(screen.getByRole('group')).toHaveClass('p-1');
  });

  it('a todo el ancho, todas iguales', () => {
    render(<SegmentedControl label="Estado" value="a" options={STATES} onChange={noop} fullWidth />);
    expect(screen.getByRole('group')).toHaveClass('grid', 'auto-cols-fr', 'w-full');
  });

  it('ayuda y error describen al grupo; el error se anuncia y se ve en el borde', () => {
    const { rerender } = render(
      <SegmentedControl label="Estado" value="a" options={STATES} onChange={noop} helperText="Del paciente" />,
    );
    expect(screen.getByRole('group')).toHaveAccessibleDescription('Del paciente');
    expect(screen.queryByRole('alert')).not.toBeInTheDocument();
    expect(screen.getByRole('group')).not.toHaveClass('outline-deva-danger');
    rerender(<SegmentedControl label="Estado" value="a" options={STATES} onChange={noop} error="Elegí el estado" />);
    expect(screen.getByRole('group')).toHaveAccessibleDescription('Elegí el estado');
    expect(screen.getByRole('alert')).toHaveTextContent('Elegí el estado');
    expect(screen.getByRole('group')).toHaveClass('outline-deva-danger');
  });
});

const CONDITIONS = [
  { value: 'OUT', label: 'Ambulatorios', icon: <UserIcon data-testid="icono" /> },
  { value: 'IN', label: 'Internados' },
  { value: 'UTI', label: 'UTI' },
];

function Toggles({ initial = ['IN'], ...props }: Partial<ToggleGroupProps<string>> & { initial?: string[] }) {
  const [value, setValue] = useState<readonly string[]>(initial);
  return (
    <ToggleGroup
      label="Condición"
      options={CONDITIONS}
      {...props}
      value={value}
      onChange={(next) => {
        props.onChange?.(next);
        setValue(next);
      }}
    />
  );
}

const toggle = (name: string) => screen.getByRole('button', { name });

describe('ToggleGroup', () => {
  it('son botones con nombre y estado, dentro de un grupo con título', () => {
    render(<Toggles />);
    expect(screen.getByRole('group', { name: 'Condición' })).toBeInTheDocument();
    expect(toggle('Internados')).toHaveAttribute('aria-pressed', 'true');
    expect(toggle('UTI')).toHaveAttribute('aria-pressed', 'false');
    expect(toggle('UTI')).toHaveAttribute('type', 'button');
  });

  it('avisa en el orden de las opciones, no en el que se tocaron', () => {
    const onChange = vi.fn();
    render(<Toggles initial={['UTI']} onChange={onChange} />);
    fireEvent.click(toggle('Ambulatorios'));
    expect(onChange).toHaveBeenLastCalledWith(['OUT', 'UTI']);
    fireEvent.click(toggle('Internados'));
    expect(onChange).toHaveBeenLastCalledWith(['OUT', 'IN', 'UTI']);
    fireEvent.click(toggle('Internados'));
    expect(onChange).toHaveBeenLastCalledWith(['OUT', 'UTI']);
  });

  it('por defecto no deja apagar la última, y lo dice', () => {
    const onChange = vi.fn();
    render(<Toggles onChange={onChange} />);
    expect(toggle('Internados')).toHaveAccessibleDescription('Tiene que quedar al menos una');
    expect(toggle('UTI')).not.toHaveAttribute('aria-describedby');
    fireEvent.click(toggle('Internados'));
    expect(onChange).not.toHaveBeenCalled();
    expect(toggle('Internados')).toHaveAttribute('aria-pressed', 'true');
    fireEvent.click(toggle('UTI'));
    expect(toggle('Internados')).not.toHaveAttribute('aria-describedby');
  });

  it('con allowEmpty se puede apagar todo', () => {
    const onChange = vi.fn();
    render(<Toggles allowEmpty onChange={onChange} />);
    expect(toggle('Internados')).not.toHaveAttribute('aria-describedby');
    fireEvent.click(toggle('Internados'));
    expect(onChange).toHaveBeenCalledWith([]);
  });

  it('la encendida lleva tilde en lugar de su ícono', () => {
    render(<Toggles allowEmpty initial={[]} />);
    expect(screen.getByTestId('icono')).toBeInTheDocument();
    expect(toggle('Internados').querySelector('svg')).toBeNull();
    fireEvent.click(toggle('Ambulatorios'));
    fireEvent.click(toggle('Internados'));
    expect(screen.queryByTestId('icono')).not.toBeInTheDocument();
    expect(toggle('Ambulatorios').querySelectorAll('svg')).toHaveLength(1);
    expect(toggle('Internados').querySelectorAll('svg')).toHaveLength(1);
  });

  it('deshabilitado el grupo o una opción', () => {
    const onChange = vi.fn();
    const options = [CONDITIONS[0], { ...CONDITIONS[2], disabled: true }];
    const { rerender } = render(<Toggles options={options} onChange={onChange} />);
    expect(toggle('UTI')).toBeDisabled();
    expect(toggle('Ambulatorios')).not.toBeDisabled();
    rerender(<Toggles disabled />);
    for (const item of screen.getAllByRole('button')) expect(item).toBeDisabled();
  });

  it('tamaño, ancho completo, ayuda y error', () => {
    const { rerender } = render(<Toggles />);
    expect(toggle('UTI')).toHaveClass('min-h-11');
    const list = () => toggle('UTI').parentElement!;
    expect(list()).toHaveClass('flex', 'flex-wrap');
    rerender(<Toggles size="sm" fullWidth helperText="Marcá las que quieras" error="Falta una" />);
    expect(toggle('UTI')).toHaveClass('min-h-9', 'w-full');
    expect(list()).toHaveClass('grid');
    expect(screen.getByRole('group')).toHaveAccessibleDescription('Marcá las que quieras Falta una');
  });
});

describe('ToggleButton', () => {
  it('es un botón de dos estados que avisa el contrario', () => {
    const onChange = vi.fn();
    const { rerender } = render(
      <ToggleButton pressed={false} onChange={onChange}>
        Urgente
      </ToggleButton>,
    );
    expect(toggle('Urgente')).toHaveAttribute('aria-pressed', 'false');
    fireEvent.click(toggle('Urgente'));
    expect(onChange).toHaveBeenLastCalledWith(true);
    rerender(
      <ToggleButton pressed onChange={onChange}>
        Urgente
      </ToggleButton>,
    );
    fireEvent.click(toggle('Urgente'));
    expect(onChange).toHaveBeenLastCalledWith(false);
  });

  it('encendido no cambia de ancho: mismo grosor de letra y el tilde ocupa lo mismo que el ícono', () => {
    const button = (pressed: boolean) => (
      <ToggleButton pressed={pressed} onChange={noop} icon={<i>★</i>}>
        Urgente
      </ToggleButton>
    );
    const { rerender } = render(button(false));
    const slot = () => toggle('Urgente').querySelector('[aria-hidden]')!;
    for (const pressed of [false, true]) {
      rerender(button(pressed));
      expect(toggle('Urgente')).toHaveClass('font-medium');
      expect(toggle('Urgente')).not.toHaveClass('font-semibold');
      expect(slot()).toHaveClass('w-5', 'justify-center');
    }
  });

  it('el ancho no salta al encenderlo sin ícono', () => {
    const { rerender } = render(
      <ToggleButton pressed={false} onChange={noop}>
        Urgente
      </ToggleButton>,
    );
    expect(toggle('Urgente')).toHaveClass('px-[30px]');
    rerender(
      <ToggleButton pressed onChange={noop}>
        Urgente
      </ToggleButton>,
    );
    expect(toggle('Urgente')).toHaveClass('px-4');
    rerender(
      <ToggleButton pressed={false} onChange={noop} icon={<UserIcon />}>
        Urgente
      </ToggleButton>,
    );
    expect(toggle('Urgente')).toHaveClass('px-4');
  });

  it('pasa atributos, respeta onClick y deshabilitado no avisa', () => {
    const onChange = vi.fn();
    const onClick = vi.fn((event: React.MouseEvent) => event.preventDefault());
    const { rerender } = render(
      <ToggleButton pressed={false} onChange={onChange} onClick={onClick} title="Sólo alertas">
        Con alertas
      </ToggleButton>,
    );
    expect(toggle('Con alertas')).toHaveAttribute('title', 'Sólo alertas');
    fireEvent.click(toggle('Con alertas'));
    expect(onClick).toHaveBeenCalled();
    expect(onChange).not.toHaveBeenCalled();
    rerender(
      <ToggleButton pressed={false} onChange={onChange} disabled>
        Con alertas
      </ToggleButton>,
    );
    fireEvent.click(toggle('Con alertas'));
    expect(onChange).not.toHaveBeenCalled();
  });
});

describe('FieldGroup', () => {
  const boxes = (
    <>
      <Checkbox label="Ambulatorios" checked={false} onChange={noop} />
      <Checkbox label="Internados" checked={false} onChange={noop} />
    </>
  );

  it('agrupa con un título sin el borde del navegador', () => {
    render(<FieldGroup label="Condición">{boxes}</FieldGroup>);
    const fieldset = screen.getByRole('group', { name: 'Condición' });
    expect(fieldset.tagName).toBe('FIELDSET');
    expect(fieldset).toHaveClass('border-0', 'p-0');
    expect(fieldset.querySelector('legend')).toHaveTextContent('Condición');
  });

  it('en columna o en fila', () => {
    const { rerender } = render(<FieldGroup label="C">{boxes}</FieldGroup>);
    const list = () => screen.getByText('Ambulatorios').closest('label')!.parentElement!.parentElement!;
    expect(list()).toHaveClass('flex-col');
    rerender(
      <FieldGroup label="C" row>
        {boxes}
      </FieldGroup>,
    );
    expect(list()).toHaveClass('flex-wrap');
    expect(list()).not.toHaveClass('flex-col');
  });

  it('ayuda y error describen al grupo; el error se anuncia con ícono', () => {
    render(
      <FieldGroup label="C" helperText="Todas si no marcás ninguna" error="Marcá una">
        {boxes}
      </FieldGroup>,
    );
    expect(screen.getByRole('group')).toHaveAccessibleDescription('Todas si no marcás ninguna Marcá una');
    expect(screen.getByRole('alert')).toHaveTextContent('Marcá una');
    expect(screen.getByRole('alert').querySelector('svg')).not.toBeNull();
    expect(screen.getByRole('alert')).toHaveClass('text-deva-danger');
  });

  it('sin ayuda ni error no describe nada', () => {
    render(<FieldGroup label="C">{boxes}</FieldGroup>);
    expect(screen.getByRole('group')).not.toHaveAttribute('aria-describedby');
    expect(screen.queryByRole('alert')).not.toBeInTheDocument();
  });

  it('suma su descripción a la que ya traiga', () => {
    render(
      <>
        <span id="extra">Antes</span>
        <FieldGroup label="C" helperText="Después" aria-describedby="extra">
          {boxes}
        </FieldGroup>
      </>,
    );
    expect(screen.getByRole('group')).toHaveAccessibleDescription('Antes Después');
  });

  it('obligatorio se ve con asterisco y se lee con palabras', () => {
    render(
      <FieldGroup label="Condición" required>
        {boxes}
      </FieldGroup>,
    );
    expect(screen.getByText('*')).toHaveAttribute('aria-hidden', 'true');
    expect(screen.getByRole('group')).toHaveAccessibleName(/^Condición\s*\(obligatorio\)$/);
    // `aria-required` no es válido en un grupo común: lo dice el texto.
    expect(screen.getByRole('group')).not.toHaveAttribute('aria-required');
  });

  it('deshabilitado apaga lo de adentro y el título se puede ocultar', () => {
    render(
      <FieldGroup label="Condición" disabled hideLabel>
        {boxes}
      </FieldGroup>,
    );
    for (const box of screen.getAllByRole('checkbox')) expect(box).toBeDisabled();
    expect(screen.getByText('Condición')).toHaveClass('sr-only');
  });
});

describe('el foco no se pierde al aparecer o irse la ayuda o el error', () => {
  const options = [
    { value: 'a', label: 'Uno' },
    { value: 'b', label: 'Dos' },
  ];
  type Messages = { helperText?: string; error?: string };
  const cases: [string, (messages: Messages) => React.ReactElement, () => HTMLElement][] = [
    [
      'SegmentedControl',
      (messages) => <SegmentedControl label="G" value="a" options={options} onChange={noop} {...messages} />,
      () => screen.getByRole('button', { name: 'Dos' }),
    ],
    [
      'SegmentedControl a lo ancho',
      (messages) => <SegmentedControl label="G" value="a" options={options} onChange={noop} fullWidth {...messages} />,
      () => screen.getByRole('button', { name: 'Dos' }),
    ],
    [
      'FieldGroup',
      (messages) => (
        <FieldGroup label="G" {...messages}>
          <Checkbox label="Uno" checked={false} onChange={noop} />
        </FieldGroup>
      ),
      () => screen.getByRole('checkbox'),
    ],
    [
      'RadioGroup',
      (messages) => <RadioGroup label="G" value="a" options={options} onChange={noop} {...messages} />,
      () => screen.getByRole('radio', { name: 'Dos' }),
    ],
    [
      'ToggleGroup',
      (messages) => <ToggleGroup label="G" value={['a']} options={options} onChange={noop} {...messages} />,
      () => screen.getByRole('button', { name: 'Dos' }),
    ],
  ];

  it.each(cases)('%s', (_name, element, target) => {
    const { rerender } = render(element({}));
    const focused = target();
    focused.focus();
    for (const messages of [{ error: 'Mal' }, { helperText: 'Ayuda' }, { helperText: 'Ayuda', error: 'Mal' }, {}]) {
      rerender(element(messages));
      expect(target()).toBe(focused);
      expect(focused).toHaveFocus();
    }
  });
});
