/**
 * Contrato de las pestañas de la familia DEVA: Tabs de MUI (DEVA), Tabs de Radix/shadcn (Nexus) y las pestañas
 * a mano del portal. Escrito contra el patrón WAI-ARIA que esos siguen: roles, roving tabindex y flechas.
 */
import '@testing-library/jest-dom/vitest';
import { useState } from 'react';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import { TabPanel, Tabs } from '../src/ui';
import type { TabsProps } from '../src/ui';

afterEach(cleanup);

const TABS = [
  { id: 'datos', label: 'Datos' },
  { id: 'estudios', label: 'Estudios', badge: 3 },
  { id: 'facturas', label: 'Facturas', disabled: true },
  { id: 'historial', label: 'Historial' },
];

type Extra = Partial<Omit<TabsProps, 'value' | 'onChange'>> & { initial?: string; onChange?: (id: string) => void };

function Controlled({ initial = 'datos', onChange, ...rest }: Extra) {
  const [value, setValue] = useState(initial);
  return (
    <Tabs
      label="Paciente"
      tabs={TABS}
      renderPanel={(tab) => <p>Contenido de {tab.label}</p>}
      {...rest}
      value={value}
      onChange={(id) => {
        setValue(id);
        onChange?.(id);
      }}
    />
  );
}

const tab = (name: string | RegExp) => screen.getByRole('tab', { name });

describe('Tabs: estructura y roles', () => {
  it('es una lista de pestañas con nombre, horizontal por defecto', () => {
    render(<Controlled />);
    const list = screen.getByRole('tablist', { name: 'Paciente' });
    expect(list).toHaveAttribute('aria-orientation', 'horizontal');
    expect(screen.getAllByRole('tab')).toHaveLength(4);
  });

  it('las pestañas son botones que no envían formularios', () => {
    render(<Controlled />);
    for (const node of screen.getAllByRole('tab')) {
      expect(node.tagName).toBe('BUTTON');
      expect(node).toHaveAttribute('type', 'button');
    }
  });

  it('aria-selected sólo en la elegida', () => {
    render(<Controlled initial="estudios" />);
    expect(tab(/Estudios/)).toHaveAttribute('aria-selected', 'true');
    expect(tab('Datos')).toHaveAttribute('aria-selected', 'false');
    expect(tab('Historial')).toHaveAttribute('aria-selected', 'false');
  });

  it('el panel visible está enlazado con su pestaña en los dos sentidos', () => {
    render(<Controlled />);
    const panel = screen.getByRole('tabpanel');
    expect(panel).toHaveAccessibleName('Datos');
    expect(panel).toHaveAttribute('aria-labelledby', tab('Datos').id);
    expect(tab('Datos')).toHaveAttribute('aria-controls', panel.id);
    expect(panel).toHaveTextContent('Contenido de Datos');
    expect(panel).toHaveAttribute('tabindex', '0');
  });

  it('muestra un solo panel: el de la pestaña elegida', () => {
    render(<Controlled initial="historial" />);
    expect(screen.getAllByRole('tabpanel')).toHaveLength(1);
    expect(screen.getByRole('tabpanel')).toHaveTextContent('Contenido de Historial');
  });

  it('sin renderPanel ni TabPanel no hay panel', () => {
    render(<Tabs label="x" tabs={TABS} value="datos" onChange={vi.fn()} />);
    expect(screen.queryByRole('tabpanel')).toBeNull();
  });

  it('si el valor no es de ninguna pestaña no hay panel ni pestaña elegida', () => {
    render(<Controlled initial="nada" />);
    expect(screen.queryByRole('tabpanel')).toBeNull();
    for (const node of screen.getAllByRole('tab')) expect(node).toHaveAttribute('aria-selected', 'false');
  });

  it('admite className del contenedor', () => {
    const { container } = render(<Controlled className="mt-4" />);
    expect(container.firstElementChild).toHaveClass('mt-4');
  });

  it('los ids no se pisan entre dos Tabs en la misma pantalla', () => {
    render(
      <>
        <Controlled />
        <Controlled />
      </>,
    );
    const ids = screen.getAllByRole('tab').map((node) => node.id);
    expect(new Set(ids).size).toBe(ids.length);
  });
});

