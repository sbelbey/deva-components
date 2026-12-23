/**
 * Arreglos visuales de la tanda 3A-1: etiqueta flotante, campo deshabilitado, contorno del Badge, última línea de
 * SkeletonText, fondo de diálogos y tamaños que la app pasa por `className`.
 */
import '@testing-library/jest-dom/vitest';
import { describe, expect, it, vi } from 'vitest';
import { fireEvent, render, screen, within } from '@testing-library/react';
import {
  Badge,
  Checkbox,
  DatePicker,
  Dialog,
  DoctorAutocomplete,
  InsuranceMultiAutocomplete,
  PasswordField,
  SearchField,
  Select,
  Sheet,
  SkeletonText,
  Spinner,
  Textarea,
  TextField,
  UserIcon,
} from '../src/ui';

const noop = () => undefined;
const OPTIONS = [{ value: 'a', label: 'Suero' }];
const INSURANCES = [{ id: 'o1', code: 1, abbreviation: 'OSDE', name: 'Osde' }];

/** Cuántas veces queda atenuado un elemento: cada opacidad que se le aplica, a él o a lo que lo envuelve. */
function dimmed(element: Element) {
  let times = 0;
  for (let node: Element | null = element; node; node = node.parentElement) {
    for (const name of Array.from(node.classList)) {
      const match = /^(?:has-\[(.+)\]:|(disabled):)?opacity-[1-9]0$/.exec(name);
      if (!match) continue;
      if (match[1] ? node.matches(`:has(${match[1]})`) : match[2] ? node.matches(':disabled') : true) times += 1;
    }
  }
  return times;
}

type FieldProps = { disabled?: boolean; value?: boolean };

/** Los cinco campos: cómo encontrar la etiqueta y lo que hay adentro del borde. */
const FIELDS = [
  {
    name: 'TextField',
    floated: 'peer-not-placeholder-shown:top-0',
    render: ({ disabled, value }: FieldProps) => (
      <TextField
        label="Dato"
        value={value ? 'x' : ''}
        onChange={noop}
        disabled={disabled}
        helper="Ayuda"
        startIcon={<UserIcon />}
      />
    ),
    inside: () => [screen.getByRole('textbox')],
  },
  {
    name: 'Textarea',
    floated: 'peer-not-placeholder-shown:top-0',
    render: ({ disabled, value }: FieldProps) => (
      <Textarea label="Dato" value={value ? 'x' : ''} onChange={noop} disabled={disabled} helperText="Ayuda" />
    ),
    inside: () => [screen.getByRole('textbox')],
  },
  {
    name: 'Select',
    floated: 'top-0',
    render: ({ disabled, value }: FieldProps) => (
      <Select
        label="Dato"
        options={OPTIONS}
        value={value ? 'a' : ''}
        onChange={noop}
        disabled={disabled}
        helperText="Ayuda"
      />
    ),
    inside: () => [screen.getByRole('combobox')],
  },
  {
    name: 'DatePicker',
    floated: '-top-px',
    render: ({ disabled, value }: FieldProps) => (
      <DatePicker
        label="Dato"
        value={value ? '2026-11-09' : ''}
        onChange={noop}
        disabled={disabled}
        helperText="Ayuda"
      />
    ),
    inside: () => [
      screen.getByRole('spinbutton', { name: 'Día, Dato' }),
      screen.getByRole('button', { name: 'Elegir fecha' }),
    ],
  },
  {
    name: 'MultiCombobox',
    floated: '-top-px',
    render: ({ disabled, value }: FieldProps) => (
      <InsuranceMultiAutocomplete
        label="Dato"
        insurances={INSURANCES}
        value={value ? ['o1'] : []}
        onChange={noop}
        disabled={disabled}
        helperText="Ayuda"
      />
    ),
    inside: () => [screen.getByRole('combobox'), screen.getByRole('button', { name: 'Abrir lista' })],
  },
];

describe.each(FIELDS)('$name', ({ render: field, inside, floated }) => {
  const parts = () => [screen.getByText('Dato'), ...inside()];

  it('habilitado no atenúa nada', () => {
    render(field({ value: true }));
    for (const part of parts()) expect(dimmed(part)).toBe(0);
  });

  it('deshabilitado atenúa una sola vez la etiqueta y el campo, y no la ayuda', () => {
    render(field({ value: true, disabled: true }));
    for (const part of parts()) expect(dimmed(part)).toBe(1);
    expect(dimmed(screen.getByText('Ayuda'))).toBe(0);
  });

  it('dentro de un fieldset deshabilitado se atenúa igual', () => {
    render(<fieldset disabled>{field({ value: true })}</fieldset>);
    for (const part of parts()) expect(dimmed(part)).toBe(1);
    expect(dimmed(screen.getByText('Ayuda'))).toBe(0);
  });

  it('la etiqueta corta el borde sin dejar mancha y no anima todo', () => {
    render(field({ value: true }));
    const label = screen.getByText('Dato');
    expect(label).toHaveClass('bg-linear-to-b', 'from-transparent', 'from-50%', 'to-deva-surface', 'to-50%');
    expect(label).toHaveClass('transition-[top,left,font-size,color,translate]', 'motion-reduce:transition-none');
    expect(label).not.toHaveClass('bg-deva-surface');
    expect(label).not.toHaveClass('transition-all');
  });

  it('con valor la etiqueta sube al borde de afuera', () => {
    render(field({ value: true }));
    expect(screen.getByText('Dato')).toHaveClass(floated);
  });
});

