import type { AnchorHTMLAttributes, ReactElement, ReactNode } from 'react';
import { cx } from '../../primitives/cx';
import { CounterBadge } from '../../primitives/CounterBadge';
import type { MenuEntry } from '../MenuList';

export interface NavItem {
  id: string;
  label: string;
  href: string;
  icon?: ReactNode;
  badge?: number;
  /** Qué cuenta el aviso: «3 pedidos por resolver». */
  badgeLabel?: string;
  /** Menú de clic derecho (sólo en `SideNav`). */
  menu?: MenuEntry[];
}

export interface NavGroup {
  id: string;
  label: string;
  icon?: ReactNode;
  items: NavItem[];
}

export type NavEntry = NavItem | NavGroup | 'separator';

/** Todo lo que hay que ponerle al link propio de `renderLink`. */
export interface NavLinkProps extends AnchorHTMLAttributes<HTMLAnchorElement> {
  href: string;
  className: string;
  children: ReactNode;
  'data-nav-id': string;
}

/** Cómo dibuja cada app un link (su `NavLink`, o el que avisa si hay trabajo sin guardar). */
export type RenderLink = (item: NavItem, props: NavLinkProps) => ReactElement;

export const isGroup = (entry: NavItem | NavGroup): entry is NavGroup => 'items' in entry;

/** Nombre accesible cuando hay un aviso; sin aviso alcanza con el texto. */
export const nameWithBadge = (label: string, badge: number, badgeLabel?: string) =>
  badge > 0 ? `${label}, ${badgeLabel ?? badge}` : undefined;

/** Suma de los avisos de un grupo cerrado y cómo se lee. */
export function groupBadge({ items }: NavGroup) {
  const pending = items.filter((item) => (item.badge ?? 0) > 0);
  const count = pending.reduce((total, item) => total + (item.badge as number), 0);
  const label = pending.every((item) => item.badgeLabel)
    ? pending.map((item) => item.badgeLabel).join(', ')
    : undefined;
  return { count, label };
}

export function renderNavLink(renderLink: RenderLink | undefined, item: NavItem, props: NavLinkProps) {
  return renderLink ? renderLink(item, props) : <a {...props} />;
}

/** Ícono de un ítem (o su primera letra) con el aviso montado encima. */
export function NavIcon({ icon, label, badge = 0 }: { icon?: ReactNode; label: string; badge?: number }) {
  return (
    <CounterBadge count={badge} decorative>
      <span data-nav-icon aria-hidden="true" className="inline-flex size-6 items-center justify-center [&>svg]:size-6">
        {icon ?? <span className="text-base font-bold">{Array.from(label)[0]?.toLocaleUpperCase('es')}</span>}
      </span>
    </CounterBadge>
  );
}

/** Fila del menú lateral: la de DEVA (barra a la izquierda y fondo suave en la activa). */
export function rowClasses(active: boolean, narrow: boolean) {
  return cx(
    'flex h-11 shrink-0 items-center rounded-r-lg border-l-[3px] text-left text-sm text-deva-ink transition-colors duration-150 focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-deva-action',
    narrow ? 'w-16' : 'mr-2',
    active
      ? 'border-deva-action bg-deva-action/10 font-semibold'
      : 'border-transparent font-medium hover:bg-deva-action/10 hover:text-deva-action',
  );
}

/**
 * Trae a la vista `[data-nav-scroll]` el elemento dado, sin mover nada más de la página (`scrollIntoView` movería
 * todos los contenedores).
 */
export function reveal(root: HTMLElement | null, axis: 'x' | 'y') {
  const box = root?.querySelector<HTMLElement>('[data-nav-scroll]');
  const item = box?.querySelector<HTMLElement>('[aria-current="page"]');
  if (!box || !item) return;
  const outer = box.getBoundingClientRect();
  const inner = item.getBoundingClientRect();
  const [start, end, scroll] =
    axis === 'x' ? (['left', 'right', 'scrollLeft'] as const) : (['top', 'bottom', 'scrollTop'] as const);
  if (inner[start] < outer[start]) box[scroll] -= outer[start] - inner[start];
  else if (inner[end] > outer[end]) box[scroll] += inner[end] - outer[end];
}
