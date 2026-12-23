import '@testing-library/jest-dom/vitest';
import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { SegmentedControl } from '../src/ui';

const weight = (name: string) =>
  screen
    .getByRole('button', { name })
    .className.split(' ')
    .filter((token) => /^font-(thin|light|normal|medium|semibold|bold)$/.test(token));

describe('SegmentedControl: al elegir otra, los botones no se mueven', () => {
  it('la elegida y las demás tienen el mismo grosor de letra (si no, cambian de ancho)', () => {
    const options = [
      { value: 'a', label: 'Pendientes' },
      { value: 'b', label: 'Completadas' },
    ];
    render(<SegmentedControl label="Estado" value="a" options={options} onChange={() => undefined} />);
    expect(weight('Pendientes')).toHaveLength(1);
    expect(weight('Completadas')).toEqual(weight('Pendientes'));
  });
});
