import {
  useEffect,
  useId,
  useLayoutEffect,
  useRef,
  useState,
  type ClipboardEvent,
  type KeyboardEvent,
  type ReactNode,
} from 'react';
import { cx } from '../primitives/cx';
import { FieldHelper, hasContent, RequiredMark } from '../primitives/fieldParts';
import { FIELD_HEIGHT, fieldLook, FLOATING_LABEL, LABEL_REST, type FieldSize } from '../primitives/floatingLabel';
import { CloseIcon } from '../primitives/icons';
import { Popover, type PopoverCloseReason } from '../primitives/Popover';

/** Lo que comparten los campos que se escriben por partes. */
export interface SectionFieldBaseProps {
  label: string;
  disabled?: boolean;
  error?: boolean;
  helperText?: ReactNode;
  /** Obligatorio: asterisco en la etiqueta y `aria-required` en las partes. */
  required?: boolean;
  /** Ícono al principio del campo. */
  startIcon?: ReactNode;
  /** `md`: 56 px. `sm`: 40 px, con la etiqueta a la vista. */
  size?: FieldSize;
  /** La etiqueta queda sólo para lectores de pantalla. */
  hideLabel?: boolean;
  /** Botón para borrar cuando hay algo escrito. */
  clearable?: boolean;
  id?: string;
  name?: string;
  /** Clases del contenedor (ancho, margen). */
  className?: string;
}

export interface SectionView {
  key: string;
  /** Nombre de la parte para lectores de pantalla («Día»). */
  name: string;
  placeholder: string;
  /** Lo que tiene la parte; `''` si está vacía. */
  value: string;
  /** Cómo se ve, si no es el número (el nombre del mes). */
  text?: string;
  min: number;
  max: number;
}

export interface SectionFieldProps extends SectionFieldBaseProps {
  sections: SectionView[];
  separator: string;
  /** Una tecla de texto en una parte; `null` si no le sirve. */
  onType: (index: number, key: string, buffer: string) => { buffer: string; advance: boolean } | null;
  onStep: (index: number, direction: 1 | -1) => void;
  onClearSection: (index: number) => void;
  onClear: () => void;
  onPaste: (text: string) => void;
  /** Lo que copia Ctrl+C; `''` si está incompleto. */
  copyText: string;
  /** Lo que va al formulario. */
  hiddenValue: string;
  clearLabel: string;
  /** Por qué el valor no sirve (límites); se muestra recién al salir del campo. */
  reason: string | null;
  /** Lo escrito no llega a ser un valor (incompleto o inexistente); también se muestra al salir. */
  incomplete: string | null;
  /** Error propio del campo que se ve sin esperar (el orden de dos horas). */
  fieldError?: string;
  /** El grupo ya muestra un error: el campo va en rojo y no suma el motivo de límites. */
  groupError?: boolean;
  /** Ids de textos de afuera que también describen el campo. */
  describedBy?: string;
  picker: {
    /** Nombre de la ventanita. */
    label: string;
    buttonLabel: string;
    icon: ReactNode;
    /** Lo que tiene `data-autofocus` adentro toma el foco al abrir. */
    content: (close: () => void) => ReactNode;
  };
}

const actionClasses =
  'absolute top-1/2 flex size-9 -translate-y-1/2 items-center justify-center rounded-full text-deva-ink-soft hover:bg-deva-surface-2 hover:text-deva-ink focus-visible:outline-2 focus-visible:outline-deva-action';

