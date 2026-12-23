import type { HTMLAttributes } from 'react';
import { cx } from '../primitives/cx';

export interface VariationProps extends Omit<HTMLAttributes<HTMLSpanElement>, 'children'> {
  value: number | null | undefined;
  unit?: '%' | 'pts';
  /** Subir es malo (órdenes anuladas). */
  invert?: boolean;
  /** Contra qué se compara («vs. mes anterior»). */
  label?: string;
  decimals?: number;
}

const inks = { ok: 'text-deva-ok', danger: 'text-deva-danger', neutral: 'text-deva-ink-soft' } as const;

/** Cuánto subió o bajó algo, con flecha y color; el lector de pantalla lo oye en palabras. */
export function Variation({
  value,
  unit = '%',
  invert = false,
  label,
  decimals = 1,
  className,
  ...props
}: VariationProps) {
  const known = typeof value === 'number' && Number.isFinite(value);
  const amount = known
    ? new Intl.NumberFormat('es-AR', { maximumFractionDigits: decimals }).format(Math.abs(value))
    : '';
  // Lo que redondea a cero es «sin cambios».
  const still = amount === '0';
  const up = known && value > 0;
  const tone = !known || still ? 'neutral' : up !== invert ? 'ok' : 'danger';
  const visible = !known ? '—' : `${still ? '' : up ? '▲ ' : '▼ '}${amount} ${unit}`;
  const word = unit === '%' ? '%' : amount === '1' ? 'punto' : 'puntos';
  const spoken = !known
    ? 'sin datos para comparar'
    : still
      ? 'sin cambios'
      : `${up ? 'subió' : 'bajó'} ${amount} ${word}`;

  return (
    <span data-tone={tone} className={cx('font-deva text-sm', className)} {...props}>
      <span aria-hidden="true" className={cx('font-semibold whitespace-nowrap', inks[tone])}>
        {visible}
      </span>
      <span className="sr-only">{spoken}</span>
      {label && (
        <>
          {' '}
          <span className="text-xs text-deva-ink-soft">{label}</span>
        </>
      )}
    </span>
  );
}
