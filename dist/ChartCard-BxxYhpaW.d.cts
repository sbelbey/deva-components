import * as react from 'react';
import { ReactNode, HTMLAttributes } from 'react';

interface DataTableColumn<T> {
    key: string;
    header: ReactNode;
    /** Qué se dibuja en la celda de cada fila. Las celdas de dos líneas son `<Cell primary secondary />`. */
    cell: (row: T) => ReactNode;
    /** Clases de la columna (por ejemplo `w-48`): van en la cabecera y en cada celda. */
    className?: string;
    /** Nombre de la columna cuando `header` no es texto. */
    headerLabel?: string;
    /** Vale para la cabecera, las celdas y el pie. */
    align?: 'start' | 'center' | 'end';
    /** Al final y con cifras de igual ancho, para comparar en columna. */
    numeric?: boolean;
    width?: number | string;
    /** En píxeles, de la celda entera. */
    minWidth?: number;
    maxWidth?: number;
    /** Una sola línea, con puntos suspensivos y el texto entero en `title`. */
    noWrap?: boolean;
    /** Con esto la columna se puede ordenar. Lo vacío queda siempre al final. */
    sortValue?: (row: T) => string | number | boolean | Date | null | undefined;
    /** Primer sentido al hacer clic en la cabecera (`asc` por defecto). */
    sortFirst?: 'asc' | 'desc';
    /** Fila de totales al pie. La función recibe todas las filas, no sólo la página. */
    footer?: ReactNode | ((rows: readonly T[]) => ReactNode);
    hidden?: boolean;
}
interface DataTableSort {
    key: string;
    direction: 'asc' | 'desc';
}
interface DataTableSelection<T> {
    /** Ids marcados. Puede traer ids que no están en `rows` (otra página del servidor): se conservan. */
    selected: readonly string[];
    onChange: (ids: string[]) => void;
    isRowSelectable?: (row: T) => boolean;
    /** Qué es la fila en el nombre de su casilla: «orden 245» se lee «Marcar orden 245». */
    label?: (row: T) => string;
    /** Por qué una fila no se puede marcar (globito sobre su casilla apagada). */
    selectableReason?: (row: T) => string | undefined;
    /** Lo que dice la barra con algo marcado («3 pacientes»). Por defecto, «Selección: 3». */
    countLabel?: (count: number) => string;
}
interface DataTablePagination {
    pageSize: number;
    /** Con dos o más, el pie deja elegir las filas por página. */
    pageSizeOptions?: readonly number[];
    /** Desde 1. Sólo si se quiere controlar la página. */
    page?: number;
    onPageChange?: (page: number) => void;
    /** El tamaño que se eligió, para que la app lo recuerde. Si después cambia `pageSize`, manda ése. */
    onPageSizeChange?: (size: number) => void;
}
type DataTableTone = 'warn' | 'danger' | 'ok' | 'muted';
type DataTableDensity = 'normal' | 'compact';
interface DataTableProps<T> {
    columns: readonly DataTableColumn<T>[];
    rows: readonly T[];
    rowKey: (row: T) => string;
    /**
     * Si está, la fila se abre con clic o Enter y muestra la flecha al final. No la abren los controles de adentro
     * (botones, links, campos, `[data-no-row-click]`) ni seleccionar texto para copiarlo.
     */
    onRowClick?: (row: T) => void;
    /** Qué se ve si no hay filas (mensaje y, si hace falta, «Limpiar filtros»). */
    empty?: ReactNode;
    /** Con filas, se atenúan y se ve una línea fina arriba. Sin filas, renglones de carga. */
    loading?: boolean;
    /** Aviso de error dentro de la tabla; las filas que haya se siguen viendo debajo. */
    error?: string;
    onRetry?: () => void;
    /** Pie de la tabla (paginado del servidor, con `Pagination`). */
    footer?: ReactNode;
    /** Nombre de la tabla para lectores de pantalla. */
    label: string;
    /** Título visible arriba de la tabla. */
    caption?: ReactNode;
    defaultSort?: DataTableSort | null;
    /** Orden controlado (`null`: sin orden). */
    sort?: DataTableSort | null;
    onSortChange?: (sort: DataTableSort | null) => void;
    /** Todas las filas en el orden que se ve, para imprimir o exportar. Avisa sólo cuando cambian. */
    onSortedRowsChange?: (rows: readonly T[]) => void;
    /** Nombre de la fila para lectores («Orden 245, Pérez Ana»). */
    rowLabel?: (row: T) => string;
    /** La fila que está abierta en la ficha lateral: queda resaltada. */
    isRowActive?: (row: T) => boolean;
    /**
     * Fondo suave de la fila. El color no puede ser la única señal: lo que avisa tiene que estar también escrito (o con
     * ícono) en alguna celda.
     */
    rowTone?: (row: T) => DataTableTone | null | undefined;
    selection?: DataTableSelection<T>;
    /** Acciones sobre lo marcado; con algo marcado aparecen sobre la cabecera. */
    selectionBar?: ReactNode | ((ids: readonly string[]) => ReactNode);
    /** La tabla pagina lo que recibe. */
    pagination?: DataTablePagination;
    /** Ancho mínimo de la tabla en píxeles (760 por defecto); si no entra, scrollea de costado. */
    minWidth?: number | string;
    /** Scroll adentro, con la cabecera y los totales pegados. */
    maxHeight?: number | string;
    /** Alto mínimo de fila: 56 px (`normal`) o 40 px (`compact`). */
    density?: DataTableDensity;
    /** Filas que se abren: qué se ve debajo. */
    renderExpanded?: (row: T) => ReactNode;
    /** Ids abiertos, para controlarlo. */
    expanded?: readonly string[];
    onExpandedChange?: (ids: string[]) => void;
}

