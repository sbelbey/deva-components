import { useId, useRef, useState, type KeyboardEvent } from 'react';
import { flushSync } from 'react-dom';
import { cx } from '../primitives/cx';
import { formatLocaleNumber } from '../primitives/number';
import { NumberField } from '../primitives/NumberField';
import { Spinner } from '../primitives/Spinner';
import { TextField } from '../primitives/TextField';

interface EditableCellBase {
  /** Qué se está editando y de qué fila («Orden de impresión de Glucemia»). */
  label: string;
  disabled?: boolean;
  className?: string;
}

export type EditableCellProps = EditableCellBase &
  (
    | {
        type?: 'text';
        value: string | null | undefined;
        /** Si falla (rechaza o tira), la celda vuelve al valor anterior y muestra el motivo. */
        onSave: (value: string) => unknown;
        /** El motivo por el que no se puede guardar, o `null`. */
        validate?: (value: string) => string | null | undefined;
        decimals?: never;
      }
    | {
        type: 'number';
        value: number | null | undefined;
        onSave: (value: number | null) => unknown;
        validate?: (value: number | null) => string | null | undefined;
        /** `0` para enteros. */
        decimals?: number;
      }
  );

type Value = string | number | null;

const message = (reason: unknown) => {
  if (typeof reason === 'string' && reason) return reason;
  const text = (reason as { message?: unknown } | null | undefined)?.message;
  return typeof text === 'string' && text ? text : 'No se pudo guardar';
};

/** Cambia el valor como si se hubiera escrito, para que el campo lo tome. */
function write(input: HTMLInputElement, text: string) {
  Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, 'value')!.set!.call(input, text);
  input.dispatchEvent(new Event('input', { bubbles: true }));
}

/**
 * Celda que se edita en el lugar (el `processRowUpdate` de las grillas de DEVA). En reposo es un botón con subrayado
 * punteado: doble clic, Enter o empezar a escribir lo pasan a campo; un clic sólo lo enfoca. Enter y Tab guardan,
 * Escape descarta y salir del campo guarda.
 */
