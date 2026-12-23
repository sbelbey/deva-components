/** Contrato de `PageHeader`, `Section` y `ErrorState` (portado de `listPage.test.tsx` de DEVA y ampliado). */
import '@testing-library/jest-dom/vitest';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import { Alert, Button, ErrorState, ListPage, PageHeader, Section } from '../src/ui';

afterEach(cleanup);

describe('PageHeader', () => {
  it('título como h1, subtítulo y acciones', () => {
    render(
      <PageHeader
        title="Centro de Mando"
        subtitle="Órdenes del laboratorio"
        actions={<button type="button">Nueva orden</button>}
      />,
    );
    expect(screen.getByRole('heading', { level: 1, name: 'Centro de Mando' })).toBeInTheDocument();
    expect(screen.getByText('Órdenes del laboratorio')).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Nueva orden' })).toBeInTheDocument();
  });

  it('la insignia va al lado del título sin meterse en su nombre', () => {
    render(<PageHeader title="Orden 245" titleAdornment={<span>Urgente</span>} />);
    expect(screen.getByRole('heading', { level: 1 })).toHaveAccessibleName('Orden 245');
    expect(screen.getByText('Urgente')).toBeInTheDocument();
  });

  it('sin volver no hay link; con `href` es un link con su nombre, antes del título', () => {
    const { rerender } = render(<PageHeader title="Orden" />);
    expect(screen.queryByRole('link')).toBeNull();
    rerender(<PageHeader title="Orden" backLink={{ href: '/ordenes', label: 'Volver a Órdenes' }} />);
    const link = screen.getByRole('link', { name: 'Volver a Órdenes' });
    expect(link).toHaveAttribute('href', '/ordenes');
    expect(link.compareDocumentPosition(screen.getByRole('heading')) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy();
  });

  it('`renderLink` dibuja el link con el router de la app y recibe todas las props', () => {
    const onClick = vi.fn((event: { preventDefault: () => void }) => event.preventDefault());
    render(
      <PageHeader
        title="Orden"
        backLink={{ label: 'Volver', onClick }}
        renderLink={(props) => <a {...props} href="#router" data-router="" />}
      />,
    );
    const link = screen.getByRole('link', { name: 'Volver' });
    expect(link).toHaveAttribute('data-router');
    expect(link.className).not.toBe('');
    fireEvent.click(link);
    expect(onClick).toHaveBeenCalledTimes(1);
  });

  it('`size="sm"` deja menos margen', () => {
    const { container, rerender } = render(<PageHeader title="a" />);
    expect(container.firstChild).toHaveClass('mb-6');
    expect(container.firstChild).toHaveAttribute('data-size', 'md');
    rerender(<PageHeader title="a" size="sm" />);
    expect(container.firstChild).toHaveClass('mb-3');
    expect(container.firstChild).not.toHaveClass('mb-6');
  });

  it('con margen propio no suma el suyo', () => {
    const { container } = render(<PageHeader title="a" className="mb-0" />);
    expect(container.firstChild).toHaveClass('mb-0');
    expect(container.firstChild).not.toHaveClass('mb-6');
  });

  it('suma `className` y pasa el resto de los atributos', () => {
    const { container } = render(<PageHeader title="a" className="mt-2" id="cab" />);
    expect(container.firstChild).toHaveClass('mt-2');
    expect(container.firstChild).toHaveAttribute('id', 'cab');
  });

  it('`ListPage` la usa por dentro', () => {
    render(
      <ListPage title="Pacientes" subtitle="Todos" actions={<button type="button">Nuevo</button>}>
        lista
      </ListPage>,
    );
    const header = screen.getByRole('heading', { level: 1, name: 'Pacientes' }).closest('header')!;
    expect(header).toHaveAttribute('data-size', 'md');
    expect(header).toContainElement(screen.getByRole('button', { name: 'Nuevo' }));
    expect(header).toContainElement(screen.getByText('Todos'));
  });
});

describe('Section', () => {
  it('superficie de formulario con título (h2), descripción y acciones; es una región con nombre', () => {
    render(
      <Section
        title="Por número de protocolo"
        description="Enter imprime"
        actions={<button type="button">Limpiar</button>}
      >
        <input aria-label="Protocolo" />
      </Section>,
    );
    expect(screen.getByRole('heading', { level: 2, name: 'Por número de protocolo' })).toBeInTheDocument();
    const region = screen.getByRole('region', { name: 'Por número de protocolo' });
    expect(region.tagName).toBe('SECTION');
    expect(region).toContainElement(screen.getByText('Enter imprime'));
    expect(region).toContainElement(screen.getByRole('button', { name: 'Limpiar' }));
    expect(region).toContainElement(screen.getByLabelText('Protocolo'));
  });

  it('`headingLevel` cambia el nivel del título', () => {
    render(
      <Section title="Datos" headingLevel={3}>
        x
      </Section>,
    );
    expect(screen.getByRole('heading', { level: 3, name: 'Datos' })).toBeInTheDocument();
  });

  it('sin título no hay encabezado ni región', () => {
    const { container } = render(<Section>x</Section>);
    expect(screen.queryByRole('heading')).toBeNull();
    expect(screen.queryByRole('region')).toBeNull();
    expect(container.querySelector('section')).not.toHaveAttribute('aria-labelledby');
    expect(container.querySelector('header')).toBeNull();
  });

  it('con acciones y sin título, las acciones se ven igual', () => {
    render(<Section actions={<button type="button">Exportar</button>}>x</Section>);
    expect(screen.getByRole('button', { name: 'Exportar' })).toBeInTheDocument();
    expect(screen.queryByRole('heading')).toBeNull();
  });

  it.each([
    [undefined, 'p-6'],
    ['md', 'p-6'],
    ['sm', 'p-4'],
    ['none', ''],
  ] as const)('`padding` %s', (padding, expected) => {
    const { container } = render(<Section padding={padding}>x</Section>);
    const section = container.querySelector('section')!;
    expect(section).toHaveAttribute('data-padding', padding ?? 'md');
    for (const name of ['p-6', 'p-4']) expect(section.classList.contains(name)).toBe(name === expected);
  });

  it('sin relleno, el título no queda pegado al borde', () => {
    render(
      <Section title="Tabla" padding="none">
        x
      </Section>,
    );
    expect(screen.getByRole('heading').closest('header')).toHaveClass('px-6', 'pt-5');
  });

  it('suma `className` y pasa el resto de los atributos', () => {
    const { container } = render(
      <Section className="mb-4" data-x="1">
        x
      </Section>,
    );
    expect(container.querySelector('section')).toHaveClass('mb-4');
    expect(container.querySelector('section')).toHaveAttribute('data-x', '1');
  });
});

describe('ErrorState', () => {
  it('muestra el error y deja reintentar', () => {
    const onRetry = vi.fn();
    render(<ErrorState message="No se pudo cargar" onRetry={onRetry} />);
    expect(screen.getByRole('alert')).toHaveTextContent('No se pudo cargar');
    fireEvent.click(screen.getByRole('button', { name: 'Reintentar' }));
    expect(onRetry).toHaveBeenCalledTimes(1);
  });

  it('se anuncia una sola vez: el botón y su spinner quedan fuera del aviso', () => {
    render(<ErrorState message="No se pudo cargar" onRetry={vi.fn()} retrying />);
    expect(screen.getAllByRole('alert')).toHaveLength(1);
    expect(screen.getByRole('alert')).toHaveTextContent(/^No se pudo cargar$/);
  });

  it('mientras reintenta, el botón muestra el spinner y no se puede apretar', () => {
    const onRetry = vi.fn();
    const { rerender } = render(<ErrorState message="x" onRetry={onRetry} />);
    expect(screen.getByRole('button')).toBeEnabled();
    expect(screen.queryByRole('img', { name: 'Reintentando' })).toBeNull();
    rerender(<ErrorState message="x" onRetry={onRetry} retrying />);
    expect(screen.getByRole('button')).toBeDisabled();
    expect(screen.getByRole('button')).toHaveAttribute('aria-busy', 'true');
    expect(screen.getByRole('img', { name: 'Reintentando' })).toBeInTheDocument();
  });

  it('sin `onRetry` no hay botón', () => {
    render(<ErrorState message="x" />);
    expect(screen.queryByRole('button')).toBeNull();
  });

  it('es un aviso con borde, de advertencia; `size="sm"` es más bajo', () => {
    const { container, rerender } = render(<ErrorState message="x" />);
    expect(container.firstChild).toHaveClass('border-deva-warn', 'bg-deva-surface', 'py-3');
    rerender(<ErrorState message="x" size="sm" />);
    expect(container.firstChild).toHaveClass('py-1');
    expect(container.firstChild).not.toHaveClass('py-3');
  });

  it('suma `className` y pasa el resto de los atributos', () => {
    const { container } = render(<ErrorState message="x" className="mb-4" data-x="1" />);
    expect(container.firstChild).toHaveClass('mb-4');
    expect(container.firstChild).toHaveAttribute('data-x', '1');
  });

  it('el `Notice` de DEVA es `Alert outline` con título y acción', () => {
    render(
      <Alert tone="warn" variant="outline" role="alert" title="No se puede imprimir" action={<Button>Ver</Button>}>
        DEBE ORDEN
      </Alert>,
    );
    const notice = screen.getByRole('alert');
    expect(notice).toHaveTextContent('No se puede imprimir');
    expect(notice).toHaveTextContent('DEBE ORDEN');
    expect(screen.getByRole('button', { name: 'Ver' })).toBeInTheDocument();
  });
});
