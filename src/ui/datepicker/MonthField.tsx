import { useEffect, useRef, useState, type KeyboardEvent } from 'react';
import { cx } from '../primitives/cx';
import { CalendarIcon, ChevronRightIcon } from '../primitives/icons';
import { MAX_YEAR, MIN_YEAR, MONTH_NAMES, pad, stepSection, today, typeNumber, typeYear } from './dateUtils';
import {
  clampMonth,
  composeMonth,
  emptyMonth,
  formatMonth,
  fromIndex,
  incompleteMonth,
  monthBounds,
  monthError,
  monthIndex,
  monthParts,
  monthText,
  parseMonth,
  parsePastedMonth,
  type MonthLimits,
  type MonthParts,
  type Ym,
} from './monthUtils';
import { SectionField, type SectionFieldBaseProps } from './SectionField';
import { useParts } from './useParts';

export interface MonthFieldProps extends SectionFieldBaseProps, MonthLimits {
  /** `YYYY-MM`. Vacío o `null` = sin mes. */
  value: string | null | undefined;
  /**
   * Se llama con el mes completo, y con `''` al vaciar el campo. Con el mes a medias o inexistente la app se queda con
   * el valor anterior, y la señal es el error que se ve al salir.
   */
  onChange: (value: string) => void;
}

/** Lo que además usa `MonthRangeField`. No se exporta del paquete. */
export interface MonthInputProps extends MonthFieldProps {
  describedBy?: string;
  groupError?: boolean;
  buttonLabel?: string;
  clearLabel?: string;
  /** Sin valor, el selector abre en este mes (la otra punta del rango). */
  startAt?: string;
  onPick?: () => void;
}

/** La primera letra elige el mes; repetirla pasa al siguiente que empiece igual. */
function monthByLetter(letter: string, current: string, repeated: boolean) {
  const matches = MONTH_NAMES.map((name, index) => ({ name, m: index + 1 })).filter(({ name }) =>
    name.startsWith(letter),
  );
  if (matches.length === 0) return null;
  const next = repeated ? matches.find(({ m }) => m > Number(current)) : undefined;
  return pad((next ?? matches[0]).m);
}

export function MonthInput({
  value,
  onChange,
  minMonth,
  maxMonth,
  disableFuture,
  buttonLabel = 'Elegir mes',
  clearLabel = 'Borrar el mes',
  startAt,
  onPick,
  ...field
}: MonthInputProps) {
  const { parts, composed, apply, clear } = useParts<MonthParts, Ym>({
    value,
    onChange,
    parse: parseMonth,
    compose: composeMonth,
    split: monthParts,
    blank: emptyMonth,
    key: formatMonth,
    format: formatMonth,
  });
  const limits: MonthLimits = { minMonth, maxMonth, disableFuture };
  const text = composed ? formatMonth(composed) : '';

  return (
    <SectionField
      {...field}
      sections={[
        {
          key: 'month',
          name: 'Mes',
          placeholder: 'Mes',
          value: parts.month,
          text: MONTH_NAMES[Number(parts.month) - 1],
          min: 1,
          max: 12,
        },
        { key: 'year', name: 'Año', placeholder: 'AAAA', value: parts.year, min: MIN_YEAR, max: MAX_YEAR },
      ]}
      separator=" de "
      onType={(index, key, buffer) => {
        const section = index === 0 ? 'month' : 'year';
        let result;
        if (/^\d$/.test(key)) {
          result = section === 'month' ? typeNumber(buffer, key, 12, 1) : typeYear(buffer, key);
        } else {
          const letter = key.toLowerCase();
          const month = section === 'month' ? monthByLetter(letter, parts.month, buffer === letter) : null;
          if (!month) return null;
          result = { value: month, buffer: letter, advance: false };
        }
        apply({ ...parts, [section]: result.value });
        return result;
      }}
      onStep={(index, direction) => {
        const section = index === 0 ? 'month' : 'year';
        const next = stepSection({ day: '', ...parts }, section, direction, today());
        apply({ month: next.month, year: next.year });
      }}
      onClearSection={(index) => apply({ ...parts, [index === 0 ? 'month' : 'year']: '' })}
      onClear={clear}
      onPaste={(pasted) => {
        const month = parsePastedMonth(pasted);
        if (month) apply(monthParts(month));
      }}
      copyText={composed ? `${parts.month}-${parts.year}` : ''}
      hiddenValue={text}
      clearLabel={clearLabel}
      reason={monthError(text, limits)}
      incomplete={incompleteMonth(parts)}
      picker={{
        label: 'Meses',
        buttonLabel,
        icon: <CalendarIcon />,
        content: (close) => (
          <MonthGrid
            selected={composed ?? parseMonth(value)}
            startAt={parseMonth(startAt)}
            {...monthBounds(limits)}
            onSelect={(month) => {
              apply(monthParts(month));
              close();
              onPick?.();
            }}
          />
        ),
      }}
    />
  );
}