export function EditableCell(props: EditableCellProps) {
  const { label, disabled = false, className } = props;
  const numeric = props.type === 'number';
  const value: Value = props.value ?? (numeric ? null : '');

  const errorId = useId();
  const buttonRef = useRef<HTMLButtonElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  // Espejo del borrador: el que se cierra no se vuelve a guardar por el `blur` que viene detrás.
  const current = useRef<{ value: Value; start: Value } | null>(null);
  const [draft, setDraftState] = useState<{ value: Value; start: Value } | null>(null);
  const setDraft = (next: { value: Value; start: Value } | null) => {
    current.current = next;
    setDraftState(next);
  };
  const [saving, setSaving] = useState(false);
  /** Lo guardado que los datos todavía no traen. */
  const [saved, setSaved] = useState<{ value: Value; base: Value } | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [invalid, setInvalid] = useState<string | null>(null);

  if (saved && saved.base !== value) setSaved(null);
  const shown = saved && saved.base === value ? saved.value : value;
  const text =
    typeof shown === 'number'
      ? formatLocaleNumber(shown, { decimals: props.type === 'number' ? props.decimals : undefined })
      : (shown ?? '');

  if (disabled) return <span className={cx('text-sm', className)}>{text || '—'}</span>;

  const start = (typed?: string) => {
    if (saving) return;
    setError(null);
    setInvalid(null);
    flushSync(() => setDraft({ value: shown, start: shown }));
    const input = inputRef.current!;
    flushSync(() => input.focus());
    if (typed === undefined) return input.select();
    flushSync(() => write(input, typed));
    input.setSelectionRange(input.value.length, input.value.length);
  };

  const close = (refocus: boolean) => {
    flushSync(() => {
      setDraft(null);
      setInvalid(null);
    });
    if (refocus) buttonRef.current?.focus();
  };

  const save = (next: Value) => {
    setSaved({ value: next, base: value });
    const fail = (reason: unknown) => {
      setSaved(null);
      setSaving(false);
      setError(message(reason));
    };
    try {
      const result = (props.onSave as (v: Value) => unknown)(next);
      if (typeof (result as PromiseLike<unknown> | undefined)?.then !== 'function') return;
      setSaving(true);
      (result as PromiseLike<unknown>).then(() => setSaving(false), fail);
    } catch (reason) {
      fail(reason);
    }
  };

  const problemWith = (next: Value) => {
    // «,» o «-» solos no son un número: sin esto se guardaría vacío.
    if (numeric && next === null && inputRef.current?.value.trim()) return 'Número incompleto';
    return (props.validate as ((v: Value) => string | null | undefined) | undefined)?.(next);
  };

  /** Devuelve `false` si el valor no se puede guardar y el campo queda abierto. */
  const commit = (leaving: boolean) => {
    const editing = current.current;
    if (!editing) return true;
    const incomplete = numeric && editing.value === null && Boolean(inputRef.current?.value.trim());
    const changed = incomplete || editing.value !== editing.start;
    const problem = changed ? problemWith(editing.value) : null;
    if (problem) {
      if (!leaving) {
        setInvalid(problem);
        return false;
      }
      // Ya se fue: no se puede dejar el campo abierto, así que se descarta y se dice por qué.
      close(false);
      setError(problem);
      return false;
    }
    close(!leaving);
    if (changed) save(editing.value);
    return true;
  };

  const handleInputKey = (event: KeyboardEvent<HTMLInputElement>) => {
    // Las teclas del campo no mueven las filas ni cierran el diálogo de afuera. Tab sigue su camino.
    if (event.key !== 'Tab') event.stopPropagation();
    if (event.key === 'Enter') {
      event.preventDefault();
      commit(false);
    } else if (event.key === 'Escape') {
      event.preventDefault();
      close(true);
    } else if (event.key === 'Tab' && !commit(false)) {
      // Guardado, el foco ya está en la celda y el navegador sigue desde ahí.
      event.preventDefault();
    }
  };

  const handleButtonKey = (event: KeyboardEvent<HTMLButtonElement>) => {
    if (event.ctrlKey || event.metaKey || event.altKey) return;
    const { key } = event;
    if (key === ' ') return event.preventDefault();
    const types = numeric ? /^[\d.,-]$/.test(key) : key.length === 1;
    if (key !== 'Enter' && !types) return;
    event.preventDefault();
    start(key === 'Enter' ? undefined : key);
  };

  const problem = draft ? invalid : error;
  const field = {
    ref: inputRef,
    label,
    hideLabel: true,
    size: 'sm' as const,
    error: Boolean(invalid),
    'aria-describedby': invalid ? errorId : undefined,
    // Fuera del flujo: el alto lo sigue dando el texto y la fila no crece al editar.
    wrapperClassName: 'absolute inset-x-0 top-1/2 -translate-y-1/2',
    className: '[text-align:inherit]',
    onKeyDown: handleInputKey,
    onBlur: () => {
      // Cambiar de ventana no es salir del campo.
      if (document.activeElement !== inputRef.current) commit(true);
    },
  };
  const change = (next: Value) => {
    setInvalid(null);
    setDraft({ value: next, start: current.current!.start });
  };

  return (
    <span data-no-row-click className={cx('inline-grid min-w-24 align-middle text-sm', className)}>
      {draft ? (
        <span className="relative grid">
          {/* El texto de antes, invisible, sostiene el ancho de la columna. */}
          <span aria-hidden className="invisible whitespace-nowrap">
            {text || '—'}
          </span>
          {numeric ? (
            <NumberField {...field} decimals={props.decimals} value={draft.value as number | null} onChange={change} />
          ) : (
            <TextField {...field} value={draft.value as string} onChange={(event) => change(event.target.value)} />
          )}
        </span>
      ) : (
        <button
          ref={buttonRef}
          type="button"
          aria-label={`${label}: ${text || 'vacío'}`}
          aria-busy={saving || undefined}
          aria-disabled={saving || undefined}
          aria-describedby={error ? errorId : undefined}
          title={saving ? undefined : 'Doble clic o Enter para editar'}
          onClick={(event) => {
            // Sin `detail` no fue el mouse: es un lector de pantalla activando el botón.
            if (event.detail === 0) start();
            else event.currentTarget.focus();
          }}
          onDoubleClick={() => start()}
          onKeyDown={handleButtonKey}
          onKeyUp={(event) => {
            if (event.key === ' ') event.preventDefault();
          }}
          className="cursor-text rounded whitespace-nowrap [text-align:inherit] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-deva-action"
        >
          <span
            className={cx(
              'underline decoration-deva-ink-soft decoration-dotted underline-offset-4',
              saving && 'opacity-60',
            )}
          >
            {text || '—'}
          </span>
          {saving && <Spinner label="Guardando" className="ml-1.5 inline size-3.5 align-middle" />}
        </button>
      )}
      {problem && (
        <span
          id={errorId}
          role="alert"
          className={cx('max-w-56 text-xs font-normal whitespace-normal text-deva-danger', draft ? 'mt-3' : 'mt-1')}
        >
          {problem}
        </span>
      )}
    </span>
  );
}
