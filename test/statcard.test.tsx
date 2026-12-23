/** Tarjetas de número de Estadísticas y de la Caja, la variación contra otro período y la grilla que las acomoda. */
import '@testing-library/jest-dom/vitest';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import { StatCard, StatGrid, Variation } from '../src/ui';

afterEach(cleanup);

/** Lo que oye un lector de pantalla: el texto sin lo marcado como decorativo. */
const spoken = (node: Element) => {
  const copy = node.cloneNode(true) as Element;
  copy.querySelectorAll('[aria-hidden="true"]').forEach((hidden) => hidden.remove());
  return copy.textContent!.replace(/\s+/g, ' ').trim();
};
const seen = (node: Element) => {
  const copy = node.cloneNode(true) as Element;
  copy.querySelectorAll('.sr-only').forEach((hidden) => hidden.remove());
  return copy.textContent!.replace(/\s+/g, ' ').trim();
};
const variation = (props: Parameters<typeof Variation>[0]) => {
  const { container, unmount } = render(<Variation {...props} />);
  const node = container.firstElementChild!;
  const result = { seen: seen(node), spoken: spoken(node), tone: node.getAttribute('data-tone'), node };
  unmount();
  return result;
};

describe('Variation', () => {
  it.each([
    [12.5, {}, '▲ 12,5 %', 'subió 12,5 %', 'ok'],
    [-3, {}, '▼ 3 %', 'bajó 3 %', 'danger'],
    [12.5, { invert: true }, '▲ 12,5 %', 'subió 12,5 %', 'danger'],
    [-3, { invert: true }, '▼ 3 %', 'bajó 3 %', 'ok'],
    [-3, { unit: 'pts' as const }, '▼ 3 pts', 'bajó 3 puntos', 'danger'],
    [1, { unit: 'pts' as const }, '▲ 1 pts', 'subió 1 punto', 'ok'],
    [0, {}, '0 %', 'sin cambios', 'neutral'],
    [0, { invert: true }, '0 %', 'sin cambios', 'neutral'],
    [0.04, {}, '0 %', 'sin cambios', 'neutral'],
    [-0.04, {}, '0 %', 'sin cambios', 'neutral'],
    [1234.56, {}, '▲ 1.234,6 %', 'subió 1.234,6 %', 'ok'],
    [2.345, { decimals: 2 }, '▲ 2,35 %', 'subió 2,35 %', 'ok'],
    [2.5, { decimals: 0 }, '▲ 3 %', 'subió 3 %', 'ok'],
    [null, {}, '—', 'sin datos para comparar', 'neutral'],
    [undefined, {}, '—', 'sin datos para comparar', 'neutral'],
    [Number.NaN, {}, '—', 'sin datos para comparar', 'neutral'],
  ])('%s %j', (value, props, visible, heard, tone) => {
    const result = variation({ value, ...props });
    expect(result.seen).toBe(visible);
    expect(result.spoken).toBe(heard);
    expect(result.tone).toBe(tone);
  });

  it('el color va con el tono', () => {
    expect(variation({ value: 5 }).node.firstElementChild).toHaveClass('text-deva-ok');
    expect(variation({ value: -5 }).node.firstElementChild).toHaveClass('text-deva-danger');
    expect(variation({ value: 0 }).node.firstElementChild).toHaveClass('text-deva-ink-soft');
  });

  it('el texto de al lado se ve y se lee', () => {
    const result = variation({ value: 12.5, label: 'vs. mes anterior' });
    expect(result.seen).toBe('▲ 12,5 % vs. mes anterior');
    expect(result.spoken).toBe('subió 12,5 % vs. mes anterior');
  });
});

