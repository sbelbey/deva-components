import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState, type ReactNode } from 'react';
import { createPortal } from 'react-dom';
import { cx } from '../primitives/cx';
import { CloseIcon } from '../primitives/icons';

export type ToastTone = 'info' | 'success' | 'warn' | 'danger';
export type ToastPlacement = 'top-right' | 'top-left' | 'top-center' | 'bottom-right' | 'bottom-left' | 'bottom-center';

export interface ToastOptions {
  title?: string;
  message: ReactNode;
  tone?: ToastTone;
  /** Milisegundos hasta que se cierra solo. `0` (o negativo o infinito): no se cierra solo. */
  duration?: number;
  /** Botón dentro del aviso («Deshacer»). Al apretarlo se ejecuta y el aviso se cierra. */
  action?: { label: string; onClick: () => void };
  /** Con un id que ya está en pantalla se actualiza ese aviso en vez de sumar otro. */
  id?: string;
}

export interface ToastApi {
  /** Muestra (o actualiza) un aviso y devuelve su id. */
  toast: (options: ToastOptions) => string;
  /** Cierra el aviso con ese id; sin id, cierra todos. */
  dismiss: (id?: string) => void;
}

export interface ToastProviderProps {
  children?: ReactNode;
  /** Esquina o borde donde se apilan los avisos. */
  placement?: ToastPlacement;
  /** Máximo de avisos a la vista: al pasarse sale el más viejo. */
  limit?: number;
}

interface ToastEntry extends ToastOptions {
  id: string;
  /** Sube cada vez que se actualiza: reinicia el reloj. */
  version: number;
}

const ToastContext = createContext<ToastApi | null>(null);

const TONES = {
  info: 'bg-deva-chip-bg text-deva-chip-ink',
  success: 'bg-deva-ok-bg text-deva-ok',
  warn: 'bg-deva-warn-bg text-deva-warn',
  danger: 'bg-deva-danger-bg text-deva-danger',
} as const;

const PLACEMENTS = {
  'top-right': 'top-4 right-4 flex-col-reverse items-end',
  'top-left': 'top-4 left-4 flex-col-reverse items-start',
  'top-center': 'top-4 left-1/2 -translate-x-1/2 flex-col-reverse items-center',
  'bottom-right': 'bottom-4 right-4 flex-col items-end',
  'bottom-left': 'bottom-4 left-4 flex-col items-start',
  'bottom-center': 'bottom-4 left-1/2 -translate-x-1/2 flex-col items-center',
} as const;

const DEFAULT_DURATION = 5000;

function ToastItem({ entry, onDismiss }: { entry: ToastEntry; onDismiss: (id: string) => void }) {
  const { id, version, tone = 'info', title, message, action } = entry;
  const duration = entry.duration ?? DEFAULT_DURATION;
  const [hover, setHover] = useState(false);
  const [focus, setFocus] = useState(false);
  const paused = hover || focus;
  const remaining = useRef(duration);
  const seenVersion = useRef(-1);

  useEffect(() => {
    if (seenVersion.current !== version) {
      seenVersion.current = version;
      remaining.current = duration;
    }
    if (paused || !Number.isFinite(duration) || duration <= 0) return undefined;
    const startedAt = Date.now();
    const timer = setTimeout(() => onDismiss(id), remaining.current);
    return () => {
      clearTimeout(timer);
      remaining.current -= Date.now() - startedAt;
    };
  }, [paused, version, duration, id, onDismiss]);

  return (
    <div
      role={tone === 'danger' ? 'alert' : 'status'}
      aria-live={tone === 'danger' ? 'assertive' : 'polite'}
      data-tone={tone}
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
      onFocus={() => setFocus(true)}
      onBlur={(event) => {
        // El foco pasa de un botón a otro del mismo aviso: sigue pausado.
        if (!event.currentTarget.contains(event.relatedTarget as Node | null)) setFocus(false);
      }}
      className={cx(
        'pointer-events-auto flex w-80 max-w-[calc(100vw-2rem)] items-start gap-3 rounded-deva border border-deva-line px-4 py-3 font-deva text-sm shadow-deva-md transition duration-200 starting:translate-y-2 starting:opacity-0 motion-reduce:transition-none',
        TONES[tone],
      )}
    >
      <div className="min-w-0 flex-1">
        {title && (
          <p data-toast-title className="font-semibold">
            {title}
          </p>
        )}
        <div>{message}</div>
        {action && (
          <button
            type="button"
            onClick={() => {
              action.onClick();
              onDismiss(id);
            }}
            className="mt-2 rounded-deva px-1 font-semibold underline underline-offset-2 hover:opacity-80 focus-visible:outline-2 focus-visible:outline-deva-action"
          >
            {action.label}
          </button>
        )}
      </div>
      <button
        type="button"
        aria-label="Cerrar aviso"
        onClick={() => onDismiss(id)}
        className="-mt-1 -mr-2 flex size-7 shrink-0 items-center justify-center rounded-full opacity-70 hover:bg-black/10 hover:opacity-100 focus-visible:outline-2 focus-visible:outline-deva-action"
      >
        <CloseIcon className="size-4" />
      </button>
    </div>
  );
}

/**
 * Sistema de avisos de la familia DEVA (el Snackbar/Alert de MUI de DEVA, Sonner de Nexus). Se pone una vez en la
 * raíz y cualquier pantalla llama a `useToast().toast({ message })`. Los avisos se anuncian sin robar el foco, se
 * cierran solos a los 5 segundos (o a mano), se pausan mientras se los mira o se los toca con el teclado, el
 * mismo `id` actualiza en vez de duplicar y se ven a lo sumo `limit`.
 */
export function ToastProvider({ children, placement = 'bottom-right', limit = 4 }: ToastProviderProps) {
  const [entries, setEntries] = useState<ToastEntry[]>([]);
  const counter = useRef(0);
  const limitRef = useRef(limit);
  limitRef.current = limit;

  const dismiss = useCallback((id?: string) => {
    setEntries((current) => (id === undefined ? [] : current.filter((entry) => entry.id !== id)));
  }, []);

  const toast = useCallback((options: ToastOptions) => {
    counter.current += 1;
    const id = options.id ?? `toast-${counter.current}`;
    setEntries((current) => {
      const existing = current.find((entry) => entry.id === id);
      if (existing) {
        return current.map((entry) => (entry === existing ? { ...options, id, version: entry.version + 1 } : entry));
      }
      return [...current, { ...options, id, version: 0 }].slice(-limitRef.current);
    });
    return id;
  }, []);

  const api = useMemo<ToastApi>(() => ({ toast, dismiss }), [toast, dismiss]);

  const region = (
    <div
      role="region"
      aria-label="Avisos"
      data-placement={placement}
      className={cx('pointer-events-none fixed z-[1600] flex gap-2', PLACEMENTS[placement])}
    >
      {entries.map((entry) => (
        <ToastItem key={entry.id} entry={entry} onDismiss={dismiss} />
      ))}
    </div>
  );

  return (
    <ToastContext.Provider value={api}>
      {children}
      {createPortal(region, document.body)}
    </ToastContext.Provider>
  );
}

/** Acceso a los avisos desde cualquier pantalla dentro de un `ToastProvider`. */
export function useToast(): ToastApi {
  const api = useContext(ToastContext);
  if (!api) throw new Error('useToast debe usarse dentro de un <ToastProvider>');
  return api;
}
