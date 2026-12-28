import * as react from 'react';
import { C as ChartCardProps, a as ChartSeries } from './ChartCard-BxxYhpaW.cjs';

interface ChartProps<R extends object> extends Pick<ChartCardProps, 'title' | 'description' | 'actions' | 'footnote' | 'loading' | 'error' | 'onRetry' | 'empty' | 'hidden' | 'onToggleSeries' | 'headingLevel' | 'className'> {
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

interface LineChartProps<R extends object> extends ChartProps<R> {
    /** El último punto todavía no cerró: tramo punteado, punto hueco y este texto («Mes en curso»). */
    partialLast?: string;
    /** Límites del eje vertical. Sin esto arranca en 0. */
    yDomain?: [number, number];
}
/** Líneas en el tiempo, hasta 6 series. Reemplaza las líneas dibujadas a mano y las de recharts sueltas. */
declare function LineChart<R extends object>({ partialLast, yDomain, height, xLabel, ...props }: LineChartProps<R>): react.JSX.Element;

interface BarChartProps<R extends object> extends ChartProps<R> {
    /** `vertical`: columnas. `horizontal`: barras acostadas, para nombres largos. */
    layout?: 'vertical' | 'horizontal';
    /** Un tramo arriba del otro (hasta 6 series; una al lado de la otra, hasta 3). */
    stacked?: boolean;
    /** Con una sola serie: esa fila en el color de acción y el resto apagadas. */
    highlight?: (row: R) => boolean;
}
/** Columnas o barras, desde 0. Reemplaza las barras hechas con `div` y las de los paneles de estadísticas. */
declare function BarChart<R extends object>({ layout, stacked, highlight, height, xLabel, ...props }: BarChartProps<R>): react.JSX.Element;

export { BarChart, type BarChartProps, type ChartProps, ChartSeries, LineChart, type LineChartProps };
