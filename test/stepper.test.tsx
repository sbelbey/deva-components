/** Los pasos de Nueva orden y de BIOSIES: sólo muestran dónde se está. */
import '@testing-library/jest-dom/vitest';
import { afterEach, describe, expect, it } from 'vitest';
import { cleanup, render, screen, within } from '@testing-library/react';
import { Stepper } from '../src/ui';
import type { StepperStep } from '../src/ui';

afterEach(cleanup);

const steps: StepperStep[] = [
  { id: 'a', label: 'Datos del paciente' },
  { id: 'b', label: 'Datos de la orden', description: 'Médico y estudios' },
  { id: 'c', label: 'Autorizar' },
  { id: 'd', label: 'Resumen' },
];

const label = 'Pasos de la orden';
const list = () => screen.getByRole('list', { name: label });
const items = () => within(list()).getAllByRole('listitem');
const states = () => items().map((item) => item.getAttribute('data-state'));
const circle = (index: number) => items()[index].querySelector('[data-circle]')!;
const spoken = (node: Element) => {
  const copy = node.cloneNode(true) as Element;
  copy.querySelectorAll('[aria-hidden="true"]').forEach((hidden) => hidden.remove());
  return copy.textContent;
};

describe('Stepper', () => {
  it('es una lista ordenada con nombre, sin nada que apretar', () => {
    render(<Stepper label={label} steps={steps} active={1} />);
    expect(list().tagName).toBe('OL');
    expect(items()).toHaveLength(4);
    expect(screen.queryByRole('button')).toBeNull();
    expect(list().querySelector('[tabindex]')).toBeNull();
  });

  it('marca el actual, y los anteriores como completados con tilde', () => {
    render(<Stepper label={label} steps={steps} active={2} />);
    expect(states()).toEqual(['done', 'done', 'current', 'pending']);
    expect(items().map((item) => item.getAttribute('aria-current'))).toEqual([null, null, 'step', null]);
    expect(spoken(items()[0])).toBe('Datos del paciente (completado)');
    expect(spoken(items()[1])).toBe('Datos de la orden (completado)Médico y estudios');
    expect(spoken(items()[2])).toBe('Autorizar');
    expect(circle(0).querySelector('svg')).not.toBeNull();
    expect(circle(2)).toHaveTextContent('3');
    expect(circle(3)).toHaveTextContent('4');
    expect(circle(0)).toHaveAttribute('aria-hidden', 'true');
    const bold = items().map((item) => item.querySelector('[data-circle] + span')!.classList.contains('font-bold'));
    expect(bold).toEqual([false, false, true, false]);
  });

  it('la línea entre pasos se pinta al completar', () => {
    render(<Stepper label={label} steps={steps} active={2} />);
    const line = (index: number) => items()[index].querySelector('[data-line]');
    expect(line(0)).toBeNull();
    expect(line(1)).toHaveClass('bg-deva-action');
    expect(line(2)).toHaveClass('bg-deva-action');
    expect(line(3)).toHaveClass('bg-deva-line');
    expect(line(3)).not.toHaveClass('bg-deva-action');
  });

  it('un paso con error se ve en rojo con signo de exclamación, y sigue siendo el actual si lo es', () => {
    const broken = steps.map((step, index) => (index < 2 ? { ...step, error: true } : step));
    render(<Stepper label={label} steps={broken} active={1} />);
    expect(states()).toEqual(['error', 'error', 'pending', 'pending']);
    expect(circle(0)).toHaveTextContent('!');
    expect(circle(0)).toHaveClass('bg-deva-danger');
    expect(spoken(items()[0])).toBe('Datos del paciente (con error)');
    expect(items()[1]).toHaveAttribute('aria-current', 'step');
    expect(items()[0]).not.toHaveAttribute('aria-current');
  });

  it('con ícono, reemplaza al número y sigue al completar, con el color de completado', () => {
    const withIcons = steps.map((step) => ({ ...step, icon: <svg data-testid={`icon-${step.id}`} /> }));
    render(<Stepper label={label} steps={withIcons} active={1} />);
    expect(circle(0)).toContainElement(screen.getByTestId('icon-a'));
    expect(circle(2)).not.toHaveTextContent('3');
    expect(circle(0)).toHaveClass('bg-deva-action');
    expect(circle(1)).not.toHaveClass('bg-deva-action');
    expect(circle(1)).toHaveClass('border-deva-action');
  });

  it('`active` igual a la cantidad: todos hechos', () => {
    render(<Stepper label={label} steps={steps} active={4} />);
    expect(states()).toEqual(['done', 'done', 'done', 'done']);
    expect(list().querySelector('[aria-current]')).toBeNull();
    expect(screen.getByTestId('stepper-compact')).toHaveTextContent('Paso 4 de 4 · Resumen');
  });

  it('en angosto queda «Paso 2 de 4» con una barra, sólo a la vista', () => {
    const { container } = render(<Stepper label={label} steps={steps} active={1} className="mt-2" />);
    const compact = screen.getByTestId('stepper-compact');
    expect(compact).toHaveTextContent('Paso 2 de 4 · Datos de la orden');
    expect(compact).toHaveAttribute('aria-hidden', 'true');
    expect(compact).toHaveClass('@min-[480px]:hidden');
    expect(compact.querySelector('[role="progressbar"]')).toHaveAttribute('aria-valuenow', '2');
    expect(compact.querySelector('[role="progressbar"]')).toHaveAttribute('aria-valuemax', '4');
    expect(list()).toHaveClass('@max-[480px]:sr-only');
    expect(container.firstElementChild).toHaveClass('@container', 'mt-2');
  });

  it('en angosto el error del paso actual se avisa con ícono y color', () => {
    const broken = steps.map((step, index) => (index === 1 ? { ...step, error: true } : step));
    const { rerender } = render(<Stepper label={label} steps={broken} active={1} />);
    const compact = () => screen.getByTestId('stepper-compact');
    expect(compact().querySelector('p')).toHaveClass('text-deva-danger');
    expect(compact().querySelector('p svg')).not.toBeNull();
    rerender(<Stepper label={label} steps={broken} active={2} />);
    expect(compact().querySelector('p')).not.toHaveClass('text-deva-danger');
    expect(compact().querySelector('p svg')).toBeNull();
  });
});
