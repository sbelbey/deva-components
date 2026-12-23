/**
 * El control de clases que se pisan: dos clases de Tailwind que fijan la misma propiedad en el mismo elemento y en el
 * mismo contexto. Gana la que Tailwind escribe última en la hoja, no la última del texto.
 */
import { beforeAll, describe, expect, it } from 'vitest';
import {
  assertNoClassConflicts,
  createConflictFinder,
  watchClasses,
  type ConflictFinder,
} from './support/classConflicts';

let finder: ConflictFinder;
beforeAll(async () => {
  finder = await createConflictFinder();
});

const found = (classes: string) => finder.inClasses(classes.split(' '));

/** Nodo suelto, fuera del documento, para que el control de cada prueba no lo vea. */
const node = (html: string) => {
  const root = document.createElement('div');
  root.innerHTML = html;
  return root;
};

describe('choques', () => {
  it.each([
    ['border-transparent border-deva-line', 'border-transparent le gana a border-deva-line (border-color)'],
    ['w-full w-3/5', 'w-full le gana a w-3/5 (width)'],
    ['flex hidden', 'hidden le gana a flex (display)'],
    ['translate-y-0 -translate-y-1/2', 'translate-y-0 le gana a -translate-y-1/2 (--tw-translate-y)'],
    ['shadow-deva-sm shadow-deva-md', 'shadow-deva-sm le gana a shadow-deva-md (--tw-shadow)'],
  ])('%s', (classes, message) => {
    expect(found(classes)).toEqual([message]);
  });

  it('no depende del orden en que están escritas', () => {
    expect(found('border-deva-line border-transparent')).toEqual([
      'border-transparent le gana a border-deva-line (border-color)',
    ]);
  });

  it('dentro del mismo estado también se pisan', () => {
    expect(found('hover:bg-deva-surface hover:bg-deva-surface-2')).toHaveLength(1);
    expect(found('md:flex md:hidden')).toHaveLength(1);
    expect(found('[&>svg]:size-4 [&>svg]:size-5')).toHaveLength(1);
  });

  it('la específica que sale después de la amplia es válida', () => {
    // size-4 fija ancho y alto; w-full sólo el ancho y sale después.
    expect(found('size-4 w-full')).toEqual([]);
    expect(found('border-dashed border-solid')).toHaveLength(1);
  });

  // Tailwind casi nunca ordena así, por eso se prueba con utilidades inventadas y agregadas a la hoja.
  it.each([
    ['la específica sale antes que la amplia: la tapan', '.angosta{color:red}.amplia{color:blue;top:0}', 1],
    ['la específica sale después', '.amplia{color:blue;top:0}.angosta{color:red}', 0],
    ['mismas propiedades: no hay específica', '.amplia{color:blue}.angosta{color:red}', 1],
    [
      'las --tw- no cuentan para saber cuál es la específica',
      '.amplia{color:blue;top:0}.angosta{color:red;--tw-x:1}',
      0,
    ],
    ['una que sólo fija variables no es la específica de nadie', '.amplia{--tw-x:1;top:0}.angosta{--tw-x:2}', 1],
    ['mismo valor', '.amplia{color:red}.angosta{color:red}', 0],
    ['anidadas, en el mismo contexto', '.amplia{&:hover{color:blue}}.angosta{&:hover{color:red}}', 1],
    ['anidadas, en distinto contexto', '.amplia{&:hover{color:blue}}.angosta{&:focus{color:red}}', 0],
    ['dentro de distintas condiciones', '.amplia{@media print{color:blue}}.angosta{color:red}', 0],
    ['lo importante es otro valor', '.amplia{color:red}.angosta{color:red !important}', 1],
  ])('%s', async (_, css, count) => {
    const custom = await createConflictFinder(`@layer utilities { ${css} }`);
    expect(custom.inClasses(['amplia', 'angosta'])).toHaveLength(count);
  });

  it.each([
    ['fuera de la capa de utilidades no son utilidades', '.amplia{color:blue}.angosta{color:red}', 0],
    [
      'debajo del mismo contenedor, la regla es de la clase pedida',
      '@layer utilities { .contenedor-largo .amplia{color:blue} .contenedor-largo .angosta{color:red} }',
      1,
    ],
    [
      'ninguna es la específica si cada una tiene algo propio',
      '@layer utilities { .amplia{color:blue;top:0;left:0} .angosta{color:red;right:0} }',
      1,
    ],
    [
      'un contexto que la otra no tiene no corta la comparación',
      '@layer utilities { .amplia{@media print{top:0} color:blue} .angosta{color:red} }',
      1,
    ],
  ])('%s', async (_, css, count) => {
    const custom = await createConflictFinder(css);
    expect(custom.inClasses(['amplia', 'angosta'])).toHaveLength(count);
  });

  it('entiende los nombres que la hoja escribe con código, como los que empiezan con número', () => {
    expect(found('2xl:flex 2xl:hidden')).toHaveLength(1);
  });

  it('da lo mismo en cualquier orden, también con varios choques', () => {
    expect(found('w-full flex w-3/5 hidden')).toEqual(found('hidden w-3/5 flex w-full'));
  });

  it('nombra primero la propiedad de verdad, no la variable', async () => {
    const custom = await createConflictFinder('@layer utilities { .a{--tw-x:1;top:0} .b{--tw-x:2;top:1px} }');
    expect(custom.inClasses(['a', 'b'])).toEqual(['b le gana a a (top)']);
  });

  it('con un selector que nombra a otra clase, la regla es de la propia', () => {
    expect(found('peer [.peer_&]:flex [.peer_&]:hidden')).toHaveLength(1);
    expect(found('group group-hover:visible group-hover:invisible')).toHaveLength(1);
  });

  it('recuerda lo ya visto sin mezclarlo con lo nuevo', () => {
    expect(found('flex hidden')).toHaveLength(1);
    expect(found('grid block')).toHaveLength(1);
    expect(found('flex hidden')).toEqual(['hidden le gana a flex (display)']);
  });

  it('encuentra todos los pares de una lista larga y no repite las clases', () => {
    expect(found('flex hidden flex w-full w-3/5')).toHaveLength(2);
  });
});

