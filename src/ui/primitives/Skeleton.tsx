import type { CSSProperties, HTMLAttributes, ReactNode } from 'react';
import { cx } from './cx';

export interface SkeletonProps extends Omit<HTMLAttributes<HTMLSpanElement>, 'children'> {
  /** `text` una línea, `rect` un bloque, `circle` un círculo (avatar). */
  variant?: 'text' | 'rect' | 'circle';
  /** Número = píxeles; texto = cualquier medida CSS («50%», «2rem»). */
  width?: number | string;
  height?: number | string;
}

const VARIANTS = {
  text: 'block h-4 w-full rounded-deva',
  rect: 'block rounded-deva',
  circle: 'block rounded-full',
} as const;

/**
 * Lugar reservado mientras algo carga (Skeleton de MUI y de shadcn). Es decorativo para lectores de pantalla:
 * para anunciar la carga envolvelo en un `SkeletonGroup`. Pulsa, salvo que la persona pidió menos movimiento.
 */
export function Skeleton({ variant = 'text', width, height, className, style, ...rest }: SkeletonProps) {
  const size: CSSProperties = { ...style };
  if (width !== undefined) size.width = width;
  if (height !== undefined) size.height = height;
  return (
    <span
      {...rest}
      aria-hidden="true"
      data-variant={variant}
      style={size}
      className={cx('animate-pulse bg-deva-line motion-reduce:animate-none', VARIANTS[variant], className)}
    />
  );
}

export interface SkeletonTextProps extends HTMLAttributes<HTMLDivElement> {
  /** Cantidad de líneas (3 por defecto). La última es más corta. */
  lines?: number;
}

/** Párrafo de líneas de carga; con más de una, la última es más corta como en un texto real. */
export function SkeletonText({ lines = 3, className, ...rest }: SkeletonTextProps) {
  return (
    <div {...rest} className={cx('space-y-2', className)}>
      {Array.from({ length: lines }, (_, index) => (
        <Skeleton key={index} className={lines > 1 && index === lines - 1 ? 'w-3/5' : undefined} />
      ))}
    </div>
  );
}

export interface SkeletonGroupProps extends HTMLAttributes<HTMLDivElement> {
  /** Lo que lee el lector de pantalla («Cargando…» por defecto). */
  label?: string;
  children?: ReactNode;
}

/** Agrupa esqueletos y anuncia la carga una sola vez (`role="status"` con texto sólo para lectores). */
export function SkeletonGroup({ label = 'Cargando…', children, ...rest }: SkeletonGroupProps) {
  return (
    <div {...rest} role="status" aria-busy="true">
      <span className="sr-only">{label}</span>
      {children}
    </div>
  );
}
