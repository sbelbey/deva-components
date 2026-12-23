import { useLayoutEffect, useRef, useState, type KeyboardEvent } from 'react';
import { cx } from '../primitives/cx';
import { ClockIcon } from '../primitives/icons';
import { pad, typeNumber } from './dateUtils';
import { SectionField, type SectionFieldBaseProps } from './SectionField';
import {
  composeTime,
  emptyTime,
  parsePastedTime,
  parseTime,
  timeError,
  type TimeLimits,
  type TimeParts,
} from './timeUtils';
import { useParts } from './useParts';

export interface TimeFieldProps extends SectionFieldBaseProps, TimeLimits {
  /** `HH:mm` (24 horas). Vacío o `null` = sin hora. */
  value: string | null | undefined;
  /**
   * Se llama con la hora completa, y con `''` al vaciar el campo. Con la hora a medias la app se queda con el valor
   * anterior, y la señal es el error que se ve al salir.
   */
  onChange: (value: string) => void;
  /** De a cuántos minutos lista el reloj (5). Escribiendo se puede cualquiera. */
  minuteStep?: number;
}

/** Lo que además usa `TimeRangeField`. No se exporta del paquete. */
export interface TimeInputProps extends TimeFieldProps {
  describedBy?: string;
  groupError?: boolean;
  fieldError?: string;
  buttonLabel?: string;
  clearLabel?: string;
}

const SECTIONS = [
  { key: 'hour', name: 'Hora', placeholder: 'HH', min: 0, max: 23 },
  { key: 'minute', name: 'Minutos', placeholder: 'mm', min: 0, max: 59 },
] as const;

const now = () => {
  const date = new Date();
  return { hour: date.getHours(), minute: date.getMinutes() };
};

export function TimeInput({
  value,
  onChange,
  min,
  max,
  minuteStep = 5,
  buttonLabel = 'Elegir hora',
  clearLabel = 'Borrar la hora',
  ...field
}: TimeInputProps) {
  const { parts, composed, apply, clear } = useParts<TimeParts, string>({
    value,
    onChange,
    parse: (text) => (parseTime(text) ? (text as string) : null),
    compose: composeTime,
    split: (time) => parseTime(time) as TimeParts,
    blank: emptyTime,
    key: (time) => time,
    format: (time) => time,
  });

  return (
    <SectionField
      {...field}
      sections={SECTIONS.map((section) => ({ ...section, value: parts[section.key] }))}
      separator=":"
      onType={(index, key, buffer) => {
        if (key === ':' && index === 0) return { buffer: '', advance: true };
        if (!/^\d$/.test(key)) return null;
        const section = SECTIONS[index];
        const result = typeNumber(buffer, key, section.max);
        apply({ ...parts, [section.key]: result.value });
        return result;
      }}
      onStep={(index, direction) => {
        const { key, max: top } = SECTIONS[index];
        const next = parts[key] ? (Number(parts[key]) + direction + top + 1) % (top + 1) : now()[key];
        apply({ ...parts, [key]: pad(next) });
      }}
      onClearSection={(index) => apply({ ...parts, [SECTIONS[index].key]: '' })}
      onClear={clear}
      onPaste={(text) => {
        const time = parsePastedTime(text);
        if (time) apply(time);
      }}
      copyText={composed ?? ''}
      hiddenValue={composed ?? ''}
      clearLabel={clearLabel}
      reason={timeError(composed, { min, max })}
      incomplete={!composed && (parts.hour || parts.minute) ? 'La hora está incompleta' : null}
      picker={{
        label: 'Reloj',
        buttonLabel,
        icon: <ClockIcon />,
        content: (close) => (
          <Clock
            parts={parts}
            min={min}
            max={max}
            step={minuteStep}
            onHour={(time) => apply(time)}
            onMinute={(time) => {
              apply(time);
              close();
            }}
          />
        ),
      }}
    />
  );
}

/**
 * Campo de hora `HH:mm` de 24 horas, con reloj para elegir. Se escribe por partes como la fecha; `:` pasa a los
 * minutos y se puede pegar la hora entera.
 */
export function TimeField(props: TimeFieldProps) {
  return <TimeInput {...props} />;
}

interface ClockProps extends TimeLimits {
  parts: TimeParts;
  step: number;
  onHour: (time: TimeParts) => void;
  onMinute: (time: TimeParts) => void;
}

const COLUMNS = ['hour', 'minute'] as const;

