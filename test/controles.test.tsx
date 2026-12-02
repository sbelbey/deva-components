/**
 * Contrato de los controles de formulario de la familia DEVA: Switch y Checkbox de MUI (DEVA, 48 usos), Radix
 * de Nexus y los nativos del portal; TextField multilínea de MUI (minRows/maxRows). Escrito contra lo que
 * esos garantizan.
 */
import '@testing-library/jest-dom/vitest';
import { useState } from 'react';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import { Checkbox, Switch, Textarea } from '../src/ui';

afterEach(cleanup);

describe('Switch', () => {
  it('es un interruptor con nombre, apagado por defecto', () => {
    render(<Switch label="Avisos" checked={false} onChange={vi.fn()} />);
    const control = screen.getByRole('switch', { name: 'Avisos' });
    expect(control).not.toBeChecked();
  });

  it('un clic, en el interruptor o en su texto, avisa el valor nuevo', () => {
    const onChange = vi.fn();
    render(<Switch label="Avisos" checked={false} onChange={onChange} />);
    fireEvent.click(screen.getByRole('switch'));
    expect(onChange).toHaveBeenLastCalledWith(true);
    fireEvent.click(screen.getByText('Avisos'));
    expect(onChange).toHaveBeenCalledTimes(2);
  });

  it('es controlado: no cambia solo, muestra lo que le pasan', () => {
    const { rerender } = render(<Switch label="Avisos" checked={false} onChange={vi.fn()} />);
    fireEvent.click(screen.getByRole('switch'));
    expect(screen.getByRole('switch')).not.toBeChecked();
    rerender(<Switch label="Avisos" checked onChange={vi.fn()} />);
    expect(screen.getByRole('switch')).toBeChecked();
  });

  it('prendido avisa false al tocarlo', () => {
    const onChange = vi.fn();
    render(<Switch label="Avisos" checked onChange={onChange} />);
    fireEvent.click(screen.getByRole('switch'));
    expect(onChange).toHaveBeenCalledWith(false);
  });

  it('deshabilitado no avisa y queda marcado como tal', () => {
    const onChange = vi.fn();
    render(<Switch label="Avisos" checked={false} onChange={onChange} disabled />);
    expect(screen.getByRole('switch')).toBeDisabled();
    fireEvent.click(screen.getByRole('switch'));
    expect(onChange).not.toHaveBeenCalled();
  });

  it('la descripción acompaña al interruptor para lectores de pantalla', () => {
    render(<Switch label="Avisos" description="Te avisamos de los resultados" checked={false} onChange={vi.fn()} />);
    expect(screen.getByRole('switch')).toHaveAccessibleDescription('Te avisamos de los resultados');
  });

  it('con name se manda en el formulario', () => {
    const { container } = render(<Switch label="Avisos" name="avisos" checked onChange={vi.fn()} />);
    expect((container.querySelector('input[name="avisos"]') as HTMLInputElement).checked).toBe(true);
  });

  it('sin texto visible se puede nombrar con ariaLabel', () => {
    render(<Switch ariaLabel="Modo oscuro" checked={false} onChange={vi.fn()} />);
    expect(screen.getByRole('switch', { name: 'Modo oscuro' })).toBeInTheDocument();
  });

  it('el estado prendido se ve distinto (color de acción) y el apagado no', () => {
    const { container, rerender } = render(<Switch label="A" checked={false} onChange={vi.fn()} />);
    const track = () => container.querySelector('[data-switch-track]') as HTMLElement;
    expect(track().className).not.toContain('bg-deva-action');
    rerender(<Switch label="A" checked onChange={vi.fn()} />);
    expect(track().className).toContain('bg-deva-action');
  });
});

