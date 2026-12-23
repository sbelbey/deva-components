/** Lo plegable de DEVA: «Sin informar», «Decididos recientes» y la configuración avanzada de MANLAB. */
import '@testing-library/jest-dom/vitest';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import { Accordion, AccordionGroup } from '../src/ui';

afterEach(cleanup);

const header = (name = 'Sin informar') => screen.getByRole('button', { name });
const panel = () => document.getElementById(header().getAttribute('aria-controls')!)!;

describe('Accordion', () => {
  it('arranca cerrado, sin el contenido', () => {
    render(<Accordion title="Sin informar">Adentro</Accordion>);
    expect(header()).toHaveAttribute('aria-expanded', 'false');
    expect(header()).toHaveAttribute('type', 'button');
    expect(panel()).toHaveAttribute('hidden');
    expect(screen.queryByText('Adentro')).toBeNull();
    expect(screen.queryByRole('region')).toBeNull();
    expect(screen.queryByRole('heading')).toBeNull();
  });

  it('el botón abre y cierra; el contenido es una región con el nombre del título', () => {
    render(
      <Accordion title="Sin informar" description="desde el 2/12">
        Adentro
      </Accordion>,
    );
    expect(header()).toHaveAccessibleDescription('desde el 2/12');
    fireEvent.click(header(), { detail: 1 });
    expect(header()).toHaveAttribute('aria-expanded', 'true');
    expect(screen.getByRole('region', { name: 'Sin informar' })).toHaveTextContent('Adentro');
    fireEvent.click(header(), { detail: 1 });
    expect(header()).toHaveAttribute('aria-expanded', 'false');
    expect(screen.queryByText('Adentro')).toBeNull();
  });

  it('`defaultOpen` arranca abierto', () => {
    render(
      <Accordion title="Sin informar" defaultOpen>
        Adentro
      </Accordion>,
    );
    expect(header()).toHaveAttribute('aria-expanded', 'true');
    expect(header()).not.toHaveAttribute('aria-describedby');
  });

  it('controlado: avisa y no cambia solo', () => {
    const onOpenChange = vi.fn();
    const view = (open: boolean) => (
      <Accordion title="Sin informar" open={open} onOpenChange={onOpenChange}>
        Adentro
      </Accordion>
    );
    const { rerender } = render(view(false));
    fireEvent.click(header());
    expect(onOpenChange).toHaveBeenCalledWith(true);
    expect(header()).toHaveAttribute('aria-expanded', 'false');
    rerender(view(true));
    fireEvent.click(header());
    expect(onOpenChange).toHaveBeenLastCalledWith(false);
    expect(header()).toHaveAttribute('aria-expanded', 'true');
  });

  it('sin controlar también avisa', () => {
    const onOpenChange = vi.fn();
    render(
      <Accordion title="Sin informar" onOpenChange={onOpenChange}>
        x
      </Accordion>,
    );
    fireEvent.click(header());
    expect(onOpenChange).toHaveBeenCalledWith(true);
  });

  it('`keepMounted` deja el contenido montado pero oculto', () => {
    render(
      <Accordion title="Sin informar" keepMounted>
        <input aria-label="Puerto" />
      </Accordion>,
    );
    expect(screen.getByLabelText('Puerto')).toBeInTheDocument();
    expect(screen.getByLabelText('Puerto')).not.toBeVisible();
    expect(screen.queryByRole('textbox')).toBeNull();
    fireEvent.change(screen.getByLabelText('Puerto'), { target: { value: '21' } });
    fireEvent.click(header());
    expect(screen.getByRole('textbox')).toHaveValue('21');
    fireEvent.click(header());
    expect(screen.getByLabelText('Puerto')).toHaveValue('21');
  });

  it('`headingLevel` pone el botón dentro de un encabezado', () => {
    render(
      <Accordion title="Sin informar" headingLevel={3}>
        x
      </Accordion>,
    );
    expect(screen.getByRole('heading', { level: 3 })).toContainElement(header());
  });

  it('apagado no se abre', () => {
    render(
      <Accordion title="Sin informar" disabled>
        x
      </Accordion>,
    );
    expect(header()).toBeDisabled();
    fireEvent.click(header());
    expect(header()).toHaveAttribute('aria-expanded', 'false');
  });

  it('aparece con opacidad sólo si se abrió con el mouse, y nunca anima el alto', () => {
    render(
      <Accordion title="Sin informar" defaultOpen>
        Adentro
      </Accordion>,
    );
    const content = () => screen.getByText('Adentro');
    expect(content()).not.toHaveClass('starting:opacity-0');
    fireEvent.click(header(), { detail: 1 });
    fireEvent.click(header(), { detail: 1 });
    expect(content()).toHaveClass('starting:opacity-0', 'transition-opacity', 'duration-150');
    fireEvent.click(header(), { detail: 0 });
    fireEvent.click(header(), { detail: 0 });
    expect(content()).not.toHaveClass('starting:opacity-0');
  });

  it('la flecha es decorativa y gira', () => {
    render(<Accordion title="Sin informar">x</Accordion>);
    const arrow = () => header().querySelector('[data-arrow]')!;
    expect(arrow()).toHaveAttribute('aria-hidden', 'true');
    expect(arrow()).not.toHaveClass('rotate-180');
    fireEvent.click(header());
    expect(arrow()).toHaveClass('rotate-180');
  });

  it('`card` es un recuadro y `plain` sólo un botón de texto', () => {
    const { container, rerender } = render(<Accordion title="Sin informar">x</Accordion>);
    const root = () => container.firstElementChild!;
    expect(root()).toHaveClass('border', 'bg-deva-surface');
    rerender(
      <Accordion title="Sin informar" variant="plain" className="mt-2">
        x
      </Accordion>,
    );
    expect(root()).not.toHaveClass('border');
    expect(root()).not.toHaveClass('bg-deva-surface');
    expect(root()).toHaveClass('mt-2');
    expect(header()).toHaveClass('text-deva-action');
  });
});

describe('AccordionGroup', () => {
  it('los pega en un recuadro con líneas, y cada uno se abre por su cuenta', () => {
    render(
      <AccordionGroup className="mt-4" data-testid="g">
        <Accordion title="Sin informar">Uno</Accordion>
        <Accordion title="Decididos">Dos</Accordion>
      </AccordionGroup>,
    );
    const group = screen.getByTestId('g');
    expect(group).toHaveClass('border', 'divide-y', 'mt-4');
    expect(header().closest('[data-testid="g"] > *')).not.toHaveClass('border');
    fireEvent.click(header());
    fireEvent.click(header('Decididos'));
    expect(screen.getByText('Uno')).toBeInTheDocument();
    expect(screen.getByText('Dos')).toBeInTheDocument();
    expect(header()).toHaveAttribute('aria-expanded', 'true');
  });
});
