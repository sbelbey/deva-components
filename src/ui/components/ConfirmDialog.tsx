import type { ReactNode } from 'react';
import { Button } from '../primitives/Button';
import { Dialog } from './Dialog';

export interface ConfirmDialogProps {
  open: boolean;
  title: string;
  children?: ReactNode;
  confirmLabel: string;
  /** Texto del botón que no hace nada y vuelve. */
  cancelLabel?: string;
  /** `danger` para acciones destructivas (borrar, descartar); `primary` para el resto. */
  tone?: 'danger' | 'primary';
  /** Procesando: se bloquean los botones, la acción muestra el progreso y no se puede cerrar. */
  busy?: boolean;
  busyLabel?: string;
  onConfirm: () => void;
  onClose: () => void;
}

/**
 * Confirmación de una acción (el `ConfirmDialog` del portal de pedidos). El foco arranca en «Volver», no en la
 * acción, para que un Enter apurado no borre nada.
 */
export function ConfirmDialog({
  open,
  title,
  children,
  confirmLabel,
  cancelLabel = 'Volver',
  tone = 'danger',
  busy = false,
  busyLabel = 'Procesando',
  onConfirm,
  onClose,
}: ConfirmDialogProps) {
  return (
    <Dialog
      open={open}
      title={title}
      size="sm"
      showClose={false}
      dismissible={!busy}
      onClose={() => onClose()}
      footer={
        <>
          <Button variant="quiet" onClick={onClose} disabled={busy}>
            {cancelLabel}
          </Button>
          <Button
            tone={tone === 'danger' ? 'danger' : 'default'}
            loading={busy}
            loadingLabel={busyLabel}
            onClick={onConfirm}
          >
            {confirmLabel}
          </Button>
        </>
      }
    >
      <div className="pb-2 text-deva-ink-soft">{children}</div>
    </Dialog>
  );
}
