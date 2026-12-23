import { useId, useLayoutEffect, useRef, type TextareaHTMLAttributes } from 'react';
import { cx } from './cx';
import { FLOATING_LABEL } from './floatingLabel';

export interface TextareaProps extends Omit<
  TextareaHTMLAttributes<HTMLTextAreaElement>,
  'value' | 'onChange' | 'placeholder'
> {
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
  helperText?: string;
  /** Clases del contenedor (ancho, margen). */
  wrapperClassName?: string;
}

const LINE_HEIGHT = 24;
const PADDING = 32;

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
    const max = maxRows * LINE_HEIGHT + PADDING;
    area.style.height = `${Math.min(area.scrollHeight, max)}px`;
    area.style.overflowY = area.scrollHeight > max ? 'auto' : 'hidden';
  };

  useLayoutEffect(resize, [value, autoGrow, maxRows]); // eslint-disable-line react-hooks/exhaustive-deps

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
          placeholder=" "
          aria-invalid={error || undefined}
          aria-describedby={helperText ? helperId : undefined}
          onChange={(event) => {
            onChange(event.target.value);
            resize();
          }}
          className={cx(
            'peer block w-full rounded-deva border bg-deva-surface px-3.5 py-4 text-base leading-6 text-deva-ink transition-[border-color,box-shadow] duration-150 focus:outline-none',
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
          className={cx(
            FLOATING_LABEL,
            'top-4 left-3.5 origin-left text-base text-deva-ink-soft peer-focus:top-0 peer-focus:left-3 peer-focus:-translate-y-1/2 peer-focus:text-xs peer-focus:text-deva-action peer-not-placeholder-shown:top-0 peer-not-placeholder-shown:left-3 peer-not-placeholder-shown:-translate-y-1/2 peer-not-placeholder-shown:text-xs',
          )}
        >
          {label}
        </label>
      </div>
      <div className="mt-1 flex justify-between gap-3 px-3.5 text-xs">
        {helperText ? (
          <p id={helperId} className={error ? 'text-deva-danger' : 'text-deva-ink-soft'}>
            {helperText}
          </p>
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
