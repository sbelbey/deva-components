import { createContext, type HTMLAttributes } from 'react';
import { cx } from '../primitives/cx';

export const AccordionGroupContext = createContext(false);

/** Varios `Accordion` en un solo recuadro, con líneas entre medio. Cada uno se abre por su cuenta. */
export function AccordionGroup({ className, ...props }: HTMLAttributes<HTMLDivElement>) {
  return (
    <AccordionGroupContext.Provider value>
      <div
        className={cx('divide-y divide-deva-line rounded-deva border border-deva-line bg-deva-surface', className)}
        {...props}
      />
    </AccordionGroupContext.Provider>
  );
}