describe('Tabs: insignia, estilos y deshabilitadas', () => {
  it('muestra la insignia dentro de la pestaña, incluso el cero', () => {
    render(
      <Tabs
        label="x"
        value="a"
        onChange={vi.fn()}
        tabs={[
          { id: 'a', label: 'Con insignia', badge: 0 },
          { id: 'b', label: 'Con texto', badge: 'nuevo' },
          { id: 'c', label: 'Sin insignia' },
        ]}
      />,
    );
    expect(tab(/Con insignia/)).toHaveTextContent('Con insignia0');
    expect(tab(/Con texto/)).toHaveTextContent('nuevo');
    expect(tab('Sin insignia')).toHaveTextContent(/^Sin insignia$/);
  });

  it('la insignia de la pestaña elegida es azul y la de las demás neutra', () => {
    render(<Controlled initial="estudios" />);
    expect(screen.getByText('3')).toHaveAttribute('data-tone', 'info');
    cleanup();
    render(<Controlled initial="datos" />);
    expect(screen.getByText('3')).toHaveAttribute('data-tone', 'neutral');
  });

  it('la elegida se marca con los tokens de acción; las demás quedan en gris', () => {
    render(<Controlled />);
    expect(tab('Datos')).toHaveClass('text-deva-action', 'border-deva-action');
    expect(tab(/Estudios/)).toHaveClass('text-deva-ink-soft');
    expect(tab(/Estudios/)).not.toHaveClass('text-deva-action');
  });

  it('la deshabilitada está realmente deshabilitada', () => {
    render(<Controlled />);
    expect(tab('Facturas')).toBeDisabled();
    expect(tab('Facturas')).toHaveClass('disabled:opacity-50');
  });

  it('un clic en una pestaña la elige', () => {
    const onChange = vi.fn();
    render(<Controlled onChange={onChange} />);
    fireEvent.click(tab('Historial'));
    expect(onChange).toHaveBeenCalledWith('historial');
    expect(screen.getByRole('tabpanel')).toHaveTextContent('Contenido de Historial');
  });

  it('un clic en la que ya está elegida no avisa', () => {
    const onChange = vi.fn();
    render(<Controlled onChange={onChange} />);
    fireEvent.click(tab('Datos'));
    expect(onChange).not.toHaveBeenCalled();
  });

  it('un clic en una deshabilitada no hace nada', () => {
    const onChange = vi.fn();
    render(<Controlled onChange={onChange} />);
    fireEvent.click(tab('Facturas'));
    expect(onChange).not.toHaveBeenCalled();
  });
});

describe('Tabs: roving tabindex', () => {
  it('sólo la pestaña elegida entra en el orden del Tab', () => {
    render(<Controlled initial="estudios" />);
    expect(tab(/Estudios/)).toHaveAttribute('tabindex', '0');
    expect(tab('Datos')).toHaveAttribute('tabindex', '-1');
    expect(tab('Historial')).toHaveAttribute('tabindex', '-1');
    expect(tab('Facturas')).toHaveAttribute('tabindex', '-1');
  });

  it('sin pestaña elegida entra la primera habilitada', () => {
    render(
      <Tabs
        label="x"
        value="nada"
        onChange={vi.fn()}
        tabs={[
          { id: 'a', label: 'A', disabled: true },
          { id: 'b', label: 'B' },
          { id: 'c', label: 'C' },
        ]}
      />,
    );
    expect(tab('A')).toHaveAttribute('tabindex', '-1');
    expect(tab('B')).toHaveAttribute('tabindex', '0');
    expect(tab('C')).toHaveAttribute('tabindex', '-1');
  });

  it('si la elegida está deshabilitada, entra la primera habilitada', () => {
    render(<Controlled initial="facturas" />);
    expect(tab('Datos')).toHaveAttribute('tabindex', '0');
    expect(tab('Facturas')).toHaveAttribute('tabindex', '-1');
  });
});

