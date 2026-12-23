import { useId, useLayoutEffect, useRef, type ReactNode, type TextareaHTMLAttributes } from 'react';
import { cx } from './cx';
import { FieldHelper, hasContent, RequiredMark } from './fieldParts';
import { FLOATING_LABEL, type FieldSize } from './floatingLabel';

export interface TextareaProps extends Omit<TextareaHTMLAttributes<HTMLTextAreaElement>, 'value' | 'onChange'> {
  /** Etiqueta flotante, como `TextField`. */
  label: string;
  value: string;
  /** Se llama con el texto escrito. */
  onChange: (value: string) => void;
  /** Renglones visibles al arrancar. */
  rows?: number;
  /** El campo crece con el contenido (hasta `maxRows`, después scrollea), como `minRows`/`maxRows` de MUI. */
  autoGrow?: boolean;
  maxRows?: number;
  /** Contador «escrito / máximo»; necesita `maxLength`. */
  showCount?: boolean;
  error?: boolean;
  helperText?: ReactNode;
  /** `md`: el de siempre. `sm`: arranca en 40 px con un renglón (`rows={1}`). */
  size?: FieldSize;
  /** La etiqueta queda sólo para lectores de pantalla y el `placeholder` se ve. */
  hideLabel?: boolean;
  /** Clases del contenedor (ancho, margen). */
  wrapperClassName?: string;
}

/** `line` y `padding` son los de `box`, para calcular hasta dónde crece solo. */
const SIZES = {
  md: { box: 'px-3.5 py-4 text-base leading-6', rest: 'top-4 text-base', line: 24, padding: 32 },
  sm: { box: 'px-3.5 py-[9px] text-sm leading-5', rest: 'top-2.5 text-sm', line: 20, padding: 18 },
} as const;

/** Área de texto de varios renglones, con la etiqueta flotante de `TextField`. */
export function Textarea({
  label,
  value,
  onChange,
  rows = 3,
  autoGrow = false,
  maxRows = 8,
  showCount = false,
  maxLength,
  error = false,
  helperText,
  size = 'md',
  hideLabel = false,
  placeholder,
  required,
  'aria-describedby': describedBy,
  wrapperClassName,
  className,
  id,
  ...props
}: TextareaProps) {
  const autoId = useId();
  const inputId = id ?? autoId;
  const helperId = `${inputId}-helper`;
  const ref = useRef<HTMLTextAreaElement>(null);

  const resize = () => {
    const area = ref.current;
    if (!area || !autoGrow) return;
    area.style.height = 'auto';
    const max = maxRows * SIZES[size].line + SIZES[size].padding;
    area.style.height = `${Math.min(area.scrollHeight, max)}px`;
    area.style.overflowY = area.scrollHeight > max ? 'auto' : 'hidden';
  };

  useLayoutEffect(resize, [value, autoGrow, maxRows, size]); // eslint-disable-line react-hooks/exhaustive-deps

  const atLimit = maxLength !== undefined && value.length >= maxLength;
  return (
    <div className={wrapperClassName}>
      <div className="relative has-[>textarea:disabled]:opacity-60">
        <textarea
          ref={ref}
          id={inputId}
          rows={rows}
          value={value}
          maxLength={maxLength}
          placeholder={hideLabel ? placeholder : ' '}
          required={required}
          aria-invalid={error || undefined}
          aria-describedby={[describedBy, hasContent(helperText) && helperId].filter(Boolean).join(' ') || undefined}
          onChange={(event) => {
            onChange(event.target.value);
            resize();
          }}
          className={cx(
            'peer block w-full rounded-deva border bg-deva-surface text-deva-ink transition-[border-color,box-shadow] duration-150 focus:outline-none',
            SIZES[size].box,
            hideLabel && 'placeholder:text-deva-ink-soft',
            error
              ? 'border-deva-danger focus:shadow-[inset_0_0_0_1px_var(--deva-danger)]'
              : 'border-deva-ink-soft/50 hover:border-deva-ink-soft focus:border-deva-action focus:shadow-[inset_0_0_0_1px_var(--deva-action)]',
            autoGrow ? 'resize-none' : 'resize-y',
            className,
          )}
          {...props}
        />
        <label
          htmlFor={inputId}
          className={
            hideLabel
              ? 'sr-only'
              : cx(
                  FLOATING_LABEL,
                  'left-3.5 origin-left text-deva-ink-soft',
                  SIZES[size].rest,
                  !error && 'peer-focus:text-deva-action',
                  'peer-focus:top-0 peer-focus:left-3 peer-focus:-translate-y-1/2 peer-focus:text-xs',
                  'peer-not-placeholder-shown:top-0 peer-not-placeholder-shown:left-3 peer-not-placeholder-shown:-translate-y-1/2 peer-not-placeholder-shown:text-xs',
                )
          }
        >
          {label}
          {required && <RequiredMark />}
        </label>
      </div>
      <div className="mt-1 flex justify-between gap-3 px-3.5 text-xs">
        {hasContent(helperText) ? (
          <FieldHelper id={helperId} tone={error ? 'error' : 'default'}>
            {helperText}
          </FieldHelper>
        ) : (
          <span />
        )}
        {showCount && maxLength !== undefined && (
          <span className={cx('tabular-nums', atLimit ? 'text-deva-warn' : 'text-deva-ink-soft')}>
            {value.length} / {maxLength}
          </span>
        )}
      </div>
    </div>
  );
}
