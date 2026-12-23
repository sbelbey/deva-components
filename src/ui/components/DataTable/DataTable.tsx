import { Fragment, useEffect, useId, useMemo, useRef, useState, type KeyboardEvent, type ReactNode } from 'react';
import { Alert } from '../../primitives/Alert';
import { Button } from '../../primitives/Button';
import { cx } from '../../primitives/cx';
import { IconButton } from '../../primitives/IconButton';
import { ChevronRightIcon } from '../../primitives/icons';
import { Skeleton } from '../../primitives/Skeleton';
import { Pagination } from '../Pagination';
import { alignOf, CELL_HEIGHT, CELL_PADDING, cellContent, columnClasses, columnStyle } from './columns';
import { opensRow } from './rowClick';
import { SelectCell } from './SelectCell';
import { sameRows, sortRows } from './sort';
import { TableHead } from './TableHead';
import type { DataTableColumn, DataTableProps, DataTableSort, DataTableTone } from './types';
import { usePagination } from './usePagination';
import { useRowFocus } from './useRowFocus';
import { useScrollEdges } from './useScrollEdges';
import { useSelection } from './useSelection';

/** Celda de dos líneas: lo principal en negrita y el detalle debajo. */
export function Cell({ primary, secondary }: { primary: ReactNode; secondary?: ReactNode }) {
  return (
    <>
      <div className="text-sm font-semibold text-deva-ink">{primary}</div>
      {secondary && <div className="text-xs text-deva-ink-soft">{secondary}</div>}
    </>
  );
}

const TONES: Record<DataTableTone, string> = {
  warn: 'bg-deva-warn-bg',
  danger: 'bg-deva-danger-bg',
  ok: 'bg-deva-ok-bg',
  muted: 'bg-deva-surface-2',
};

const SKELETON_ROWS = 6;

/** El renglón de carga va del mismo lado que lo que va a llegar. */
function skeletonSide<T>(column: DataTableColumn<T>) {
  const align = alignOf(column);
  return align === 'end' ? 'ml-auto' : align === 'center' ? 'mx-auto' : undefined;
}

/**
 * Tabla sobre una sola superficie con un borde fino: sin sombra ni cajas anidadas. Ordena, pagina, marca, abre filas y
 * muestra totales, carga y error. Reemplaza las grillas (`DataGrid`) y las tablas de MUI.
 */
