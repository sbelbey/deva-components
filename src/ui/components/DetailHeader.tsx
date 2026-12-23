import { useRef, type HTMLAttributes, type ReactNode, type Ref } from 'react';
import { flushSync } from 'react-dom';
import { cx } from '../primitives/cx';
import { IconButton } from '../primitives/IconButton';
import { ChevronLeftIcon, ChevronRightIcon, CloseIcon } from '../primitives/icons';

export interface DetailHeaderProps extends Omit<HTMLAttributes<HTMLElement>, 'title'> {
  title: ReactNode;
  subtitle?: ReactNode;
  /** Junto al título (un chip, una marca). */
  titleAdornment?: ReactNode;
  /** Botones de texto («Editar», «Historia clínica»), en una fila debajo del nombre. */
  actions?: ReactNode;
  /** Íconos propios antes de «Cerrar». */
  navigation?: ReactNode;
  /** Con cualquiera de los dos aparecen ‹ ›; el que falta queda apagado (es la punta de la lista). */
  onPrevious?: () => void;
  onNext?: () => void;
  onClose?: () => void;
  /** Para llevar el foco al título al abrir la ficha. */
  titleRef?: Ref<HTMLHeadingElement>;
  /** `id` del título, para nombrar con él a la ficha. */
  titleId?: string;
}

/** Cabecera de la ficha lateral: título, una línea de apoyo, acciones, ‹ › y «Cerrar». */
export function DetailHeader({
  title,
  subtitle,
  titleAdornment,
  actions,
  navigation,
  onPrevious,
  onNext,
  onClose,
  titleRef,
  titleId,
  className,
  ...props
}: DetailHeaderProps) {
  const previous = useRef<HTMLButtonElement>(null);
  const next = useRef<HTMLButtonElement>(null);

  // Al llegar a la punta el botón apretado se apaga y el navegador suelta el foco: pasa al otro. Se mira dentro del
  // mismo clic (`flushSync`) porque después ya no se sabe dónde estaba.
  const step = (go: (() => void) | undefined, self: typeof previous, other: typeof next) => () => {
    flushSync(() => go?.());
    if (self.current?.disabled) other.current?.focus();
  };

  return (
    <header {...props} className={cx('px-5 pt-4 pb-3', className)}>
      <div className="flex items-start gap-2">
        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-center gap-2">
            <h2
              id={titleId}
              ref={titleRef}
              tabIndex={titleRef ? -1 : undefined}
              className="m-0 min-w-0 text-xl leading-[1.3] font-bold break-words outline-none"
            >
              {title}
            </h2>
            {titleAdornment}
          </div>
          {subtitle && <div className="mt-0.5 text-sm text-deva-ink-soft">{subtitle}</div>}
        </div>
        <div className="-mr-2 flex shrink-0 items-center gap-0.5">
          {navigation}
          {(onPrevious || onNext) && (
            <>
              <IconButton
                ref={previous}
                size="sm"
                // Como la cruz: al abrir la ficha modal, el foco no arranca acá.
                data-dialog-close=""
                label="Ficha anterior"
                icon={<ChevronLeftIcon />}
                disabled={!onPrevious}
                onClick={step(onPrevious, previous, next)}
              />
              <IconButton
                ref={next}
                size="sm"
                data-dialog-close=""
                label="Ficha siguiente"
                icon={<ChevronRightIcon />}
                disabled={!onNext}
                onClick={step(onNext, next, previous)}
              />
            </>
          )}
          {onClose && (
            <IconButton size="sm" data-dialog-close="" label="Cerrar" icon={<CloseIcon />} onClick={onClose} />
          )}
        </div>
      </div>
      {actions && <div className="mt-2 -ml-1 flex flex-wrap items-center gap-1">{actions}</div>}
    </header>
  );
}