describe('Tabs: teclado con activación automática', () => {
  it('ArrowRight pasa a la siguiente (salteando la deshabilitada), la elige y le da el foco', () => {
    const onChange = vi.fn();
    render(<Controlled initial="estudios" onChange={onChange} />);
    tab(/Estudios/).focus();
    fireEvent.keyDown(tab(/Estudios/), { key: 'ArrowRight' });
    expect(onChange).toHaveBeenCalledWith('historial');
    expect(tab('Historial')).toHaveFocus();
    expect(tab('Historial')).toHaveAttribute('aria-selected', 'true');
    expect(screen.getByRole('tabpanel')).toHaveTextContent('Contenido de Historial');
  });

  it('ArrowLeft pasa a la anterior', () => {
    const onChange = vi.fn();
    render(<Controlled initial="historial" onChange={onChange} />);
    tab('Historial').focus();
    fireEvent.keyDown(tab('Historial'), { key: 'ArrowLeft' });
    expect(onChange).toHaveBeenCalledWith('estudios');
    expect(tab(/Estudios/)).toHaveFocus();
  });

  it('da la vuelta en los extremos', () => {
    const onChange = vi.fn();
    render(<Controlled initial="historial" onChange={onChange} />);
    tab('Historial').focus();
    fireEvent.keyDown(tab('Historial'), { key: 'ArrowRight' });
    expect(onChange).toHaveBeenLastCalledWith('datos');
    fireEvent.keyDown(tab('Datos'), { key: 'ArrowLeft' });
    expect(onChange).toHaveBeenLastCalledWith('historial');
  });

  it('Home va a la primera y End a la última habilitadas', () => {
    const onChange = vi.fn();
    render(<Controlled initial="estudios" onChange={onChange} />);
    tab(/Estudios/).focus();
    fireEvent.keyDown(tab(/Estudios/), { key: 'End' });
    expect(onChange).toHaveBeenLastCalledWith('historial');
    expect(tab('Historial')).toHaveFocus();
    fireEvent.keyDown(tab('Historial'), { key: 'Home' });
    expect(onChange).toHaveBeenLastCalledWith('datos');
    expect(tab('Datos')).toHaveFocus();
  });

  it('las flechas no mueven la página; las demás teclas no se tocan', () => {
    render(<Controlled />);
    tab('Datos').focus();
    for (const name of ['ArrowRight', 'ArrowLeft', 'Home', 'End']) {
      expect(fireEvent.keyDown(tab('Datos'), { key: name })).toBe(false);
    }
    expect(fireEvent.keyDown(tab('Datos'), { key: 'a' })).toBe(true);
    expect(fireEvent.keyDown(tab('Datos'), { key: 'Tab' })).toBe(true);
  });

  it('con horizontal, ArrowDown y ArrowUp no hacen nada', () => {
    const onChange = vi.fn();
    render(<Controlled onChange={onChange} />);
    tab('Datos').focus();
    expect(fireEvent.keyDown(tab('Datos'), { key: 'ArrowDown' })).toBe(true);
    fireEvent.keyDown(tab('Datos'), { key: 'ArrowUp' });
    expect(onChange).not.toHaveBeenCalled();
  });

  it('si hay una sola habilitada, las flechas la dejan donde está', () => {
    const onChange = vi.fn();
    render(
      <Tabs
        label="x"
        value="a"
        onChange={onChange}
        tabs={[
          { id: 'a', label: 'A' },
          { id: 'b', label: 'B', disabled: true },
        ]}
      />,
    );
    tab('A').focus();
    fireEvent.keyDown(tab('A'), { key: 'ArrowRight' });
    expect(onChange).not.toHaveBeenCalled();
    expect(tab('A')).toHaveFocus();
  });
});

