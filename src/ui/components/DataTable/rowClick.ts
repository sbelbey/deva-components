const INTERACTIVE = [
  'a',
  'button',
  'input',
  'select',
  'textarea',
  'label',
  'summary',
  '[role=button]',
  '[role=link]',
  '[role=menuitem]',
  '[role=menuitemcheckbox]',
  '[role=menuitemradio]',
  '[role=checkbox]',
  '[role=radio]',
  '[role=switch]',
  '[role=combobox]',
  '[role=option]',
  '[role=tab]',
  '[contenteditable]:not([contenteditable=false])',
  '[tabindex]',
  '[data-no-row-click]',
].join(',');

/** Si lo tocado es un control de la fila, o algo que cuelga del `body` pero nació en ella (un menú, un diálogo). */
function fromControl(target: Element, row: Element) {
  if (!row.contains(target)) return true;
  for (let element: Element | null = target; element && element !== row; element = element.parentElement) {
    if (element.matches(INTERACTIVE)) return true;
  }
  return false;
}

/**
 * Si la persona está seleccionando texto de la fila (para copiarlo). `before`: lo que ya estaba seleccionado al apretar;
 * con un clic común sobre eso el navegador todavía no lo soltó, y no es seleccionar.
 */
function selectingText(row: Element, before: string) {
  const selection = window.getSelection();
  if (!selection || selection.isCollapsed || String(selection) === before) return false;
  return row.contains(selection.anchorNode) || row.contains(selection.focusNode);
}

/** Si ese clic tiene que abrir la fila. */
export const opensRow = (target: EventTarget, row: Element, before: string) =>
  !fromControl(target as Element, row) && !selectingText(row, before);
