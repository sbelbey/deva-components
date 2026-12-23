import {
  Children,
  createContext,
  useContext,
  useId,
  useRef,
  useState,
  type FocusEvent,
  type KeyboardEvent,
  type ReactNode,
} from 'react';
import { Badge } from '../primitives/Badge';
import { CounterBadge } from '../primitives/CounterBadge';
import { cx } from '../primitives/cx';
import { firstEnabled, lastEnabled, nextEnabled } from '../primitives/listNav';
import { BOXED_ITEM, BOXED_LIST } from './navigation/boxed';

export interface TabItem {
  id: string;
  label: string;
  disabled?: boolean;
  /** Ícono decorativo antes del nombre. */
  icon?: ReactNode;
  /** Insignia al lado del nombre (por ejemplo la cantidad de pendientes). El cero se muestra, salvo con `boxed`. */
  badge?: ReactNode;
  /** Contador de pendientes; con 0 no se ve. */
  count?: number;
}

export interface TabsProps {
  /** Nombre del grupo de pestañas para lectores de pantalla («Paciente»). */
  label: string;
  tabs: readonly TabItem[];
  /** Id de la pestaña elegida. Controlado. */
  value: string;
  onChange: (id: string) => void;
  /**
   * `auto`: las flechas eligen la pestaña a la que llegan (el valor por defecto de Radix y MUI).
   * `manual`: las flechas sólo mueven el foco y se elige con Enter o Espacio.
   */
  activation?: 'auto' | 'manual';
  orientation?: 'horizontal' | 'vertical';
  /** `boxed`: el recuadro de Configuraciones y Facturación de DEVA, con la elegida llena. */
  variant?: 'line' | 'boxed';
  /** Contenido de la pestaña elegida (dentro de su `tabpanel`). Alternativa a los hijos `TabPanel`. */
  renderPanel?: (tab: TabItem) => ReactNode;
  /** Paneles como hijos: `<TabPanel value="id">…</TabPanel>`. */
  children?: ReactNode;
  /** Clases del contenedor (ancho, margen). */
  className?: string;
}

interface TabsContextValue {
  value: string;
  tabId: (id: string) => string;
  panelId: (id: string) => string;
  known: (id: string) => boolean;
  vertical: boolean;
}

const TabsContext = createContext<TabsContextValue | null>(null);

/** Panel de una pestaña, para usar como hijo de `Tabs`: sólo se dibuja el de la pestaña elegida. */
export function TabPanel({ value, children, className }: { value: string; children?: ReactNode; className?: string }) {
  const context = useContext(TabsContext);
  if (!context) throw new Error('<TabPanel> tiene que estar dentro de <Tabs>.');
  if (value !== context.value || !context.known(value)) return null;
  return (
    <div
      role="tabpanel"
      id={context.panelId(value)}
      aria-labelledby={context.tabId(value)}
      tabIndex={0}
      className={cx(
        'outline-none focus-visible:outline-2 focus-visible:outline-deva-action',
        context.vertical ? 'min-w-0 flex-1' : 'mt-4',
        className,
      )}
    >
      {children}
    </div>
  );
}

/**
 * Pestañas de la familia DEVA, con el patrón WAI-ARIA que siguen las de MUI (DEVA) y Radix (Nexus): `tablist`,
 * `tab` y `tabpanel` enlazados, una sola pestaña en el orden del Tab (roving tabindex), flechas, Inicio y Fin que
 * saltean las deshabilitadas y dan la vuelta, y activación automática (o manual con `activation="manual"`).
 */
