import { useRef, type FormEvent, type HTMLAttributes, type KeyboardEvent, type ReactNode } from 'react';
import { cx, sets } from '../primitives/cx';
import { ClearFiltersButton, firstField, useRescueFocus } from './ClearFiltersButton';

export interface FilterBarProps extends Omit<HTMLAttributes<HTMLElement>, 'onSubmit'> {
  /** Los filtros. En tamaño `sm` (40 px), que es el alto al que se acomodan los botones. */
  children: ReactNode;
  /** Cuántos filtros no están en su valor inicial (sin esto no hay «Limpiar»). */
  changedFilters?: number;
  /** Vuelve todos los filtros a sus valores iniciales. */
  onClear?: () => void;
  /** «Consultar», «Calcular» o «Actualizar». Con `onSubmit`, va con `type="submit"`. */
  primaryAction?: ReactNode;
  /** Acciones de la pantalla (exportar), a la derecha. */
  actions?: ReactNode;
  /** Con esto es un formulario de búsqueda y Enter en cualquier campo consulta. */
  onSubmit?: (event: FormEvent<HTMLFormElement>) => void;
}

/** Donde Enter consulta. Los botones, las listas y las áreas de texto usan su Enter para otra cosa. */
const FIELD =
  'input:not([type="button"]):not([type="submit"]):not([type="reset"]):not([type="file"]),[role="spinbutton"]';

const SLOT = 'flex h-10 items-center gap-2 whitespace-nowrap';

/** Barra de filtros que son la consulta (Estadísticas, Facturación): quedan siempre a la vista. */
export function FilterBar({
  children,
  changedFilters = 0,
  onClear,
  primaryAction,
  actions,
  onSubmit,
  onKeyDown,
  className,
  ...props
}: FilterBarProps) {
  const clearable = changedFilters > 0 && Boolean(onClear);
  const rowRef = useRef<HTMLDivElement>(null);
  const onFocusLost = useRescueFocus(() => {
    const row = rowRef.current!;
    const field = firstField(row);
    if (field) return field.focus();
    // Sin campos, la barra entera.
    const bar = row.parentElement!;
    if (!bar.hasAttribute('tabindex')) bar.tabIndex = -1;
    bar.focus();
  });
  const classes = cx(
    'rounded-xl border border-deva-line bg-deva-surface p-4 font-deva text-deva-ink',
    !sets(className, 'mb') && 'mb-4',
    className,
  );
  // Por arriba y no por el centro: el error que aparece debajo de un campo no mueve a los demás.
  const row = (
    <div ref={rowRef} data-filter-row="" className="flex flex-wrap items-start gap-3">
      {children}
      {(primaryAction || clearable) && (
        <div data-filter-slot="" className={SLOT}>
          {primaryAction}
          {clearable && (
            <ClearFiltersButton onClick={onClear} onFocusLost={onFocusLost}>
              {`Limpiar filtros (${changedFilters})`}
            </ClearFiltersButton>
          )}
        </div>
      )}
      {actions && (
        <div data-filter-slot="" className={cx(SLOT, 'ml-auto')}>
          {actions}
        </div>
      )}
    </div>
  );

  if (!onSubmit) {
    return (
      <div {...props} onKeyDown={onKeyDown} className={classes}>
        {row}
      </div>
    );
  }

  const handleKeyDown = (event: KeyboardEvent<HTMLFormElement>) => {
    onKeyDown?.(event);
    const target = event.target as HTMLElement;
    if (event.key !== 'Enter' || event.defaultPrevented || event.nativeEvent.isComposing) return;
    // Lo que cuelga de un portal (una ventanita) no es un campo de la barra.
    if (!target.matches(FIELD) || !event.currentTarget.contains(target)) return;
    // Sin botón de envío el navegador no envía; con uno, enviaría dos veces.
    event.preventDefault();
    event.currentTarget.requestSubmit();
  };

  return (
    <form
      {...props}
      role="search"
      className={classes}
      onKeyDown={handleKeyDown}
      onSubmit={(event) => {
        event.preventDefault();
        onSubmit(event);
      }}
    >
      {row}
    </form>
  );
}
