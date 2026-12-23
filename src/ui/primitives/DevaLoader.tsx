import { forwardRef, useRef, type HTMLAttributes } from 'react';
import { cx } from './cx';
import { useLoopAnimation } from './useLoopAnimation';

export interface DevaLoaderProps extends HTMLAttributes<HTMLSpanElement> {
  /** Lado en px del círculo de carga que reemplaza. Hasta 24, sólo los puntos. */
  size?: number;
  /** `inherit`: el color del texto (adentro de un botón lleno). */
  tone?: 'action' | 'ok' | 'warn' | 'danger' | 'inherit';
  /** Nombre accesible. */
  label?: string;
  /** Imágenes del logo (la librería no las trae): se importan de `deva-design/assets`. */
  logos?: { blue: string; white: string };
}

const DOTS_MAX_SIZE = 24;
const tones = {
  action: 'bg-deva-action',
  ok: 'bg-deva-ok',
  warn: 'bg-deva-warn',
  danger: 'bg-deva-danger',
  inherit: 'bg-current',
} as const;

// Los mismos tiempos que el loader de arranque de DEVA. El ritmo va en cada tramo, como en CSS.
const PULSE: Keyframe[] = [
  { opacity: 0.3, offset: 0, easing: 'ease-out' },
  { opacity: 1, offset: 0.35, easing: 'ease-out' },
  { opacity: 0.3, offset: 0.7, easing: 'ease-out' },
  { opacity: 0.3, offset: 1 },
];
const BREATH: Keyframe[] = [
  { opacity: 0.75, easing: 'ease-in-out' },
  { opacity: 1, easing: 'ease-in-out' },
  { opacity: 0.75 },
];

function Dot({ size, color, delay }: { size: number; color: string; delay: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  useLoopAnimation(ref, PULSE, { duration: 1400, delay });
  return (
    <span
      ref={ref}
      data-dot
      style={{ width: size, height: size }}
      className={cx('rounded-full opacity-30 motion-reduce:opacity-65', color)}
    />
  );
}

function Dots({ size, gap, color }: { size: number; gap: number; color: string }) {
  return (
    <span className="inline-flex items-center" style={{ gap }}>
      {[0, 200, 400].map((delay) => (
        <Dot key={delay} size={size} color={color} delay={delay} />
      ))}
    </span>
  );
}

function Logo({ width, blue, white }: { width: number; blue: string; white: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  useLoopAnimation(ref, BREATH, { duration: 2800 });
  // Claro u oscuro sólo con CSS: no hace falta saber el modo.
  return (
    <span ref={ref} style={{ width }} className="inline-block max-w-full select-none">
      <img src={blue} alt="" draggable={false} className="block h-auto w-full [[data-theme=dark]_&]:hidden" />
      <img src={white} alt="" draggable={false} className="hidden h-auto w-full [[data-theme=dark]_&]:block" />
    </span>
  );
}

/** Indicador de carga de DEVA: tres puntos que laten y, si es grande, el logo. */
export const DevaLoader = forwardRef<HTMLSpanElement, DevaLoaderProps>(function DevaLoader(
  { size = 40, tone = 'action', label = 'Cargando', logos, className, style, ...props },
  ref,
) {
  const small = size <= DOTS_MAX_SIZE;
  const logo = small ? undefined : logos;
  // Chico: tres puntos y dos huecos ocupan el ancho del círculo que reemplazan, así el botón no cambia de tamaño.
  const dot = small ? Math.max(3, Math.round(size / 4)) : Math.max(5, Math.round(size / 6));
  const gap = small ? Math.max(2, Math.round(dot / 2)) : Math.max(4, Math.round(size / 8));
  const dots = <Dots size={dot} gap={gap} color={tones[tone]} />;

  return (
    <span
      ref={ref}
      role="progressbar"
      aria-label={label}
      data-variant={logo ? 'logo' : 'dots'}
      style={logo ? { gap: Math.round(size / 3), ...style } : { width: size, height: size, ...style }}
      className={cx('inline-flex items-center justify-center align-middle', logo && 'flex-col', className)}
      {...props}
    >
      {logo && <Logo width={size * 3} blue={logo.blue} white={logo.white} />}
      {dots}
    </span>
  );
});
