/**
 * Detecta clases de Tailwind que se pisan en un mismo elemento. Compila las clases con los tokens de deva-design (el
 * mismo orden de hoja que en las apps) y compara lo que declara cada una en el mismo contexto.
 */
import { readFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import { dirname, join, resolve } from 'node:path';
import postcss, { type ChildNode, type Container } from 'postcss';
import { compile } from 'tailwindcss';

export interface ConflictFinder {
  inClasses(classes: string[]): string[];
  inDocument(root: ParentNode): string[];
}

/** Una combinación de clases que un elemento tuvo en algún momento. */
export interface ClassUse {
  element: Element;
  classes: string;
}

/** Lo que fija una clase en un contexto, y dónde sale en la hoja. */
interface Declarations {
  position: number;
  values: Map<string, string>;
}
type Sheet = Map<string, Map<string, Declarations>>;

const CLASS_TOKEN = /\.((?:\\[0-9a-fA-F]{1,6} ?|\\.|[\w-])+)/g;

const unescapeCss = (text: string) =>
  text.replace(/\\(?:([0-9a-fA-F]{1,6}) ?|(.))/g, (_, hex: string | undefined, char: string) =>
    hex ? String.fromCodePoint(parseInt(hex, 16)) : char,
  );

/**
 * La clase dueña de un selector y el selector con `&` en su lugar. Con varias clases conocidas (`.peer .\[\.peer…`),
 * la de la variante es siempre la más larga: contiene el nombre de la que mira.
 */
function ownerOf(selector: string, known: ReadonlySet<string>) {
  let owner: { name: string; context: string } | undefined;
  for (const match of selector.matchAll(CLASS_TOKEN)) {
    const name = unescapeCss(match[1]);
    if (!known.has(name) || (owner && owner.name.length >= name.length)) continue;
    const context = `${selector.slice(0, match.index)}&${selector.slice(match.index + match[0].length)}`;
    owner = { name, context };
  }
  return owner;
}

function readSheet(css: string, known: ReadonlySet<string>): Sheet {
  const sheet: Sheet = new Map();
  let position = 0;
  const visit = (container: Container<ChildNode>, context: string[], owner: string | undefined, inside: boolean) => {
    for (const child of container.nodes ?? []) {
      if (child.type === 'atrule') {
        if (child.name === 'layer') visit(child, context, owner, inside || child.params === 'utilities');
        else visit(child, [...context, `@${child.name} ${child.params}`], owner, inside);
      } else if (child.type === 'rule') {
        // Tailwind entrega los selectores anidados ya aplanados: una regla nunca está adentro de otra.
        if (!inside) continue;
        for (const selector of child.selectors) {
          const found = ownerOf(selector, known);
          if (found) visit(child, [...context, found.context], found.name, inside);
        }
      } else if (child.type === 'decl' && owner) {
        const contexts = sheet.get(owner) ?? new Map<string, Declarations>();
        sheet.set(owner, contexts);
        const key = context.join(' | ');
        const entry = contexts.get(key) ?? { position: 0, values: new Map<string, string>() };
        contexts.set(key, entry);
        entry.position = position++;
        entry.values.set(child.prop, child.important ? `${child.value} !important` : child.value);
      }
    }
  };
  visit(postcss.parse(css), [], undefined, false);
  return sheet;
}

const realProps = (entry: Declarations) => [...entry.values.keys()].filter((prop) => !prop.startsWith('--tw-'));

/** La especialización prevista: la que sale después toca sólo algunas de las propiedades de la anterior. */
function specializes(later: Declarations, earlier: Declarations) {
  const narrow = realProps(later);
  const wide = new Set(realProps(earlier));
  return narrow.length > 0 && narrow.length < wide.size && narrow.every((prop) => wide.has(prop));
}

function clash(sheet: Sheet, first: string, second: string): string | undefined {
  for (const [context, a] of sheet.get(first) ?? []) {
    const b = sheet.get(second)?.get(context);
    if (!b) continue;
    const different = [...a.values.keys()].filter(
      (prop) => b.values.has(prop) && b.values.get(prop) !== a.values.get(prop),
    );
    if (different.length === 0) continue;
    const firstWins = a.position > b.position;
    if (firstWins ? specializes(a, b) : specializes(b, a)) continue;
    const property = different.find((prop) => !prop.startsWith('--tw-')) ?? different[0];
    const [winner, loser] = firstWins ? [first, second] : [second, first];
    return `${winner} le gana a ${loser} (${property})`;
  }
  return undefined;
}

const split = (classes: string) => classes.split(/\s+/).filter(Boolean);

function describe(element: Element) {
  const tag = element.tagName.toLowerCase();
  const role = element.getAttribute('role');
  const name = (element.getAttribute('aria-label') || element.textContent || '').replace(/\s+/g, ' ').trim();
  const short = name.length > 40 ? `${name.slice(0, 36).trimEnd()}…` : name;
  return `<${tag}${role ? ` role="${role}"` : ''}>${short ? ` «${short}»` : ''}`;
}

const elementsOf = (root: ParentNode | Node): Element[] => {
  const inside = 'querySelectorAll' in root ? Array.from(root.querySelectorAll('*')) : [];
  return root instanceof Element ? [root, ...inside] : inside;
};

const usesOf = (elements: Element[]): ClassUse[] =>
  elements.map((element) => ({ element, classes: element.getAttribute('class') ?? '' }));

/** `extraCss` sólo lo usan las pruebas del propio control. */
export async function createConflictFinder(extraCss = '') {
  const require = createRequire(join(process.cwd(), 'package.json'));
  const compiler = await compile(`@import 'tailwindcss'; @import 'deva-design/tailwind.css'; ${extraCss}`, {
    base: process.cwd(),
    loadStylesheet: async (id, base) => {
      const path = id.startsWith('.')
        ? resolve(base, id)
        : require.resolve(id === 'tailwindcss' ? 'tailwindcss/index.css' : id);
      return { path, base: dirname(path), content: readFileSync(path, 'utf8') };
    },
  });

  const known = new Set<string>();
  const memo = new Map<string, string[]>();
  let sheet: Sheet = new Map();

  /** Suma clases a la hoja. Conviene pedirlas todas juntas: cada tanda nueva se vuelve a leer entera. */
  const learn = (classes: string[]) => {
    const fresh = [...new Set(classes)].filter((name) => !known.has(name));
    if (fresh.length === 0) return;
    fresh.forEach((name) => known.add(name));
    sheet = readSheet(compiler.build(fresh), known);
  };

  const inClasses = (classes: string[]): string[] => {
    const unique = [...new Set(classes)].sort();
    const key = unique.join(' ');
    const seen = memo.get(key);
    if (seen) return seen;
    learn(unique);
    const messages: string[] = [];
    unique.forEach((first, index) => {
      for (const second of unique.slice(index + 1)) {
        const message = clash(sheet, first, second);
        if (message) messages.push(message);
      }
    });
    memo.set(key, messages);
    return messages;
  };

  // La misma cadena de clases se repite en miles de elementos: se resuelve una vez.
  const byText = new Map<string, string[]>();
  const inUses = (uses: ClassUse[]) => {
    const fresh = [...new Set(uses.map((use) => use.classes))].filter((text) => !byText.has(text));
    learn(fresh.flatMap(split));
    fresh.forEach((text) => byText.set(text, inClasses(split(text))));
    const messages = uses.flatMap(({ element, classes }) =>
      byText.get(classes)!.map((message) => `${describe(element)}: ${message}`),
    );
    return [...new Set(messages)];
  };

  return {
    inClasses,
    inDocument: (root: ParentNode) => inUses(usesOf(elementsOf(root))),
    inUses,
  };
}

/**
 * Anota todas las combinaciones que van apareciendo debajo de `root`, también las que duran un momento o se sacan
 * antes de que termine la prueba (muchas pruebas limpian la pantalla en su propio `afterEach`, que corre antes).
 */
export function watchClasses(root: Node) {
  let seen: ClassUse[] = [];
  const read = (records: MutationRecord[]) => {
    for (const record of records) {
      if (record.type === 'attributes') {
        const element = record.target as Element;
        seen.push({ element, classes: record.oldValue ?? '' }, ...usesOf([element]));
      } else {
        const nodes = [...Array.from(record.addedNodes), ...Array.from(record.removedNodes)];
        for (const added of nodes) if (added instanceof Element) seen.push(...usesOf(elementsOf(added)));
      }
    }
  };
  const observer = new MutationObserver(read);
  observer.observe(root, {
    subtree: true,
    childList: true,
    attributes: true,
    attributeFilter: ['class'],
    attributeOldValue: true,
  });
  return {
    take(): ClassUse[] {
      read(observer.takeRecords());
      const taken = seen;
      seen = [];
      return taken;
    },
    stop: () => observer.disconnect(),
  };
}

let shared: ReturnType<typeof createConflictFinder> | undefined;

/** Lo que corre al terminar cada prueba: falla si algún elemento tiene (o tuvo) clases que se pisan. */
export async function assertNoClassConflicts(root: ParentNode, history: ClassUse[] = []) {
  const uses = [...usesOf(elementsOf(root)), ...history].filter((use) => split(use.classes).length > 1);
  if (uses.length === 0) return;
  shared ??= createConflictFinder();
  const messages = (await shared).inUses(uses);
  if (messages.length > 0) throw new Error(`Clases que se pisan:\n- ${messages.join('\n- ')}`);
}
