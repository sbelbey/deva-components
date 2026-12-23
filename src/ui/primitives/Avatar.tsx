import { useState, type HTMLAttributes, type ReactNode } from 'react';
import { cx } from './cx';
import { UserIcon } from './icons';

export interface AvatarProps extends HTMLAttributes<HTMLSpanElement> {
  /** Nombre completo: de acá salen las iniciales, el color y el nombre accesible. */
  name: string;
  src?: string;
  /** 28, 36 o 48 px. */
  size?: 'sm' | 'md' | 'lg';
  /** El nombre ya está escrito al lado: no se anuncia. */
  decorative?: boolean;
}

const sizes = {
  sm: 'size-7 text-xs [&>svg]:size-4',
  md: 'size-9 text-sm',
  lg: 'size-12 text-base [&>svg]:size-6',
} as const;

// Sin verde, amarillo ni rojo: son colores de estado.
const colors = [
  'bg-deva-chip-bg text-deva-chip-ink',
  'bg-deva-action text-deva-on-action',
  'bg-deva-ink-soft text-deva-surface',
  // En oscuro casi no se distingue de la tarjeta: lleva borde.
  'border border-deva-ink-soft/50 bg-deva-surface-2 text-deva-ink-soft',
] as const;

// La primera letra entera: bandera, o un signo con sus acentos, tono de piel y los emojis que se le unen.
const FIRST_LETTER = /^(\p{RI}{2}|\P{M}(\p{M}|\p{Emoji_Modifier}|\u200D\P{M})*)/u;

function initialsOf(words: string[]) {
  const chosen = words.length > 1 ? [words[0], words[words.length - 1]] : words;
  return chosen
    .map((word) => word.match(FIRST_LETTER)?.[0] ?? '')
    .join('')
    .toLocaleUpperCase('es');
}

function colorOf(text: string) {
  let hash = 0;
  for (let i = 0; i < text.length; i += 1) hash = (hash * 31 + text.charCodeAt(i)) >>> 0;
  return colors[hash % colors.length];
}

function Picture({ src, fallback }: { src: string; fallback: ReactNode }) {
  const [failed, setFailed] = useState(false);
  if (failed) return <>{fallback}</>;
  return <img src={src} alt="" className="size-full object-cover" onError={() => setFailed(true)} />;
}

/** Círculo de una persona: foto o iniciales, con un color estable según el nombre. */
export function Avatar({ name, src, size = 'md', decorative = false, className, ...props }: AvatarProps) {
  const words = name.normalize('NFC').split(/\s+/).filter(Boolean);
  const fallback: ReactNode = words.length > 0 ? initialsOf(words) : <UserIcon />;
  return (
    <span
      role={decorative ? undefined : 'img'}
      aria-label={decorative ? undefined : words.length > 0 ? name : 'Sin nombre'}
      aria-hidden={decorative || undefined}
      className={cx(
        'inline-flex shrink-0 items-center justify-center overflow-hidden rounded-full font-deva leading-none font-semibold select-none',
        sizes[size],
        colorOf(words.join(' ')),
        className,
      )}
      {...props}
    >
      {src ? <Picture key={src} src={src} fallback={fallback} /> : fallback}
    </span>
  );
}
