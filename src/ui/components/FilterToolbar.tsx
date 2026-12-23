import { useId, useRef, useState, type ReactNode } from 'react';
import { Button } from '../primitives/Button';
import { CounterBadge } from '../primitives/CounterBadge';
import { cx, sets } from '../primitives/cx';
import { ChevronDownIcon, FilterIcon } from '../primitives/icons';
import { ClearFiltersButton, firstField, useRescueFocus } from './ClearFiltersButton';

export interface FilterToolbarProps {
  /** El `SearchField` de la pantalla. */
  search?: ReactNode;
  /** La opción principal, siempre a la vista (`SegmentedControl`). */
  primaryFilter?: ReactNode;
  /** Botones de la barra («Buscar»), entre los filtros y «Filtros». */
  actions?: ReactNode;
  /** Filtros secundarios: quedan plegados detrás del botón «Filtros». */
  moreFilters?: ReactNode;
  /** Cuántos de los filtros plegados están en uso (se ve en el botón). */
  activeMoreFilters?: number;
  onClearMoreFilters?: () => void;
  /** Plegado controlado desde afuera (para recordar la preferencia). Sin esto arranca plegada. */
  moreFiltersOpen?: boolean;
  onMoreFiltersOpenChange?: (open: boolean) => void;
  filtersLabel?: string;
  clearLabel?: string;
  /** Clases del contenedor (margen, ancho). */
  className?: string;
}

/**
 * Barra de arriba de una lista: buscador, la opción principal a la vista y,
 * plegados, el resto de los filtros. Los plegados avisan con un número cuántos
 * están en uso, para que no haya un filtro activo que no se vea.
 */
export function FilterToolbar({
  search,
  primaryFilter,
  actions,
  moreFilters,
  activeMoreFilters = 0,
  onClearMoreFilters,
  moreFiltersOpen,
  onMoreFiltersOpenChange,
  filtersLabel = 'Filtros',
  clearLabel = 'Limpiar filtros',
  className,
}: FilterToolbarProps) {
  const [ownOpen, setOwnOpen] = useState(false);
  const open = moreFiltersOpen ?? ownOpen;
  const panelId = useId();
  const panelRef = useRef<HTMLDivElement>(null);
  const toggleRef = useRef<HTMLButtonElement>(null);
  // Sin campos en el panel, o si al limpiar se plegó, queda el botón que lo abre.
  const onFocusLost = useRescueFocus(() => (firstField(panelRef.current) ?? toggleRef.current)?.focus());
  // Sin buscador, los botones van a la derecha junto con «Filtros».
  const pushActions = !search && Boolean(actions);
  const toggle = () => {
    setOwnOpen(!open);
    onMoreFiltersOpenChange?.(!open);
  };
  return (
    <div className={cx(!sets(className, 'mb') && 'mb-4', className)}>
      <div data-toolbar-row="" className="flex flex-wrap items-center gap-3">
        {search}
        {primaryFilter}
        {actions && <div className={cx('flex items-center gap-2', pushActions && 'ml-auto')}>{actions}</div>}
        {moreFilters && (
          <Button
            ref={toggleRef}
            variant="quiet"
            size="sm"
            aria-expanded={open}
            aria-controls={open ? panelId : undefined}
            aria-label={activeMoreFilters > 0 ? `${filtersLabel} (${activeMoreFilters} en uso)` : filtersLabel}
            onClick={toggle}
            className={cx('min-h-10', !pushActions && 'ml-auto')}
            startIcon={
              <CounterBadge
                count={activeMoreFilters}
                tone="action"
                decorative
                // Con dos cifras o «99+» el globito sale más del ícono y tocaba la palabra.
                className={cx(activeMoreFilters > 99 ? 'mr-3' : activeMoreFilters > 9 && 'mr-1')}
              >
                <FilterIcon />
              </CounterBadge>
            }
            endIcon={
              <ChevronDownIcon className={cx('size-4 transition-transform duration-150', open && 'rotate-180')} />
            }
          >
            {filtersLabel}
          </Button>
        )}
      </div>
      {moreFilters && open && (
        <div
          ref={panelRef}
          id={panelId}
          className="mt-3 flex flex-wrap items-center gap-3 rounded-[10px] border border-deva-line bg-deva-surface p-4"
        >
          {moreFilters}
          {activeMoreFilters > 0 && onClearMoreFilters && (
            <ClearFiltersButton onClick={onClearMoreFilters} onFocusLost={onFocusLost}>
              {clearLabel}
            </ClearFiltersButton>
          )}
        </div>
      )}
    </div>
  );
}
