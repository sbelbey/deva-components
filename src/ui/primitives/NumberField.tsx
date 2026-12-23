import {
  forwardRef,
  useLayoutEffect,
  useRef,
  useState,
  type ClipboardEvent,
  type FocusEvent,
  type KeyboardEvent,
  type MouseEvent,
} from 'react';
import { cx } from './cx';
import { formatLocaleNumber, parseLocaleNumber } from './number';
import { TextFieldBase, type TextFieldProps } from './TextField';

export interface NumberFieldProps extends Omit<
  TextFieldProps,
  | 'value'
  | 'defaultValue'
  | 'onChange'
  | 'type'
  | 'inputMode'
  | 'min'
  | 'max'
  | 'step'
  | 'prefix'
  | 'endAdornment'
  | 'endSize'
> {
  value: number | null;
  /** Se llama mientras se escribe, también con valores fuera de rango. Vacío o incompleto es `null`. */
  onChange: (value: number | null) => void;
  /** Máximo de decimales; `0` para enteros. */
  decimals?: number;
  /** Decimales que se muestran siempre al salir del campo (importes: 2). */
  minDecimals?: number;
  /** Fuera de rango se avisa al salir del campo. Con `min` de 0 o más no se puede escribir el menos. */
  min?: number;
  max?: number;
  /** Con `step`, las flechas arriba y abajo suman y restan. */
  step?: number;
  /** Texto fijo adentro del campo, antes del número (`$`). No es parte del valor. */
  prefix?: string;
  /** Texto fijo adentro del campo, después del número (`%`, `min`). */
  suffix?: string;
  /** `end`: a la derecha, para columnas de tablas. */
  align?: 'start' | 'end';
}

interface Rules {
  decimals?: number;
  negative: boolean;
}

/** Si `text` es un número, o puede llegar a serlo siguiendo de escribir. */
function isTypable(text: string, { decimals, negative }: Rules): boolean {
  if (negative && text.startsWith('-')) text = text.slice(1);
  if (decimals === 0) return /^\d*$/.test(text);
  const fits = (fraction: string) => decimals === undefined || fraction.length <= decimals;
  const comma = /^(\d*|[1-9]\d{0,2}(?:\.\d{3})+),(\d*)$/.exec(text);
  if (comma) return fits(comma[2]);
  const dot = /^\d*(?:\.(\d*))?$/.exec(text);
  if (dot && fits(dot[1] ?? '')) return true;
  // Puntos de miles a medio escribir.
  return /^[1-9]\d{0,2}(\.\d{3})*\.\d{0,3}$/.test(text);
}

/** Lo escrito como número. Con los miles a medias («1.500.0») los puntos no cuentan, para no informar vacío. */
function readTyped(text: string, decimals: number | undefined): number | null {
  return parseLocaleNumber(text, { decimals }) ?? parseLocaleNumber(text.replace(/\./g, ''), { decimals });
}

/**
 * Campo para un número, con coma decimal. Es de texto y no `type="number"`: ahí la rueda del mouse cambia el valor
 * sin querer. No deja escribir lo que no puede ser un número; al enfocar muestra «1500,5» seleccionado y al salir
 * «1.500,50».
 */
