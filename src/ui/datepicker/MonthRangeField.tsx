import type { FieldSize } from '../primitives/floatingLabel';
import { MonthInput } from './MonthField';
import { monthRangeError } from './monthUtils';
import { RangeGroup, RangePresets, type RangeGroupProps, type RangePreset } from './RangeGroup';

export interface MonthRangeValue {
  from: string;
  to: string;
}

export interface MonthRangeFieldProps extends Omit<RangeGroupProps, 'error'> {
  value: MonthRangeValue;
  /** Se llama con cada cambio, también si el rango no sirve. */
  onChange: (value: MonthRangeValue) => void;
  /** Error propio; tiene prioridad sobre el del rango. */
  error?: string;
  fromLabel?: string;
  toLabel?: string;
  /** Máximo de meses, contando los dos extremos. */
  maxMonths?: number;
  presets?: readonly RangePreset[];
  size?: FieldSize;
  disabled?: boolean;
  required?: boolean;
  disableFuture?: boolean;
  minMonth?: string;
  maxMonth?: string;
}

/** «Desde» y «Hasta» de mes (tendencias): dos `MonthField` con un error común. */
export function MonthRangeField({
  value,
  onChange,
  error,
  fromLabel = 'Desde',
  toLabel = 'Hasta',
  maxMonths,
  presets,
  size,
  disabled,
  required,
  disableFuture,
  minMonth,
  maxMonth,
  ...group
}: MonthRangeFieldProps) {
  const field = (side: 'from' | 'to', label: string) => ({
    size,
    disabled,
    required,
    disableFuture,
    minMonth,
    maxMonth,
    label,
    value: value[side],
    onChange: (next: string) => onChange({ ...value, [side]: next }),
    buttonLabel: `Elegir mes, ${label}`,
    clearLabel: `Borrar el mes, ${label}`,
  });

  return (
    <RangeGroup
      {...group}
      error={error || monthRangeError(value.from, value.to, { maxMonths })}
      first={({ describedBy, invalid, focusSecond }) => (
        <MonthInput
          {...field('from', fromLabel)}
          startAt={value.to}
          groupError={invalid}
          describedBy={describedBy}
          onPick={() => {
            if (!value.to) focusSecond();
          }}
        />
      )}
      second={({ describedBy, invalid }) => (
        <MonthInput {...field('to', toLabel)} startAt={value.from} groupError={invalid} describedBy={describedBy} />
      )}
      footer={<RangePresets presets={presets} disabled={disabled} onPick={onChange} />}
    />
  );
}
