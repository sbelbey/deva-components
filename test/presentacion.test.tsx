/**
 * Contrato de las piezas de presentación de la familia DEVA: Chip, Card y Skeleton de MUI (DEVA), Badge, Card y
 * Skeleton de shadcn/Radix (Nexus) y los bloques a mano del portal (Pedidos/Lab). Escrito contra lo que esos
 * garantizan: roles, nombres accesibles, teclado y clases de tokens.
 */
import '@testing-library/jest-dom/vitest';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import {
  Badge,
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  EmptyState,
  Skeleton,
  SkeletonGroup,
  SkeletonText,
} from '../src/ui';

afterEach(cleanup);

describe('Badge', () => {
  it('muestra el texto, neutral, suave y mediano por defecto', () => {
    render(<Badge>Pendiente</Badge>);
    const badge = screen.getByText('Pendiente');
    expect(badge).toHaveAttribute('data-tone', 'neutral');
    expect(badge).toHaveAttribute('data-variant', 'soft');
    expect(badge).toHaveAttribute('data-size', 'md');
  });

  it.each([
    ['neutral', 'text-deva-ink-soft'],
    ['info', 'text-deva-chip-ink'],
    ['success', 'text-deva-ok'],
    ['warn', 'text-deva-warn'],
    ['danger', 'text-deva-danger'],
  ] as const)('el tono %s usa su token de tinta', (tone, ink) => {
    render(<Badge tone={tone}>x</Badge>);
    expect(screen.getByText('x')).toHaveClass(ink);
    expect(screen.getByText('x')).toHaveAttribute('data-tone', tone);
  });

  it('suave usa fondo del tono; sólido usa el color pleno; contorno usa borde', () => {
    const { rerender } = render(
      <Badge tone="success" variant="soft">
        x
      </Badge>,
    );
    expect(screen.getByText('x')).toHaveClass('bg-deva-ok-bg');
    rerender(
      <Badge tone="success" variant="solid">
        x
      </Badge>,
    );
    expect(screen.getByText('x')).toHaveClass('bg-deva-ok');
    expect(screen.getByText('x')).toHaveClass('text-deva-surface');
    rerender(
      <Badge tone="success" variant="outline">
        x
      </Badge>,
    );
    expect(screen.getByText('x')).toHaveClass('border-deva-ok');
    expect(screen.getByText('x')).toHaveClass('bg-transparent');
  });

  it('el tamaño sm es más chico que md', () => {
    const { rerender } = render(<Badge size="sm">x</Badge>);
    expect(screen.getByText('x')).toHaveClass('text-xs');
    expect(screen.getByText('x')).toHaveAttribute('data-size', 'sm');
    rerender(<Badge size="md">x</Badge>);
    expect(screen.getByText('x')).toHaveClass('text-sm');
  });

  it('sin onRemove no hay botón', () => {
    render(<Badge>x</Badge>);
    expect(screen.queryByRole('button')).toBeNull();
  });

  it('con onRemove hay un botón con nombre accesible y avisa al hacer clic', () => {
    const onRemove = vi.fn();
    render(
      <Badge onRemove={onRemove} removeLabel="Quitar Hemograma">
        Hemograma
      </Badge>,
    );
    const button = screen.getByRole('button', { name: 'Quitar Hemograma' });
    expect(button.tagName).toBe('BUTTON');
    expect(button).toHaveAttribute('type', 'button');
    fireEvent.click(button);
    expect(onRemove).toHaveBeenCalledTimes(1);
  });

  it('el nombre del botón quitar por defecto es «Quitar»', () => {
    render(<Badge onRemove={vi.fn()}>x</Badge>);
    expect(screen.getByRole('button', { name: 'Quitar' })).toBeInTheDocument();
  });

  it('Backspace y Delete sobre el botón quitar no quitan nada', () => {
    const onRemove = vi.fn();
    render(<Badge onRemove={onRemove}>x</Badge>);
    const button = screen.getByRole('button');
    fireEvent.keyDown(button, { key: 'Backspace' });
    fireEvent.keyDown(button, { key: 'Delete' });
    expect(onRemove).not.toHaveBeenCalled();
  });

  it('el botón quitar no deja pasar el clic al contenedor', () => {
    const onParent = vi.fn();
    render(
      <div onClick={onParent}>
        <Badge onRemove={vi.fn()}>x</Badge>
      </div>,
    );
    fireEvent.click(screen.getByRole('button'));
    expect(onParent).not.toHaveBeenCalled();
  });

  it('el ícono y el punto son decorativos', () => {
    const { container } = render(
      <Badge icon={<svg data-testid="ico" />} dot>
        x
      </Badge>,
    );
    expect(screen.getByTestId('ico').parentElement).toHaveAttribute('aria-hidden', 'true');
    const dot = container.querySelector('[data-badge-dot]');
    expect(dot).toHaveAttribute('aria-hidden', 'true');
    expect(dot).toHaveClass('rounded-full');
  });

  it('sin dot ni ícono no hay adornos', () => {
    const { container } = render(<Badge>x</Badge>);
    expect(container.querySelector('[data-badge-dot]')).toBeNull();
    expect(container.querySelector('[aria-hidden]')).toBeNull();
  });

  it('className se suma al final', () => {
    render(<Badge className="ml-2">x</Badge>);
    expect(screen.getByText('x')).toHaveClass('ml-2');
  });
});

