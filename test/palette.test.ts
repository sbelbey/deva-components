import { readFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import { CATEGORY_TONES, CATEGORY_BORDER, CATEGORY_SOFT, CATEGORY_SOLID, chartColor, chartVars } from '../src/ui';

// La tabla validada del encargo, en este orden.
const LIGHT = ['#1E73BE', '#f47230', '#00b894', '#f2a600', '#6a4ce2', '#ee7fac'];
const DARK = ['#338ced', '#e76624', '#00a888', '#d28e05', '#9887ef', '#e24d8b'];

const hexes = (pattern: RegExp) => [...chartVars.matchAll(pattern)].map((m) => `${m[1]}:${m[2]}`);

describe('paleta de categorías', () => {
  it('define las seis variables en claro, con los colores y el orden validados', () => {
    expect(hexes(/(?:^|\s)\[--deva-chart-(\d):(#[0-9a-fA-F]{6})\]/g)).toEqual(LIGHT.map((hex, i) => `${i + 1}:${hex}`));
  });

  it('y las seis del modo oscuro', () => {
    expect(hexes(/(?:^|\s)\[\[data-theme=dark\]_&\]:\[--deva-chart-(\d):(#[0-9a-fA-F]{6})\]/g)).toEqual(
      DARK.map((hex, i) => `${i + 1}:${hex}`),
    );
    expect(chartVars.split(/\s+/)).toHaveLength(12);
  });

  it('chartColor va de la 1 a la 6 y del séptimo en adelante es el gris de «Otros», sin repetir', () => {
    expect([0, 1, 2, 3, 4, 5].map(chartColor)).toEqual([1, 2, 3, 4, 5, 6].map((n) => `var(--deva-chart-${n})`));
    for (const i of [6, 7, 12, -1, 1.5]) expect(chartColor(i)).toBe('var(--deva-ink-soft)');
  });

  it('los tonos son seis, en el orden de las variables, y cada uno tiene su fondo, borde y relleno', () => {
    expect(CATEGORY_TONES).toEqual(['blue', 'orange', 'teal', 'amber', 'violet', 'pink']);
    CATEGORY_TONES.forEach((tone, i) => {
      for (const map of [CATEGORY_SOFT, CATEGORY_BORDER, CATEGORY_SOLID]) {
        expect(map[tone]).toContain(`--deva-chart-${i + 1}`);
      }
    });
  });

  it.each(['light', 'dark'] as const)('el texto sobre cada fondo suave tiene contraste 4,5 en modo %s', (mode) => {
    const tokens = createRequire(`${process.cwd()}/package.json`)('deva-design/tokens.json');
    const rgb = (hex: string) => [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16));
    const luminance = (color: number[]) => {
      const [r, g, b] = color.map((v) => {
        const c = v / 255;
        return c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
      });
      return 0.2126 * r + 0.7152 * g + 0.0722 * b;
    };
    CATEGORY_TONES.forEach((tone, i) => {
      // El fondo es el color de la categoría mezclado con la superficie: la proporción sale de la clase.
      const match = /color-mix\(in_srgb,var\(--deva-chart-\d\)_(\d+)%,var\(--deva-surface\)\)/.exec(
        CATEGORY_SOFT[tone],
      );
      expect(match, tone).not.toBeNull();
      const share = Number(match![1]) / 100;
      const color = rgb((mode === 'light' ? LIGHT : DARK)[i]);
      const surface = rgb(tokens.color.surface[mode]);
      const soft = color.map((c, k) => c * share + surface[k] * (1 - share));
      const [a, b] = [luminance(soft), luminance(rgb(tokens.color.ink[mode]))];
      expect((Math.max(a, b) + 0.05) / (Math.min(a, b) + 0.05), tone).toBeGreaterThanOrEqual(4.5);
    });
  });

  it('no depende de React ni del calendario: la usan también los gráficos', () => {
    const source = readFileSync('src/ui/charts/palette.ts', 'utf8');
    expect(source).not.toMatch(/^\s*import /m);
  });
});
