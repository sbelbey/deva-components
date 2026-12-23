import { useState } from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';
import {
  Avatar,
  Badge,
  ChevronDownIcon,
  ChevronUpIcon,
  IconButton,
  List,
  ListGroup,
  ListItem,
  TrashIcon,
  UserIcon,
} from '../../src/ui';

const meta = {
  title: 'Componentes/Lista simple',
  component: List,
  parameters: {
    layout: 'padded',
    docs: {
      description: {
        component:
          '`List`, `ListItem` y `ListGroup`: filas que se leen, se eligen (botón o link) o se marcan (casilla), con botones al final. Para columnas usá `DataTable`. Reemplazan a `List`, `ListItem`, `ListItemButton` y `ListSubheader` de MUI en DEVA.',
      },
    },
  },
  args: { label: 'Lista' },
} satisfies Meta<typeof List>;
export default meta;
type Story = StoryObj<typeof meta>;

const nada = () => undefined;
const marco = 'max-w-md rounded-deva border border-deva-line bg-deva-surface';

export const Variantes: Story = {
  render: () => (
    <div className="grid grid-cols-2 gap-4">
      <List label="Filas" dividers className={marco}>
        <ListItem primary="Sólo se lee" secondary="Con segunda línea" start={<UserIcon />} end="12" />
        <ListItem primary="Botón" onClick={nada} />
        <ListItem primary="Elegida" secondary="DNI 30.111.222" onClick={nada} selected />
        <ListItem primary="Apagada" onClick={nada} disabled />
        <ListItem primary="Link" href="#x" start={<Avatar name="Ana Pérez" size="sm" decorative />} />
        <ListItem
          primary="Con acción"
          onClick={nada}
          actions={<IconButton size="sm" label="Quitar" icon={<TrashIcon />} />}
        />
        <ListItem
          noWrap
          primary="Un nombre larguísimo de estudio que no entra en una sola línea de ninguna manera"
          secondary="Se corta con puntos y el texto entero queda en el globito del navegador"
        />
      </List>
      <div className="space-y-4">
        <List label="Densa con grupos" dense maxHeight={220} className={marco}>
          <ListGroup label="Hematología">
            <ListItem primary="Hemograma" />
            <ListItem primary="Eritrosedimentación" />
            <ListItem primary="Recuento de plaquetas" />
          </ListGroup>
          <ListGroup label="Química clínica">
            <ListItem primary="Glucemia" />
            <ListItem primary="Uremia" />
            <ListItem primary="Creatinina" />
            <ListItem primary="Colesterol total" />
          </ListGroup>
        </List>
        <List label="Vacía" empty="Todavía no hay estudios" className={marco}>
          {[]}
        </List>
      </div>
    </div>
  ),
};

const estudios = [
  { id: 'h', name: 'Hemograma', detail: 'Compuesto · 14 determinaciones', state: 'Completo' },
  { id: 'g', name: 'Glucemia', state: 'Completo' },
  { id: 'o', name: 'Orina completa', detail: 'Compuesto · 20 determinaciones', state: 'Parcial' },
];

export const ElegirEstudiosAImprimir: Story = {
  render: () => {
    const [marked, setMarked] = useState(['h', 'g']);
    return (
      <List label="Estudios a imprimir" dense className={marco}>
        {estudios.map((study) => (
          <ListItem
            key={study.id}
            primary={study.name}
            secondary={study.detail}
            checked={marked.includes(study.id)}
            onCheckedChange={(on) => setMarked(on ? [...marked, study.id] : marked.filter((id) => id !== study.id))}
            end={<Badge tone={study.state === 'Completo' ? 'success' : 'warn'}>{study.state}</Badge>}
          />
        ))}
      </List>
    );
  },
};

export const OrdenDeColumnas: Story = {
  render: () => {
    const [columns, setColumns] = useState(['Leucocitos', 'Hematíes', 'Hemoglobina', 'Hematocrito']);
    const move = (from: number, to: number) => {
      const next = [...columns];
      [next[from], next[to]] = [next[to], next[from]];
      setColumns(next);
    };
    return (
      <List label="Orden de las columnas" dense dividers className={marco}>
        {columns.map((name, index) => (
          <ListItem
            key={name}
            primary={`${index + 1}. ${name}`}
            actions={
              <>
                <IconButton
                  size="sm"
                  label={`Mover antes ${name}`}
                  icon={<ChevronUpIcon />}
                  disabled={index === 0}
                  onClick={() => move(index, index - 1)}
                />
                <IconButton
                  size="sm"
                  label={`Mover después ${name}`}
                  icon={<ChevronDownIcon />}
                  disabled={index === columns.length - 1}
                  onClick={() => move(index, index + 1)}
                />
              </>
            }
          />
        ))}
      </List>
    );
  },
};
