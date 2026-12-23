import {
  useContext,
  useId,
  type AnchorHTMLAttributes,
  type LiHTMLAttributes,
  type MouseEvent,
  type ReactElement,
  type ReactNode,
} from 'react';
import { Checkbox } from '../primitives/Checkbox';
import { cx } from '../primitives/cx';
import { ListContext } from './List';

export interface ListItemProps extends Omit<LiHTMLAttributes<HTMLLIElement>, 'onClick'> {
  primary: ReactNode;
  secondary?: ReactNode;
  /** Ícono, `Avatar` o miniatura. */
  start?: ReactNode;
  /** Texto o insignia al final; forma parte de la fila. */
  end?: ReactNode;
  /** Botones al final, al lado de la fila (no adentro). */
  actions?: ReactNode;
  selected?: boolean;
  disabled?: boolean;
  /** Toda la fila es un botón. */
  onClick?: (event: MouseEvent) => void;
  /** Toda la fila es un link. */
  href?: string;
  /** Para dibujar el link con el router de la app: hay que pasarle todas las props. */
  renderLink?: (props: AnchorHTMLAttributes<HTMLAnchorElement>) => ReactElement;
  /** Con esto y `onCheckedChange`, toda la fila es la etiqueta de una casilla. */
  checked?: boolean;
  onCheckedChange?: (checked: boolean) => void;
  indeterminate?: boolean;
  /** Corta el texto largo con puntos en lugar de bajar de renglón. */
  noWrap?: boolean;
}

const titleOf = (noWrap: boolean, node: ReactNode) =>
  noWrap && (typeof node === 'string' || typeof node === 'number') ? String(node) : undefined;

export function ListItem({
  primary,
  secondary,
  start,
  end,
  actions,
  selected = false,
  disabled = false,
  onClick,
  href,
  renderLink,
  checked,
  onCheckedChange,
  indeterminate,
  noWrap = false,
  className,
  ...props
}: ListItemProps) {
  const { dense, dividers } = useContext(ListContext);
  const id = useId();
  const primaryId = `${id}-primary`;
  const secondaryId = `${id}-secondary`;
  const endId = `${id}-end`;

  const checkable = checked !== undefined;
  const link = !checkable && !disabled && (href !== undefined || !!renderLink);
  const button = !checkable && !link && href === undefined && !!onClick;
  const interactive = checkable || link || button;

  const wrap = noWrap ? 'truncate' : 'break-words';
  const hasSecondary = secondary !== undefined && secondary !== null && secondary !== false;
  const content = (
    <>
      {start && <span className="flex shrink-0 items-center text-deva-ink-soft [&>svg]:size-5">{start}</span>}
      <span className="min-w-0 flex-1">
        <span
          id={primaryId}
          title={titleOf(noWrap, primary)}
          className={cx('block text-sm', wrap, selected && 'font-semibold')}
        >
          {primary}
        </span>
        {hasSecondary && (
          <span
            id={secondaryId}
            title={titleOf(noWrap, secondary)}
            className={cx('block text-xs text-deva-ink-soft', wrap)}
          >
            {secondary}
          </span>
        )}
      </span>
      {end && (
        <span id={endId} className="shrink-0 text-sm text-deva-ink-soft">
          {end}
        </span>
      )}
    </>
  );

  const row = cx('flex min-w-0 flex-1 items-center gap-3 px-3 text-left', dense ? 'min-h-8 py-1' : 'min-h-12 py-2.5');
  const focus = 'rounded-deva focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-deva-brand';

  let body: ReactNode;
  if (checkable) {
    body = (
      <Checkbox
        checked={checked}
        onChange={(next) => onCheckedChange?.(next)}
        indeterminate={indeterminate}
        disabled={disabled}
        label={content}
        labelledBy={primaryId}
        describedBy={cx(hasSecondary && secondaryId, !!end && endId) || undefined}
        labelClassName={cx(row, 'w-full')}
        className="flex min-w-0 flex-1"
      />
    );
  } else if (link) {
    const linkProps: AnchorHTMLAttributes<HTMLAnchorElement> = {
      href,
      onClick,
      'aria-current': selected ? 'page' : undefined,
      className: cx(row, focus),
      children: content,
    };
    body = renderLink ? renderLink(linkProps) : <a {...linkProps} />;
  } else if (button) {
    body = (
      <button
        type="button"
        disabled={disabled}
        onClick={onClick}
        aria-current={selected ? 'true' : undefined}
        className={cx(row, focus, disabled ? 'cursor-not-allowed opacity-60' : 'cursor-pointer')}
      >
        {content}
      </button>
    );
  } else {
    body = <div className={cx(row, disabled && 'opacity-60')}>{content}</div>;
  }

  return (
    <li
      aria-current={selected && !button && !link ? 'true' : undefined}
      className={cx(
        'flex items-center',
        dividers && 'border-b border-deva-line last:border-b-0',
        selected ? 'bg-deva-action/10' : interactive && !disabled && 'hover:bg-deva-surface-2',
        className,
      )}
      {...props}
    >
      {body}
      {actions && <div className="flex shrink-0 items-center gap-1 pr-2">{actions}</div>}
    </li>
  );
}
