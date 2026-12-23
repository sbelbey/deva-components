import { Children, createContext, useLayoutEffect, useRef, useState, type HTMLAttributes, type ReactNode } from 'react';
import { cx } from '../primitives/cx';
import { focusables } from '../primitives/useModalBehavior';

export interface ListProps extends HTMLAttributes<HTMLUListElement> {
  /** Nombre accesible de la lista. */
  label: string;
  /** Filas más bajas. */
  dense?: boolean;
  /** Línea entre filas. */
  dividers?: boolean;
  /** Qué se ve sin ítems. */
  empty?: ReactNode;
  /** Alto máximo, con scroll propio. */
  maxHeight?: number | string;
  children?: ReactNode;
}

export const ListContext = createContext({ dense: false, dividers: false });

/** Lista de filas (`ListItem`), sueltas o en grupos (`ListGroup`). */
export function List({
  label,
  dense = false,
  dividers = false,
  empty,
  maxHeight,
  children,
  className,
  style,
  ...props
}: ListProps) {
  const ref = useRef<HTMLUListElement>(null);
  const [focusable, setFocusable] = useState(false);
  const scrolls = maxHeight !== undefined;

  // Con scroll propio y nada enfocable adentro, con el teclado no habría cómo recorrerla.
  useLayoutEffect(() => {
    const list = ref.current;
    setFocusable(scrolls && !!list && !focusables(list).some((node) => node.tabIndex >= 0));
  });

  if (empty && Children.toArray(children).length === 0) {
    return <div className={cx('px-3 py-6 text-center font-deva text-sm text-deva-ink-soft', className)}>{empty}</div>;
  }

  return (
    <ListContext.Provider value={{ dense, dividers }}>
      <ul
        ref={ref}
        // Sin viñetas Safari deja de anunciarla como lista.
        role="list"
        aria-label={label}
        tabIndex={focusable ? 0 : undefined}
        style={{ maxHeight, ...style }}
        className={cx(
          'm-0 list-none p-0 font-deva text-deva-ink',
          scrolls && 'overflow-auto focus-visible:outline-2 focus-visible:outline-deva-brand',
          className,
        )}
        {...props}
      >
        {children}
      </ul>
    </ListContext.Provider>
  );
}
