/** Contrato de `Tabs` como `ListTabs` de DEVA: sin paneles, con ícono y contador. */
import '@testing-library/jest-dom/vitest';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import { PrintIcon, TabPanel, Tabs } from '../src/ui';

afterEach(cleanup);

const tabs = [
  { id: 'daily', label: 'Del día', icon: <PrintIcon />, count: 0 },
  { id: 'byDate', label: 'Por fecha', count: 3 },
];

describe('Tabs sin paneles', () => {
  it('pestañas con la elegida marcada y contador', () => {
    const onChange = vi.fn();
    render(<Tabs label="Vistas" tabs={tabs} value="daily" onChange={onChange} />);
    expect(screen.getByRole('tablist', { name: 'Vistas' })).toBeInTheDocument();
    expect(screen.getByRole('tab', { name: 'Del día' })).toHaveAttribute('aria-selected', 'true');
    expect(screen.getByRole('tab', { name: /Por fecha/ })).toHaveTextContent('3');
    fireEvent.click(screen.getByRole('tab', { name: /Por fecha/ }));
    expect(onChange).toHaveBeenCalledWith('byDate');
  });

  it('el contador en 0 no se ve y el ícono es decorativo', () => {
    render(<Tabs label="Vistas" tabs={tabs} value="daily" onChange={vi.fn()} />);
    const tab = screen.getByRole('tab', { name: 'Del día' });
    expect(tab).not.toHaveTextContent('0');
    expect(tab.querySelector('svg')!.closest('[aria-hidden="true"]')).not.toBeNull();
  });

  it('un ícono propio de la app tampoco entra en el nombre', () => {
    render(<Tabs label="Vistas" tabs={[{ id: 'a', label: 'Del día', icon: <i>★</i> }]} value="a" onChange={vi.fn()} />);
    expect(screen.getByRole('tab')).toHaveAccessibleName('Del día');
  });

  it('no apunta a paneles que no existen', () => {
    render(<Tabs label="Vistas" tabs={tabs} value="daily" onChange={vi.fn()} />);
    for (const tab of screen.getAllByRole('tab')) expect(tab).not.toHaveAttribute('aria-controls');
  });

  it('con paneles como hijos o con `renderPanel`, el vínculo sigue', () => {
    const { unmount } = render(
      <Tabs label="Vistas" tabs={tabs} value="daily" onChange={vi.fn()}>
        <TabPanel value="daily">x</TabPanel>
      </Tabs>,
    );
    expect(screen.getByRole('tab', { name: 'Del día' })).toHaveAttribute(
      'aria-controls',
      screen.getByRole('tabpanel').id,
    );
    unmount();
    render(<Tabs label="Vistas" tabs={tabs} value="daily" onChange={vi.fn()} renderPanel={() => 'x'} />);
    expect(screen.getByRole('tab', { name: 'Del día' })).toHaveAttribute(
      'aria-controls',
      screen.getByRole('tabpanel').id,
    );
  });
});