export const NumberField = forwardRef<HTMLInputElement, NumberFieldProps>(function NumberField(
  {
    value,
    onChange,
    decimals,
    minDecimals,
    min,
    max,
    step,
    prefix,
    suffix,
    align = 'start',
    className,
    helper,
    helperText,
    helperTone,
    error = false,
    disabled,
    readOnly,
    onFocus,
    onBlur,
    onKeyDown,
    onPaste,
    onMouseUp,
    ...props
  },
  ref,
) {
  const editable = (next: number | null) => formatLocaleNumber(next, { decimals, grouping: false });
  const rules: Rules = { decimals, negative: min === undefined || min < 0 };

  const [editing, setEditing] = useState(false);
  const [text, setText] = useState('');
  const input = useRef<HTMLInputElement | null>(null);
  const selection = useRef<[number | null, number | null]>([null, null]);
  const justFocused = useRef(false);

  useLayoutEffect(() => {
    if (editing) input.current?.select();
  }, [editing]);

  // Un cambio de afuera mientras se edita se muestra; el eco de lo que se está escribiendo no pisa nada.
  useLayoutEffect(() => {
    if (editing && readTyped(text, decimals) !== value) setText(editable(value));
    // Sólo cuando cambia el valor.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [value]);

  const commit = (nextText: string) => {
    setText(nextText);
    const next = readTyped(nextText, decimals);
    if (next !== value) onChange(next);
  };

  const remember = (element: HTMLInputElement) => {
    selection.current = [element.selectionStart, element.selectionEnd];
  };

  const stepBy = (direction: 1 | -1, amount: number) => {
    let next = (value ?? 0) + direction * amount;
    if (min !== undefined) next = Math.max(min, next);
    if (max !== undefined) next = Math.min(max, next);
    // Con los 10 decimales por defecto del formato no quedan restos de coma flotante.
    commit(editable(next));
  };

  const handleKeyDown = (event: KeyboardEvent<HTMLInputElement>) => {
    onKeyDown?.(event);
    remember(event.currentTarget);
    justFocused.current = false;
    if (!step || disabled || readOnly || event.ctrlKey || event.metaKey || event.altKey) return;
    if (event.key === 'ArrowUp' || event.key === 'ArrowDown') {
      event.preventDefault();
      stepBy(event.key === 'ArrowUp' ? 1 : -1, step);
    }
  };

  const handlePaste = (event: ClipboardEvent<HTMLInputElement>) => {
    onPaste?.(event);
    event.preventDefault();
    if (disabled || readOnly) return;
    // Sin redondear (20 decimales no recorta nada): si sobran, no entra.
    const pasted = parseLocaleNumber(event.clipboardData.getData('text'), {
      decimals: (decimals ?? 0) >= 3 ? 20 : undefined,
    });
    if (pasted === null) return;
    const element = event.currentTarget;
    const start = element.selectionStart ?? text.length;
    const end = element.selectionEnd ?? text.length;
    const next = text.slice(0, start) + formatLocaleNumber(pasted, { grouping: false }) + text.slice(end);
    if (isTypable(next, rules)) commit(next);
  };

  const handleFocus = (event: FocusEvent<HTMLInputElement>) => {
    input.current = event.currentTarget;
    justFocused.current = true;
    setText(editable(value));
    setEditing(true);
    onFocus?.(event);
  };

  const handleMouseUp = (event: MouseEvent<HTMLInputElement>) => {
    // El clic que enfoca soltaría la selección recién hecha.
    if (justFocused.current) event.preventDefault();
    justFocused.current = false;
    onMouseUp?.(event);
  };

  const format = (next: number) => formatLocaleNumber(next, { decimals, minDecimals });
  const below = value !== null && min !== undefined && value < min;
  const above = value !== null && max !== undefined && value > max;
  const ownError = error || helperTone === 'error';
  const rangeMessage =
    !editing && !ownError && (below || above)
      ? min !== undefined && max !== undefined
        ? `Entre ${format(min)} y ${format(max)}`
        : min !== undefined
          ? `Desde ${format(min)}`
          : `Hasta ${format(max as number)}`
      : undefined;

  return (
    <TextFieldBase
      ref={ref}
      {...props}
      type="text"
      inputMode={decimals === 0 ? 'numeric' : 'decimal'}
      autoComplete="off"
      disabled={disabled}
      readOnly={readOnly}
      prefixText={prefix}
      suffixText={suffix}
      className={cx('tabular-nums', align === 'end' && 'text-end', className)}
      value={editing ? text : formatLocaleNumber(value, { decimals, minDecimals })}
      helper={helper}
      helperText={rangeMessage ?? helperText}
      helperTone={helperTone}
      error={error || rangeMessage !== undefined}
      onChange={(event) => {
        const element = event.target;
        if (isTypable(element.value, rules)) return commit(element.value);
        // Lo que no va se deshace a mano: si lo restaura React, el cursor salta al final.
        element.value = text;
        element.setSelectionRange(...selection.current);
      }}
      onFocus={handleFocus}
      onBlur={(event) => {
        setEditing(false);
        onBlur?.(event);
      }}
      onKeyDown={handleKeyDown}
      onPaste={handlePaste}
      onMouseUp={handleMouseUp}
    />
  );
});