describe('StatCard', () => {
  it('es un grupo con nombre y se lee como una frase', () => {
    render(<StatCard title="Órdenes" value="1.240" variations={[{ value: 12.5, label: 'vs. mes anterior' }]} />);
    const group = screen.getByRole('group', { name: 'Órdenes' });
    expect(spoken(group)).toBe('Órdenes: 1.240, subió 12,5 % vs. mes anterior');
  });

  it('muestra aclaración, variaciones, hijos y nota al pie, en ese orden', () => {
    render(
      <StatCard
        title="Anuladas"
        value={8}
        hint="al 21/12"
        footnote="Sobre órdenes cargadas"
        variations={[
          { value: 2, label: 'vs. mes anterior', invert: true },
          { value: null, label: 'vs. hace un año' },
        ]}
      >
        <span>Extra</span>
      </StatCard>,
    );
    expect(spoken(screen.getByRole('group'))).toBe(
      'Anuladas: 8al 21/12, subió 2 % vs. mes anterior, sin datos para comparar vs. hace un añoExtraSobre órdenes cargadas',
    );
  });

  it.each([null, undefined])('sin valor (%s) muestra una raya y se lee «sin datos»', (value) => {
    render(<StatCard title="Total" value={value} />);
    const group = screen.getByRole('group');
    expect(seen(group)).toContain('—');
    expect(spoken(group)).toBe('Total: sin datos');
  });

  it('el cero es un valor', () => {
    render(<StatCard title="Total" value={0} />);
    expect(spoken(screen.getByRole('group'))).toBe('Total: 0');
  });

  it('el número mide 28 o 20 px y no lleva cifras de columna', () => {
    const { rerender } = render(<StatCard title="Total" value="$ 10" />);
    expect(screen.getByText('$ 10')).toHaveClass('text-[28px]');
    expect(screen.getByText('$ 10')).not.toHaveClass('tabular-nums');
    expect(screen.getByRole('group')).toHaveClass('p-5');
    rerender(<StatCard title="Total" value="$ 10" size="sm" />);
    expect(screen.getByText('$ 10')).toHaveClass('text-xl');
    expect(screen.getByRole('group')).toHaveClass('p-3');
  });

  it('el ícono es decorativo y va en un cuadradito del color del tono', () => {
    const tones = {
      action: 'text-deva-action',
      ok: 'text-deva-ok',
      warn: 'text-deva-warn',
      danger: 'text-deva-danger',
      neutral: 'text-deva-ink-soft',
    } as const;
    for (const [tone, ink] of Object.entries(tones)) {
      const { unmount } = render(
        <StatCard title="T" value={1} icon={<svg data-testid="i" />} tone={tone as keyof typeof tones} />,
      );
      const box = screen.getByTestId('i').parentElement!;
      expect(box).toHaveAttribute('aria-hidden', 'true');
      expect(box).toHaveClass(ink);
      unmount();
    }
    render(<StatCard title="T" value={1} icon={<svg data-testid="i" />} />);
    expect(screen.getByTestId('i').parentElement).toHaveClass('text-deva-action');
  });

  it('destacada lleva el borde de acción', () => {
    const { rerender } = render(<StatCard title="T" value={1} highlighted />);
    expect(screen.getByRole('group')).toHaveClass('border-deva-action');
    rerender(<StatCard title="T" value={1} />);
    expect(screen.getByRole('group')).not.toHaveClass('border-deva-action');
  });

  it('cargando: huesos del mismo alto, aria-busy y sin número', () => {
    const { rerender } = render(
      <StatCard title="Total" value="99" hint="ayer" variations={[{ value: 1 }, { value: 2 }]} loading />,
    );
    const group = screen.getByRole('group', { name: 'Total' });
    expect(group).toHaveAttribute('aria-busy', 'true');
    expect(spoken(group)).toBe('Total: Cargando');
    const bones = () => Array.from(group.querySelectorAll<HTMLElement>('[data-variant="rect"]'));
    expect(bones().map((bone) => bone.style.height)).toEqual(['35px', '20px', '20px', '20px']);
    rerender(<StatCard title="Total" value="99" size="sm" loading />);
    expect(bones().map((bone) => bone.style.height)).toEqual(['25px']);
    rerender(<StatCard title="Total" value="99" />);
    expect(group).not.toHaveAttribute('aria-busy');
  });

  it('con error muestra el texto, con ícono, en lugar del número y las variaciones', () => {
    render(<StatCard title="Total" value="99" variations={[{ value: 1 }]} error="No se pudo calcular" />);
    const group = screen.getByRole('group', { name: 'Total' });
    expect(spoken(group)).toBe('Total: No se pudo calcular');
    expect(screen.queryByText('99')).toBeNull();
    const text = screen.getByText('No se pudo calcular').closest('.text-deva-danger')!;
    expect(text.querySelector('svg')).not.toBeNull();
  });

  it('con onClick toda la tarjeta es un botón con la frase como nombre', () => {
    const onClick = vi.fn();
    render(<StatCard title="Órdenes" value="5" variations={[{ value: -1 }]} onClick={onClick} />);
    const button = screen.getByRole('button', { name: /Órdenes\s*:\s*5\s*,\s*bajó 1 %/ });
    fireEvent.click(button);
    fireEvent.keyDown(button, { key: 'Enter' });
    expect(onClick).toHaveBeenCalledTimes(2);
    expect(screen.queryByRole('group')).toBeNull();
  });

  it('pasa className y atributos', () => {
    render(<StatCard title="T" value={1} className="mt-2" data-testid="card" />);
    expect(screen.getByTestId('card')).toHaveClass('mt-2');
  });
});

describe('StatGrid', () => {
  it('acomoda solas las tarjetas, con 150 px de mínimo sin salirse', () => {
    render(
      <StatGrid label="Caja del día">
        <StatCard title="T" value={1} />
      </StatGrid>,
    );
    const grid = screen.getByRole('group', { name: 'Caja del día' });
    expect(grid.style.gridTemplateColumns).toBe('repeat(auto-fit, minmax(min(150px, 100%), 1fr))');
    expect(grid).toHaveClass('grid');
  });

  it('cambia el mínimo y sin nombre no es un grupo', () => {
    render(
      <StatGrid minWidth={220} data-testid="grid">
        x
      </StatGrid>,
    );
    expect(screen.getByTestId('grid').style.gridTemplateColumns).toContain('220px');
    expect(screen.getByTestId('grid')).not.toHaveAttribute('role');
  });
});
