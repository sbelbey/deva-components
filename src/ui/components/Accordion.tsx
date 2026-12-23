import { useContext, useId, useState, type HTMLAttributes, type MouseEvent, type ReactNode } from 'react';
import { pressableClasses } from '../primitives/Button';
import { cx } from '../primitives/cx';
import { ChevronDownIcon } from '../primitives/icons';
import { AccordionGroupContext } from './AccordionGroup';

export interface AccordionProps extends Omit<HTMLAttributes<HTMLDivElement>, 'title'> {
  title: ReactNode;
  /** Al lado del título, apagada. */
  description?: ReactNode;
  defaultOpen?: boolean;
  open?: boolean;
  onOpenChange?: (open: boolean) => void;
  /** `card`: recuadro. `plain`: sólo un botón de texto. */
  variant?: 'card' | 'plain';
  /** El contenido queda montado (oculto) al cerrar: no se pierde lo escrito. */
  keepMounted?: boolean;
  /** Pone el botón adentro de un encabezado de ese nivel. */
  headingLevel?: 1 | 2 | 3 | 4 | 5 | 6;
  disabled?: boolean;
  children?: ReactNode;
}

/** Bloque que se pliega. */
export function Accordion({
  title,
  description,
  defaultOpen = false,
  open,
  onOpenChange,
  variant = 'card',
  keepMounted = false,
  headingLevel,
  disabled = false,
  children,
  className,
  ...props
}: AccordionProps) {
  const id = useId();
  const titleId = `${id}-title`;
  const descriptionId = `${id}-description`;
  const panelId = `${id}-panel`;
  const grouped = useContext(AccordionGroupContext);
  const [own, setOwn] = useState(defaultOpen);
  // Sólo se anima lo que se abrió con el mouse: ni al montar ni con el teclado.
  const [animate, setAnimate] = useState(false);
  const isOpen = open ?? own;
  const card = variant === 'card';

  const toggle = (event: MouseEvent) => {
    setAnimate(event.detail !== 0);
    setOwn(!isOpen);
    onOpenChange?.(!isOpen);
  };

  const button = (
    <button
      type="button"
      disabled={disabled}
      aria-expanded={isOpen}
      aria-controls={panelId}
      aria-labelledby={titleId}
      aria-describedby={description ? descriptionId : undefined}
      onClick={toggle}
      className={cx(
        'rounded-deva text-left font-deva text-sm not-disabled:cursor-pointer disabled:cursor-not-allowed',
        card
          ? 'flex w-full items-center gap-3 px-4 py-3 transition-colors duration-150 not-disabled:hover:bg-deva-surface-2 focus-visible:outline-3 focus-visible:-outline-offset-2 focus-visible:outline-deva-brand disabled:opacity-60'
          : cx('inline-flex items-center gap-1.5 p-1 font-medium text-deva-action', pressableClasses(false)),
      )}
    >
      <span className={cx('min-w-0', card && 'flex flex-1 flex-wrap items-baseline gap-x-3')}>
        <span id={titleId} className={card ? 'font-semibold' : undefined}>
          {title}
        </span>
        {description && (
          <span id={descriptionId} className={cx('font-normal text-deva-ink-soft', !card && 'ml-2')}>
            {description}
          </span>
        )}
      </span>
      <span
        data-arrow
        aria-hidden="true"
        className={cx(
          'inline-flex shrink-0 transition-transform duration-150 ease-out motion-reduce:transition-none',
          isOpen && 'rotate-180',
        )}
      >
        <ChevronDownIcon className="size-4" />
      </span>
    </button>
  );
  const Heading = headingLevel ? (`h${headingLevel}` as const) : null;

  return (
    <div
      className={cx(
        'font-deva text-deva-ink',
        card && !grouped && 'rounded-deva border border-deva-line bg-deva-surface',
        className,
      )}
      {...props}
    >
      {Heading ? <Heading className="m-0 text-sm">{button}</Heading> : button}
      <div id={panelId} role="region" aria-labelledby={titleId} hidden={!isOpen}>
        {(isOpen || keepMounted) && (
          <div
            className={cx(
              'text-sm',
              card ? 'px-4 pt-1 pb-4' : 'pt-2',
              animate && 'transition-opacity duration-150 ease-out motion-reduce:transition-none starting:opacity-0',
            )}
          >
            {children}
          </div>
        )}
      </div>
    </div>
  );
}
