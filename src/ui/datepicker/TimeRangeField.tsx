import type { FieldSize } from '../primitives/floatingLabel';
import { hasContent } from '../primitives/fieldParts';
import { RangeGroup, type RangeGroupProps } from './RangeGroup';
import { TimeInput } from './TimeField';
import { timeRangeInfo, type TimeLimits } from './timeUtils';

export interface TimeRangeValue {
  start: string;
  end: string;
}

export interface TimeRangeFieldProps extends Omit<RangeGroupProps, 'error'>, TimeLimits {
  value: TimeRangeValue;
  onChange: (value: TimeRangeValue) => void;
  /** Error propio; tiene prioridad sobre el del orden de las horas. */
  error?: string;
  startLabel?: string;
  endLabel?: string;
  /** Terminar antes de empezar cruza la medianoche y vale (turnos de Personal). */
  allowOvernight?: boolean;
  /** Debajo: «Dura 8 h». */
  showDuration?: boolean;
  required?: boolean;
  /** Si el final es obligatorio; sin decirlo, igual que `required`. En los eventos es optativo. */
  endRequired?: boolean;
  size?: FieldSize;
  disabled?: boolean;
  minuteStep?: number;
}

/** «Desde» y «Hasta» de hora, para turnos y eventos. */
export function TimeRangeField({
  value,
  onChange,
  error,
  startLabel = 'Desde',
  endLabel = 'Hasta',
  allowOvernight = false,
  showDuration = false,
  required,
  endRequired = required,
  size,
  disabled,
  minuteStep,
  min,
  max,
  helperText,
  ...group
}: TimeRangeFieldProps) {
  const info = timeRangeInfo(value.start, value.end);
  // El texto de `EventDialog` de DEVA.
  const order =
    info?.crossesMidnight && !allowOvernight ? 'La hora de fin tiene que ser posterior a la de inicio' : undefined;
  const duration = showDuration && info && !order ? info.text : undefined;
  const field = (side: 'start' | 'end', label: string) => ({
    size,
    disabled,
    minuteStep,
    min,
    max,
    label,
    value: value[side],
    onChange: (next: string) => onChange({ ...value, [side]: next }),
    buttonLabel: `Elegir hora, ${label}`,
    clearLabel: `Borrar la hora, ${label}`,
  });

  return (
    <RangeGroup
      {...group}
      error={error}
      helperText={
        duration && hasContent(helperText) ? (
          <>
            <span className="block">{helperText}</span>
            {duration}
          </>
        ) : (
          (duration ?? helperText)
        )
      }
      first={({ describedBy, invalid }) => (
        <TimeInput {...field('start', startLabel)} required={required} groupError={invalid} describedBy={describedBy} />
      )}
      second={({ describedBy, invalid }) => (
        <TimeInput
          {...field('end', endLabel)}
          required={endRequired}
          groupError={invalid}
          fieldError={invalid ? undefined : order}
          describedBy={describedBy}
        />
      )}
    />
  );
}
