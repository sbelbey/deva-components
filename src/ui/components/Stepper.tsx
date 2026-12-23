import type { HTMLAttributes, ReactNode } from 'react';
import { cx } from '../primitives/cx';
import { CheckIcon, ErrorIcon } from '../primitives/icons';
import { ProgressBar } from '../primitives/ProgressBar';

export interface StepperStep {
  id: string;
  label: string;
  /** Reemplaza al número del círculo. */
  icon?: ReactNode;
  description?: string;
  error?: boolean;
}

export interface StepperProps extends HTMLAttributes<HTMLDivElement> {
  steps: readonly StepperStep[];
  /** Índice del paso actual; igual a la cantidad de pasos: todos hechos. */
  active: number;
  /** Nombre de la lista («Pasos para enviar a BIOSIES»). */
  label: string;
}

const circles = {
  done: 'bg-deva-action text-deva-on-action',
  current: 'border-2 border-deva-action bg-deva-surface text-deva-action ring-4 ring-deva-action/20',
  pending: 'border border-deva-ink-soft/50 bg-deva-surface text-deva-ink-soft',
  error: 'bg-deva-danger text-deva-surface',
} as const;
const labels = {
  done: 'text-deva-ink',
  current: 'text-deva-ink',
  pending: 'text-deva-ink-soft',
  error: 'text-deva-danger',
} as const;
// Lo que el color y la tilde dicen a la vista.
const spoken = { done: ' (completado)', current: '', pending: '', error: ' (con error)' } as const;

/** Muestra en qué paso se está. No se navega con él. En menos de 480 px queda «Paso 2 de 4». */
export function Stepper({ steps, active, label, className, ...props }: StepperProps) {
  const number = Math.min(active + 1, steps.length);
  const shown = steps[number - 1];

  return (
    <div className={cx('@container font-deva text-deva-ink', className)} {...props}>
      <ol aria-label={label} className="m-0 flex list-none items-start p-0 @max-[480px]:sr-only">
        {steps.map((step, index) => {
          const state = step.error ? 'error' : index < active ? 'done' : index === active ? 'current' : 'pending';
          return (
            <li
              key={step.id}
              data-state={state}
              aria-current={index === active ? 'step' : undefined}
              className="relative flex min-w-0 flex-1 flex-col items-center gap-1.5 px-1 pt-1 text-center"
            >
              {index > 0 && (
                <span
                  data-line
                  aria-hidden="true"
                  className={cx(
                    'absolute top-[19px] right-[calc(50%+22px)] left-[calc(-50%+22px)] h-0.5',
                    index <= active ? 'bg-deva-action' : 'bg-deva-line',
                  )}
                />
              )}
              <span
                data-circle
                aria-hidden="true"
                className={cx(
                  'flex size-8 items-center justify-center rounded-full text-sm font-bold [&>svg]:size-4',
                  circles[state],
                )}
              >
                {state === 'error' ? '!' : (step.icon ?? (state === 'done' ? <CheckIcon /> : index + 1))}
              </span>
              <span className={cx('text-xs', index === active && 'font-bold', labels[state])}>
                {step.label}
                <span className="sr-only">{spoken[state]}</span>
              </span>
              {step.description && <span className="text-xs text-deva-ink-soft">{step.description}</span>}
            </li>
          );
        })}
      </ol>
      {shown && (
        // Sólo a la vista: el lector de pantalla sigue leyendo la lista.
        <div data-testid="stepper-compact" aria-hidden="true" className="@min-[480px]:hidden">
          <p
            className={cx(
              'm-0 mb-1.5 flex items-center gap-1.5 text-sm font-semibold',
              shown.error && 'text-deva-danger',
            )}
          >
            {shown.error && <ErrorIcon className="size-4 shrink-0" />}
            Paso {number} de {steps.length} · {shown.label}
          </p>
          <ProgressBar label={label} value={number} max={steps.length} size="xs" />
        </div>
      )}
    </div>
  );
}
