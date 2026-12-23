import { CartesianGrid, Line, LineChart as RechartsLineChart, XAxis, YAxis } from 'recharts';
import { ChartShell, type ChartProps, type Plotted } from './ChartShell';
import { Plot, useWidth } from './Plot';
import { axisRoom, niceTicks, textWidth, tickIndexes } from './scale';

export interface LineChartProps<R extends object> extends ChartProps<R> {
  /** El último punto todavía no cerró: tramo punteado, punto hueco y este texto («Mes en curso»). */
  partialLast?: string;
  /** Límites del eje vertical. Sin esto arranca en 0. */
  yDomain?: [number, number];
}

const TOP = 8;
const X_AXIS = 24;
const NOTE = 20;

/** Las marcas redondas de adentro, más los dos límites pedidos. */
function boundedTicks([low, high]: [number, number], integers: boolean) {
  const all = niceTicks(low, high, integers);
  const margin = (all[1] - all[0]) / 2;
  return [low, ...all.filter((tick) => tick - low >= margin && high - tick >= margin), high];
}

function Lines({
  title,
  height,
  plotted,
  partialLast,
  yDomain,
}: {
  title: string;
  height: number;
  plotted: Plotted;
  partialLast?: string;
  yDomain?: [number, number];
}) {
  const [ref, width] = useWidth();
  const { labels, series, format, axisFormat } = plotted;
  const count = labels.length;
  const numbers = series.flatMap((item) => item.values).filter((value): value is number => value !== null);
  const integers = numbers.every(Number.isInteger);
  const ticks = yDomain
    ? boundedTicks(yDomain, integers)
    : niceTicks(Math.min(0, ...numbers), Math.max(0, ...numbers), integers);
  const low = ticks[0];
  const high = ticks[ticks.length - 1];
  const axisWidth = Math.max(
    ...ticks.map((tick) => axisRoom(axisFormat(tick))),
    // La primera etiqueta va centrada en el borde del dibujo: necesita su mitad.
    textWidth(labels[0]) / 2 + 2,
  );
  const inner = height - TOP - X_AXIS;
  const yOf = (value: number) => TOP + (1 - (value - low) / (high - low)) * inner;

  // Nombres al final de cada línea: de dos a cuatro, sólo si hay lugar y no se enciman.
  const ends = series.map((item) => item.values[count - 1]);
  const nameWidth = Math.max(0, ...series.map((item) => textWidth(item.label)));
  const heights = ends.map((value) => (value === null ? 0 : yOf(value))).sort((a, b) => a - b);
  const named =
    series.length >= 2 &&
    series.length <= 4 &&
    width >= 480 &&
    nameWidth <= 140 &&
    ends.every((value) => value !== null) &&
    heights.every((y, i) => i === 0 || y - heights[i - 1] >= 16);

  const right = named ? nameWidth + 12 : textWidth(labels[count - 1]) / 2 + 2;
  const plotWidth = Math.max(1, width - axisWidth - right);
  const xOf = (i: number) => axisWidth + (count > 1 ? (i * plotWidth) / (count - 1) : plotWidth / 2);
  const labelWidth = Math.max(...labels.map(textWidth)) + 12;
  const xTicks = tickIndexes(count, Math.floor(plotWidth / labelWidth) + 1);

  const cut = partialLast !== undefined;
  const rows = labels.map((_, i) => {
    const row: Record<string, number | null> = { i };
    for (const item of series) {
      row[item.key] = cut && i === count - 1 ? null : item.values[i];
      if (cut) row[`${item.key}-parcial`] = i >= count - 2 ? item.values[i] : null;
    }
    return row;
  });

  const dot =
    (values: (number | null)[], color: string, partial: boolean) =>
    // `any`: recharts no exporta el tipo de estas props.
    ({ cx, cy, index }: any) => {
      const last = partialLast !== undefined && index === count - 1;
      const alone = values[index - 1] == null && values[index + 1] == null;
      const show = values[index] !== null && (count <= 24 || alone || last) && (partial ? last : !(cut && last));
      if (!show) return <g key={index} />;
      return (
        <circle
          key={index}
          data-dot={last ? 'hueco' : 'lleno'}
          cx={cx}
          cy={cy}
          r={5}
          strokeWidth={2}
          fill={last ? 'var(--deva-surface)' : color}
          stroke={last ? color : 'var(--deva-surface)'}
        />
      );
    };

  const suffix = (i: number) => (partialLast !== undefined && i === count - 1 ? partialLast : undefined);

  return (
    <>
      <Plot
        plotRef={ref}
        title={title}
        count={count}
        width={width}
        height={height}
        indexAt={(x) =>
          count > 1 ? Math.min(count - 1, Math.max(0, Math.round(((x - axisWidth) * (count - 1)) / plotWidth))) : 0
        }
        anchor={(i) => ({ x: xOf(i), y: TOP })}
        guide={(i) => ({ left: xOf(i), top: TOP, height: inner })}
        guideClass="w-px bg-deva-ink-soft/50"
        heading={(i) => (suffix(i) ? `${labels[i]} · ${suffix(i)}` : labels[i])}
        rows={(i) => series.map((item) => ({ ...item, value: item.values[i] }))}
        format={format}
        announce={(i) =>
          `${labels[i]}${suffix(i) ? ` (${suffix(i)})` : ''}: ${series
            .map((item) => `${item.label} ${item.values[i] === null ? 'Sin dato' : format(item.values[i])}`)
            .join(', ')}`
        }
      >
        <RechartsLineChart
          width={width}
          height={height}
          data={rows}
          margin={{ top: TOP, right, bottom: 0, left: 0 }}
          accessibilityLayer={false}
        >
          <CartesianGrid vertical={false} stroke="var(--deva-line)" />
          <XAxis
            dataKey="i"
            height={X_AXIS}
            ticks={xTicks}
            interval={0}
            tickLine={false}
            stroke="var(--deva-line)"
            tick={({ x, y, payload }: any) => (
              <text data-tick="x" x={x} y={y} dy={10} textAnchor="middle" fill="var(--deva-ink-soft)">
                {labels[payload.value]}
              </text>
            )}
          />
          <YAxis
            type="number"
            width={axisWidth}
            domain={[low, high]}
            ticks={ticks}
            interval={0}
            allowDataOverflow
            tickLine={false}
            axisLine={false}
            tick={({ y, payload }: any) => (
              <text
                data-tick="y"
                x={axisWidth - 6}
                y={y}
                dy={4}
                textAnchor="end"
                fill="var(--deva-ink-soft)"
                className="tabular-nums"
              >
                {axisFormat(payload.value)}
              </text>
            )}
          />
          {series.flatMap((item) => {
            const common = {
              stroke: item.color,
              strokeWidth: 2,
              strokeLinecap: 'round',
              strokeLinejoin: 'round',
              activeDot: false,
              isAnimationActive: false,
            } as const;
            const line = (
              <Line {...common} key={item.key} dataKey={item.key} dot={dot(item.values, item.color, false)} />
            );
            if (!cut) return [line];
            return [
              line,
              <Line
                {...common}
                key={`${item.key}-parcial`}
                dataKey={`${item.key}-parcial`}
                strokeDasharray="4 5"
                dot={dot(item.values, item.color, true)}
              />,
            ];
          })}
        </RechartsLineChart>
        {named &&
          series.map((item, i) => (
            <span
              key={item.key}
              data-end-label=""
              style={{ left: width - right + 10, top: yOf(ends[i]!) - 8 }}
              className="absolute leading-4 whitespace-nowrap"
            >
              {item.label}
            </span>
          ))}
      </Plot>
      {partialLast !== undefined && (
        <p style={{ height: NOTE }} className="flex items-end gap-1.5 text-xs text-deva-ink-soft">
          <span aria-hidden="true" className="mb-2 w-4 border-t-2 border-dashed border-current" />
          {partialLast}
        </p>
      )}
    </>
  );
}

/** Líneas en el tiempo, hasta 6 series. Reemplaza las líneas dibujadas a mano y las de recharts sueltas. */
export function LineChart<R extends object>({
  partialLast,
  yDomain,
  height = 280,
  xLabel = 'Período',
  ...props
}: LineChartProps<R>) {
  return (
    <ChartShell
      {...(props as ChartProps<R>)}
      xLabel={xLabel}
      height={height}
      max={6}
      legendMark="line"
      labelSuffix={(i) => (partialLast !== undefined && i === props.data.length - 1 ? partialLast : undefined)}
      draw={(plotted) => (
        <Lines
          title={props.title}
          height={partialLast === undefined ? height : height - NOTE}
          plotted={plotted}
          partialLast={partialLast}
          yDomain={yDomain}
        />
      )}
    />
  );
}
