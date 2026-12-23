import {
  forwardRef,
  useId,
  useLayoutEffect,
  useRef,
  useState,
  type CSSProperties,
  type HTMLAttributes,
  type MouseEvent,
  type ReactNode,
  type Ref,
} from 'react';
import { cx } from '../../primitives/cx';

export interface AppShellProps extends HTMLAttributes<HTMLDivElement> {
  /** El `TopBar`. */
  topBar?: ReactNode;
  /** Aviso general, debajo de la barra. */
  banner?: ReactNode;
  secondaryBar?: ReactNode;
  /** El `SideNav`; en pantallas de menos de 768 px no se ve. */
  sideNav?: ReactNode;
  mobileNav?: ReactNode;
  /** Columna a la derecha. */
  aside?: ReactNode;
  footer?: ReactNode;
  /** `content` (DEVA): alto de la ventana y scrollea sólo `main`. `page` (Nexus, portal): scrollea la página. */
  scroll?: 'content' | 'page';
  mainRef?: Ref<HTMLElement>;
  mainId?: string;
  /** Cuando cambia (la ruta), vuelve arriba. */
  resetScrollKey?: unknown;
  /** Relleno de `main`: px o una medida CSS. */
  contentPadding?: number | string;
  /** Ancho máximo del contenido, centrado. */
  maxWidth?: number | string;
}

/** El marco de una aplicación de la familia DEVA: barras, menú, contenido y pie. */
export const AppShell = forwardRef<HTMLDivElement, AppShellProps>(function AppShell(
  {
    topBar,
    banner,
    secondaryBar,
    sideNav,
    mobileNav,
    aside,
    footer,
    scroll = 'content',
    mainRef,
    mainId,
    resetScrollKey,
    contentPadding = 16,
    maxWidth,
    children,
    className,
    ...rest
  },
  ref,
) {
  const generatedId = useId();
  const id = mainId ?? `${generatedId}-main`;
  const page = scroll === 'page';
  const main = useRef<HTMLElement | null>(null);
  const header = useRef<HTMLDivElement | null>(null);
  const [headerHeight, setHeaderHeight] = useState(0);

  const setMain = (node: HTMLElement | null) => {
    main.current = node;
    if (typeof mainRef === 'function') mainRef(node);
    else if (mainRef) (mainRef as { current: HTMLElement | null }).current = node;
  };

  // Con la página que scrollea, las columnas se pegan debajo de las barras: hay que saber cuánto miden.
  useLayoutEffect(() => {
    const node = header.current;
    if (!page || !node) return undefined;
    const measure = () => setHeaderHeight(node.offsetHeight);
    measure();
    if (typeof ResizeObserver === 'undefined') return undefined;
    const observer = new ResizeObserver(measure);
    observer.observe(node);
    return () => observer.disconnect();
  }, [page]);

  const lastKey = useRef(resetScrollKey);
  useLayoutEffect(() => {
    if (Object.is(lastKey.current, resetScrollKey)) return;
    lastKey.current = resetScrollKey;
    if (page) return window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
    const node = main.current as HTMLElement;
    node.scrollTop = 0;
    node.scrollLeft = 0;
  }, [resetScrollKey, page]);

  const skip = (event: MouseEvent) => {
    // Sin tocar la dirección: DEVA usa rutas con `#`.
    event.preventDefault();
    main.current?.focus();
  };

  const stuck: CSSProperties | undefined = page
    ? { top: headerHeight, height: `calc(100dvh - ${headerHeight}px)` }
    : undefined;
  const side = (content: ReactNode, classes?: string) =>
    content && (
      <div data-shell-side className={cx('flex shrink-0', page && 'sticky z-[1090] self-start', classes)} style={stuck}>
        {content}
      </div>
    );

  return (
    <div
      ref={ref}
      data-scroll={scroll}
      className={cx(
        'flex w-full flex-col bg-deva-bg font-deva text-deva-ink',
        page ? 'min-h-dvh' : 'h-dvh overflow-hidden',
        className,
      )}
      {...rest}
    >
      <a
        href={`#${id}`}
        onClick={skip}
        className="fixed top-2 left-2 z-[1200] -translate-y-[200%] rounded-deva bg-deva-surface px-4 py-2 text-sm font-semibold text-deva-action shadow-deva-md focus:translate-y-0 focus-visible:outline-2 focus-visible:outline-deva-action"
      >
        Saltar al contenido
      </a>
      <div ref={header} data-shell-header className={cx('flex shrink-0 flex-col', page && 'sticky top-0 z-[1100]')}>
        {topBar}
        {banner}
        {secondaryBar}
      </div>
      {mobileNav}
      <div className={cx('flex flex-1', page ? 'items-start' : 'min-h-0')}>
        {side(sideNav, 'max-md:hidden')}
        <main
          ref={setMain}
          id={id}
          tabIndex={-1}
          className={cx(
            'min-w-0 flex-1 outline-none',
            !page && 'min-h-0 overflow-auto [scrollbar-gutter:stable]',
            maxWidth !== undefined && '*:mx-auto *:max-w-(--deva-content)',
          )}
          style={
            {
              padding: contentPadding,
              '--deva-content': typeof maxWidth === 'number' ? `${maxWidth}px` : maxWidth,
            } as CSSProperties
          }
        >
          {children}
        </main>
        {side(aside)}
      </div>
      {footer}
    </div>
  );
});