export function DataTable<T>(props: DataTableProps<T>) {
  const {
    columns,
    rows,
    rowKey,
    onRowClick,
    empty,
    loading = false,
    error,
    onRetry,
    footer,
    label,
    caption,
    onSortedRowsChange,
    rowLabel,
    isRowActive,
    rowTone,
    selection,
    selectionBar,
    pagination,
    minWidth = 760,
    maxHeight,
    density = 'normal',
    renderExpanded,
    onExpandedChange,
  } = props;
  const baseId = useId();
  const visible = columns.filter((column) => !column.hidden);

  const [ownSort, setOwnSort] = useState<DataTableSort | null>(props.defaultSort ?? null);
  const sort = props.sort !== undefined ? props.sort : ownSort;
  const changeSort = (next: DataTableSort | null) => {
    setOwnSort(next);
    props.onSortChange?.(next);
  };
  const sorted = useMemo(() => sortRows(rows, columns, sort), [rows, columns, sort]);

  const notified = useRef<readonly T[]>();
  useEffect(() => {
    if (!onSortedRowsChange) return;
    const previous = notified.current;
    notified.current = sorted;
    if (!previous || !sameRows(previous, sorted)) onSortedRowsChange(sorted);
  });

  const pages = usePagination(pagination, sorted.length, sort ? `${sort.key} ${sort.direction}` : '');
  const shown = pagination ? sorted.slice(pages.start, pages.start + pages.size) : sorted;

  const marks = useSelection(selection, sorted, rowKey);
  const marking = Boolean(selection) && marks.selected.length > 0;

  const [ownExpanded, setOwnExpanded] = useState<readonly string[]>([]);
  const expanded = props.expanded ?? ownExpanded;
  const toggleExpanded = (key: string) => {
    const next = expanded.includes(key) ? expanded.filter((other) => other !== key) : [...expanded, key];
    setOwnExpanded(next);
    onExpandedChange?.(next);
  };

  const keys = shown.map(rowKey);
  const activeRow = isRowActive && shown.find(isRowActive);
  const focus = useRowFocus(keys, activeRow ? rowKey(activeRow) : undefined);
  const scroll = useScrollEdges();

  const leading = (selection ? 1 : 0) + (renderExpanded ? 1 : 0);
  const span = leading + visible.length + (onRowClick ? 1 : 0);
  const cellHeight = CELL_HEIGHT[density];
  const sticky = maxHeight !== undefined;
  // Pegados abajo, los totales necesitan fondo y su propia línea.
  const pinnedFoot = sticky ? 'bg-deva-surface shadow-[inset_0_1px_0_var(--deva-line)]' : undefined;
  const hasFooter = rows.length > 0 && visible.some((column) => column.footer !== undefined);

  // Lo que estaba seleccionado al apretar el botón del mouse.
  const selectedOnPress = useRef('');

  const handleKeyDown = (event: KeyboardEvent<HTMLTableRowElement>, row: T, key: string) => {
    // Sólo con el foco en la fila: las teclas de un botón o de un campo de adentro son de ellos.
    if (event.target !== event.currentTarget || event.ctrlKey || event.metaKey || event.altKey) return;
    if (focus.move(event, key)) return;
    if (event.key === 'Enter') {
      // Sin esto, el Enter llega al botón que reciba el foco al abrirse la ficha.
      event.preventDefault();
      onRowClick!(row);
    } else if (event.key === ' ' && selection) {
      event.preventDefault();
      if (marks.canSelect(row)) marks.toggle(key, !marks.isSelected(key), event.shiftKey);
    }
  };

  const dataRow = (row: T, index: number) => {
    const key = keys[index];
    const position = (pagination ? pages.start : 0) + index + 1;
    const name = rowLabel?.(row) ?? `fila ${position}`;
    const active = Boolean(isRowActive?.(row));
    const marked = Boolean(selection) && marks.isSelected(key);
    const tone = rowTone?.(row) ?? undefined;
    const open = Boolean(renderExpanded) && expanded.includes(key);
    const detailId = `${baseId}-detail-${position}`;
    const background = active ? 'bg-deva-action/20' : marked ? 'bg-deva-action/10' : tone && TONES[tone];
    const selectable = marks.canSelect(row);
    // `*:align-middle`: un estado con ícono (una caja en línea) se centra como el texto.
    const cell = cx(cellHeight, CELL_PADDING[density], '*:align-middle');
    return (
      <Fragment key={key}>
        <tr
          data-row-key={key}
          data-tone={tone}
          data-active={active ? '' : undefined}
          aria-current={active ? 'true' : undefined}
          aria-label={rowLabel?.(row)}
          tabIndex={onRowClick ? (key === focus.tabKey ? 0 : -1) : undefined}
          onMouseDown={() => {
            selectedOnPress.current = String(window.getSelection());
          }}
          onClick={
            onRowClick
              ? (event) => {
                  const before = selectedOnPress.current;
                  selectedOnPress.current = '';
                  if (opensRow(event.target, event.currentTarget, before)) onRowClick(row);
                }
              : undefined
          }
          onKeyDown={onRowClick ? (event) => handleKeyDown(event, row, key) : undefined}
          {...focus.trackFocus(key)}
          className={cx(
            'border-b border-deva-line last:border-b-0',
            background,
            // La fila abierta tiene además una marca al costado: no depende sólo del color.
            active && '[&>td:first-child]:shadow-[inset_3px_0_0_var(--deva-action)]',
            onRowClick &&
              'cursor-pointer focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-deva-action',
            onRowClick && (background ? 'hover:brightness-95' : 'hover:bg-deva-surface-2'),
          )}
        >
          {selection && (
            <SelectCell
              label={`Marcar ${selection.label?.(row) ?? name}`}
              checked={marked}
              disabled={!selectable}
              reason={selectable ? undefined : selection.selectableReason?.(row)}
              onChange={(checked, range) => marks.toggle(key, checked, range)}
              className={cellHeight}
            />
          )}
          {renderExpanded && (
            <td data-no-row-click className={cx(cellHeight, 'w-12 px-2 py-1')}>
              <IconButton
                size="sm"
                label={`Detalle de ${name}`}
                tooltip={false}
                icon={
                  <ChevronRightIcon
                    className={cx(
                      'transition-transform duration-150 motion-reduce:transition-none',
                      open && 'rotate-90',
                    )}
                  />
                }
                aria-expanded={open}
                aria-controls={open ? detailId : undefined}
                onClick={() => toggleExpanded(key)}
              />
            </td>
          )}
          {visible.map((column) => (
            <td key={column.key} style={columnStyle(column)} className={cx(cell, columnClasses(column))}>
              {cellContent(column, column.cell(row))}
            </td>
          ))}
          {onRowClick && (
            <td className={cx(cellHeight, 'pr-3 text-deva-ink-soft/60')}>
              <ChevronRightIcon className="size-4" />
            </td>
          )}
        </tr>
        {open && (
          <tr id={detailId} className="border-b border-deva-line bg-deva-surface-2 last:border-b-0">
            <td colSpan={span} className="px-4 py-3">
              {renderExpanded!(row)}
            </td>
          </tr>
        )}
      </Fragment>
    );
  };

  return (
    <div className="relative overflow-hidden rounded-xl border border-deva-line bg-deva-surface">
      <div className="absolute inset-x-0 top-0 z-20 h-0.5 overflow-hidden">
        {loading && <div className="h-full w-1/3 animate-pulse bg-deva-action motion-reduce:animate-none" />}
      </div>
      {error && (
        <div className="p-3">
          <Alert
            action={
              onRetry && (
                <Button
                  size="sm"
                  variant="outline"
                  tone="danger"
                  loading={loading}
                  loadingLabel="Reintentando"
                  onClick={onRetry}
                >
                  Reintentar
                </Button>
              )
            }
          >
            {error}
          </Alert>
        </div>
      )}
      {loading && rows.length === 0 && (
        <span role="status" className="sr-only">
          Cargando…
        </span>
      )}
      <div className="relative">
        <div
          ref={scroll.ref}
          onScroll={scroll.onScroll}
          style={{ maxHeight }}
          // El relleno de scroll evita que la fila enfocada quede tapada por lo que está pegado.
          className={sticky ? cx('overflow-auto scroll-pt-[42px]', hasFooter && 'scroll-pb-14') : 'overflow-x-auto'}
        >
          <table
            aria-label={label}
            aria-busy={loading || undefined}
            style={{ minWidth }}
            className="w-full border-collapse text-left"
          >
            {caption && (
              <caption className="px-4 py-3 text-left text-sm font-semibold text-deva-ink">{caption}</caption>
            )}
            <TableHead
              columns={visible}
              sort={sort}
              onSort={changeSort}
              selection={
                selection && {
                  checked: marks.all,
                  indeterminate: marks.some,
                  disabled: !marks.anySelectable,
                  onChange: marks.toggleAll,
                }
              }
              bar={
                marking
                  ? {
                      label: selection!.countLabel?.(marks.selected.length) ?? `Selección: ${marks.selected.length}`,
                      actions: typeof selectionBar === 'function' ? selectionBar(marks.selected) : selectionBar,
                      onClear: () => selection!.onChange([]),
                    }
                  : undefined
              }
              expandable={Boolean(renderExpanded)}
              chevron={Boolean(onRowClick)}
              sticky={sticky}
            />
            <tbody
              ref={focus.bodyRef}
              className={cx(
                // Sin esto, un número o un texto sueltos salen más grandes que las celdas armadas.
                'text-sm transition-opacity duration-150 motion-reduce:transition-none',
                loading && rows.length > 0 && 'opacity-60',
              )}
            >
              {shown.map(dataRow)}
              {rows.length === 0 &&
                loading &&
                Array.from({ length: SKELETON_ROWS }, (_, index) => (
                  <tr
                    key={index}
                    data-skeleton=""
                    aria-hidden="true"
                    className="border-b border-deva-line last:border-b-0"
                  >
                    {Array.from({ length: span }, (_, column) => (
                      <td key={column} className={cx(cellHeight, CELL_PADDING[density])}>
                        {column < leading + visible.length && (
                          <Skeleton
                            width={column < leading ? 20 : `${80 - ((index + column) % 3) * 15}%`}
                            className={column < leading ? undefined : skeletonSide(visible[column - leading])}
                          />
                        )}
                      </td>
                    ))}
                  </tr>
                ))}
              {rows.length === 0 && !loading && !error && (
                <tr>
                  <td colSpan={span} className="px-4 py-12 text-center">
                    {empty ?? <p className="text-base font-semibold text-deva-ink">No hay resultados</p>}
                  </td>
                </tr>
              )}
            </tbody>
            {hasFooter && (
              <tfoot
                className={cx('border-t border-deva-line text-sm text-deva-ink', sticky && 'sticky bottom-0 z-10')}
              >
                <tr className="font-bold">
                  {Array.from({ length: leading }, (_, index) => (
                    <td key={index} className={pinnedFoot} />
                  ))}
                  {visible.map((column) => (
                    <td
                      key={column.key}
                      style={columnStyle(column)}
                      className={cx('px-4 py-3', columnClasses(column), pinnedFoot)}
                    >
                      {typeof column.footer === 'function' ? column.footer(sorted) : column.footer}
                    </td>
                  ))}
                  {onRowClick && <td className={pinnedFoot} />}
                </tr>
              </tfoot>
            )}
          </table>
        </div>
        {scroll.edges.left && (
          <div
            aria-hidden
            data-shadow="left"
            className="pointer-events-none absolute inset-y-0 left-0 z-20 w-4 bg-linear-to-r from-deva-ink/15 to-transparent"
          />
        )}
        {scroll.edges.right && (
          <div
            aria-hidden
            data-shadow="right"
            style={{ right: scroll.edges.gutter }}
            className="pointer-events-none absolute inset-y-0 z-20 w-4 bg-linear-to-l from-deva-ink/15 to-transparent"
          />
        )}
      </div>
      {pagination && rows.length > 0 && (
        <div className="border-t border-deva-line px-4 py-2">
          <Pagination
            variant="simple"
            page={pages.page}
            pageSize={pages.size}
            total={sorted.length}
            pageSizeOptions={pagination.pageSizeOptions}
            onChange={pages.goTo}
            onPageSizeChange={pages.setSize}
          />
        </div>
      )}
      {footer && <div className="border-t border-deva-line px-4 py-2.5 text-sm text-deva-ink-soft">{footer}</div>}
    </div>
  );
}