describe('etiqueta sin valor', () => {
  it.each(FIELDS.slice(2))('$name: queda en el medio del campo', ({ render: field }) => {
    render(field({}));
    expect(screen.getByText('Dato')).toHaveClass('top-1/2');
    expect(screen.getByText('Dato')).not.toHaveClass('-top-px');
    expect(screen.getByText('Dato')).not.toHaveClass('top-0');
  });
});

describe('botones dentro del campo', () => {
  it('el ojo de la contraseña no se atenúa dos veces', () => {
    render(<PasswordField label="Clave" disabled />);
    expect(dimmed(screen.getByRole('button'))).toBe(1);
  });

  it('el botón de la lista de un autocompletar tampoco', () => {
    render(<DoctorAutocomplete label="Médico" doctors={[]} value={null} onChange={noop} disabled />);
    expect(dimmed(screen.getByRole('button', { name: 'Abrir lista' }))).toBe(1);
  });

  it('un botón deshabilitado dentro de un campo habilitado no atenúa el campo', () => {
    render(<TextField label="Dato" endAdornment={<button disabled>Buscar</button>} />);
    expect(dimmed(screen.getByRole('textbox'))).toBe(0);
    expect(dimmed(screen.getByText('Dato'))).toBe(0);
  });
});

describe('Badge con contorno', () => {
  it.each(['neutral', 'info', 'success', 'warn', 'danger'] as const)('%s muestra su borde', (tone) => {
    render(
      <Badge tone={tone} variant="outline">
        Estado
      </Badge>,
    );
    expect(screen.getByText('Estado')).not.toHaveClass('border-transparent');
  });

  it.each(['soft', 'solid'] as const)('%s lleva el borde transparente, del mismo tamaño', (variant) => {
    render(<Badge variant={variant}>Estado</Badge>);
    expect(screen.getByText('Estado')).toHaveClass('border', 'border-transparent');
  });
});

describe('SkeletonText', () => {
  const widths = (container: HTMLElement) =>
    Array.from(container.querySelectorAll<HTMLElement>('[data-variant="text"]'), (line) => line.style.width);

  it('la última línea es más corta', () => {
    const { container } = render(<SkeletonText />);
    expect(widths(container)).toEqual(['', '', '60%']);
  });

  it('con una sola línea va entera', () => {
    const { container } = render(<SkeletonText lines={1} />);
    expect(widths(container)).toEqual(['']);
  });
});

describe('fondo de diálogos y paneles', () => {
  it('es el mismo y no desenfoca', () => {
    render(
      <>
        <Dialog open title="Uno" onClose={vi.fn()} />
        <Sheet open title="Dos" onClose={vi.fn()} />
      </>,
    );
    const dialog = screen.getByTestId('dialog-backdrop');
    const sheet = screen.getByTestId('sheet-backdrop');
    for (const backdrop of [dialog, sheet]) {
      expect(backdrop).toHaveClass('fixed', 'inset-0', 'z-[1400]', 'flex', 'bg-black/40');
      expect(backdrop.className).not.toMatch(/blur/);
    }
  });
});

describe('medidas que pasa la app por className', () => {
  it('Spinner: sin tamaño propio va el de siempre; con tamaño, el de la app', () => {
    const { rerender } = render(<Spinner className="text-deva-action" />);
    expect(screen.getByRole('img')).toHaveClass('size-5', 'text-deva-action');
    rerender(<Spinner className="text-deva-action size-10" />);
    expect(screen.getByRole('img')).not.toHaveClass('size-5');
  });

  it('SearchField: el ancho máximo de la app reemplaza al de siempre', () => {
    const { container, rerender } = render(<SearchField label="B" value="" onChange={noop} wrapperClassName="mt-2" />);
    expect(container.firstChild).toHaveClass('w-full', 'max-w-[440px]', 'mt-2');
    rerender(<SearchField label="B" value="" onChange={noop} wrapperClassName="max-w-xs" />);
    expect(container.firstChild).not.toHaveClass('max-w-[440px]');
  });

  it('SearchField: el ancho de la app reemplaza al completo', () => {
    const { container } = render(<SearchField label="B" value="" onChange={noop} wrapperClassName="w-64" />);
    expect(container.firstChild).not.toHaveClass('w-full');
    expect(container.firstChild).toHaveClass('max-w-[440px]');
  });

  it('Select: el ancho de la app reemplaza al completo', () => {
    const { container, rerender } = render(
      <Select label="D" options={OPTIONS} value="" onChange={noop} className="max-w-xs" />,
    );
    expect(container.firstChild).toHaveClass('w-full', 'max-w-xs');
    rerender(<Select label="D" options={OPTIONS} value="" onChange={noop} className="mt-2 w-64" />);
    expect(container.firstChild).not.toHaveClass('w-full');
  });
});

