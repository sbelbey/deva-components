import { useId, type MouseEvent } from 'react';
import { cx } from '../../primitives/cx';
import { Sheet, type SheetCloseReason } from '../Sheet';
import {
  NavIcon,
  isGroup,
  nameWithBadge,
  renderNavLink,
  rowClasses,
  type NavEntry,
  type NavItem,
  type RenderLink,
} from './navItems';
import type { NavSlot } from './SideNav';

export interface MobileNavProps {
  open: boolean;
  /** Con `select` la persona eligió un ítem. */
  onClose: (reason: SheetCloseReason | 'select') => void;
  /** Título del panel y nombre de la navegación. */
  label?: string;
  entries: readonly NavEntry[];
  activeId?: string;
  renderLink?: RenderLink;
  header?: NavSlot;
  footer?: NavSlot;
}

/** El mismo menú de `SideNav` para pantallas angostas: un panel que entra desde la izquierda. */
export function MobileNav({
  open,
  onClose,
  label = 'Menú',
  entries,
  activeId,
  renderLink,
  header,
  footer,
}: MobileNavProps) {
  const baseId = useId();
  const slot = (content: NavSlot) => (typeof content === 'function' ? content({ collapsed: false }) : content);
  // El panel se abre donde estaba la hamburguesa: el segundo clic de un doble clic no puede elegir nada, ni cerrarlo
  // si cae en el fondo porque el panel todavía está entrando.
  const ignoreSecondClick = (event: MouseEvent) => {
    if (event.detail <= 1) return;
    event.preventDefault();
    event.stopPropagation();
  };

  const row = (item: NavItem) => {
    const active = item.id === activeId;
    const badge = item.badge ?? 0;
    return (
      <li key={item.id} className="flex">
        {renderNavLink(renderLink, item, {
          href: item.href,
          'data-nav-id': item.id,
          'aria-current': active ? 'page' : undefined,
          'aria-label': nameWithBadge(item.label, badge, item.badgeLabel),
          className: cx(rowClasses(active, false), 'min-w-0 flex-1'),
          onClick: () => onClose('select'),
          children: (
            <>
              <span className="flex w-[52px] shrink-0 justify-center">
                <NavIcon icon={item.icon} label={item.label} badge={badge} />
              </span>
              <span className="min-w-0 flex-1 truncate pr-2">{item.label}</span>
            </>
          ),
        })}
      </li>
    );
  };

  return (
    // El panel cuelga del body, pero en React es hijo de este contenedor: sus clics pasan por acá.
    <div
      className="contents"
      onClickCapture={ignoreSecondClick}
      onMouseDownCapture={(event) => {
        // Sin esto el doble clic deja el título seleccionado.
        if (event.detail > 1) event.preventDefault();
      }}
    >
      <Sheet
        open={open}
        onClose={onClose}
        side="left"
        size="sm"
        title={label}
        footer={footer === undefined ? undefined : <div className="w-full">{slot(footer)}</div>}
      >
        <div className="-mx-6">
          {header !== undefined && <div className="pb-2">{slot(header)}</div>}
          <nav aria-label={label}>
            <ul className="flex flex-col gap-0.5 pl-1">
              {entries.map((entry, index) =>
                entry === 'separator' ? (
                  <li key={`separator-${index}`} role="separator" className="my-1 h-px bg-deva-line" />
                ) : isGroup(entry) ? (
                  <li key={entry.id}>
                    <div
                      id={`${baseId}-${entry.id}`}
                      className="px-4 pt-2 pb-1 text-xs font-semibold text-deva-ink-soft"
                    >
                      {entry.label}
                    </div>
                    <ul aria-labelledby={`${baseId}-${entry.id}`} className="flex flex-col gap-0.5">
                      {entry.items.map(row)}
                    </ul>
                  </li>
                ) : (
                  row(entry)
                ),
              )}
            </ul>
          </nav>
        </div>
      </Sheet>
    </div>
  );
}
