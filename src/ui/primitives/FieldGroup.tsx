import { useId, type FieldsetHTMLAttributes, type ReactNode } from 'react';
import { cx } from './cx';
import { hasContent } from './fieldParts';
import { ErrorIcon } from './icons';

export interface GroupMessageProps {
  /** Texto de ayuda debajo del grupo. */
  helperText?: ReactNode;
  /** Un texto lo muestra como error; `true` pone en error la ayuda. */
  error?: ReactNode;
}

/** Ayuda y error de un grupo, con los ids para `aria-describedby`. Los comparte `SegmentedControl`. */
export function useGroupMessages({ helperText, error }: GroupMessageProps) {
  const id = useId();
  const invalid = hasContent(error);
  const message = error === true ? undefined : error;
  const errorFromHelper = invalid && !hasContent(message);
  const parts = [
    { id: `${id}-help`, content: errorFromHelper ? undefined : helperText, isError: false },
    { id: `${id}-error`, content: invalid ? (errorFromHelper ? helperText : message) : undefined, isError: true },
  ].filter((part) => hasContent(part.content));
  return {
    invalid,
    describedBy: parts.map((part) => part.id).join(' ') || undefined,
    messages: parts.map((part) =>
      part.isError ? (
        <p key="error" id={part.id} role="alert" className="mt-1.5 flex items-start gap-1.5 text-xs text-deva-danger">
          <ErrorIcon className="size-4 shrink-0" />
          <span>{part.content}</span>
        </p>
      ) : (
        <p key="help" id={part.id} className="mt-1.5 text-xs text-deva-ink-soft">
          {part.content}
        </p>
      ),
    ),
  };
}

export interface FieldGroupProps
  extends Omit<FieldsetHTMLAttributes<HTMLFieldSetElement>, 'role' | 'children'>, GroupMessageProps {
  /** Título del grupo. */
  label: string;
  /** El título queda sólo para lectores de pantalla. */
  hideLabel?: boolean;
  /** En fila; baja de renglón si no entra. */
  row?: boolean;
  required?: boolean;
  children: ReactNode;
}

export interface FieldGroupBaseProps extends FieldGroupProps {
  /** `radiogroup`: el obligatorio y el error van como atributos del grupo. */
  role?: 'radiogroup';
  /** Reemplaza la disposición de adentro. */
  contentClassName?: string;
}

/** `FieldGroup` más lo que usan `RadioGroup` y `ToggleGroup`. No se exporta del paquete. */
export function FieldGroupBase({
  label,
  hideLabel = false,
  row = false,
  required = false,
  helperText,
  error,
  role,
  contentClassName,
  className,
  children,
  'aria-describedby': describedBy,
  ...props
}: FieldGroupBaseProps) {
  const labelId = `${useId()}-legend`;
  const group = useGroupMessages({ helperText, error });
  const radios = role === 'radiogroup';
  return (
    <fieldset
      role={role}
      aria-labelledby={labelId}
      aria-describedby={[describedBy, group.describedBy].filter(Boolean).join(' ') || undefined}
      aria-required={(radios && required) || undefined}
      aria-invalid={(radios && group.invalid) || undefined}
      className={cx('min-w-0 border-0 p-0', className)}
      {...props}
    >
      <legend id={labelId} className={hideLabel ? 'sr-only' : 'mb-2 p-0 text-sm font-semibold text-deva-ink'}>
        {label}
        {required && (
          <>
            <span aria-hidden="true"> *</span>
            {!radios && <span className="sr-only"> (obligatorio)</span>}
          </>
        )}
      </legend>
      <div
        className={
          contentClassName ?? (row ? 'flex flex-wrap items-center gap-x-5 gap-y-2' : 'flex flex-col items-start gap-2')
        }
      >
        {children}
      </div>
      {group.messages}
    </fieldset>
  );
}

/**
 * Varios controles bajo un mismo título (el `FormControl` + `FormLabel` de MUI de DEVA). Es un `<fieldset>`:
 * `disabled` apaga todo lo de adentro.
 */
export function FieldGroup(props: FieldGroupProps) {
  return <FieldGroupBase {...props} />;
}
