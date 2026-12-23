import '@testing-library/jest-dom/vitest';
import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import { createRequire } from 'node:module';
import { afterEach, describe, expect, it } from 'vitest';
import { Avatar } from '../src/ui';

afterEach(cleanup);

const avatar = () => screen.getByRole('img');

describe('Avatar: iniciales', () => {
  it.each([
    ['Ana Gómez', 'AG'],
    ['María del Carmen Pérez', 'MP'],
    ['Ramiro', 'R'],
    ['  lucía   ñandú  ', 'LÑ'],
    ['élida íbarra', 'ÉÍ'],
    ['e\u0301lida Sosa', 'ÉS'],
    ['Juan 👩‍⚕️', 'J👩‍⚕️'],
    ['👍🏽 Paz', '👍🏽P'],
    ['🇦🇷 Sosa', '🇦🇷S'],
    ['𝒜na', '𝒜'],
  ])('«%s» → %s', (name, initials) => {
    render(<Avatar name={name} />);
    expect(avatar().textContent).toBe(initials);
  });

  it('sin apellido no se rompe (DEVA hoy sí)', () => {
    expect(() => render(<Avatar name="Ramiro " />)).not.toThrow();
    expect(avatar().textContent).toBe('R');
  });

  it.each(['', '    '])('vacío («%s») muestra el ícono de persona y un nombre genérico', (name) => {
    render(<Avatar name={name} />);
    expect(avatar()).toHaveAccessibleName('Sin nombre');
    expect(avatar().querySelector('svg')).not.toBeNull();
    expect(avatar().textContent).toBe('');
  });
});

describe('Avatar: nombre, tamaño y color', () => {
  it('es una imagen con el nombre', () => {
    render(<Avatar name="Ana Gómez" />);
    expect(avatar()).toHaveAccessibleName('Ana Gómez');
  });

  it('decorative lo esconde de los lectores', () => {
    const { container } = render(<Avatar name="Ana Gómez" decorative />);
    expect(screen.queryByRole('img')).toBeNull();
    expect(container.firstElementChild).toHaveAttribute('aria-hidden', 'true');
    expect(container.firstElementChild).not.toHaveAttribute('role');
    expect(container.firstElementChild).not.toHaveAttribute('aria-label');
  });

  it.each([
    [undefined, 'size-9'],
    ['sm', 'size-7'],
    ['md', 'size-9'],
    ['lg', 'size-12'],
  ] as const)('tamaño %s', (size, cls) => {
    render(<Avatar name="Ana" size={size} />);
    expect(avatar()).toHaveClass(cls, 'rounded-full');
  });

  it('suma className y pasa atributos', () => {
    render(<Avatar name="Ana" className="mr-2" data-testid="a" />);
    expect(screen.getByTestId('a')).toHaveClass('mr-2');
  });

  const colorsOf = (name: string) => {
    const { container, unmount } = render(<Avatar name={name} />);
    const classes = (container.firstElementChild as HTMLElement).className.split(' ');
    unmount();
    const bg = classes.find((c) => c.startsWith('bg-deva-'))!.slice('bg-deva-'.length);
    const ink = classes.find((c) => /^text-deva-/.test(c))!.slice('text-deva-'.length);
    return `${bg}|${ink}`;
  };
  const names = Array.from({ length: 80 }, (_, i) => `Persona ${i} Apellido${i * 7}`);

  it('mismo nombre, mismo color (aunque sobren espacios); entre varios salen los cuatro pares', () => {
    for (const name of names) expect(colorsOf(name)).toBe(colorsOf(name));
    for (const name of names.slice(0, 8)) expect(colorsOf(`  ${name.replace(/ /g, '   ')} `)).toBe(colorsOf(name));
    expect(new Set(names.map(colorsOf))).toEqual(
      new Set(['chip-bg|chip-ink', 'action|on-action', 'ink-soft|surface', 'surface-2|ink-soft']),
    );
  });

  it('sólo el par gris claro lleva borde: en oscuro casi no se distingue de la tarjeta', () => {
    for (const name of names) {
      const { container, unmount } = render(<Avatar name={name} />);
      const classes = (container.firstElementChild as HTMLElement).className.split(' ');
      const pale = classes.includes('bg-deva-surface-2');
      expect(classes.includes('border'), name).toBe(pale);
      expect(classes.includes('border-deva-ink-soft/50'), name).toBe(pale);
      unmount();
    }
  });

  it('el reparto no depende sólo del largo ni de la primera letra', () => {
    const same = ['Abel', 'Abem', 'Aben', 'Abeo'];
    expect(new Set(same.map(colorsOf)).size).toBe(4);
  });

  it.each(['light', 'dark'] as const)('los cuatro pares tienen contraste 4,5 en modo %s', (mode) => {
    const tokens = createRequire(`${process.cwd()}/package.json`)('deva-design/tokens.json');
    const luminance = (hex: string) => {
      const [r, g, b] = [1, 3, 5].map((i) => {
        const c = parseInt(hex.slice(i, i + 2), 16) / 255;
        return c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
      });
      return 0.2126 * r + 0.7152 * g + 0.0722 * b;
    };
    for (const pair of new Set(names.map(colorsOf))) {
      const [a, b] = pair.split('|').map((token) => luminance(tokens.color[token][mode]));
      expect((Math.max(a, b) + 0.05) / (Math.min(a, b) + 0.05), pair).toBeGreaterThanOrEqual(4.5);
    }
  });
});

describe('Avatar: foto', () => {
  const picture = () => avatar().querySelector('img');

  it('con src la imagen cubre el círculo, sin texto alternativo propio', () => {
    render(<Avatar name="Ana Gómez" src="ana.png" />);
    expect(picture()).toHaveAttribute('src', 'ana.png');
    expect(picture()).toHaveAttribute('alt', '');
    expect(picture()).toHaveClass('size-full', 'object-cover');
    expect(avatar().textContent).toBe('');
  });

  it('si no carga vuelven las iniciales, y al cambiar src se intenta otra vez', () => {
    const { rerender } = render(<Avatar name="Ana Gómez" src="rota.png" />);
    fireEvent.error(picture()!);
    expect(picture()).toBeNull();
    expect(avatar().textContent).toBe('AG');
    rerender(<Avatar name="Ana Gómez" src="otra.png" />);
    expect(picture()).toHaveAttribute('src', 'otra.png');
    fireEvent.error(picture()!);
    rerender(<Avatar name="Ana Gómez" src="rota.png" />);
    expect(picture()).toHaveAttribute('src', 'rota.png');
  });
});