describe('Card', () => {
  it('es un div estático, sin rol ni foco, con los tokens de superficie', () => {
    render(<Card data-testid="c">Contenido</Card>);
    const card = screen.getByTestId('c');
    expect(card.tagName).toBe('DIV');
    expect(card).not.toHaveAttribute('role');
    expect(card).not.toHaveAttribute('tabindex');
    expect(card).toHaveClass('bg-deva-surface', 'border-deva-line', 'rounded-deva', 'text-deva-ink', 'shadow-deva-sm');
  });

  it('as cambia la etiqueta', () => {
    render(
      <Card as="section" data-testid="c">
        x
      </Card>,
    );
    expect(screen.getByTestId('c').tagName).toBe('SECTION');
  });

  it.each([
    ['none', 'p-0'],
    ['sm', 'p-3'],
    ['md', 'p-5'],
  ] as const)('padding %s', (padding, cls) => {
    render(
      <Card padding={padding} data-testid="c">
        x
      </Card>,
    );
    expect(screen.getByTestId('c')).toHaveClass(cls);
  });

  it('el padding por defecto es md', () => {
    render(<Card data-testid="c">x</Card>);
    expect(screen.getByTestId('c')).toHaveClass('p-5');
  });

  it('con onClick es un botón con foco, Enter y Espacio', () => {
    const onClick = vi.fn();
    render(
      <Card onClick={onClick} aria-label="Orden 123">
        x
      </Card>,
    );
    const card = screen.getByRole('button', { name: 'Orden 123' });
    expect(card).toHaveAttribute('tabindex', '0');
    expect(card).toHaveClass('cursor-pointer', 'focus-visible:outline-2', 'focus-visible:outline-deva-action');
    fireEvent.click(card);
    expect(onClick).toHaveBeenCalledTimes(1);
    fireEvent.keyDown(card, { key: 'Enter' });
    expect(onClick).toHaveBeenCalledTimes(2);
    fireEvent.keyDown(card, { key: ' ' });
    expect(onClick).toHaveBeenCalledTimes(3);
    fireEvent.keyDown(card, { key: 'a' });
    expect(onClick).toHaveBeenCalledTimes(3);
  });

  it('Enter en un botón de adentro no dispara el clic de la tarjeta', () => {
    const onClick = vi.fn();
    render(
      <Card onClick={onClick}>
        <button type="button">Adentro</button>
      </Card>,
    );
    fireEvent.keyDown(screen.getByText('Adentro'), { key: 'Enter' });
    expect(onClick).not.toHaveBeenCalled();
  });

  it('interactive sin onClick sigue siendo un botón; interactive={false} con onClick no lo es', () => {
    const { rerender } = render(<Card interactive>x</Card>);
    expect(screen.getByRole('button')).toBeInTheDocument();
    rerender(
      <Card interactive={false} onClick={vi.fn()}>
        x
      </Card>,
    );
    expect(screen.queryByRole('button')).toBeNull();
  });

  it('una tarjeta interactiva se ve distinta al pasar el mouse', () => {
    render(
      <Card onClick={vi.fn()} aria-label="a">
        x
      </Card>,
    );
    expect(screen.getByRole('button')).toHaveClass('hover:shadow-deva-md');
  });

  it('CardHeader: título como encabezado, descripción y acción', () => {
    render(
      <CardHeader title="Resultados" description="Últimos 7 días" action={<button type="button">Ver todo</button>} />,
    );
    expect(screen.getByRole('heading', { level: 3, name: 'Resultados' })).toBeInTheDocument();
    expect(screen.getByText('Últimos 7 días')).toHaveClass('text-deva-ink-soft');
    expect(screen.getByRole('button', { name: 'Ver todo' })).toBeInTheDocument();
  });

  it('CardHeader: headingLevel configurable; sin descripción ni acción no las dibuja', () => {
    const { container } = render(<CardHeader title="T" headingLevel={2} />);
    expect(screen.getByRole('heading', { level: 2 })).toBeInTheDocument();
    expect(container.querySelector('p')).toBeNull();
    expect(screen.queryByRole('button')).toBeNull();
    expect(container.querySelector('.shrink-0')).toBeNull();
  });

  it('CardContent y CardFooter muestran su contenido; el pie separa con borde', () => {
    render(
      <Card padding="none">
        <CardContent data-testid="content">cuerpo</CardContent>
        <CardFooter data-testid="footer">pie</CardFooter>
      </Card>,
    );
    expect(screen.getByTestId('content')).toHaveTextContent('cuerpo');
    expect(screen.getByTestId('footer')).toHaveTextContent('pie');
    expect(screen.getByTestId('footer')).toHaveClass('border-t', 'border-deva-line');
  });
});

