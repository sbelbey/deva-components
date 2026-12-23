import type { HTMLAttributes, ReactNode } from 'react';
import { Alert } from '../primitives/Alert';
import { Button } from '../primitives/Button';

export interface ErrorStateProps extends Omit<HTMLAttributes<HTMLDivElement>, 'children'> {
  message: ReactNode;
  onRetry?: () => void;
  /** Mientras vuelve a pedir: el botón muestra el spinner y no se puede apretar. */
  retrying?: boolean;
  /** `sm` es más bajo (adentro de una ficha o de una tarjeta). */
  size?: 'md' | 'sm';
}

/** No se pudo cargar: el motivo y «Reintentar». */
export function ErrorState({ message, onRetry, retrying = false, size = 'md', ...props }: ErrorStateProps) {
  return (
    <Alert
      {...props}
      tone="warn"
      variant="outline"
      // El aviso es sólo el mensaje: el spinner del botón no lo vuelve a anunciar.
      role="presentation"
      dense={size === 'sm'}
      action={
        onRetry && (
          <Button
            size="sm"
            variant="outline"
            tone="warn"
            loading={retrying}
            loadingLabel="Reintentando"
            onClick={onRetry}
          >
            Reintentar
          </Button>
        )
      }
    >
      <span role="alert">{message}</span>
    </Alert>
  );
}