describe('lo que no es un choque', () => {
  it.each([
    'text-sm leading-6',
    'transition-colors duration-150',
    'border border-dashed',
    'px-3 pl-10',
    'bg-deva-surface hover:bg-deva-surface-2',
    'hidden md:flex',
    'md:flex lg:hidden',
    '-translate-y-1/2 -translate-x-1/2',
    'peer group mi-clase flex',
    'w-full w-full',
    'bg-linear-to-b from-transparent from-50% to-deva-surface to-50%',
    'mt-2 space-y-2',
    'outline-none focus-visible:outline-2',
    'bg-deva-surface starting:opacity-0 motion-reduce:transition-none',
  ])('%s', (classes) => {
    expect(found(classes)).toEqual([]);
  });
});

describe('en el documento', () => {
  it('dice qué elemento es, por su rol, su nombre o su texto', () => {
    const root = node(
      '<span class="flex hidden">Hemograma</span>' +
        '<li role="option" class="w-full w-3/5">Glucemia</li>' +
        '<button aria-label="Cerrar" class="flex hidden"></button>' +
        '<p class="flex hidden">Un texto larguísimo que no tiene por qué entrar entero en el mensaje</p>' +
        '<i class="flex hidden"></i>',
    );
    expect(finder.inDocument(root)).toEqual([
      '<span> «Hemograma»: hidden le gana a flex (display)',
      '<li role="option"> «Glucemia»: w-full le gana a w-3/5 (width)',
      '<button> «Cerrar»: hidden le gana a flex (display)',
      '<p> «Un texto larguísimo que no tiene por…»: hidden le gana a flex (display)',
      '<i>: hidden le gana a flex (display)',
    ]);
  });

  it('dos elementos iguales dan un solo mensaje, y el texto va en un renglón', () => {
    const span = '<span class="flex hidden">Dos\n   palabras</span>';
    expect(finder.inDocument(node(span + span))).toEqual(['<span> «Dos palabras»: hidden le gana a flex (display)']);
  });

  it('mira la raíz, además de lo que tiene adentro, y los dibujos SVG', () => {
    const root = node('<svg class="size-4 size-5"></svg>');
    root.className = 'flex hidden';
    expect(finder.inDocument(root)).toHaveLength(2);
  });

  it('lee el documento entero', () => {
    const other = document.implementation.createHTMLDocument();
    other.body.append(node('<span class="flex hidden">x</span>'));
    expect(finder.inDocument(other)).toHaveLength(1);
  });
});

