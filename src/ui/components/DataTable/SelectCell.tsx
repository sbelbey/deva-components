import { useRef } from 'react';
import { Checkbox } from '../../primitives/Checkbox';
import { cx } from '../../primitives/cx';
import { Tooltip } from '../../primitives/Tooltip';

export interface SelectCellProps {
  label: string;
  checked: boolean;
  disabled: boolean;
  /** Por qué está apagada. */
  reason?: string;
  /** `range`: con Mayús, para marcar el tramo. */
  onChange: (checked: boolean, range: boolean) => void;
  className?: string;
}

/** La casilla de una fila. */
export function SelectCell({ label, checked, disabled, reason, onChange, className }: SelectCellProps) {
  // El cambio de la casilla no dice si estaba Mayús: se anota cuando empieza el gesto.
  const shift = useRef(false);
  const box = (
    <Checkbox
      className="flex"
      ariaLabel={label}
      checked={checked}
      disabled={disabled}
      onChange={(value) => {
        onChange(value, shift.current);
        shift.current = false;
      }}
    />
  );
  return (
    <td
      data-no-row-click
      className={cx('w-12 px-3.5 py-1 select-none', className)}
      onMouseDownCapture={(event) => {
        shift.current = event.shiftKey;
      }}
      onKeyDownCapture={(event) => {
        shift.current = event.shiftKey;
      }}
      // El clic sobre el dibujo llega dos veces (el segundo lo manda la etiqueta, a veces sin Mayús).
      onClickCapture={(event) => {
        if (event.shiftKey) shift.current = true;
      }}
    >
      <div className="flex">
        {reason ? (
          <span data-reason="" className="inline-flex">
            <Tooltip content={reason} decorative>
              <span className="inline-flex">{box}</span>
            </Tooltip>
            <span className="sr-only">{reason}</span>
          </span>
        ) : (
          box
        )}
      </div>
    </td>
  );
}