describe('Tabs: orientación vertical', () => {
  it('anuncia la orientación y se mueve con ArrowDown y ArrowUp', () => {
    const onChange = vi.fn();
    render(<Controlled orientation="vertical" onChange={onChange} />);
    expect(screen.getByRole('tablist')).toHaveAttribute('aria-orientation', 'vertical');
    tab('Datos').focus();
    fireEvent.keyDown(tab('Datos'), { key: 'ArrowDown' });
    expect(onChange).toHaveBeenLastCalledWith('estudios');
    fireEvent.keyDown(tab(/Estudios/), { key: 'ArrowUp' });
    expect(onChange).toHaveBeenLastCalledWith('datos');
  });

  it('en vertical, ArrowRight y ArrowLeft no hacen nada', () => {
    const onChange = vi.fn();
    render(<Controlled orientation="vertical" onChange={onChange} />);
    tab('Datos').focus();
    expect(fireEvent.keyDown(tab('Datos'), { key: 'ArrowRight' })).toBe(true);
    fireEvent.keyDown(tab('Datos'), { key: 'ArrowLeft' });
    expect(onChange).not.toHaveBeenCalled();
  });

  it('la lista se apila en columna y la elegida se marca en el costado', () => {
    const { container } = render(<Controlled orientation="vertical" />);
    expect(container.firstElementChild).toHaveClass('flex');
    expect(screen.getByRole('tablist')).toHaveClass('flex-col');
    expect(tab('Datos')).toHaveClass('border-r-2', 'border-deva-action');
  });

  it('en horizontal la lista va en fila y la elegida se marca abajo', () => {
    render(<Controlled />);
    expect(screen.getByRole('tablist')).not.toHaveClass('flex-col');
    expect(tab('Datos')).toHaveClass('border-b-2');
  });
});

describe('Tabs: activación manual', () => {
  it('las flechas mueven el foco pero no eligen', () => {
    const onChange = vi.fn();
    render(<Controlled activation="manual" onChange={onChange} />);
    tab('Datos').focus();
    fireEvent.keyDown(tab('Datos'), { key: 'ArrowRight' });
    expect(tab(/Estudios/)).toHaveFocus();
    expect(onChange).not.toHaveBeenCalled();
    expect(tab('Datos')).toHaveAttribute('aria-selected', 'true');
    expect(screen.getByRole('tabpanel')).toHaveTextContent('Contenido de Datos');
  });

  it('Enter elige la pestaña con el foco', () => {
    const onChange = vi.fn();
    render(<Controlled activation="manual" onChange={onChange} />);
    tab('Datos').focus();
    fireEvent.keyDown(tab('Datos'), { key: 'ArrowRight' });
    fireEvent.keyDown(tab(/Estudios/), { key: 'Enter' });
    expect(onChange).toHaveBeenCalledWith('estudios');
    expect(tab(/Estudios/)).toHaveAttribute('aria-selected', 'true');
  });

  it('Espacio elige la pestaña con el foco', () => {
    const onChange = vi.fn();
    render(<Controlled activation="manual" onChange={onChange} />);
    tab('Datos').focus();
    fireEvent.keyDown(tab('Datos'), { key: 'End' });
    fireEvent.keyDown(tab('Historial'), { key: ' ' });
    expect(onChange).toHaveBeenCalledWith('historial');
  });

  it('Enter sobre la ya elegida no avisa', () => {
    const onChange = vi.fn();
    render(<Controlled activation="manual" onChange={onChange} />);
    tab('Datos').focus();
    fireEvent.keyDown(tab('Datos'), { key: 'Enter' });
    expect(onChange).not.toHaveBeenCalled();
  });

  it('con activación automática Enter y Espacio no hacen nada extra (el clic ya elige)', () => {
    const onChange = vi.fn();
    render(<Controlled onChange={onChange} />);
    tab(/Estudios/).focus();
    fireEvent.keyDown(tab(/Estudios/), { key: 'Enter' });
    fireEvent.keyDown(tab(/Estudios/), { key: ' ' });
    expect(onChange).not.toHaveBeenCalled();
  });

  it('en manual, Enter sobre una pestaña deshabilitada no elige', () => {
    const onChange = vi.fn();
    render(<Controlled activation="manual" onChange={onChange} />);
    fireEvent.keyDown(tab('Facturas'), { key: 'Enter' });
    expect(onChange).not.toHaveBeenCalled();
  });

  it('el Tab sigue entrando por la pestaña con el foco, y al salir vuelve a la elegida', () => {
    render(<Controlled activation="manual" />);
    tab('Datos').focus();
    fireEvent.keyDown(tab('Datos'), { key: 'ArrowRight' });
    expect(tab(/Estudios/)).toHaveAttribute('tabindex', '0');
    expect(tab('Datos')).toHaveAttribute('tabindex', '-1');
    fireEvent.blur(screen.getByRole('tablist'), { relatedTarget: document.body });
    fireEvent.focusOut(screen.getByRole('tablist'), { relatedTarget: document.body });
    expect(tab('Datos')).toHaveAttribute('tabindex', '0');
    expect(tab(/Estudios/)).toHaveAttribute('tabindex', '-1');
  });

  it('mover el foco con el mouse dentro de la lista no suelta el tabindex', () => {
    render(<Controlled activation="manual" />);
    tab('Datos').focus();
    fireEvent.keyDown(tab('Datos'), { key: 'ArrowRight' });
    fireEvent.focusOut(tab('Datos'), { relatedTarget: tab(/Estudios/) });
    expect(tab(/Estudios/)).toHaveAttribute('tabindex', '0');
  });
});

