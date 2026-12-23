/** jsdom no mide: este `ResizeObserver` de mentira avisa el ancho que se le pida. */
export function mockWidth(width: number) {
  class FakeResizeObserver {
    constructor(private callback: ResizeObserverCallback) {}
    observe(target: Element) {
      this.callback([{ target, contentRect: { width } } as ResizeObserverEntry], this as unknown as ResizeObserver);
    }
    unobserve() {}
    disconnect() {}
  }
  vi.stubGlobal('ResizeObserver', FakeResizeObserver);
}

export const plot = () => document.querySelector<HTMLElement>('[data-chart-plot]')!;
export const tooltip = () => document.querySelector<HTMLElement>('[data-chart-tooltip]');
export const tooltipRows = () =>
  Array.from(tooltip()!.querySelectorAll('li')).map((row) => row.textContent!.replace(/\s+/g, ' ').trim());
/** Textos de un eje (`x` o `y`), tal como se leen en el dibujo. */
export const axis = (which: 'x' | 'y') =>
  Array.from(document.querySelectorAll(`[data-tick="${which}"]`)).map((text) => text.textContent);

// recharts deja en `body` un `span` para medir textos. Si sigue ahí cuando jsdom se cierra, el control de clases
// (test/setup.ts) lo ve irse ya sin DOM y avisa «Element is not defined».
afterAll(async () => {
  document.getElementById('recharts_measurement_span')?.remove();
});
