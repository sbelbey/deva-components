import { useId, type ReactNode } from 'react';
import { Card, type CardProps } from '../primitives/Card';
import { cx } from '../primitives/cx';
import { ErrorIcon } from '../primitives/icons';
import { Skeleton } from '../primitives/Skeleton';
import { Variation, type VariationProps } from './Variation';

export interface StatCardProps extends Omit<CardProps, 'title' | 'padding' | 'as' | 'interactive' | 'highlighted'> {
  title: string;
  value: ReactNode;
  /** Aclaración debajo del número. */
  hint?: ReactNode;
  /** Letra chica al final. */
  footnote?: ReactNode;
  variations?: readonly VariationProps[];
  icon?: ReactNode;
  /** Color del cuadradito del ícono. */
  tone?: 'action' | 'ok' | 'warn' | 'danger' | 'neutral';
  /** Borde de acción: el número principal (el total de la caja). */
  highlighted?: boolean;
  /** Número de 20 o 28 px. */
  size?: 'sm' | 'md';
  loading?: boolean;
  /** Texto en lugar del número. */
  error?: string;
}

const iconTones = {
  action: 'bg-deva-action/15 text-deva-action',
  ok: 'bg-deva-ok-bg text-deva-ok',
  warn: 'bg-deva-warn-bg text-deva-warn',
  danger: 'bg-deva-danger-bg text-deva-danger',
  neutral: 'border border-deva-ink-soft/50 bg-deva-surface-2 text-deva-ink-soft',
} as const;

/** Tarjeta de un número, con su variación contra otro período. Con `onClick`, toda la tarjeta es un botón. */
export function StatCard({
  title,
  value,
  hint,
  footnote,
  variations = [],
  icon,
  tone = 'action',
  size = 'md',
  highlighted,
  loading = false,
  error,
  onClick,
  className,
  children,
  ...props
}: StatCardProps) {
  const titleId = useId();
  const bone = (height: number, width: string) => (
    <Skeleton variant="rect" height={height} width={width} className="mt-1" />
  );
  const number =
    value === null || value === undefined ? (
      <>
        <span aria-hidden="true">—</span>
        <span className="sr-only">sin datos</span>
      </>
    ) : (
      value
    );

  return (
    <Card
      role={onClick ? undefined : 'group'}
      aria-labelledby={onClick ? undefined : titleId}
      aria-busy={loading || undefined}
      padding={size === 'sm' ? 'sm' : 'md'}
      onClick={onClick}
      highlighted={highlighted}
      className={cx('min-w-0', className)}
      {...props}
    >
      <div className="flex items-start gap-3">
        {icon && (
          <span
            aria-hidden="true"
            className={cx(
              'flex size-9 shrink-0 items-center justify-center rounded-deva [&>svg]:size-5',
              iconTones[tone],
            )}
          >
            {icon}
          </span>
        )}
        <div className="min-w-0 flex-1">
          <div className={cx('text-deva-ink-soft', size === 'sm' ? 'text-xs' : 'text-sm')}>
            <span id={titleId}>{title}</span>
            <span className="sr-only">: </span>
          </div>
          {loading ? (
            <>
              <span className="sr-only">Cargando</span>
              {bone(size === 'sm' ? 25 : 35, '60%')}
              {hint && bone(20, '40%')}
              {variations.map((_, index) => (
                <span key={index}>{bone(20, '80%')}</span>
              ))}
            </>
          ) : error ? (
            <div className="mt-1 flex items-start gap-1.5 text-sm text-deva-danger">
              <ErrorIcon className="mt-0.5 size-4 shrink-0" />
              <span>{error}</span>
            </div>
          ) : (
            <>
              <div
                className={cx('mt-1 font-bold break-words', size === 'sm' ? 'text-xl' : 'text-[28px] leading-tight')}
              >
                {number}
              </div>
              {hint && <div className="mt-1 text-sm text-deva-ink-soft">{hint}</div>}
              {variations.map((variation, index) => (
                <div key={index} className={index === 0 ? 'mt-2' : 'mt-0.5'}>
                  <span className="sr-only">, </span>
                  <Variation {...variation} />
                </div>
              ))}
            </>
          )}
          {children}
          {footnote && <div className="mt-2 text-xs text-deva-ink-soft">{footnote}</div>}
        </div>
      </div>
    </Card>
  );
}
