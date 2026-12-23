import { useEffect, useId, useRef, type HTMLAttributes, type ReactNode } from 'react';
import { Card } from '../primitives/Card';
import { IconButton } from '../primitives/IconButton';
import { EditIcon } from '../primitives/icons';
import { focusables } from '../primitives/useModalBehavior';

export interface SettingsCardProps extends Omit<HTMLAttributes<HTMLElement>, 'title' | 'onClick'> {
  icon?: ReactNode;
  title: string;
  description?: ReactNode;
  /** Con esto aparece el lápiz mientras no se está editando. */
  onStartEdit?: () => void;
  editing?: boolean;
  /** Otra cosa a la derecha del título. */
  actions?: ReactNode;
  headingLevel?: 1 | 2 | 3 | 4 | 5 | 6;
  children?: ReactNode;
}

const FIELDS =
  'input:not([type="hidden"]),select,textarea,[role="combobox"],[role="switch"],[role="radio"],[role="checkbox"]';

const usable = (node: HTMLElement) => node.tabIndex >= 0 && !node.matches(':disabled');

/** Tarjeta de una sección de Configuraciones, con su lápiz para editar. */
export function SettingsCard({
  icon,
  title,
  description,
  onStartEdit,
  editing = false,
  actions,
  headingLevel = 2,
  children,
  ...props
}: SettingsCardProps) {
  const titleId = useId();
  const bodyRef = useRef<HTMLDivElement>(null);
  const pencilRef = useRef<HTMLButtonElement>(null);
  const was = useRef(editing);
  const Heading = `h${headingLevel}` as const;

  // Sólo al cambiar, y sólo si el foco se quedó sin lugar (el lápiz o «Guardar» desaparecieron).
  useEffect(() => {
    if (was.current === editing) return;
    was.current = editing;
    const now = document.activeElement;
    if (now && now !== document.body && !now.matches(':disabled')) return;
    if (!editing) return pencilRef.current?.focus();
    const body = bodyRef.current as HTMLDivElement;
    const field = Array.from(body.querySelectorAll<HTMLElement>(FIELDS)).find(usable);
    (field ?? focusables(body).find(usable))?.focus();
  }, [editing]);

  return (
    <Card as="section" aria-labelledby={titleId} {...props}>
      <div className="flex items-start gap-3">
        {icon && (
          <span aria-hidden="true" className="mt-0.5 inline-flex shrink-0 text-deva-action [&>svg]:size-5">
            {icon}
          </span>
        )}
        <div className="min-w-0 flex-1">
          <Heading id={titleId} className="m-0 text-base font-semibold">
            {title}
          </Heading>
          {description && <p className="m-0 mt-0.5 text-sm text-deva-ink-soft">{description}</p>}
        </div>
        {actions && <div className="flex shrink-0 items-center gap-2">{actions}</div>}
        {onStartEdit && !editing && (
          <IconButton
            ref={pencilRef}
            size="sm"
            label={`Editar ${title}`}
            icon={<EditIcon />}
            onClick={onStartEdit}
            className="-my-1 shrink-0"
          />
        )}
      </div>
      <div ref={bodyRef} className="mt-5">
        {children}
      </div>
    </Card>
  );
}
