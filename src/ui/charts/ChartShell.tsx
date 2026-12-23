/** Lo que comparten `LineChart` y `BarChart` alrededor del dibujo: series, vacío, tabla y tarjeta. */
import { useState, type ReactNode } from 'react';
import { ChartCard, type ChartCardProps, type ChartSeries } from '../components/ChartCard';
import { formatLocaleNumber } from '../primitives/number';
import { chartColor } from './palette';
import { compactNumber } from './scale';

export interface ChartProps<R extends object> extends Pick<
  ChartCardProps,
  | 'title'
  | 'description'
  | 'actions'
  | 'footnote'
  | 'loading'
  | 'error'
  | 'onRetry'
  | 'empty'
  | 'hidden'
  | 'onToggleSeries'
  | 'headingLevel'
  | 'className'
> {
  data: readonly R[];
  /** El campo de cada fila que va en el eje de las categorías. */
  x: keyof R & string;
  xFormat?: (value: any, row: R) => string;
  /** Encabezado de esa columna en la tabla. */
  xLabel?: string;
  series: readonly ChartSeries[];
  /** Cómo se escriben los valores (eje, globito, tabla). Por defecto, es-AR. */
  yFormat?: (value: number) => string;
  /** Alto del dibujo (280 por defecto). */
  height?: number;
}

export interface PlottedSeries extends ChartSeries {
  color: string;
  /** Un valor por fila; `null` si no hay dato. */
  values: (number | null)[];
}

export interface Plotted {
  labels: string[];
  series: PlottedSeries[];
  format: (value: number | null) => string;
  axisFormat: (value: number) => string;
}

const plain = (value: number) => formatLocaleNumber(value, { decimals: 2 });

interface Row {
  index: number;
  label: string;
}

export function ChartShell<R extends object>({
  data,
  x,
  xFormat,
  xLabel,
  series,
  yFormat,
  max,
  labelSuffix,
  legendMark,
  empty = 'No hay datos para mostrar',
  hidden,
  onToggleSeries,
  loading,
  draw,
  ...card
}: ChartProps<R> & {
  xLabel: string;
  /** Cuántas series se pueden comparar. */
  max: number;
  /** Aclaración de una fila en la tabla («Mes en curso»). */
  labelSuffix?: (index: number) => string | undefined;
  legendMark: 'line' | 'rect';
  draw: (plotted: Plotted) => ReactNode;
}) {
  const [ownHidden, setOwnHidden] = useState<readonly string[]>([]);
  const off = hidden ?? ownHidden;

  if (series.length > max) {
    return (
      <ChartCard {...card} height="auto">
        <p role="alert" className="text-sm text-deva-ink">
          {`Se pueden comparar hasta ${max} series y llegaron ${series.length}. Elegí menos o juntá el resto en «Otros».`}
        </p>
      </ChartCard>
    );
  }

  const read = (row: R, key: string) => {
    const value = (row as Record<string, unknown>)[key];
    return typeof value === 'number' && Number.isFinite(value) ? value : null;
  };
  // El color sale del lugar en la lista completa: apagar una no repinta a las demás.
  const all = series.map((item, index) => ({
    ...item,
    color: chartColor(index),
    values: data.map((row) => read(row, item.key)),
  }));
  const labels = data.map((row) => (xFormat ? xFormat(row[x], row) : String(row[x] ?? '')));
  const format = (value: number | null) => (value === null ? '—' : (yFormat ?? plain)(value));
  const visible = all.filter((item) => !off.includes(item.key));
  const nothing = !all.some((item) => item.values.some((value) => value !== null));

  const rows: Row[] = labels.map((label, index) => {
    const suffix = labelSuffix?.(index);
    return { index, label: suffix ? `${label} (${suffix})` : label };
  });

  return (
    <ChartCard<Row>
      {...card}
      loading={loading}
      series={series}
      hidden={off}
      legendMark={legendMark}
      onToggleSeries={(key) => {
        setOwnHidden(off.includes(key) ? off.filter((other) => other !== key) : [...off, key]);
        onToggleSeries?.(key);
      }}
      empty={nothing ? empty : undefined}
      table={{
        rows,
        columns: [
          { key: 'x', header: xLabel, cell: (row) => row.label },
          ...visible.map((item) => ({
            key: `s-${item.key}`,
            header: item.label,
            numeric: true,
            cell: (row: Row) => format(item.values[row.index]),
          })),
        ],
      }}
    >
      {nothing ? null : draw({ labels, series: visible, format, axisFormat: yFormat ?? compactNumber })}
    </ChartCard>
  );
}
