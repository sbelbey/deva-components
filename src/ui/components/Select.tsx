import { useEffect, useId, useRef, useState, type KeyboardEvent, type ReactNode } from 'react';
import { createPortal } from 'react-dom';
import { cx, sets } from '../primitives/cx';
import { FieldHelper, hasContent, RequiredMark } from '../primitives/fieldParts';
import { FIELD_HEIGHT, fieldLook, FLOATING_LABEL, LABEL_REST, type FieldSize } from '../primitives/floatingLabel';
import { ChevronDownIcon } from '../primitives/icons';
import {
  firstEnabled,
  isTypeaheadKey,
  lastEnabled,
  matchTypeahead,
  moveBy,
  nextEnabled,
  useTypeahead,
} from '../primitives/listNav';
import { popupStyle, useClickOutside } from '../primitives/popup';
import { useAnchorRect } from '../primitives/useAnchorRect';

export interface SelectOption {
  /** Id de la opción: es lo que guarda y devuelve el campo. */
  value: string;
  label: string;
  disabled?: boolean;
}

export interface SelectProps {
  /** Etiqueta flotante, como la de `TextField`. */
  label: string;
  options: readonly SelectOption[];
  /** Valor (id) de la opción elegida. Controlado: el campo siempre muestra lo que dice `value`. */
  value: string;
  /** Se llama al elegir una opción distinta de la actual. */
  onChange: (value: string) => void;
  /** Texto que se ve mientras no hay nada elegido. */
  placeholder?: string;
  /** Agrega una primera opción «sin valor» (por ejemplo «Todos») que se elige con valor `''`. */
  emptyOption?: string;
  /** Marca el campo con error y muestra `helperText` en rojo. */
  error?: boolean;
  helperText?: ReactNode;
  disabled?: boolean;
  /** Obligatorio: asterisco en la etiqueta y `aria-required`. */
  required?: boolean;
  /** Con nombre, el valor viaja en los formularios (campo oculto). */
  name?: string;
  id?: string;
  /** `md`: 56 px. `sm`: 40 px, con la etiqueta a la vista. */
  size?: FieldSize;
  /** La etiqueta queda sólo para lectores de pantalla. */
  hideLabel?: boolean;
  /** @deprecated Es `size="sm" hideLabel`. */
  compact?: boolean;
  /** Clases del contenedor (ancho, margen). */
  className?: string;
}

/**
 * Campo de selección con lista desplegable, como el Select de MUI que usa DEVA y el de Radix/shadcn de Nexus. Es un
 * botón (`role="combobox"`) y una lista en un portal fijo que ninguna tabla ni diálogo recorta.
 *
 * - Teclado: Enter, Espacio y las flechas abren; flechas, Inicio/Fin y RePág/AvPág mueven (saltean las
 *   deshabilitadas, las flechas dan la vuelta); Enter o Espacio eligen; escribir letras busca; Escape cierra sin
 *   cerrar el diálogo de afuera; Tab cierra.
 * - El foco queda siempre en el botón (la opción resaltada va en `aria-activedescendant`).
 */
