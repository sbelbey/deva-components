import { useState } from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { Button, DatePicker, FilterBar, FilterToolbar, SearchField, TextField } from '../../src/ui';

const meta = {
  title: 'Componentes/Barras de filtros',
  component: FilterBar,
  parameters: {
    layout: 'padded',
    docs: {
      description: {
        component:
          '`FilterToolbar` es la barra de una lista: buscador, opción principal y el resto plegado. `FilterBar` es para cuando los filtros **son** la consulta (Estadísticas, Facturación): quedan siempre a la vista y con `onSubmit` Enter consulta. Reemplazan a `ListToolbar` y `ListFilterBar` de DEVA. En `FilterBar` los campos van en `size="sm"`.',
      },
    },
  },
  args: { children: null },
} satisfies Meta<typeof FilterBar>;
export default meta;
type Story = StoryObj<typeof meta>;

function Toolbars() {
  const [query, setQuery] = useState('245');
  const more = <TextField label="Sector" size="sm" wrapperClassName="w-48" />;
  return (
    <div>
      <FilterToolbar
        search={<SearchField label="Buscar orden" value={query} onChange={setQuery} className="w-72" />}
        actions={<Button size="sm">Buscar</Button>}
        activeMoreFilters={2}
        onClearMoreFilters={() => {}}
        moreFiltersOpen
        moreFilters={more}
      />
      <FilterToolbar
        search={<SearchField label="Buscar paciente" value="" onChange={() => {}} className="w-72" />}
        moreFilters={more}
      />
      <FilterToolbar actions={<Button size="sm">Buscar</Button>} moreFilters={more} activeMoreFilters={12} />
    </div>
  );
}

export const Plegables: Story = { render: () => <Toolbars /> };

export const Consulta: Story = {
  render: () => (
    <div>
      <FilterBar
        onSubmit={() => {}}
        changedFilters={2}
        onClear={() => {}}
        primaryAction={
          <Button type="submit" size="sm">
            Consultar
          </Button>
        }
        actions={
          <Button variant="outline" size="sm">
            Exportar (CSV)
          </Button>
        }
      >
        <DatePicker label="Desde" size="sm" className="w-44" value="2026-11-30" onChange={() => {}} />
        <DatePicker
          label="Hasta"
          size="sm"
          className="w-44"
          value="2026-11-01"
          onChange={() => {}}
          error
          helperText="Es anterior a «Desde»"
        />
        <TextField label="U.B." size="sm" wrapperClassName="w-24" />
      </FilterBar>
      <FilterBar>
        <TextField label="Período" size="sm" wrapperClassName="w-48" />
      </FilterBar>
    </div>
  ),
};
