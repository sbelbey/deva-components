import { forwardRef, useCallback, useRef, type HTMLAttributes, type MutableRefObject, type Ref } from 'react';
import { Avatar } from '../../primitives/Avatar';
import { cx } from '../../primitives/cx';
import { ChevronDownIcon } from '../../primitives/icons';
import { Tooltip } from '../../primitives/Tooltip';
import { Menu } from '../Menu';
import type { MenuEntry } from '../MenuList';

/** El nombre a mostrar de una cuenta: el primer dato que no esté vacío. */
export function userLabel({
  name,
  lastName,
  username,
  email,
}: {
  name?: string;
  lastName?: string;
  username?: string;
  email?: string;
}): string {
  const full = [name, lastName]
    .map((part) => part?.trim())
    .filter(Boolean)
    .join(' ');
  return full || username?.trim() || email?.trim() || 'Usuario';
}

export interface UserBadgeProps extends Omit<HTMLAttributes<HTMLElement>, 'onClick' | 'children'> {
  name: string;
  role?: string;
  /** Foto. */
  src?: string;
  onClick?: () => void;
  /** «Mi perfil», «Cerrar sesión». Con menú no se usa `onClick`. */
  menu?: MenuEntry[];
  /** `bar`: la pastilla blanca, para la barra azul. */
  tone?: 'bar' | 'surface';
  /** Sólo el avatar, con el nombre en un globito. */
  compact?: boolean;
}

const TONES = {
  bar: {
    box: 'bg-deva-on-bar text-deva-bar-button-ink',
    role: 'opacity-80',
    focus: 'focus-visible:outline-deva-on-bar',
  },
  surface: {
    box: 'border border-deva-ink-soft/50 bg-deva-surface text-deva-ink',
    role: 'text-deva-ink-soft',
    focus: 'focus-visible:outline-deva-action',
  },
} as const;

function setRef<T>(ref: Ref<T> | undefined, node: T | null) {
  if (typeof ref === 'function') ref(node);
  else if (ref) (ref as MutableRefObject<T | null>).current = node;
}

/** Quién está usando la aplicación: en una PC compartida del laboratorio tiene que estar siempre a la vista. */
export const UserBadge = forwardRef<HTMLElement, UserBadgeProps>(function UserBadge(
  { name, role, src, onClick, menu, tone = 'bar', compact = false, className, ...rest },
  ref,
) {
  // Con menú el botón lleva dos `ref`: la del menú y la de la app. Estable, para no soltarlas en cada dibujo.
  const menuRef = useRef<Ref<HTMLButtonElement>>();
  const buttonRef = useCallback(
    (node: HTMLButtonElement | null) => {
      setRef(menuRef.current, node);
      setRef(ref, node);
    },
    [ref],
  );
  const label = role ? `Sesión de ${name}, ${role}` : `Sesión de ${name}`;
  const look = TONES[tone];
  const interactive = !!menu || !!onClick;
  const classes = cx(
    'inline-flex min-w-0 items-center gap-2 rounded-full text-left font-deva',
    compact ? 'p-1' : 'max-w-80 py-1 pr-3 pl-1',
    look.box,
    interactive &&
      cx(
        'cursor-pointer transition-opacity duration-150 hover:opacity-90 focus-visible:outline-3 focus-visible:outline-offset-2',
        look.focus,
      ),
    className,
  );
  const content = (
    <>
      <Avatar name={name} src={src} size="sm" decorative />
      {!compact && (
        <span className="flex min-w-0 flex-col leading-tight">
          <span title={name} className="truncate text-sm font-bold">
            {name}
          </span>
          {role && (
            <span title={role} className={cx('truncate text-xs', look.role)}>
              {role}
            </span>
          )}
        </span>
      )}
      {!compact && menu && <ChevronDownIcon className="size-4 shrink-0" />}
    </>
  );
  const tip = compact ? name : undefined;
  const common = { ...rest, 'data-tone': tone, 'aria-label': label, className: classes };

  if (menu) {
    return (
      <Menu
        items={menu}
        align="end"
        renderTrigger={(trigger) => {
          menuRef.current = trigger.ref;
          return (
            <Tooltip content={tip} decorative>
              <button {...common} {...trigger} ref={buttonRef} type="button">
                {content}
              </button>
            </Tooltip>
          );
        }}
      />
    );
  }
  const badge = onClick ? (
    <button {...common} ref={ref as never} type="button" onClick={onClick}>
      {content}
    </button>
  ) : (
    <span {...common} ref={ref} role="status">
      {content}
    </span>
  );
  return (
    <Tooltip content={tip} decorative>
      {badge}
    </Tooltip>
  );
});