export function Select({
  label,
  options,
  value,
  onChange,
  placeholder,
  emptyOption,
  error = false,
  helperText,
  disabled = false,
  name,
  id,
  required,
  size: sizeProp,
  hideLabel: hideLabelProp,
  compact = false,
  className,
}: SelectProps) {
  const { size, hideLabel } = fieldLook(sizeProp, hideLabelProp, compact);
  const autoId = useId();
  const baseId = id ?? autoId;
  const labelId = `${baseId}-label`;
  const valueId = `${baseId}-value`;
  const listId = `${baseId}-listbox`;
  const helperId = `${baseId}-helper`;
  const optionId = (index: number) => `${baseId}-option-${index}`;

  const buttonRef = useRef<HTMLButtonElement | null>(null);
  const anchorRef = useRef<HTMLDivElement | null>(null);
  const popupRef = useRef<HTMLDivElement | null>(null);

  const [openState, setOpen] = useState(false);
  const [focused, setFocused] = useState(false);
  const [highlighted, setHighlighted] = useState(-1);
  const typeahead = useTypeahead();

  const open = openState && !disabled;
  const entries: SelectOption[] =
    emptyOption === undefined ? [...options] : [{ value: '', label: emptyOption }, ...options];
  const labels = entries.map((entry) => entry.label);
  const disabledFlags = entries.map((entry) => Boolean(entry.disabled));
  const selectedIndex = entries.findIndex((entry) => entry.value === value);
  const displayText = selectedIndex >= 0 ? entries[selectedIndex].label : '';
  const floated = displayText !== '' || open || focused;
  const showPlaceholder = displayText === '' && Boolean(placeholder) && (hideLabel || floated);

  const rect = useAnchorRect(open, anchorRef);

  useEffect(() => {
    if (!open || highlighted < 0) return;
    document.getElementById(optionId(highlighted))?.scrollIntoView?.({ block: 'nearest' });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open, highlighted]);

  const close = () => setOpen(false);
  const openList = (start?: number) => {
    setOpen(true);
    setHighlighted(
      start !== undefined && start >= 0
        ? start
        : selectedIndex >= 0 && !disabledFlags[selectedIndex]
          ? selectedIndex
          : firstEnabled(disabledFlags),
    );
  };
  useClickOutside(open, [anchorRef, popupRef], close);

  const choose = (index: number) => {
    const entry = entries[index];
    if (!entry || entry.disabled) return;
    close();
    if (entry.value !== value) onChange(entry.value);
  };

  const search = (letter: string, from: number) => matchTypeahead(labels, disabledFlags, from, typeahead.type(letter));

  const handleKeyDown = (event: KeyboardEvent<HTMLButtonElement>) => {
    if (disabled) return;
    const { key } = event;
    if (!open) {
      if (key === 'Enter' || key === ' ' || key === 'ArrowDown' || key === 'ArrowUp') {
        event.preventDefault();
        openList();
      } else if (isTypeaheadKey(event) && key !== ' ') {
        event.preventDefault();
        openList(search(key, selectedIndex));
      }
      return;
    }
    switch (key) {
      case 'ArrowDown':
        event.preventDefault();
        setHighlighted(nextEnabled(disabledFlags, highlighted, 1));
        break;
      case 'ArrowUp':
        event.preventDefault();
        setHighlighted(nextEnabled(disabledFlags, highlighted, -1));
        break;
      case 'Home':
        event.preventDefault();
        setHighlighted(firstEnabled(disabledFlags));
        break;
      case 'End':
        event.preventDefault();
        setHighlighted(lastEnabled(disabledFlags));
        break;
      case 'PageDown':
        event.preventDefault();
        setHighlighted(moveBy(disabledFlags, highlighted, 10));
        break;
      case 'PageUp':
        event.preventDefault();
        setHighlighted(moveBy(disabledFlags, highlighted, -10));
        break;
      case 'Enter':
        event.preventDefault();
        choose(highlighted);
        break;
      case 'Escape':
        // Cierra la lista y nada más: el diálogo de afuera sigue abierto.
        event.preventDefault();
        event.stopPropagation();
        close();
        break;
      case 'Tab':
        close();
        break;
      default:
        if (key === ' ' && !typeahead.active()) {
          event.preventDefault();
          choose(highlighted);
        } else if (isTypeaheadKey(event)) {
          event.preventDefault();
          const match = search(key, highlighted);
          if (match >= 0) setHighlighted(match);
        }
    }
  };

  const labelClasses = hideLabel
    ? 'sr-only'
    : cx(
        FLOATING_LABEL,
        floated ? 'top-0 left-3 -translate-y-1/2 text-xs' : cx(LABEL_REST[size], 'left-3.5'),
        (focused || open) && !error ? 'text-deva-action' : 'text-deva-ink-soft',
      );

  return (
    <div className={cx(!sets(className, 'w') && 'w-full', className)}>
      <div ref={anchorRef} className="relative has-[>button:disabled]:opacity-60">
        <button
          ref={buttonRef}
          id={baseId}
          type="button"
          role="combobox"
          aria-haspopup="listbox"
          aria-expanded={open}
          aria-controls={open ? listId : undefined}
          aria-activedescendant={open && highlighted >= 0 ? optionId(highlighted) : undefined}
          aria-labelledby={`${labelId} ${valueId}`}
          aria-invalid={error || undefined}
          aria-required={required || undefined}
          aria-describedby={hasContent(helperText) ? helperId : undefined}
          disabled={disabled}
          onClick={() => {
            // En Safari y Firefox de Mac el clic no enfoca los botones.
            buttonRef.current?.focus();
            if (open) close();
            else openList();
          }}
          onKeyDown={handleKeyDown}
          onKeyUp={(event) => {
            // Espacio dispara el clic al soltar: ya se abrió o eligió al apretar.
            if (event.key === ' ') event.preventDefault();
          }}
          onFocus={() => setFocused(true)}
          onBlur={() => {
            setFocused(false);
            close();
          }}
          className={cx(
            'flex w-full items-center justify-between gap-2 rounded-deva border bg-deva-surface pr-3 pl-3.5 text-left text-deva-ink transition-[border-color,box-shadow] duration-150 focus:outline-none',
            FIELD_HEIGHT[size],
            error
              ? 'border-deva-danger focus:shadow-[inset_0_0_0_1px_var(--deva-danger)]'
              : cx(
                  'hover:border-deva-ink-soft focus:border-deva-action focus:shadow-[inset_0_0_0_1px_var(--deva-action)]',
                  open ? 'border-deva-action' : 'border-deva-ink-soft/50',
                ),
          )}
        >
          <span id={valueId} className={cx('block truncate', showPlaceholder && 'text-deva-ink-soft')}>
            {displayText || (showPlaceholder ? placeholder : '')}
          </span>
          <ChevronDownIcon
            className={cx('size-4 shrink-0 text-deva-ink-soft transition-transform duration-150', open && 'rotate-180')}
          />
        </button>
        <span id={labelId} className={labelClasses}>
          {label}
          {required && <RequiredMark />}
        </span>
        {name && <input type="hidden" name={name} value={value} />}
      </div>
      <FieldHelper id={helperId} tone={error ? 'error' : 'default'} className="mt-1 ml-3.5">
        {helperText}
      </FieldHelper>
      {open &&
        createPortal(
          <div
            ref={popupRef}
            style={popupStyle(rect, { minWidth: rect?.width })}
            className="z-[1500] overflow-auto rounded-[10px] border border-deva-line bg-deva-surface py-1 font-deva text-deva-ink shadow-deva-md"
            // Tocar la lista no le saca el foco al botón.
            onMouseDown={(event) => event.preventDefault()}
          >
            <ul id={listId} role="listbox" aria-labelledby={labelId}>
              {entries.map((entry, index) => {
                const isSelected = index === selectedIndex;
                return (
                  <li
                    key={`${entry.value}-${index}`}
                    id={optionId(index)}
                    role="option"
                    aria-selected={isSelected}
                    aria-disabled={entry.disabled || undefined}
                    onMouseMove={() => {
                      if (!entry.disabled) setHighlighted(index);
                    }}
                    onClick={() => choose(index)}
                    className={cx(
                      'px-4 py-2 text-sm',
                      entry.disabled ? 'cursor-not-allowed opacity-50' : 'cursor-pointer',
                      index === highlighted && 'bg-deva-surface-2',
                      isSelected && 'font-semibold text-deva-action',
                    )}
                  >
                    {entry.label}
                  </li>
                );
              })}
            </ul>
          </div>,
          document.body,
        )}
    </div>
  );
}