export function Tabs({
  label,
  tabs,
  value,
  onChange,
  activation = 'auto',
  orientation = 'horizontal',
  variant = 'line',
  renderPanel,
  children,
  className,
}: TabsProps) {
  const baseId = useId();
  const tabId = (id: string) => `${baseId}-tab-${id}`;
  const panelId = (id: string) => `${baseId}-panel-${id}`;
  const listRef = useRef<HTMLDivElement | null>(null);
  const [focusedId, setFocusedId] = useState<string | null>(null);

  const vertical = orientation === 'vertical';
  const boxed = variant === 'boxed';
  const disabledFlags = tabs.map((tab) => Boolean(tab.disabled));
  const selected = tabs.find((tab) => tab.id === value);
  // Sin paneles (una lista filtrada por la pestaña) no hay a qué apuntar.
  const hasPanels = Boolean(renderPanel) || Children.count(children) > 0;

  // Sólo una pestaña entra en el orden del Tab: la que tiene el foco, si no la elegida y, si no, la primera habilitada.
  const focusedTab = tabs.find((tab) => tab.id === focusedId && !tab.disabled);
  const stopTab = focusedTab ?? (selected && !selected.disabled ? selected : tabs[firstEnabled(disabledFlags)]);

  const select = (id: string) => {
    if (id !== value) onChange(id);
  };

  const moveTo = (index: number) => {
    const target = tabs[index];
    if (!target) return;
    listRef.current?.querySelector<HTMLElement>(`[id="${tabId(target.id)}"]`)?.focus();
    if (activation === 'auto') select(target.id);
  };

  const handleKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    const current = tabs.findIndex((tab) => tabId(tab.id) === (event.target as HTMLElement).id);
    const forward = vertical ? 'ArrowDown' : 'ArrowRight';
    const backward = vertical ? 'ArrowUp' : 'ArrowLeft';
    switch (event.key) {
      case forward:
        event.preventDefault();
        moveTo(nextEnabled(disabledFlags, current, 1));
        break;
      case backward:
        event.preventDefault();
        moveTo(nextEnabled(disabledFlags, current, -1));
        break;
      case 'Home':
        event.preventDefault();
        moveTo(firstEnabled(disabledFlags));
        break;
      case 'End':
        event.preventDefault();
        moveTo(lastEnabled(disabledFlags));
        break;
      case 'Enter':
      case ' ':
        // Con activación manual el foco ya está en la pestaña: se elige ahora.
        if (activation === 'manual' && current >= 0 && !tabs[current].disabled) select(tabs[current].id);
        break;
      default:
    }
  };

  const handleBlur = (event: FocusEvent<HTMLDivElement>) => {
    // Pasar el foco de una pestaña a otra no es salir de la lista.
    if (!event.currentTarget.contains(event.relatedTarget as Node | null)) setFocusedId(null);
  };

  const context: TabsContextValue = {
    value,
    tabId,
    panelId,
    known: (id) => tabs.some((tab) => tab.id === id),
    vertical,
  };

  return (
    <TabsContext.Provider value={context}>
      <div className={cx(vertical && 'flex gap-4', className)}>
        <div
          ref={listRef}
          role="tablist"
          aria-label={label}
          aria-orientation={orientation}
          data-variant={variant}
          onKeyDown={handleKeyDown}
          onBlur={handleBlur}
          className={
            boxed
              ? vertical
                ? cx(BOXED_LIST, 'sticky top-0 w-[210px] shrink-0 self-start')
                : 'flex flex-wrap gap-0.5 rounded-deva border border-deva-line bg-deva-surface p-1'
              : cx('flex', vertical ? 'flex-col border-r border-deva-line' : 'flex-wrap border-b border-deva-line')
          }
        >
          {tabs.map((tab) => {
            const isSelected = tab.id === value;
            return (
              <button
                key={tab.id}
                id={tabId(tab.id)}
                type="button"
                role="tab"
                aria-selected={isSelected}
                aria-controls={hasPanels ? panelId(tab.id) : undefined}
                tabIndex={stopTab?.id === tab.id ? 0 : -1}
                disabled={tab.disabled}
                onFocus={() => setFocusedId(tab.id)}
                onClick={() => select(tab.id)}
                className={cx(
                  'inline-flex items-center gap-2 text-sm transition-colors duration-150 focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-deva-action disabled:cursor-not-allowed disabled:opacity-50',
                  boxed
                    ? cx(BOXED_ITEM.item, isSelected ? BOXED_ITEM.active : BOXED_ITEM.idle)
                    : cx(
                        'px-4 py-2.5 font-medium whitespace-nowrap',
                        vertical ? '-mr-px justify-start border-r-2' : '-mb-px border-b-2',
                        isSelected
                          ? 'border-deva-action text-deva-action'
                          : 'border-transparent text-deva-ink-soft hover:text-deva-ink',
                      ),
                )}
              >
                {tab.icon && (
                  <span aria-hidden="true" className="inline-flex shrink-0 [&>svg]:size-5">
                    {tab.icon}
                  </span>
                )}
                <span className={boxed ? 'min-w-0 flex-1' : undefined}>{tab.label}</span>
                <CounterBadge count={tab.count} tone="warn" />
                {tab.badge !== undefined &&
                  tab.badge !== null &&
                  tab.badge !== false &&
                  !(boxed && tab.badge === 0) && (
                    <Badge size="sm" tone={boxed ? 'warn' : isSelected ? 'info' : 'neutral'}>
                      {tab.badge}
                    </Badge>
                  )}
              </button>
            );
          })}
        </div>
        {selected && renderPanel && (
          <div
            role="tabpanel"
            id={panelId(selected.id)}
            aria-labelledby={tabId(selected.id)}
            tabIndex={0}
            className={cx(
              'outline-none focus-visible:outline-2 focus-visible:outline-deva-action',
              vertical ? 'min-w-0 flex-1' : 'mt-4',
            )}
          >
            {renderPanel(selected)}
          </div>
        )}
        {children}
      </div>
    </TabsContext.Provider>
  );
}
