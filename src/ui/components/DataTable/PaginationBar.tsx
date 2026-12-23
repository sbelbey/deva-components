import { IconButton } from '../../primitives/IconButton';
import { ChevronLeftIcon, ChevronRightIcon } from '../../primitives/icons';
import { Select } from '../Select';

/** Miles con punto, como se escribe en Argentina. */
const format = (value: number) => String(value).replace(/\B(?=(\d{3})+(?!\d))/g, '.');

export interface PaginationBarProps {
  page: number;
  size: number;
  total: number;
  sizeOptions?: readonly number[];
  onPage: (page: number) => void;
  onSize: (size: number) => void;
}

/** Pie de la tabla que pagina sola: filas por página, «1–25 de 130», anterior y siguiente. */
export function PaginationBar({ page, size, total, sizeOptions = [], onPage, onSize }: PaginationBarProps) {
  const options = sizeOptions.length > 1 ? [...new Set([...sizeOptions, size])].sort((a, b) => a - b) : [];
  return (
    <div className="flex flex-wrap items-center justify-end gap-x-6 gap-y-2 border-t border-deva-line px-4 py-2 text-sm text-deva-ink-soft">
      {options.length > 0 && (
        <div className="flex items-center gap-2">
          <span aria-hidden="true">Filas por página</span>
          <Select
            label="Filas por página"
            hideLabel
            size="sm"
            className="w-20"
            value={String(size)}
            options={options.map((option) => ({ value: String(option), label: String(option) }))}
            onChange={(value) => onSize(Number(value))}
          />
        </div>
      )}
      <p aria-live="polite" className="tabular-nums">
        {`${format((page - 1) * size + 1)}–${format(Math.min(page * size, total))} de ${format(total)}`}
      </p>
      <div className="flex items-center gap-1">
        <IconButton
          size="sm"
          label="Página anterior"
          icon={<ChevronLeftIcon />}
          disabled={page <= 1}
          onClick={() => onPage(page - 1)}
        />
        <IconButton
          size="sm"
          label="Página siguiente"
          icon={<ChevronRightIcon />}
          disabled={page * size >= total}
          onClick={() => onPage(page + 1)}
        />
      </div>
    </div>
  );
}
