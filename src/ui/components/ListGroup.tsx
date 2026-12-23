import { useId, type LiHTMLAttributes, type ReactNode } from 'react';

export interface ListGroupProps extends LiHTMLAttributes<HTMLLIElement> {
  /** Título del grupo; queda pegado arriba al scrollear. */
  label: string;
  children?: ReactNode;
}

/** Grupo de filas con título, adentro de un `List`. */
export function ListGroup({ label, children, ...props }: ListGroupProps) {
  const id = useId();
  return (
    <li {...props}>
      <div role="group" aria-labelledby={id}>
        <div
          id={id}
          className="sticky top-0 z-10 bg-deva-surface px-3 pt-2 pb-1 text-xs font-semibold text-deva-ink-soft"
        >
          {label}
        </div>
        <ul role="list" className="m-0 list-none p-0">
          {children}
        </ul>
      </div>
    </li>
  );
}
