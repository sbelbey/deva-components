import { useId, useRef, type ReactNode } from 'react';
import { Button } from '../primitives/Button';
import { cx } from '../primitives/cx';
import { useGroupMessages } from '../primitives/FieldGroup';

export interface RangeGroupProps {
  /** Nombre del grupo. */
  label: string;
  /** El nombre queda sólo para lectores de pantalla. */
  hideLabel?: boolean;
  helperText?: ReactNode;
  /** Error del rango: se ve una vez, debajo de los dos campos. */
  error?: string | null;
  className?: string;
}

interface FieldState {
  describedBy: string | undefined;
  invalid: boolean;
  /** Lleva el foco a la primera parte del segundo campo. */
  focusSecond: () => void;
}

/** Dos campos en fila (en angosto, uno abajo del otro) con un nombre, una ayuda y un error comunes. */
export function RangeGroup({
  label,
  hideLabel = false,
  helperText,
  error,
  className,
  first,
  second,
  footer,
}: RangeGroupProps & {
  first: (state: FieldState) => ReactNode;
  second: (state: FieldState) => ReactNode;
  footer?: ReactNode;
}) {
  const labelId = `${useId()}-label`;
  const group = useGroupMessages({ helperText, error });
  const secondRef = useRef<HTMLDivElement>(null);
  const state: FieldState = {
    describedBy: group.invalid ? group.describedBy : undefined,
    invalid: group.invalid,
    focusSecond: () => secondRef.current?.querySelector<HTMLElement>('[role="spinbutton"]')?.focus(),
  };

  return (
    <div
      role="group"
      aria-labelledby={labelId}
      aria-describedby={group.describedBy}
      className={cx('min-w-0 font-deva', className)}
    >
      <span id={labelId} className={hideLabel ? 'sr-only' : 'mb-2 block text-sm font-semibold text-deva-ink'}>
        {label}
      </span>
      <div className="flex flex-wrap items-start gap-3">
        <div className="min-w-0 flex-[1_1_12rem]">{first(state)}</div>
        <div ref={secondRef} className="min-w-0 flex-[1_1_12rem]">
          {second(state)}
        </div>
      </div>
      {group.messages}
      {footer}
    </div>
  );
}

export interface RangePreset {
  label: string;
  range: () => { from: string; to: string };
}

/** Atajos de un rango («Hoy», «Este mes»): botones chicos debajo de los campos. */
export function RangePresets({
  presets,
  disabled,
  onPick,
}: {
  presets?: readonly RangePreset[];
  disabled?: boolean;
  onPick: (range: { from: string; to: string }) => void;
}) {
  if (!presets?.length) return null;
  return (
    <div className="mt-2 flex flex-wrap gap-2">
      {presets.map((preset) => (
        <Button
          key={preset.label}
          size="sm"
          variant="outline"
          tone="neutral"
          disabled={disabled}
          onClick={() => onPick(preset.range())}
        >
          {preset.label}
        </Button>
      ))}
    </div>
  );
}
