import { Bar, BarChart as RechartsBarChart, CartesianGrid, XAxis, YAxis } from 'recharts';
import { ChartShell, type ChartProps, type Plotted } from './ChartShell';
import { Plot, useWidth } from './Plot';
import { axisRoom, niceTicks, textWidth, tickIndexes } from './scale';

export interface BarChartProps<R extends object> extends ChartProps<R> {
  /** `vertical`: columnas. `horizontal`: barras acostadas, para nombres largos. */
  layout?: 'vertical' | 'horizontal';
  /** Un tramo arriba del otro (hasta 6 series; una al lado de la otra, hasta 3). */
  stacked?: boolean;
  /** Con una sola serie: esa fila en el color de acción y el resto apagadas. */
  highlight?: (row: R) => boolean;
}

const X_AXIS = 24;
const GAP = 2;
const MAX_BAR = 24;

type Side = 'top' | 'bottom' | 'left' | 'right';

/** Rectángulo con las dos puntas de un lado redondeadas. */
function barPath(x: number, y: number, w: number, h: number, r: number, side: Side) {
  const [tl, tr, br, bl] = {
    top: [r, r, 0, 0],
    right: [0, r, r, 0],
    bottom: [0, 0, r, r],
    left: [r, 0, 0, r],
  }[side];
  const arc = (radius: number, dx: number, dy: number) => (radius ? `a${radius},${radius} 0 0 1 ${dx},${dy}` : '');
  return [
    `M${x + tl},${y}`,
    `H${x + w - tr}`,
    arc(tr, tr, tr),
    `V${y + h - br}`,
    arc(br, -br, br),
    `H${x + bl}`,
    arc(bl, -bl, -bl),
    `V${y + tl}`,
    arc(tl, tl, -tl),
    'Z',
  ].join('');
}

