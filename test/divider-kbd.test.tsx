import '@testing-library/jest-dom/vitest';
import { cleanup, render, screen } from '@testing-library/react';
import { createRef } from 'react';
import { afterEach, describe, expect, it } from 'vitest';
import { Divider, Kbd } from '../src/ui';

afterEach(cleanup);

describe('Divider', () => {
  it('sin nada es un <hr>, con rol separador', () => {
    render(<Divider />);
    expect(screen.getByRole('separator').tagName).toBe('HR');
  });

  it('vertical: separador con orientación, de 1 px y estirado con la fila', () => {
    render(<Divider orientation="vertical" />);
    const line = screen.getByRole('separator');
    expect(line).toHaveAttribute('aria-orientation', 'vertical');
    expect(line).toHaveClass('w-px', 'self-stretch', 'bg-deva-line');
  });

  it('con texto no es un separador: el texto se lee y las dos líneas son decorativas', () => {
    const { container } = render(<Divider>o bien</Divider>);
    expect(screen.queryByRole('separator')).toBeNull();
    expect(screen.queryByRole('heading')).toBeNull();
    expect(screen.getByText('o bien').closest('[aria-hidden]')).toBeNull();
    const lines = container.querySelectorAll('[aria-hidden="true"]');
    expect(lines).toHaveLength(2);
    expect(lines[0]).toHaveClass('bg-deva-line');
  });

  it.each([1, 2, 3, 4, 5, 6] as const)('con headingLevel %i el texto es un encabezado de ese nivel', (level) => {
    render(<Divider headingLevel={level}>Datos del paciente</Divider>);
    const heading = screen.getByRole('heading', { level, name: 'Datos del paciente' });
    expect(heading).toHaveClass('text-xl', 'font-bold', 'text-center');
  });

  it('alineado al principio deja una sola línea, a la derecha del texto', () => {
    const { container } = render(<Divider align="start">Muestras</Divider>);
    const root = container.firstElementChild!;
    expect(container.querySelectorAll('[aria-hidden="true"]')).toHaveLength(1);
    expect(root.firstElementChild).toHaveTextContent('Muestras');
    expect(root.lastElementChild).toHaveAttribute('aria-hidden', 'true');
  });

  it('suma className y pasa los atributos en las tres formas', () => {
    const { rerender } = render(<Divider className="my-2" data-testid="d" />);
    expect(screen.getByTestId('d')).toHaveClass('my-2', 'w-full');
    rerender(<Divider className="w-40" data-testid="d" />);
    expect(screen.getByTestId('d')).toHaveClass('w-40');
    expect(screen.getByTestId('d')).not.toHaveClass('w-full');
    rerender(<Divider orientation="vertical" className="mx-2" data-testid="d" />);
    expect(screen.getByTestId('d')).toHaveClass('mx-2');
    rerender(
      <Divider className="my-4" data-testid="d">
        texto
      </Divider>,
    );
    expect(screen.getByTestId('d')).toHaveClass('my-4');
  });
});

describe('Kbd', () => {
  it('una tecla es un <kbd> con lo que se le pase', () => {
    render(<Kbd className="ml-1">F12</Kbd>);
    const key = screen.getByText('F12');
    expect(key.tagName).toBe('KBD');
    expect(key).toHaveClass('ml-1', 'border', 'border-current');
    expect(key.querySelector('kbd')).toBeNull();
  });

  it('una combinación anida un <kbd> por tecla, con un «+» decorativo entre ellas', () => {
    const { container } = render(<Kbd keys={['Ctrl', 'Mayús', 'K']} data-testid="combo" />);
    const combo = screen.getByTestId('combo');
    expect(combo.tagName).toBe('KBD');
    expect(Array.from(combo.querySelectorAll('kbd')).map((k) => k.textContent)).toEqual(['Ctrl', 'Mayús', 'K']);
    expect(combo.textContent).toBe('Ctrl+Mayús+K');
    const plus = container.querySelectorAll('[aria-hidden="true"]');
    expect(plus).toHaveLength(2);
    expect(plus[0].textContent).toBe('+');
  });

  it('pasa la referencia', () => {
    const ref = createRef<HTMLElement>();
    render(<Kbd ref={ref}>F10</Kbd>);
    expect(ref.current?.tagName).toBe('KBD');
  });
});
