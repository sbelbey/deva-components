import '@testing-library/jest-dom/vitest';
import { afterEach, describe, expect, it } from 'vitest';
import { cleanup, render } from '@testing-library/react';
import type { ComponentType, SVGProps } from 'react';
import * as ui from '../src/ui';

afterEach(cleanup);

const names = [
  'InfoIcon',
  'CheckCircleIcon',
  'ErrorIcon',
  'CheckIcon',
  'PlusIcon',
  'MinusIcon',
  'EditIcon',
  'TrashIcon',
  'PrintIcon',
  'MoreIcon',
  'RefreshIcon',
  'DownloadIcon',
  'ArrowLeftIcon',
  'ChevronLeftIcon',
  'ChevronUpIcon',
  'CalendarIcon',
  'ClockIcon',
  'BellIcon',
  'FirstPageIcon',
  'LastPageIcon',
];

describe('Íconos', () => {
  const icons = ui as unknown as Record<string, ComponentType<SVGProps<SVGSVGElement>>>;

  it.each(names)('%s: decorativo, del mismo estilo y acepta clases', (name) => {
    const Icon = icons[name];
    const { container, rerender } = render(<Icon />);
    const svg = container.querySelector('svg')!;
    expect(svg).toHaveAttribute('viewBox', '0 0 24 24');
    expect(svg).toHaveAttribute('stroke-width', '2');
    expect(svg).toHaveAttribute('aria-hidden', 'true');
    expect(svg.childElementCount).toBeGreaterThan(0);
    rerender(<Icon className="size-8" />);
    expect(container.querySelector('svg')).toHaveClass('size-8');
  });

  it('no hay dos dibujos iguales', () => {
    const drawings = names.map((name) => {
      const Icon = icons[name];
      const { container } = render(<Icon />);
      const html = container.innerHTML;
      cleanup();
      return html;
    });
    expect(new Set(drawings).size).toBe(names.length);
  });
});
