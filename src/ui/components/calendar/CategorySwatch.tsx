import { cx } from '../../primitives/cx';
import { BORDER, SOFT, SOLID, type CalendarCategory } from './calendarEvents';

/** La marca de una categoría (color + ícono) en la leyenda y en la lista del día. */
export function CategorySwatch({ category }: { category: CalendarCategory | undefined }) {
  const tone = category?.tone ?? 'other';
  return (
    <span
      data-swatch={tone}
      aria-hidden="true"
      className={cx(
        'inline-flex size-5 shrink-0 items-center justify-center rounded-[5px] border text-deva-ink [&>svg]:size-3.5',
        SOFT[tone],
        BORDER[tone],
      )}
    >
      {category?.icon ?? <span className={cx('size-2 rounded-full', SOLID[tone])} />}
    </span>
  );
}
