/** El recuadro de las pestañas de Configuraciones y Facturación de DEVA; lo comparten `Tabs` y `NavTabs`. */
export const BOXED_LIST = 'flex flex-col gap-0.5 rounded-deva border border-deva-line bg-deva-surface p-1';

export const BOXED_ITEM = {
  item: 'min-h-10 rounded-[6px] px-3 py-2 text-left',
  active: 'bg-deva-action font-semibold text-deva-on-action',
  idle: 'text-deva-ink hover:bg-deva-surface-2',
} as const;
