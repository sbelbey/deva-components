import { useLayoutEffect, useRef, type HTMLAttributes } from 'react';
import { cx } from '../../primitives/cx';
import { CounterBadge } from '../../primitives/CounterBadge';
import { BOXED_ITEM, BOXED_LIST } from './boxed';
import { nameWithBadge, renderNavLink, reveal, type NavItem, type RenderLink } from './navItems';

export interface NavTabsProps extends Omit<HTMLAttributes<HTMLElement>, 'children'> {
  /** Nombre de la navegación («Secciones»). */
  label: string;
  items: readonly NavItem[];
  activeId?: string;
  renderLink?: RenderLink;
  /** `mobile`: en el celular sólo el ícono, con el nombre para lectores de pantalla. */
  collapseLabels?: 'never' | 'mobile';
  variant?: 'pill' | 'underline';
  /** `vertical`: con el aspecto de las pestañas de Configuraciones de DEVA. */
  orientation?: 'horizontal' | 'vertical';
}

const BASE =
  'inline-flex shrink-0 items-center gap-2 text-sm transition-colors duration-150 focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-deva-action';

const VARIANTS = {
  pill: {
    list: 'flex gap-1 overflow-x-auto p-1 [scrollbar-width:thin]',
    item: 'h-9 rounded-[6px] px-3 font-semibold whitespace-nowrap max-md:h-11',
    active: 'bg-deva-chip-bg text-deva-chip-ink',
    idle: 'text-deva-ink-soft hover:bg-deva-surface-2 hover:text-deva-ink',
  },
  underline: {
    list: 'flex gap-1 overflow-x-auto px-1 [scrollbar-width:thin]',
    item: 'h-11 border-b-2 px-3 font-semibold whitespace-nowrap',
    active: 'border-deva-action text-deva-action',
    idle: 'border-transparent text-deva-ink-soft hover:text-deva-ink',
  },
  boxed: { list: BOXED_LIST, ...BOXED_ITEM },
} as const;

/** Secciones como links, en fila (la segunda barra del portal) o en columna. Es navegación, no un `tablist`. */
export function NavTabs({
  label,
  items,
  activeId,
  renderLink,
  collapseLabels = 'never',
  variant = 'pill',
  orientation = 'horizontal',
  className,
  ...rest
}: NavTabsProps) {
  const ref = useRef<HTMLElement | null>(null);
  const vertical = orientation === 'vertical';
  const look = vertical ? 'boxed' : variant;
  const styles = VARIANTS[look];

  useLayoutEffect(() => reveal(ref.current, 'x'), [activeId]);

  return (
    <nav
      ref={ref}
      aria-label={label}
      data-variant={look}
      data-orientation={orientation}
      className={cx('font-deva', vertical ? 'w-[210px] shrink-0 self-start' : 'min-w-0', className)}
      {...rest}
    >
      <ul data-nav-scroll className={styles.list}>
        {items.map((item) => {
          const active = item.id === activeId;
          const badge = item.badge ?? 0;
          // Sin ícono no hay nada que dejar en el celular: queda el texto.
          const collapses = collapseLabels === 'mobile' && !!item.icon;
          return (
            <li key={item.id} className="flex shrink-0">
              {renderNavLink(renderLink, item, {
                href: item.href,
                'data-nav-id': item.id,
                'aria-current': active ? 'page' : undefined,
                'aria-label': nameWithBadge(item.label, badge, item.badgeLabel),
                title: collapses ? item.label : undefined,
                className: cx(BASE, styles.item, active ? styles.active : styles.idle, vertical && 'w-full'),
                children: (
                  <>
                    {item.icon && (
                      <span aria-hidden="true" className="inline-flex shrink-0 [&>svg]:size-4">
                        {item.icon}
                      </span>
                    )}
                    <span className={cx(vertical && 'min-w-0 flex-1', collapses && 'max-md:sr-only')}>
                      {item.label}
                    </span>
                    {badge > 0 && <CounterBadge count={badge} tone={vertical ? 'warn' : 'action'} decorative />}
                  </>
                ),
              })}
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