describe('Badge neutro con contorno', () => {
  it('lleva un borde que se ve, el mismo del botón neutro', () => {
    render(<Badge variant="outline">Estado</Badge>);
    expect(screen.getByText('Estado')).toHaveClass('border-deva-ink-soft/50');
    expect(screen.getByText('Estado')).not.toHaveClass('border-deva-line');
  });
});

describe('Checkbox con error', () => {
  const box = () => screen.getByRole('checkbox').nextElementSibling;

  it.each([false, true])('marcada: %s, la casilla lleva borde rojo aunque no haya texto de ayuda', (checked) => {
    render(<Checkbox label="Acepto" checked={checked} onChange={noop} error />);
    expect(screen.getByRole('checkbox')).toHaveAttribute('aria-invalid', 'true');
    expect(box()).toHaveClass('border-deva-danger');
    expect(box()).toHaveClass(checked ? 'bg-deva-action' : 'bg-deva-surface');
  });

  it.each([
    [false, 'border-deva-ink-soft/60'],
    [true, 'border-deva-action'],
  ])('sin error (marcada: %s) el borde es el de siempre', (checked, border) => {
    render(<Checkbox label="Acepto" checked={checked} onChange={noop} />);
    expect(screen.getByRole('checkbox')).not.toHaveAttribute('aria-invalid');
    expect(box()).toHaveClass(border);
    expect(box()).not.toHaveClass('border-deva-danger');
  });
});

describe('etiqueta de Select', () => {
  const field = (error = false) => <Select label="Dato" options={OPTIONS} value="a" onChange={noop} error={error} />;
  const label = () => screen.getByText('Dato');

  it('en reposo es gris', () => {
    render(field());
    expect(label()).toHaveClass('text-deva-ink-soft');
  });

  it('con foco es azul', () => {
    render(field());
    fireEvent.focus(screen.getByRole('combobox'));
    expect(label()).toHaveClass('text-deva-action');
  });

  it('abierta es azul', () => {
    render(field());
    fireEvent.keyDown(screen.getByRole('combobox'), { key: 'Enter' });
    expect(label()).toHaveClass('text-deva-action');
  });

  it('con error queda gris, como en los otros campos, también con foco', () => {
    render(field(true));
    expect(label()).toHaveClass('text-deva-ink-soft');
    fireEvent.focus(screen.getByRole('combobox'));
    expect(label()).toHaveClass('text-deva-ink-soft');
    expect(label()).not.toHaveClass('text-deva-action');
  });
});

describe('manija del área de texto', () => {
  it('con autoGrow no se puede agrandar a mano', () => {
    render(<Textarea label="Dato" value="" onChange={noop} autoGrow />);
    expect(screen.getByRole('textbox')).toHaveClass('resize-none');
    expect(screen.getByRole('textbox')).not.toHaveClass('resize-y');
  });

  it('sin autoGrow sí', () => {
    render(<Textarea label="Dato" value="" onChange={noop} />);
    expect(screen.getByRole('textbox')).toHaveClass('resize-y');
    expect(screen.getByRole('textbox')).not.toHaveClass('resize-none');
  });
});

describe('año del calendario', () => {
  it('el elegido no cambia de fondo al pasar el mouse; los demás sí', () => {
    render(<DatePicker label="Fecha" value="2026-11-09" onChange={noop} />);
    fireEvent.click(screen.getByRole('button', { name: 'Elegir fecha' }));
    fireEvent.click(screen.getByRole('button', { name: /Noviembre 2026/ }));
    const list = within(screen.getByRole('listbox', { name: 'Año' }));
    const chosen = list.getByRole('option', { name: '2026' });
    expect(chosen).toHaveClass('bg-deva-action', 'text-deva-on-action');
    expect(chosen).not.toHaveClass('hover:bg-deva-surface-2');
    expect(list.getByRole('option', { name: '2025' })).toHaveClass('hover:bg-deva-surface-2');
    expect(list.getByRole('option', { name: '2025' })).not.toHaveClass('bg-deva-action');
  });
});

describe('ancho de la selección múltiple', () => {
  const field = (className: string) => (
    <InsuranceMultiAutocomplete label="Dato" insurances={INSURANCES} value={[]} onChange={noop} className={className} />
  );

  it('sin ancho propio ocupa todo', () => {
    const { container } = render(field('mt-2'));
    expect(container.firstChild).toHaveClass('group', 'w-full', 'mt-2');
  });

  it('con el ancho de la app, usa ése', () => {
    const { container } = render(field('w-64'));
    expect(container.firstChild).toHaveClass('group', 'w-64');
    expect(container.firstChild).not.toHaveClass('w-full');
  });
});
