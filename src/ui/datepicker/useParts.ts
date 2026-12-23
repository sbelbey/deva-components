import { useEffect, useState } from 'react';

export interface PartsOptions<P extends object, T> {
  value: string | null | undefined;
  onChange: (value: string) => void;
  /** Valor de afuera → dato completo. */
  parse: (value: string | null | undefined) => T | null;
  /** Partes → dato, sólo si está completo. */
  compose: (parts: P) => T | null;
  split: (data: T) => P;
  blank: () => P;
  /** Para saber si dos datos son el mismo. */
  key: (data: T) => string;
  /** Cómo se avisa afuera. */
  format: (data: T) => string;
}

/**
 * Estado de un campo que se escribe por partes (fecha, hora, mes): sigue al valor de afuera y sólo avisa datos
 * completos, o `''` al vaciar todo.
 */
export function useParts<P extends object, T>({
  value,
  onChange,
  parse,
  compose,
  split,
  blank,
  key,
  format,
}: PartsOptions<P, T>) {
  const [parts, setParts] = useState<P>(() => {
    const initial = parse(value);
    return initial ? split(initial) : blank();
  });
  const composed = compose(parts);
  const keyOf = (data: T | null) => (data ? key(data) : '');

  // Si el padre cambia el valor, el campo lo muestra. Algo a medias que escribe la persona no se pisa cuando el
  // padre sigue en vacío.
  useEffect(() => {
    const incoming = parse(value);
    if (keyOf(incoming) === keyOf(composed)) return;
    if (incoming) setParts(split(incoming));
    else if (!value) setParts(blank());
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [value]);

  const apply = (next: P) => {
    setParts(next);
    const data = compose(next);
    if (data) {
      if (keyOf(data) !== keyOf(parse(value))) onChange(format(data));
    } else if (value && Object.values(next).every((part) => !part)) {
      onChange('');
    }
  };

  return { parts, composed, apply, clear: () => apply(blank()) };
}
