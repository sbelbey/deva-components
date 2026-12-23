import { forwardRef } from 'react';
import { NumberField, type NumberFieldProps } from './NumberField';

export interface MoneyFieldProps extends Omit<NumberFieldProps, 'label' | 'prefix' | 'decimals' | 'minDecimals'> {
  /** Por defecto «Importe». */
  label?: string;
}

/**
 * Importe en pesos: «$», dos decimales y desde 0. Cero es un valor (en DEVA, «sin coseguro»); vacío es `null`.
 * Para pagos, coseguro y valor de la UB.
 */
export const MoneyField = forwardRef<HTMLInputElement, MoneyFieldProps>(function MoneyField(
  { label = 'Importe', min = 0, ...props },
  ref,
) {
  return <NumberField ref={ref} label={label} min={min} {...props} prefix="$" decimals={2} minDecimals={2} />;
});
