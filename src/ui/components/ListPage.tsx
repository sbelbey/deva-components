import type { ReactNode } from 'react';
import { PageHeader } from './PageHeader';

export interface ListPageProps {
  title: string;
  subtitle?: string;
  /** Acciones principales de la pantalla (arriba a la derecha). */
  actions?: ReactNode;
  children: ReactNode;
}

/**
 * Marco de las pantallas de lista: sin banner ni caja alrededor. El título va
 * sobre el fondo de la página, ocupa todo el ancho disponible y el contenido
 * se apoya en superficies propias (`FilterToolbar`, `DataTable`).
 */
export function ListPage({ title, subtitle, actions, children }: ListPageProps) {
  return (
    <div className="min-h-full bg-deva-bg px-4 py-4 font-deva text-deva-ink md:px-8 md:py-8">
      <PageHeader title={title} subtitle={subtitle} actions={actions} />
      {children}
    </div>
  );
}
