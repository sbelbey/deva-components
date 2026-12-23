import {
  forwardRef,
  useId,
  useLayoutEffect,
  useRef,
  useState,
  type ForwardRefExoticComponent,
  type InputHTMLAttributes,
  type ReactNode,
  type RefAttributes,
} from 'react';
import { cx } from './cx';
import { FieldHelper, hasContent, RequiredMark } from './fieldParts';
import { FIELD_HEIGHT, fieldLook, FLOATING_LABEL, LABEL_REST, type FieldSize } from './floatingLabel';

export interface TextFieldProps extends Omit<InputHTMLAttributes<HTMLInputElement>, 'size'> {
  /** Etiqueta flotante: vive dentro del borde y sube al enfocar o al tener valor. */
  label: string;
  /** Ícono a la izquierda (ya dimensionado, por ejemplo `<UserIcon />`). */
  startIcon?: ReactNode;
  /** Contenido a la derecha, dentro del borde (por ejemplo un botón). */
  endAdornment?: ReactNode;
  /** Texto de ayuda o error debajo del campo. */
  helperText?: ReactNode;
  /** El valor no es válido: borde rojo, y el texto de ayuda se anuncia como error. */
  error?: boolean;
  /** Nombre anterior de `helperText`; si vienen los dos manda `helperText`. */
  helper?: string;
  /** `warn`: aviso (Bloq Mayús). `error`: lo mismo que `error`. */
  helperTone?: 'default' | 'warn' | 'error';
  /** `md`: 56 px. `sm`: 40 px, también con la etiqueta a la vista. */
  size?: FieldSize;
  /** La etiqueta queda sólo para lectores de pantalla y el `placeholder` se ve. */
  hideLabel?: boolean;
  /** Clases del contenedor (ancho, margen). */
  wrapperClassName?: string;
  /** @deprecated Es `size="sm" hideLabel`. */
  compact?: boolean;
  /** Cuántos botones de ícono hay en `endAdornment` (da el lugar a la derecha). */
  endSize?: 1 | 2;
}

/** Lo que además usa `NumberField`: un texto fijo dentro del borde, antes o después de lo escrito. */
export interface TextFieldBaseProps extends TextFieldProps {
  prefixText?: string;
  suffixText?: string;
}

/** Ancho real del texto fijo, para dejarle lugar. Donde no se puede medir, se estima por letra. */
function useAffixWidth(text: string | undefined) {
  const ref = useRef<HTMLSpanElement>(null);
  const [width, setWidth] = useState(0);
  useLayoutEffect(() => {
    const element = ref.current;
    if (!text || !element) return setWidth(0);
    const measure = () => setWidth(element.offsetWidth || text.length * 9);
    measure();
    // Al cargar la tipografía el texto se ensancha sin que nada vuelva a dibujar.
    if (typeof ResizeObserver === 'undefined') return undefined;
    const observer = new ResizeObserver(measure);
    observer.observe(element);
    return () => observer.disconnect();
  }, [text]);
  return { ref, width };
}