/** Las dos columnas del reloj: horas y minutos. */
function Clock({ parts, min, max, step, onHour, onMinute }: ClockProps) {
  const rootRef = useRef<HTMLDivElement>(null);
  const minutes = [...new Set([...Array.from({ length: 60 }, (_, i) => i).filter((i) => i % step === 0)])];
  if (parts.minute && !minutes.includes(Number(parts.minute))) minutes.push(Number(parts.minute));
  minutes.sort((a, b) => a - b);
  const values = { hour: Array.from({ length: 24 }, (_, i) => pad(i)), minute: minutes.map((i) => pad(i)) };

  // La parada de Tab de cada columna: lo elegido o la hora actual.
  const [focus, setFocus] = useState<TimeParts>(() => ({
    hour: parts.hour || pad(now().hour),
    minute: parts.minute || pad(now().minute - (now().minute % step)),
  }));

  const outside = (time: string) => Boolean((min && time < min) || (max && time > max));
  const hourOf = parts.hour || pad(now().hour);
  const disabled = (column: keyof TimeParts, option: string) =>
    column === 'minute'
      ? outside(`${hourOf}:${option}`)
      : Boolean((min && option < min.slice(0, 2)) || (max && option > max.slice(0, 2)));

  const select = (column: keyof TimeParts, option: string) => {
    if (disabled(column, option)) return;
    setFocus((current) => ({ ...current, [column]: option }));
    if (column === 'minute') return onMinute({ hour: hourOf, minute: option });
    // Si con esa hora los minutos quedan afuera, van al límite.
    let time = `${option}:${parts.minute || '00'}`;
    if (min && time < min) time = min;
    if (max && time > max) time = max;
    return onHour(parseTime(time) as TimeParts);
  };

  const list = (column: keyof TimeParts) => rootRef.current?.querySelector<HTMLElement>(`[data-column="${column}"]`);
  const focusOption = (column: keyof TimeParts, option: string) => {
    setFocus((current) => ({ ...current, [column]: option }));
    list(column)?.querySelector<HTMLElement>(`[data-option="${option}"]`)?.focus();
  };

  // Al abrir, lo elegido (o la hora actual) queda en el centro.
  useLayoutEffect(() => {
    COLUMNS.forEach((column) => {
      const box = list(column);
      const option = box?.querySelector<HTMLElement>('[tabindex="0"]');
      if (box && option) box.scrollTop = option.offsetTop - (box.clientHeight - option.offsetHeight) / 2;
    });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const onKeyDown = (column: keyof TimeParts) => (event: KeyboardEvent<HTMLDivElement>) => {
    const options = values[column];
    const at = options.indexOf(focus[column]);
    const targets: Record<string, number> = {
      ArrowUp: at - 1,
      ArrowDown: at + 1,
      Home: 0,
      End: options.length - 1,
    };
    if (event.key in targets) {
      event.preventDefault();
      focusOption(column, options[Math.min(options.length - 1, Math.max(0, targets[event.key]))]);
    } else if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
      event.preventDefault();
      const other = event.key === 'ArrowLeft' ? 'hour' : 'minute';
      focusOption(other, focus[other]);
    } else if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      select(column, focus[column]);
    }
  };

  return (
    <div ref={rootRef} className="flex gap-1 p-2 font-deva text-deva-ink">
      {COLUMNS.map((column, index) => (
        <div
          key={column}
          role="listbox"
          aria-label={SECTIONS[index].name}
          data-column={column}
          onKeyDown={onKeyDown(column)}
          className="relative flex h-56 w-16 flex-col gap-0.5 overflow-y-auto overscroll-contain p-0.5"
        >
          {values[column].map((option) => {
            const selected = parts[column] === option;
            const off = disabled(column, option);
            return (
              <button
                key={option}
                type="button"
                role="option"
                data-option={option}
                data-autofocus={column === 'hour' && focus.hour === option ? '' : undefined}
                aria-selected={selected}
                aria-disabled={off || undefined}
                tabIndex={focus[column] === option ? 0 : -1}
                onClick={() => select(column, option)}
                className={cx(
                  'h-8 shrink-0 rounded-full text-sm tabular-nums focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-deva-action',
                  selected ? 'bg-deva-action font-semibold text-deva-on-action' : !off && 'hover:bg-deva-surface-2',
                  off && 'cursor-not-allowed opacity-40',
                )}
              >
                {option}
              </button>
            );
          })}
        </div>
      ))}
    </div>
  );
}
