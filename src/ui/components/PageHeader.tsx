import type { AnchorHTMLAttributes, HTMLAttributes, MouseEvent, ReactElement, ReactNode } from 'react';
import { cx, sets } from '../primitives/cx';
import { ArrowLeftIcon } from '../primitives/icons';

export interface PageHeaderBackLink {
  /** A dónde vuelve («Volver a Órdenes»). */
  label: string;
  href?: string;
  onClick?: (event: MouseEvent<HTMLAnchorElement>) => void;
}

export interface PageHeaderProps extends Omit<HTMLAttributes<HTMLElement>, 'title'> {
  title: string;
  subtitle?: ReactNode;
  /** Acciones principales de la pantalla (arriba a la derecha). */
  actions?: ReactNode;
  backLink?: PageHeaderBackLink;
  /** Para dibujar el link de volver con el router de la app: hay que pasarle todas las props. */
  renderLink?: (props: AnchorHTMLAttributes<HTMLAnchorElement>) => ReactElement;
  /** Al lado del título (una insignia). */
  titleAdornment?: ReactNode;
  /** `sm`: menos margen, para pantallas de trabajo de alto fijo. */
  size?: 'md' | 'sm';
}

/** Cabecera de una pantalla: el título sobre el fondo, una línea de apoyo y las acciones a la derecha. */
export function PageHeader({
  title,
  subtitle,
  actions,
  backLink,
  renderLink,
  titleAdornment,
  size = 'md',
  className,
  ...props
}: PageHeaderProps) {
  let back: ReactNode = null;
  if (backLink) {
    const linkProps: AnchorHTMLAttributes<HTMLAnchorElement> = {
      href: backLink.href,
      onClick: backLink.onClick,
      className:
        'mb-1 inline-flex items-center gap-1.5 rounded text-sm font-medium text-deva-ink-soft hover:text-deva-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-deva-action',
      children: (
        <>
          <ArrowLeftIcon className="size-4" />
          {backLink.label}
        </>
      ),
    };
    back = <div>{renderLink ? renderLink(linkProps) : <a {...linkProps} />}</div>;
  }
  return (
    <header
      {...props}
      data-size={size}
      className={cx(
        'flex flex-wrap items-end justify-between gap-4',
        !sets(className, 'mb') && (size === 'sm' ? 'mb-3' : 'mb-6'),
        className,
      )}
    >
      <div className="min-w-0">
        {back}
        <div className="flex flex-wrap items-center gap-3">
          <h1 className="text-[1.75rem] leading-tight font-bold tracking-[-0.02em]">{title}</h1>
          {titleAdornment}
        </div>
        {subtitle && <div className="mt-1 text-sm text-deva-ink-soft">{subtitle}</div>}
      </div>
      {actions && <div className="flex flex-wrap items-center gap-2">{actions}</div>}
    </header>
  );
}
