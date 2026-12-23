import { useState } from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { Pagination } from '../../src/ui';

const meta = {
  title: 'Componentes/Paginado',
  component: Pagination,
  parameters: {
    layout: 'padded',
    docs: {
      description: {
        component:
          '`Pagination` es el paginador de la familia DEVA (el de MUI en DEVA y el de shadcn en Nexus): anterior, números con elipsis «…» y siguiente, dentro de un `nav` «Paginación». La página actual lleva `aria-current="page"` y los extremos se deshabilitan. La cantidad de botones no cambia al moverse. Con `pageSize` y `total` suma el resumen «1–25 de 130».',
      },
    },
  },
} satisfies Meta<typeof Pagination>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Basico: Story = {
  args: { page: 1, pageCount: 20, onChange: () => undefined },
  render: (args) => {
    const [page, setPage] = useState(1);
    return (
      <div className="pt-3">
        <Pagination {...args} page={page} onChange={setPage} />
      </div>
    );
  },
};

export const ConResumen: Story = {
  args: { page: 1, pageCount: 6, onChange: () => undefined },
  parameters: {
    docs: {
      description: {
        story: 'Con `pageSize` y `total` se muestra el rango de la página, con los miles separados por punto.',
      },
    },
  },
  render: (args) => {
    const [page, setPage] = useState(1);
    return (
      <div className="pt-3">
        <Pagination {...args} page={page} pageCount={6} pageSize={25} total={130} onChange={setPage} />
      </div>
    );
  },
};

export const VecinasYBordes: Story = {
  args: { page: 10, pageCount: 40, onChange: () => undefined },
  parameters: {
    docs: {
      description: {
        story:
          '`siblingCount` es cuántas páginas vecinas se ven a cada lado de la actual y `boundaryCount` cuántas quedan siempre en cada punta.',
      },
    },
  },
  render: (args) => {
    const [page, setPage] = useState(10);
    return (
      <div className="space-y-4 pt-3">
        <Pagination {...args} page={page} onChange={setPage} />
        <Pagination {...args} page={page} onChange={setPage} siblingCount={2} boundaryCount={2} />
      </div>
    );
  },
};

export const DeTabla: Story = {
  args: { page: 1, onChange: () => undefined },
  render: () => (
    <div className="space-y-4">
      <Pagination
        variant="simple"
        showFirstLast
        page={2}
        pageSize={25}
        total={1300}
        pageSizeOptions={[25, 50, 100]}
        onPageSizeChange={() => {}}
        onChange={() => {}}
      />
      <Pagination variant="simple" page={1} pageSize={25} total={-1} onChange={() => {}} />
      <Pagination variant="simple" page={1} pageSize={25} total={0} onChange={() => {}} />
      <Pagination showFirstLast page={5} pageSize={25} total={300} onChange={() => {}} />
    </div>
  ),
};