describe('Checkbox', () => {
  it('es una casilla con nombre y un clic avisa el valor nuevo', () => {
    const onChange = vi.fn();
    render(<Checkbox label="Internado" checked={false} onChange={onChange} />);
    fireEvent.click(screen.getByRole('checkbox', { name: 'Internado' }));
    expect(onChange).toHaveBeenCalledWith(true);
    fireEvent.click(screen.getByText('Internado'));
    expect(onChange).toHaveBeenCalledTimes(2);
  });

  it('es controlada', () => {
    const { rerender } = render(<Checkbox label="A" checked={false} onChange={vi.fn()} />);
    fireEvent.click(screen.getByRole('checkbox'));
    expect(screen.getByRole('checkbox')).not.toBeChecked();
    rerender(<Checkbox label="A" checked onChange={vi.fn()} />);
    expect(screen.getByRole('checkbox')).toBeChecked();
  });

  it('sin texto visible se puede nombrar con ariaLabel', () => {
    render(<Checkbox ariaLabel="Elegir fila 3" checked={false} onChange={vi.fn()} />);
    expect(screen.getByRole('checkbox', { name: 'Elegir fila 3' })).toBeInTheDocument();
  });

  it('indeterminada (algunos elementos marcados): se anuncia como mixta y al tocarla se marca todo', () => {
    const onChange = vi.fn();
    render(<Checkbox label="Todos" checked={false} indeterminate onChange={onChange} />);
    const box = screen.getByRole('checkbox') as HTMLInputElement;
    expect(box.indeterminate).toBe(true);
    expect(box).toBePartiallyChecked();
    fireEvent.click(box);
    expect(onChange).toHaveBeenCalledWith(true);
  });

  it('deshabilitada no avisa', () => {
    const onChange = vi.fn();
    render(<Checkbox label="A" checked={false} onChange={onChange} disabled />);
    fireEvent.click(screen.getByRole('checkbox'));
    expect(onChange).not.toHaveBeenCalled();
  });

  it('con error queda inválida y vinculada a su texto', () => {
    render(<Checkbox label="Acepto" checked={false} onChange={vi.fn()} error helperText="Tenés que aceptar" />);
    expect(screen.getByRole('checkbox')).toHaveAttribute('aria-invalid', 'true');
    expect(screen.getByRole('checkbox')).toHaveAccessibleDescription('Tenés que aceptar');
  });

  it('en un formulario real se puede marcar varias veces con estado propio', () => {
    function Form() {
      const [on, setOn] = useState(false);
      return <Checkbox label="A" checked={on} onChange={setOn} />;
    }
    render(<Form />);
    fireEvent.click(screen.getByRole('checkbox'));
    expect(screen.getByRole('checkbox')).toBeChecked();
    fireEvent.click(screen.getByRole('checkbox'));
    expect(screen.getByRole('checkbox')).not.toBeChecked();
  });
});

describe('Textarea', () => {
  it('asocia la etiqueta con el campo y avisa el texto escrito', () => {
    const onChange = vi.fn();
    render(<Textarea label="Observaciones" value="" onChange={onChange} />);
    fireEvent.change(screen.getByLabelText('Observaciones'), { target: { value: 'hola' } });
    expect(onChange).toHaveBeenCalledWith('hola');
  });

  it('es controlado y muestra el valor', () => {
    render(<Textarea label="Obs" value="texto" onChange={vi.fn()} />);
    expect(screen.getByLabelText('Obs')).toHaveValue('texto');
  });

  it('arranca con tres renglones y se puede cambiar', () => {
    const { rerender } = render(<Textarea label="Obs" value="" onChange={vi.fn()} />);
    expect(screen.getByLabelText('Obs')).toHaveAttribute('rows', '3');
    rerender(<Textarea label="Obs" value="" onChange={vi.fn()} rows={6} />);
    expect(screen.getByLabelText('Obs')).toHaveAttribute('rows', '6');
  });

  it('con maxLength muestra el contador y no deja pasarse', () => {
    render(<Textarea label="Obs" value="hola" onChange={vi.fn()} maxLength={10} showCount />);
    expect(screen.getByLabelText('Obs')).toHaveAttribute('maxlength', '10');
    expect(screen.getByText('4 / 10')).toBeInTheDocument();
  });

  it('el contador avisa cuando se llega al límite', () => {
    render(<Textarea label="Obs" value="0123456789" onChange={vi.fn()} maxLength={10} showCount />);
    expect(screen.getByText('10 / 10').className).toContain('text-deva-warn');
  });

  it('con error queda inválido y vinculado a su texto', () => {
    render(<Textarea label="Obs" value="" onChange={vi.fn()} error helperText="Es obligatorio" />);
    expect(screen.getByLabelText('Obs')).toHaveAttribute('aria-invalid', 'true');
    expect(screen.getByLabelText('Obs')).toHaveAccessibleDescription('Es obligatorio');
  });

  it('deshabilitado no deja escribir', () => {
    render(<Textarea label="Obs" value="x" onChange={vi.fn()} disabled />);
    expect(screen.getByLabelText('Obs')).toBeDisabled();
  });

  it('autoGrow crece con el contenido hasta maxRows y después scrollea', () => {
    render(<Textarea label="Obs" value="a" onChange={vi.fn()} autoGrow rows={2} maxRows={4} />);
    const area = screen.getByLabelText('Obs') as HTMLTextAreaElement;
    Object.defineProperty(area, 'scrollHeight', { configurable: true, value: 400 });
    fireEvent.change(area, { target: { value: 'a\nb\nc\nd\ne\nf' } });
    // 4 renglones de 24 px más el padding: no pasa de ahí aunque el contenido sea más alto.
    expect(parseInt(area.style.height, 10)).toBeLessThan(400);
    expect(area.style.overflowY).toBe('auto');
  });
});