interface ChartSeries {
    key: string;
    label: string;
}
interface ChartTable<R> {
    columns: readonly DataTableColumn<R>[];
    rows: readonly R[];
    /** Por defecto, el lugar de la fila. */
    rowKey?: (row: R) => string;
}
interface ChartCardProps<R = any> extends Omit<HTMLAttributes<HTMLElement>, 'title' | 'onClick' | 'hidden'> {
    title: string;
    /** Qué se mide y en qué período. */
    description?: ReactNode;
    /** Botones a la derecha del título. */
    actions?: ReactNode;
    /** Con dos o más, la tarjeta dibuja la leyenda. El color sale del lugar en esta lista. */
    series?: readonly ChartSeries[];
    /** Series apagadas. */
    hidden?: readonly string[];
    /** Con esto la leyenda apaga y prende series. */
    onToggleSeries?: (key: string) => void;
    /** Forma de la marca de color de la leyenda. */
    legendMark?: 'line' | 'rect';
    /** Leyenda propia, en lugar de la automática. */
    legend?: ReactNode;
    /** Los mismos datos del dibujo: suma «Ver como tabla». */
    table?: ChartTable<R>;
    loading?: boolean;
    error?: string;
    onRetry?: () => void;
    /** Si no hay nada que dibujar, el texto que se ve en su lugar. */
    empty?: string;
    /** Alto del dibujo (y de la tabla). `auto`: lo que mida el contenido. */
    height?: number | 'auto';
    footnote?: ReactNode;
    /** Nivel del encabezado del título (3 por defecto). */
    headingLevel?: 1 | 2 | 3 | 4 | 5 | 6;
}
/** La tarjeta de un gráfico: título, leyenda, «Ver como tabla», carga, error y vacío. No dibuja: recibe el dibujo. */
declare function ChartCard<R>({ title, description, actions, series, hidden, onToggleSeries, legendMark, legend, table, loading, error, onRetry, empty, height, footnote, headingLevel, className, children, ...rest }: ChartCardProps<R>): react.JSX.Element;

export { type ChartCardProps as C, type DataTableProps as D, type ChartSeries as a, ChartCard as b, type ChartTable as c, type DataTableColumn as d, type DataTableDensity as e, type DataTablePagination as f, type DataTableSelection as g, type DataTableSort as h, type DataTableTone as i };
