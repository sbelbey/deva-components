import type { FieldSize } from '../primitives/floatingLabel';
import type { Holiday } from './Calendar';
import { DateField } from './DatePicker';
import { dateRangeError, formatOutput, parseValue } from './dateUtils';
import { RangeGroup, RangePresets, type RangeGroupProps, type RangePreset } from './RangeGroup';

export interface DateRangeValue {
  from: string;
  to: string;
}

export interface DateRangeFieldProps extends Omit<RangeGroupProps, 'error'> {
  value: DateRangeValue;
  /** Se llama con cada cambio, también si el rango no sirve: el que decide si consulta es quien lo usa. */
  onChange: (value: DateRangeValue) => void;
  /** Error propio; tiene prioridad sobre el del rango. */
  error?: string;
  fromLabel?: string;
  toLabel?: string;
  /** Máximo de días, contando los dos extremos. */
  maxDays?: number;
  presets?: readonly RangePreset[];
  size?: FieldSize;
  disabled?: boolean;
  required?: boolean;
  disableFuture?: boolean;
  minDate?: string;
  maxDate?: string;
  holidays?: readonly Holiday[];
  outputFormat?: 'iso' | 'date';
}

/** «Desde» y «Hasta» de fecha: dos `DatePicker` con un error común y el rango sombreado en el calendario. */
export function DateRangeField({
  value,
  onChange,
  error,
  fromLabel = 'Desde',
  toLabel = 'Hasta',
  maxDays,
  presets,
  outputFormat = 'date',
  size,
  disabled,
  required,
  disableFuture,
  minDate,
  maxDate,
  holidays,
  ...group
}: DateRangeFieldProps) {
  const shared = { size, disabled, required, disableFuture, minDate, maxDate, holidays, outputFormat, range: value };
  const convert = (text: string) => {
    const day = parseValue(text);
    return day ? formatOutput(day, outputFormat) : '';
  };
  const field = (side: 'from' | 'to', label: string) => ({
    ...shared,
    label,
    value: value[side],
    onChange: (next: string) => onChange({ ...value, [side]: next }),
    buttonLabel: `Elegir fecha, ${label}`,
    clearLabel: `Borrar la fecha, ${label}`,
  });

  return (
    <RangeGroup
      {...group}
      error={error || dateRangeError(value.from, value.to, { maxDays })}
      first={({ describedBy, invalid, focusSecond }) => (
        <DateField
          {...field('from', fromLabel)}
          groupError={invalid}
          describedBy={describedBy}
          onPick={() => {
            if (!value.to) focusSecond();
          }}
        />
      )}
      second={({ describedBy, invalid }) => (
        <DateField {...field('to', toLabel)} groupError={invalid} describedBy={describedBy} />
      )}
      footer={
        <RangePresets
          presets={presets}
          disabled={disabled}
          onPick={({ from, to }) => onChange({ from: convert(from), to: convert(to) })}
        />
      }
    />
  );
}