describe('EmptyState', () => {
  it('muestra título (encabezado nivel 3) y descripción', () => {
    render(<EmptyState title="Sin pacientes" description="Cargá el primero para empezar." />);
    expect(screen.getByRole('heading', { level: 3, name: 'Sin pacientes' })).toBeInTheDocument();
    expect(screen.getByText('Cargá el primero para empezar.')).toHaveClass('text-deva-ink-soft');
  });

  it('headingLevel cambia el nivel', () => {
    render(<EmptyState title="Vacío" headingLevel={2} />);
    expect(screen.getByRole('heading', { level: 2, name: 'Vacío' })).toBeInTheDocument();
  });

  it('es contenido estático: no es un status ni un alert', () => {
    render(<EmptyState title="Vacío" />);
    expect(screen.queryByRole('status')).toBeNull();
    expect(screen.queryByRole('alert')).toBeNull();
  });

  it('la acción se muestra y funciona', () => {
    const onClick = vi.fn();
    render(
      <EmptyState
        title="Vacío"
        action={
          <button type="button" onClick={onClick}>
            Nuevo paciente
          </button>
        }
      />,
    );
    fireEvent.click(screen.getByRole('button', { name: 'Nuevo paciente' }));
    expect(onClick).toHaveBeenCalled();
  });

  it('el ícono es decorativo', () => {
    render(<EmptyState title="Vacío" icon={<svg data-testid="ico" />} />);
    expect(screen.getByTestId('ico').parentElement).toHaveAttribute('aria-hidden', 'true');
  });

  it('sin descripción, ícono ni acción no dibuja nada de eso', () => {
    const { container } = render(<EmptyState title="Vacío" />);
    expect(container.querySelector('p')).toBeNull();
    expect(container.querySelector('[aria-hidden]')).toBeNull();
    expect(screen.queryByRole('button')).toBeNull();
    expect(container.querySelector('.mt-2')).toBeNull();
  });

  it('el tamaño sm es más compacto que md', () => {
    const { rerender } = render(<EmptyState title="Vacío" size="sm" data-testid="e" />);
    expect(screen.getByTestId('e')).toHaveClass('py-6');
    expect(screen.getByTestId('e')).toHaveAttribute('data-size', 'sm');
    rerender(<EmptyState title="Vacío" size="md" data-testid="e" />);
    expect(screen.getByTestId('e')).toHaveClass('py-12');
  });

  it('el tamaño por defecto es md y el texto va centrado', () => {
    render(<EmptyState title="Vacío" data-testid="e" />);
    expect(screen.getByTestId('e')).toHaveAttribute('data-size', 'md');
    expect(screen.getByTestId('e')).toHaveClass('text-center', 'text-deva-ink');
  });
});