/** Si el elemento quedó deshabilitado por un `<fieldset disabled>` de más arriba. */
function useFieldsetDisabled(ref: { current: HTMLInputElement | null }) {
  const [blocked, setBlocked] = useState(false);
  const check = () => setBlocked(Boolean(ref.current?.matches(':disabled')));
  useLayoutEffect(check);
  // El atributo puede cambiar sin que este campo se vuelva a dibujar.
  useEffect(() => {
    const observer = new MutationObserver(check);
    for (let node = ref.current?.closest('fieldset'); node; node = node.parentElement?.closest('fieldset')) {
      observer.observe(node, { attributes: true, attributeFilter: ['disabled'] });
    }
    return () => observer.disconnect();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  return blocked;
}

/**
 * Campo que se escribe por partes, con etiqueta flotante y un botón que abre una ventanita. No se exporta: es la
 * base de `DatePicker`, `TimeField` y `MonthField`.
 */
export function SectionField({
  label,
  disabled: disabledProp = false,
  error = false,
  helperText,
  required,
  startIcon,
  size: sizeProp,
  hideLabel: hideLabelProp,
  clearable = false,
  id,
  name,
  className,
  sections,
  separator,
  onType,
  onStep,
  onClearSection,
  onClear,
  onPaste,
  copyText,
  hiddenValue,
  clearLabel,
  reason,
  incomplete,
  fieldError,
  groupError = false,
  describedBy,
  picker,
}: SectionFieldProps) {
  const { size, hideLabel } = fieldLook(sizeProp, hideLabelProp);
  const autoId = useId();
  const baseId = id ?? autoId;
  const [focused, setFocused] = useState(false);
  const [left, setLeft] = useState(false);
  const [open, setOpen] = useState({ open: false, instant: false });
  const buffer = useRef('');
  // El último puntero que se apoyó fue un dedo.
  const touched = useRef(false);
  const sectionRefs = useRef<Array<HTMLSpanElement | null>>([]);
  const fieldRef = useRef<HTMLDivElement | null>(null);
  const contentRef = useRef<HTMLDivElement | null>(null);
  const toggleRef = useRef<HTMLButtonElement | null>(null);
  const inputRef = useRef<HTMLInputElement | null>(null);
  const disabled = useFieldsetDisabled(inputRef) || disabledProp;
  const shown = open.open && !disabled;

  const settled = left && !shown;
  // Primero lo que se ve a medias: la app sigue con el valor anterior y no lo puede avisar de otra forma.
  const automatic = (settled ? incomplete : null) ?? fieldError ?? (settled && !groupError ? reason : null);
  const invalid = error || groupError || Boolean(automatic);
  // Sólo el `error` de la app con su texto tapa al motivo automático; una ayuda común le deja el lugar.
  const content = error && hasContent(helperText) ? helperText : (automatic ?? helperText);
  const helperId = `${baseId}-helper`;
  const description = [hasContent(content) && helperId, describedBy].filter(Boolean).join(' ') || undefined;

  const hasValue = sections.some((section) => section.value);
  const floated = focused || shown || hasValue;
  const canClear = clearable && hasValue && !disabled;

  const focusSection = (index: number) => sectionRefs.current[index]?.focus();

  const handleKeyDown = (index: number) => (event: KeyboardEvent<HTMLSpanElement>) => {
    if (disabled || event.ctrlKey || event.metaKey || event.altKey) return;
    const last = sections.length - 1;
    switch (event.key) {
      case 'ArrowUp':
      case 'ArrowDown':
        event.preventDefault();
        buffer.current = '';
        onStep(index, event.key === 'ArrowUp' ? 1 : -1);
        break;
      case 'ArrowLeft':
        event.preventDefault();
        if (index > 0) focusSection(index - 1);
        break;
      case 'ArrowRight':
        event.preventDefault();
        if (index < last) focusSection(index + 1);
        break;
      case 'Backspace':
      case 'Delete':
        event.preventDefault();
        buffer.current = '';
        onClearSection(index);
        break;
      default: {
        // Tab y compañía siguen su camino; el resto del texto no escribe nada.
        if (event.key.length !== 1) return;
        event.preventDefault();
        const result = onType(index, event.key, buffer.current);
        if (!result) return;
        buffer.current = result.buffer;
        if (result.advance && index < last) focusSection(index + 1);
      }
    }
  };

  const handlePaste = (event: ClipboardEvent) => {
    event.preventDefault();
    if (disabled) return;
    buffer.current = '';
    onPaste(event.clipboardData.getData('text'));
  };

  const handleCopy = (event: ClipboardEvent) => {
    if (!copyText) return;
    event.preventDefault();
    event.clipboardData.setData('text/plain', copyText);
  };

  const close = () => {
    // Si el foco estaba en la ventanita, vuelve al botón; si la persona ya se fue a otro lado, no se le saca.
    const panel = contentRef.current?.closest('[role="dialog"]');
    if (document.activeElement === document.body || panel?.contains(document.activeElement)) toggleRef.current?.focus();
    setOpen({ open: false, instant: false });
  };

  const handleClose = (why: PopoverCloseReason) => {
    if (why === 'outside') setOpen({ open: false, instant: false });
    else close();
  };

  return (
    <div className={className}>
      <div
        ref={fieldRef}
        role="group"
        aria-label={label}
        aria-describedby={description}
        onFocus={() => {
          setFocused(true);
          setLeft(false);
        }}
        onBlur={(event) => {
          if (!event.currentTarget.contains(event.relatedTarget as Node | null)) {
            setFocused(false);
            setLeft(true);
            buffer.current = '';
          }
        }}
        onPointerDown={(event) => {
          touched.current = event.pointerType === 'touch';
        }}
        // Con el dedo no aparece el teclado del celular: un toque en cualquier parte abre la ventanita. Va en el
        // `click` y no al apoyar, para que arrastrar la página no la abra.
        onClick={(event) => {
          const byFinger = touched.current;
          touched.current = false;
          // Los botones de adentro ya hacen lo suyo.
          if (byFinger && !disabled && !(event.target as Element).closest('button')) {
            setOpen({ open: true, instant: false });
          }
        }}
        onPaste={handlePaste}
        onCopy={handleCopy}
        className={cx(
          'relative flex items-center rounded-deva border has-[>button:disabled]:opacity-60 bg-deva-surface text-deva-ink transition-[border-color,box-shadow] duration-150',
          FIELD_HEIGHT[size],
          startIcon ? 'pl-11' : 'pl-3.5',
          canClear ? 'pr-[5.25rem]' : 'pr-12',
          invalid
            ? 'border-deva-danger focus-within:shadow-[inset_0_0_0_1px_var(--deva-danger)]'
            : 'border-deva-ink-soft/50 hover:border-deva-ink-soft focus-within:border-deva-action focus-within:shadow-[inset_0_0_0_1px_var(--deva-action)]',
        )}
      >
        {startIcon && (
          <span className="pointer-events-none absolute top-1/2 left-3.5 -translate-y-1/2 text-deva-ink-soft">
            {startIcon}
          </span>
        )}
        {!hideLabel && (
          <span
            aria-hidden
            className={cx(
              FLOATING_LABEL,
              'whitespace-nowrap',
              floated
                ? '-top-px left-3 -translate-y-1/2 text-xs'
                : cx(LABEL_REST[size], startIcon ? 'left-11' : 'left-3.5'),
              floated && (focused || shown) && !invalid ? 'text-deva-action' : 'text-deva-ink-soft',
            )}
          >
            {label}
            {required && <RequiredMark />}
          </span>
        )}
        <div
          className={cx('flex items-center whitespace-nowrap', !floated && !hideLabel && 'opacity-0')}
          onMouseDown={(event) => {
            // Un clic en el espacio libre enfoca la primera parte.
            if (event.target === event.currentTarget && !disabled) {
              event.preventDefault();
              focusSection(0);
            }
          }}
        >
          {sections.map((section, index) => (
            <span key={section.key} className="flex items-center">
              {index > 0 && (
                <span aria-hidden className="whitespace-pre text-deva-ink-soft">
                  {separator}
                </span>
              )}
              <span
                ref={(node) => {
                  sectionRefs.current[index] = node;
                }}
                role="spinbutton"
                tabIndex={disabled ? -1 : 0}
                aria-label={`${section.name}, ${label}`}
                aria-valuemin={section.min}
                aria-valuemax={section.max}
                aria-valuenow={section.value ? Number(section.value) : undefined}
                aria-valuetext={section.value ? (section.text ?? section.value) : 'Vacío'}
                aria-disabled={disabled || undefined}
                aria-required={required || undefined}
                aria-invalid={invalid || undefined}
                aria-describedby={description}
                onKeyDown={handleKeyDown(index)}
                onFocus={() => {
                  buffer.current = '';
                }}
                className={cx(
                  'rounded-sm px-0.5 outline-none tabular-nums focus:bg-deva-action focus:text-deva-on-action',
                  !section.value && 'text-deva-ink-soft',
                )}
              >
                {section.value ? (section.text ?? section.value) : section.placeholder}
              </span>
            </span>
          ))}
        </div>
        <input ref={inputRef} type="hidden" name={name} value={hiddenValue} />
        {canClear && (
          <button
            type="button"
            aria-label={clearLabel}
            onClick={() => {
              buffer.current = '';
              onClear();
              focusSection(0);
            }}
            className={cx(actionClasses, 'right-11')}
          >
            <CloseIcon className="size-4" />
          </button>
        )}
        <button
          ref={toggleRef}
          type="button"
          disabled={disabled}
          aria-label={picker.buttonLabel}
          aria-haspopup="dialog"
          aria-expanded={shown}
          // `detail` 0: el clic vino del teclado, y lo que se abre con el teclado no se anima.
          onClick={(event) => setOpen({ open: !shown, instant: event.detail === 0 })}
          className={cx(actionClasses, 'right-2')}
        >
          {picker.icon}
        </button>
      </div>
      <FieldHelper id={helperId} tone={invalid ? 'error' : 'default'} className="mt-1 ml-3.5">
        {content}
      </FieldHelper>
      <Popover
        open={shown}
        instant={open.instant}
        onClose={handleClose}
        anchorRef={fieldRef}
        label={picker.label}
        initialFocus={{
          get current() {
            return contentRef.current?.querySelector<HTMLElement>('[data-autofocus]') ?? null;
          },
        }}
      >
        <div ref={contentRef}>{picker.content(close)}</div>
      </Popover>
    </div>
  );
}