/**
 * Campo de mes: «diciembre de 2026». El mes se escribe con números o con su primera letra, el año con cuatro cifras,
 * y también se elige en una grilla de doce meses.
 */
export function MonthField(props: MonthFieldProps) {
  return <MonthInput {...props} />;
}

interface MonthGridProps {
  selected: Ym | null;
  startAt: Ym | null;
  min: Ym | null;
  max: Ym | null;
  onSelect: (month: Ym) => void;
}

const COLUMNS = 3;
const short = (name: string) => name.charAt(0).toUpperCase() + name.slice(1, 3);
const yearButton =
  'flex size-8 items-center justify-center rounded-full text-deva-ink-soft focus-visible:outline-2 focus-visible:outline-deva-action';

function MonthGrid({ selected, startAt, min, max, onSelect }: MonthGridProps) {
  const { y, m } = today();
  const [focus, setFocus] = useState<Ym>(() => selected ?? clampMonth(startAt ?? { y, m }, min, max));
  const rootRef = useRef<HTMLDivElement>(null);
  const year = focus.y;

  useEffect(() => {
    rootRef.current?.querySelector<HTMLElement>('[tabindex="0"]')?.focus();
  }, [focus]);

  const outside = (month: Ym) => monthIndex(clampMonth(month, min, max)) !== monthIndex(month);
  const move = (months: number) => setFocus(fromIndex(monthIndex(focus) + months));

  const onKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    const steps: Record<string, number> = {
      ArrowLeft: -1,
      ArrowRight: 1,
      ArrowUp: -COLUMNS,
      ArrowDown: COLUMNS,
      PageUp: -12,
      PageDown: 12,
      Home: 1 - focus.m,
      End: 12 - focus.m,
    };
    if (!(event.key in steps)) return;
    event.preventDefault();
    move(steps[event.key]);
  };

  const yearButtons = [
    { label: 'Año anterior', step: -1, off: min !== null && year - 1 < min.y, icon: 'size-4 rotate-180' },
    { label: 'Año siguiente', step: 1, off: max !== null && year + 1 > max.y, icon: 'size-4' },
  ].map((button) => (
    <button
      key={button.label}
      type="button"
      aria-label={button.label}
      aria-disabled={button.off || undefined}
      onClick={() => {
        if (!button.off) setFocus(clampMonth({ y: year + button.step, m: focus.m }, min, max));
      }}
      className={cx(
        yearButton,
        button.off ? 'cursor-not-allowed opacity-40' : 'hover:bg-deva-surface-2 hover:text-deva-ink',
      )}
    >
      <ChevronRightIcon className={button.icon} />
    </button>
  ));

  return (
    <div ref={rootRef} className="w-64 p-3 font-deva text-deva-ink">
      <div className="mb-2 flex items-center justify-between">
        {yearButtons[0]}
        <span aria-live="polite" className="text-sm font-semibold tabular-nums">
          {year}
        </span>
        {yearButtons[1]}
      </div>
      <div role="grid" aria-label={`Meses de ${year}`} onKeyDown={onKeyDown} className="flex flex-col gap-1">
        {[0, 1, 2, 3].map((row) => (
          <div key={row} role="row" className="grid grid-cols-3 gap-1">
            {[1, 2, 3].map((column) => {
              const month = { y: year, m: row * COLUMNS + column };
              const isSelected = Boolean(selected && monthIndex(selected) === monthIndex(month));
              const isCurrent = month.y === y && month.m === m;
              const isFocus = focus.m === month.m;
              const off = outside(month);
              return (
                <button
                  key={month.m}
                  type="button"
                  role="gridcell"
                  aria-label={monthText(month)}
                  aria-selected={isSelected}
                  aria-current={isCurrent ? 'date' : undefined}
                  aria-disabled={off || undefined}
                  data-autofocus={isFocus ? '' : undefined}
                  tabIndex={isFocus ? 0 : -1}
                  onClick={() => {
                    if (!off) onSelect(month);
                  }}
                  className={cx(
                    'h-10 rounded-full text-sm focus-visible:outline-2 focus-visible:outline-deva-action',
                    !off && !isSelected && 'hover:bg-deva-surface-2',
                    isCurrent && !isSelected && 'border border-deva-ink-soft/50',
                    isSelected && 'bg-deva-action font-semibold text-deva-on-action',
                    off && 'cursor-not-allowed opacity-40',
                  )}
                >
                  {short(MONTH_NAMES[month.m - 1])}
                </button>
              );
            })}
          </div>
        ))}
      </div>
    </div>
  );
}