describe('lo que hace fallar una prueba', () => {
  it('falla con el detalle cuando hay un choque', async () => {
    await expect(assertNoClassConflicts(node('<span class="flex hidden">Hemograma</span>'))).rejects.toThrow(
      '<span> «Hemograma»: hidden le gana a flex (display)',
    );
  });

  it('no falla cuando no hay choques ni cuando no hay clases', async () => {
    await expect(assertNoClassConflicts(node('<span class="flex">x</span><b></b>'))).resolves.toBeUndefined();
    await expect(assertNoClassConflicts(node('<b></b>'))).resolves.toBeUndefined();
  });

  it('también ve lo que ya no está: se agregó y se sacó antes de terminar', async () => {
    const root = node('');
    const watcher = watchClasses(root);
    const child = node('<span class="flex hidden">Se fue</span>');
    root.append(child);
    child.remove();
    await expect(assertNoClassConflicts(root, watcher.take())).rejects.toThrow('«Se fue»');
    watcher.stop();
  });

  it('también ve lo que se sacó de un bloque recién agregado', async () => {
    const root = node('');
    const watcher = watchClasses(root);
    const block = node('<span class="flex hidden">Sacado</span>');
    root.append(block);
    block.firstElementChild?.remove();
    await expect(assertNoClassConflicts(root, watcher.take())).rejects.toThrow('«Sacado»');
    watcher.stop();
  });

  it('también ve una combinación que duró un momento', async () => {
    const root = node('<span class="flex">Cambia</span>');
    const watcher = watchClasses(root);
    const span = root.firstElementChild as HTMLElement;
    span.className = 'flex hidden';
    span.className = 'flex';
    await expect(assertNoClassConflicts(root, watcher.take())).rejects.toThrow('«Cambia»');
    watcher.stop();
  });

  it('no pierde lo que el observador ya había entregado', async () => {
    const root = node('');
    const watcher = watchClasses(root);
    root.append(node('<span class="flex hidden">Entregado</span>'));
    await Promise.resolve();
    expect(watcher.take().map((use) => use.classes)).toContain('flex hidden');
    watcher.stop();
  });

  it('ve las clases que cambian en un elemento que ya estaba', () => {
    const root = node('<span>Nuevo</span>');
    const watcher = watchClasses(root);
    (root.firstElementChild as HTMLElement).className = 'flex hidden';
    expect(watcher.take().map((use) => use.classes)).toContain('flex hidden');
    watcher.stop();
  });

  it('frenado ya no mira', () => {
    const root = node('');
    const watcher = watchClasses(root);
    watcher.stop();
    root.append(node('<span class="flex">x</span>'));
    expect(watcher.take()).toEqual([]);
  });

  it('después de entregar lo visto arranca de cero', () => {
    const root = node('');
    const watcher = watchClasses(root);
    root.append(node('<span class="flex">x</span>'));
    expect(watcher.take().length).toBeGreaterThan(0);
    expect(watcher.take()).toEqual([]);
    watcher.stop();
  });
});