describe('TabPanel (paneles como hijos)', () => {
  function WithPanels({ initial = 'datos' }: { initial?: string }) {
    const [value, setValue] = useState(initial);
    return (
      <Tabs label="Paciente" tabs={TABS} value={value} onChange={setValue}>
        <TabPanel value="datos">Panel de datos</TabPanel>
        <TabPanel value="estudios">Panel de estudios</TabPanel>
        <TabPanel value="historial">Panel de historial</TabPanel>
      </Tabs>
    );
  }

  it('muestra sólo el panel de la pestaña elegida, enlazado a ella', () => {
    render(<WithPanels initial="estudios" />);
    const panel = screen.getByRole('tabpanel');
    expect(panel).toHaveTextContent('Panel de estudios');
    expect(screen.queryByText('Panel de datos')).toBeNull();
    expect(panel).toHaveAttribute('aria-labelledby', tab(/Estudios/).id);
    expect(tab(/Estudios/)).toHaveAttribute('aria-controls', panel.id);
  });

  it('cambia de panel al elegir otra pestaña', () => {
    render(<WithPanels />);
    fireEvent.click(tab('Historial'));
    expect(screen.getByRole('tabpanel')).toHaveTextContent('Panel de historial');
    expect(screen.queryByText('Panel de datos')).toBeNull();
  });

  it('un panel de una pestaña que no existe no se muestra', () => {
    render(
      <Tabs label="x" tabs={TABS} value="datos" onChange={vi.fn()}>
        <TabPanel value="otra">fantasma</TabPanel>
      </Tabs>,
    );
    expect(screen.queryByText('fantasma')).toBeNull();
  });

  it('aunque el valor de Tabs sea el del panel, si no hay tal pestaña no se muestra', () => {
    render(
      <Tabs label="x" tabs={TABS} value="otra" onChange={vi.fn()}>
        <TabPanel value="otra">fantasma</TabPanel>
      </Tabs>,
    );
    expect(screen.queryByText('fantasma')).toBeNull();
  });

  it('el panel entra en el orden del Tab (tabindex 0) y acepta className', () => {
    render(
      <Tabs label="x" tabs={TABS} value="datos" onChange={vi.fn()}>
        <TabPanel value="datos" className="p-2">
          x
        </TabPanel>
      </Tabs>,
    );
    expect(screen.getByRole('tabpanel')).toHaveAttribute('tabindex', '0');
    expect(screen.getByRole('tabpanel')).toHaveClass('p-2');
  });

  it('TabPanel suelto, fuera de Tabs, avisa con un error claro', () => {
    const spy = vi.spyOn(console, 'error').mockImplementation(() => undefined);
    expect(() => render(<TabPanel value="a">x</TabPanel>)).toThrow(/dentro de <Tabs>/);
    spy.mockRestore();
  });
});
