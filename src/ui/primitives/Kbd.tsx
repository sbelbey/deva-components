import { forwardRef, Fragment, type HTMLAttributes } from 'react';
import { cx } from './cx';

export interface KbdProps extends HTMLAttributes<HTMLElement> {
  /** Combinación de teclas, en orden («Ctrl», «K»). Sin esto se muestra `children`. */
  keys?: readonly string[];
}

// Borde y texto del color que herede: tiene que leerse igual en un botón lleno y en uno con borde.
const KEY =
  'rounded-[3px] border border-current px-1 py-0.5 font-deva text-[10px] leading-none font-semibold opacity-70';

/** Tecla de un atajo. En un botón va en `endIcon`, que es decorativo: el nombre del botón sigue siendo la acción. */
export const Kbd = forwardRef<HTMLElement, KbdProps>(function Kbd({ keys, className, children, ...props }, ref) {
  if (!keys) {
    return (
      <kbd ref={ref} className={cx(KEY, className)} {...props}>
        {children}
      </kbd>
    );
  }
  return (
    <kbd ref={ref} className={cx('inline-flex items-center gap-0.5 font-deva', className)} {...props}>
      {keys.map((key, index) => (
        <Fragment key={index}>
          {index > 0 && (
            <span aria-hidden="true" className="text-[10px] leading-none opacity-70">
              +
            </span>
          )}
          <kbd className={KEY}>{key}</kbd>
        </Fragment>
      ))}
    </kbd>
  );
});