/** `TextField` más los textos fijos. No se exporta del paquete. */
export const TextFieldBase = forwardRef<HTMLInputElement, TextFieldBaseProps>(function TextFieldBase(
  {
    label,
    startIcon,
    endAdornment,
    helperText,
    error = false,
    helper,
    helperTone = 'default',
    size: sizeProp,
    hideLabel: hideLabelProp,
    wrapperClassName,
    className,
    id,
    compact = false,
    endSize = 1,
    placeholder,
    prefixText,
    suffixText,
    required,
    style,
    'aria-describedby': describedBy,
    ...props
  },
  ref,
) {
  const autoId = useId();
  const inputId = id ?? autoId;
  const helperId = `${inputId}-helper`;
  const prefixId = `${inputId}-prefix`;
  const suffixId = `${inputId}-suffix`;
  const { size, hideLabel } = fieldLook(sizeProp, hideLabelProp, compact);
  const content = helperText ?? helper;
  const invalid = error || helperTone === 'error';
  const prefix = useAffixWidth(prefixText);
  const suffix = useAffixWidth(suffixText);
  // Con texto fijo adentro la etiqueta queda arriba: en el medio se montaría.
  const raised = Boolean(prefixText || suffixText);
  const affix = cx(
    'pointer-events-none absolute top-1/2 -translate-y-1/2 text-deva-ink-soft',
    size === 'sm' ? 'text-sm' : 'text-base',
  );
  const description = [prefixText && prefixId, suffixText && suffixId, describedBy, hasContent(content) && helperId]
    .filter(Boolean)
    .join(' ');

  return (
    <div className={wrapperClassName}>
      <div className="relative has-[>input:disabled]:opacity-60">
        {startIcon && (
          <span className="pointer-events-none absolute top-1/2 left-3.5 -translate-y-1/2 text-deva-ink-soft">
            {startIcon}
          </span>
        )}
        <input
          ref={ref}
          id={inputId}
          placeholder={hideLabel ? placeholder : ' '}
          required={required}
          aria-invalid={invalid || undefined}
          aria-describedby={description || undefined}
          style={{
            ...(prefixText && { paddingLeft: prefix.width + 20 }),
            ...(suffixText && { paddingRight: suffix.width + 20 }),
            ...style,
          }}
          className={cx(
            'peer w-full rounded-deva border bg-deva-surface text-deva-ink transition-[border-color,box-shadow] duration-150 focus:outline-none',
            FIELD_HEIGHT[size],
            hideLabel && 'placeholder:text-deva-ink-soft',
            startIcon ? (size === 'sm' ? 'pl-10' : 'pl-11') : 'pl-3.5',
            endAdornment ? (endSize === 2 ? 'pr-[5.25rem]' : 'pr-12') : 'pr-3.5',
            invalid
              ? 'border-deva-danger focus:shadow-[inset_0_0_0_1px_var(--deva-danger)]'
              : 'border-deva-ink-soft/50 hover:border-deva-ink-soft focus:border-deva-action focus:shadow-[inset_0_0_0_1px_var(--deva-action)]',
            className,
          )}
          {...props}
        />
        {label && (
          <label
            htmlFor={inputId}
            className={
              hideLabel
                ? 'sr-only'
                : cx(
                    FLOATING_LABEL,
                    'text-deva-ink-soft',
                    !invalid && 'peer-focus:text-deva-action',
                    raised
                      ? 'top-0 left-3 -translate-y-1/2 text-xs'
                      : cx(
                          LABEL_REST[size],
                          startIcon ? (size === 'sm' ? 'left-10' : 'left-11') : 'left-3.5',
                          'peer-focus:top-0 peer-focus:left-3 peer-focus:text-xs',
                          'peer-not-placeholder-shown:top-0 peer-not-placeholder-shown:left-3 peer-not-placeholder-shown:text-xs',
                        ),
                  )
            }
          >
            {label}
            {required && <RequiredMark />}
          </label>
        )}
        {prefixText && (
          <span ref={prefix.ref} id={prefixId} className={cx(affix, 'left-3.5')}>
            {prefixText}
          </span>
        )}
        {suffixText && (
          <span ref={suffix.ref} id={suffixId} className={cx(affix, 'right-3.5')}>
            {suffixText}
          </span>
        )}
        {endAdornment && <span className="absolute top-1/2 right-2 -translate-y-1/2">{endAdornment}</span>}
      </div>
      <FieldHelper id={helperId} tone={invalid ? 'error' : helperTone} className="mt-1 ml-3.5">
        {content}
      </FieldHelper>
    </div>
  );
});

/**
 * Campo de texto con etiqueta flotante, como los "outlined" de MUI que usa el
 * login de DEVA. Acepta los atributos de un `<input>` y `ref`. Sin `placeholder`
 * mientras la etiqueta está a la vista: lo reemplaza ella.
 */
export const TextField: ForwardRefExoticComponent<TextFieldProps & RefAttributes<HTMLInputElement>> = TextFieldBase;
