import { useEffect } from 'react';
import { CalendarIcon } from '../primitives/icons';
import { Calendar, type Holiday } from './Calendar';
import {
  composeParts,
  dateBounds,
  dateError,
  emptyParts,
  formatOutput,
  incompleteDate,
  MAX_YEAR,
  MIN_YEAR,
  parsePastedDate,
  parseValue,
  partsFromYmd,
  stepSection,
  today,
  typeDigit,
  ymdKey,
  type DateLimits,
  type Parts,
  type Section,
  type Ymd,
} from './dateUtils';
import { SectionField, type SectionFieldBaseProps } from './SectionField';
import { useParts } from './useParts';

export interface DatePickerProps extends SectionFieldBaseProps, DateLimits {
  /** Fecha: un ISO (como la guarda DEVA) o `YYYY-MM-DD`. Vacío o `null` = sin fecha. */
  value: string | null | undefined;
  /**
   * Se llama con la fecha elegida o escrita completa, y con `''` al vaciar el campo. Nunca con fechas a medias ni que
   * no existen: en ese caso la app se queda con el valor anterior, y la señal es el error que se ve al salir.
   */
  onChange: (value: string) => void;
  /** `iso`: medianoche local en ISO (como DEVA). `date`: `YYYY-MM-DD`. */
  outputFormat?: 'iso' | 'date';
  /** Feriados: se marcan en el calendario y se listan abajo (no los deshabilita). */
  holidays?: readonly Holiday[];
  /** @deprecated Es `size="sm" hideLabel`. */
  compact?: boolean;
  /**
   * Si el campo arranca vacío, se completa con hoy. En DEVA es lo habitual, salvo en fechas donde
   * vacío es un valor real (por ejemplo la fecha de nacimiento de un internado).
   */
  autoDefaultToday?: boolean;
}

/** Lo que además usa `DateRangeField`. No se exporta del paquete. */
export interface DateFieldProps extends DatePickerProps {
  describedBy?: string;
  groupError?: boolean;
  buttonLabel?: string;
  clearLabel?: string;
  /** Las dos puntas, para sombrear el calendario. */
  range?: { from: string; to: string };
  /** Se eligió un día en el calendario (la ventanita ya se cerró). */
  onPick?: () => void;
}

const SECTIONS: { key: Section; placeholder: string; name: string; min: number; max: number }[] = [
  { key: 'day', placeholder: 'DD', name: 'Día', min: 1, max: 31 },
  { key: 'month', placeholder: 'MM', name: 'Mes', min: 1, max: 12 },
  { key: 'year', placeholder: 'AAAA', name: 'Año', min: MIN_YEAR, max: MAX_YEAR },
];

export function DateField({
  value,
  onChange,
  outputFormat = 'iso',
  disableFuture,
  disablePast,
  minDate,
  maxDate,
  isDateDisabled,
  holidays,
  compact = false,
  autoDefaultToday = false,
  size,
  hideLabel,
  buttonLabel = 'Elegir fecha',
  clearLabel = 'Borrar la fecha',
  range,
  onPick,
  ...field
}: DateFieldProps) {
  const { parts, composed, apply, clear } = useParts<Parts, Ymd>({
    value,
    onChange,
    parse: parseValue,
    compose: composeParts,
    split: partsFromYmd,
    blank: emptyParts,
    key: (day) => String(ymdKey(day)),
    format: (day) => formatOutput(day, outputFormat),
  });

  // Con una fecha por defecto (hoy) cuando el campo arranca vacío.
  useEffect(() => {
    if (!value && autoDefaultToday) onChange(formatOutput(today(), outputFormat));
    // Sólo al montar, como el DatePicker de DEVA.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const limits: DateLimits = { disableFuture, disablePast, minDate, maxDate, isDateDisabled };
  const problem = (day: Ymd) => dateError(formatOutput(day, 'date'), limits);
  const bounds = dateBounds(limits);
  const date = composed ? formatOutput(composed, 'date') : '';

  return (
    <SectionField
      {...field}
      size={size ?? (compact ? 'sm' : undefined)}
      hideLabel={hideLabel ?? compact}
      sections={SECTIONS.map((section) => ({ ...section, value: parts[section.key] }))}
      separator="-"
      onType={(index, key, buffer) => {
        if (!/^\d$/.test(key)) return null;
        const result = typeDigit(parts, SECTIONS[index].key, buffer, key);
        apply(result.parts);
        return result;
      }}
      onStep={(index, direction) => apply(stepSection(parts, SECTIONS[index].key, direction, today()))}
      onClearSection={(index) => apply({ ...parts, [SECTIONS[index].key]: '' })}
      onClear={clear}
      onPaste={(text) => {
        const day = parsePastedDate(text);
        if (day) apply(partsFromYmd(day));
      }}
      copyText={composed ? `${parts.day}-${parts.month}-${parts.year}` : ''}
      hiddenValue={composed ? formatOutput(composed, outputFormat) : ''}
      clearLabel={clearLabel}
      reason={dateError(date, limits)}
      incomplete={incompleteDate(parts)}
      picker={{
        label: 'Calendario',
        buttonLabel,
        icon: <CalendarIcon />,
        content: (close) => (
          <Calendar
            selected={composed ?? parseValue(value)}
            isDisabled={(day) => problem(day) !== null}
            min={bounds.min}
            max={bounds.max}
            range={range && { from: parseValue(range.from), to: parseValue(range.to) }}
            holidays={holidays}
            onEscape={close}
            onSelect={(day) => {
              apply(partsFromYmd(day));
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
 * Selector de fecha `DD-MM-AAAA`, igual al de DEVA: el campo se escribe por partes (día, mes, año)
 * y también se elige en un calendario.
 *
 * - Escribir: al teclear los dígitos se completa la parte y pasa a la siguiente (un día que empieza
 *   con 4 o más es `04`; un `1` espera el segundo dígito). Flechas arriba y abajo suben y bajan la
 *   parte; izquierda y derecha cambian de parte; Retroceso la vacía. Se puede pegar la fecha entera.
 * - Sólo se avisa con `onChange` cuando la fecha está completa y existe, o cuando se vacía todo el
 *   campo (`''`). Una fecha a medias no se avisa.
 * - Los límites apagan días en el calendario; escribir una fecha fuera de rango se avisa igual (la valida el
 *   formulario, con `dateError`) y al salir del campo se ve el motivo. Lo mismo si quedó incompleta o no existe.
 */
export function DatePicker(props: DatePickerProps) {
  return <DateField {...props} />;
}