function Bars({
  title,
  height,
  plotted,
  horizontal,
  stacked,
  labelled,
  highlighted,
}: {
  title: string;
  height: number;
  plotted: Plotted;
  horizontal: boolean;
  stacked: boolean;
  /** Una sola serie en todo el gráfico: admite el valor en la punta y destacar. */
  labelled: boolean;
  highlighted?: boolean[];
}) {
  const [ref, width] = useWidth();
  const { labels, series, format, axisFormat } = plotted;
  const count = labels.length;
  const sums = labels.flatMap((_, i) => {
    const values = series.map((item) => item.values[i] ?? 0);
    if (!stacked) return values;
    return [
      values.filter((v) => v > 0).reduce((a, b) => a + b, 0),
      values.filter((v) => v < 0).reduce((a, b) => a + b, 0),
    ];
  });
  const integers = series.every((item) => item.values.every((v) => v === null || Number.isInteger(v)));
  const ticks = niceTicks(Math.min(0, ...sums), Math.max(0, ...sums), integers);
  const domain: [number, number] = [ticks[0], ticks[ticks.length - 1]];
  const negative = domain[0] < 0;

  const valueWidth = labelled
    ? Math.max(0, ...series[0].values.map((v) => (v === null ? 0 : textWidth(format(v)))))
    : 0;
  const fewEnough = labelled && count <= 12;

  // Ancho del eje de la izquierda: las categorías (acostadas) o los números.
  const longest = Math.max(...labels.map(textWidth));
  const categoryWidth = Math.min(longest, width * 0.4);
  const chars = Math.max(2, Math.floor(categoryWidth / 7));
  const short = (label: string) => (label.length > chars ? `${label.slice(0, chars - 1).trimEnd()}…` : label);
  const axisWidth = horizontal
    ? categoryWidth + 10 + (negative && fewEnough ? valueWidth : 0)
    : Math.max(...ticks.map((tick) => axisRoom(axisFormat(tick))));
  // La última categoría va centrada en su columna: si es más ancha que ella, necesita lugar a la derecha.
  const overflow = textWidth(labels[count - 1]) / 2 - (width - axisWidth) / count / 2;
  const right = horizontal
    ? Math.max(textWidth(axisFormat(domain[1])) / 2, fewEnough ? valueWidth + 8 : 0) + 2
    : Math.max(4, overflow + 4);
  const top = !horizontal && fewEnough ? 18 : 8;
  const xAxisHeight = !horizontal && negative && fewEnough ? X_AXIS + 14 : X_AXIS;

  const plotWidth = Math.max(1, width - axisWidth - right);
  const plotHeight = height - top - xAxisHeight;
  const band = (horizontal ? plotHeight : plotWidth) / count;
  const perBand = stacked ? 1 : Math.max(1, series.length);
  const barSize = Math.min(MAX_BAR, Math.max(1, Math.floor((band * 0.8 - GAP * (perBand - 1)) / perBand)));
  const showValues = fewEnough && (horizontal || valueWidth <= band);

  const categoryTicks = horizontal
    ? tickIndexes(count, Math.floor(plotHeight / 16))
    : tickIndexes(count, Math.floor(plotWidth / (longest + 12)));
  const valueTicks = horizontal
    ? tickIndexes(
        ticks.length,
        Math.floor(plotWidth / (Math.max(...ticks.map((t) => textWidth(axisFormat(t)))) + 12)),
      ).map((i) => ticks[i])
    : ticks;

  const rows = labels.map((_, i) => {
    const row: Record<string, number | null> = { i };
    for (const item of series) row[item.key] = item.values[i];
    return row;
  });

  const bandStart = (i: number) => (horizontal ? top : axisWidth) + i * band;

  const shape =
    (seriesIndex: number) =>
    // `any`: recharts no exporta el tipo de estas props.
    (props: any) => {
      // La fila, por su dato: `props.index` se corre cuando recharts saltea las que no tienen valor.
      const index: number = props.payload.i;
      const item = series[seriesIndex];
      const value = item.values[index];
      if (value === null) return <g />;
      let x = Math.min(props.x, props.x + props.width);
      let y = Math.min(props.y, props.y + props.height);
      let w = Math.abs(props.width);
      let h = Math.abs(props.height);
      const up = value >= 0;
      const sameSide = (other: (typeof series)[number]) =>
        up ? (other.values[index] ?? 0) > 0 : (other.values[index] ?? 0) < 0;
      const isEnd = !stacked || !series.slice(seriesIndex + 1).some(sameSide);
      // Entre tramos apilados quedan 2 px: se le sacan al tramo de más lejos del cero.
      if (stacked && series.slice(0, seriesIndex).some(sameSide)) {
        if (horizontal) {
          w = Math.max(1, w - GAP);
          if (up) x += GAP;
        } else {
          h = Math.max(1, h - GAP);
          if (!up) y += GAP;
        }
      }
      const radius = isEnd ? Math.min(4, horizontal ? w : h, (horizontal ? h : w) / 2) : 0;
      const side: Side = horizontal ? (up ? 'right' : 'left') : up ? 'top' : 'bottom';
      const tone = highlighted ? (highlighted[index] ? 'destacada' : 'apagada') : undefined;
      return (
        <g>
          {value !== 0 && (
            <path
              data-bar=""
              data-tone={tone}
              data-x={x}
              data-y={y}
              data-width={w}
              data-height={h}
              data-round={radius}
              d={barPath(x, y, w, h, radius, side)}
              fill={tone ? (tone === 'destacada' ? 'var(--deva-action)' : 'var(--deva-ink-soft)') : item.color}
              fillOpacity={tone === 'apagada' ? 0.4 : undefined}
            />
          )}
          {showValues && (
            <text
              data-value=""
              x={horizontal ? (up ? x + w + 6 : x - 6) : x + w / 2}
              y={horizontal ? y + h / 2 + 4 : up ? y - 5 : y + h + 13}
              textAnchor={horizontal ? (up ? 'start' : 'end') : 'middle'}
              fill="var(--deva-ink-soft)"
              className="tabular-nums"
            >
              {format(value)}
            </text>
          )}
        </g>
      );
    };

  const categoryTick = ({ x, y, payload }: any) =>
    horizontal ? (
      <text data-tick="y" x={categoryWidth} y={y} dy={4} textAnchor="end" fill="var(--deva-ink-soft)">
        {short(labels[payload.value])}
      </text>
    ) : (
      <text data-tick="x" x={x} y={y} dy={xAxisHeight - 14} textAnchor="middle" fill="var(--deva-ink-soft)">
        {labels[payload.value]}
      </text>
    );
  const valueTick = ({ x, y, payload }: any) => (
    <text
      data-tick={horizontal ? 'x' : 'y'}
      x={horizontal ? x : axisWidth - 6}
      y={y}
      dy={horizontal ? 10 : 4}
      textAnchor={horizontal ? 'middle' : 'end'}
      fill="var(--deva-ink-soft)"
      className="tabular-nums"
    >
      {axisFormat(payload.value)}
    </text>
  );
  const categoryAxis = {
    dataKey: 'i',
    type: 'category',
    ticks: categoryTicks,
    interval: 0,
    tickLine: false,
    stroke: 'var(--deva-line)',
    tick: categoryTick,
  } as const;
  const valueAxis = {
    type: 'number',
    domain,
    ticks: valueTicks,
    interval: 0,
    tickLine: false,
    axisLine: false,
    tick: valueTick,
  } as const;

  return (
    <Plot
      plotRef={ref}
      title={title}
      count={count}
      width={width}
      height={height}
      horizontal={horizontal}
      indexAt={(x, y) =>
        Math.min(count - 1, Math.max(0, Math.floor(((horizontal ? y - top : x - axisWidth) || 0) / band)))
      }
      anchor={(i) => (horizontal ? { x: width, y: bandStart(i) + band / 2 } : { x: bandStart(i) + band / 2, y: top })}
      guide={(i) =>
        horizontal
          ? { top: bandStart(i), height: band, left: axisWidth, width: plotWidth }
          : { left: bandStart(i), width: band, top, height: plotHeight }
      }
      guideClass="bg-deva-action/10"
      heading={(i) => labels[i]}
      rows={(i) =>
        series.map((item) => ({
          ...item,
          value: item.values[i],
          color: highlighted ? (highlighted[i] ? 'var(--deva-action)' : 'var(--deva-ink-soft)') : item.color,
        }))
      }
      format={format}
      announce={(i) =>
        `${labels[i]}: ${series
          .map((item) => `${item.label} ${item.values[i] === null ? 'Sin dato' : format(item.values[i])}`)
          .join(', ')}`
      }
    >
      <RechartsBarChart
        width={width}
        height={height}
        data={rows}
        layout={horizontal ? 'vertical' : 'horizontal'}
        margin={{ top, right, bottom: 0, left: 0 }}
        barGap={GAP}
        accessibilityLayer={false}
      >
        <CartesianGrid vertical={horizontal} horizontal={!horizontal} stroke="var(--deva-line)" />
        {horizontal ? <XAxis {...valueAxis} height={xAxisHeight} /> : <XAxis {...categoryAxis} height={xAxisHeight} />}
        {horizontal ? <YAxis {...categoryAxis} width={axisWidth} /> : <YAxis {...valueAxis} width={axisWidth} />}
        {series.map((item, index) => (
          <Bar
            key={item.key}
            dataKey={item.key}
            stackId={stacked ? 'pila' : undefined}
            barSize={barSize}
            shape={shape(index)}
            isAnimationActive={false}
          />
        ))}
      </RechartsBarChart>
    </Plot>
  );
}

/** Columnas o barras, desde 0. Reemplaza las barras hechas con `div` y las de los paneles de estadísticas. */
export function BarChart<R extends object>({
  layout = 'vertical',
  stacked = false,
  highlight,
  height = 280,
  xLabel = 'Categoría',
  ...props
}: BarChartProps<R>) {
  const single = props.series.length === 1;
  return (
    <ChartShell
      {...(props as ChartProps<R>)}
      xLabel={xLabel}
      height={height}
      max={stacked ? 6 : 3}
      legendMark="rect"
      draw={(plotted) => (
        <Bars
          title={props.title}
          height={height}
          plotted={plotted}
          horizontal={layout === 'horizontal'}
          stacked={stacked}
          labelled={single}
          highlighted={single && highlight ? props.data.map(highlight) : undefined}
        />
      )}
    />
  );
}