describe('Skeleton', () => {
  it('es decorativo para lectores de pantalla y pulsa respetando movimiento reducido', () => {
    render(<Skeleton data-testid="s" />);
    const s = screen.getByTestId('s');
    expect(s).toHaveAttribute('aria-hidden', 'true');
    expect(s).toHaveClass('animate-pulse', 'motion-reduce:animate-none', 'bg-deva-line');
  });

  it('por defecto es de texto: una línea baja y redondeada', () => {
    render(<Skeleton data-testid="s" />);
    expect(screen.getByTestId('s')).toHaveAttribute('data-variant', 'text');
    expect(screen.getByTestId('s')).toHaveClass('h-4', 'rounded-deva');
  });

  it('rect es un bloque redondeado y circle es redondo', () => {
    const { rerender } = render(<Skeleton variant="rect" data-testid="s" />);
    expect(screen.getByTestId('s')).toHaveClass('rounded-deva');
    expect(screen.getByTestId('s')).not.toHaveClass('h-4');
    rerender(<Skeleton variant="circle" data-testid="s" />);
    expect(screen.getByTestId('s')).toHaveClass('rounded-full');
  });

  it('width y height numéricos son píxeles; los textos se respetan', () => {
    const { rerender } = render(<Skeleton width={120} height={40} data-testid="s" />);
    expect(screen.getByTestId('s')).toHaveStyle({ width: '120px', height: '40px' });
    rerender(<Skeleton width="50%" height="2rem" data-testid="s" />);
    expect(screen.getByTestId('s')).toHaveStyle({ width: '50%', height: '2rem' });
  });

  it('SkeletonText dibuja las líneas pedidas (3 por defecto) con la última más corta', () => {
    const { container, rerender } = render(<SkeletonText />);
    let lines = container.querySelectorAll('[data-variant="text"]');
    expect(lines).toHaveLength(3);
    expect(lines[0]).not.toHaveClass('w-3/5');
    expect(lines[1]).not.toHaveClass('w-3/5');
    expect(lines[2]).toHaveClass('w-3/5');
    rerender(<SkeletonText lines={5} />);
    lines = container.querySelectorAll('[data-variant="text"]');
    expect(lines).toHaveLength(5);
    expect(lines[4]).toHaveClass('w-3/5');
    expect(lines[3]).not.toHaveClass('w-3/5');
  });

  it('SkeletonText con una sola línea la deja completa', () => {
    const { container } = render(<SkeletonText lines={1} />);
    const lines = container.querySelectorAll('[data-variant="text"]');
    expect(lines).toHaveLength(1);
    expect(lines[0]).not.toHaveClass('w-3/5');
  });

  it('SkeletonGroup anuncia la carga como status con texto sólo para lectores', () => {
    render(
      <SkeletonGroup>
        <Skeleton />
      </SkeletonGroup>,
    );
    const group = screen.getByRole('status');
    expect(group).toHaveAttribute('aria-busy', 'true');
    expect(group).toHaveTextContent('Cargando…');
    expect(screen.getByText('Cargando…')).toHaveClass('sr-only');
    expect(group.querySelector('[data-variant="text"]')).not.toBeNull();
  });

  it('SkeletonGroup acepta otro label', () => {
    render(
      <SkeletonGroup label="Cargando pacientes…">
        <Skeleton />
      </SkeletonGroup>,
    );
    expect(screen.getByRole('status')).toHaveTextContent('Cargando pacientes…');
    expect(screen.getByText('Cargando pacientes…')).toHaveClass('sr-only');
  });

  it('sin SkeletonGroup un Skeleton suelto no anuncia nada', () => {
    render(<Skeleton />);
    expect(screen.queryByRole('status')).toBeNull();
  });
});
