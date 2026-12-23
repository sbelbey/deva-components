// @vitest-environment node
/** `deva-components/charts`: entrada aparte para que quien no usa gráficos de líneas no instale recharts. */
import { existsSync, readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';

const root = join(__dirname, '..');
const pkg = JSON.parse(readFileSync(join(root, 'package.json'), 'utf8'));

/** Todo lo que importa un punto de entrada, siguiendo los imports relativos. */
function imports(entry: string, seen = new Set<string>(), external = new Set<string>()) {
  if (seen.has(entry)) return external;
  seen.add(entry);
  for (const [, from] of readFileSync(entry, 'utf8').matchAll(/(?:from|import)\s+'([^']+)'/g)) {
    if (!from.startsWith('.')) external.add(from);
    else {
      const base = join(dirname(entry), from);
      const file = [`${base}.ts`, `${base}.tsx`, join(base, 'index.ts')].find(existsSync)!;
      imports(file, seen, external);
    }
  }
  return external;
}

describe('paquete: entrada charts', () => {
  it('ui no llega a recharts y charts sí', () => {
    expect([...imports(join(root, 'src/ui/index.ts'))]).not.toContain('recharts');
    expect([...imports(join(root, 'src/ui/charts/index.ts'))]).toContain('recharts');
  });

  it('exports y typesVersions traen charts, para import y require', () => {
    expect(pkg.exports['./charts']).toEqual({
      import: { types: './dist/charts.d.ts', default: './dist/charts.mjs' },
      require: { types: './dist/charts.d.cts', default: './dist/charts.cjs' },
    });
    expect(pkg.typesVersions['*'].charts).toEqual(['./dist/charts.d.ts']);
  });

  it('recharts es una peerDependency optativa y no viaja con el paquete', () => {
    expect(pkg.peerDependencies.recharts).toBe('^3.10.1');
    expect(pkg.peerDependenciesMeta.recharts).toEqual({ optional: true });
    expect(pkg.devDependencies.recharts).toBe('^3.10.1');
    expect(pkg.dependencies?.recharts).toBeUndefined();
  });

  it('tsup compila la entrada, deja afuera a recharts y parte el código para no duplicar piezas', async () => {
    const { default: config } = await import('../tsup.config');
    const options = config as { entry: Record<string, string>; external: (string | RegExp)[]; splitting?: boolean };
    expect(options.entry.charts).toBe('src/ui/charts/index.ts');
    expect(options.external).toContain('recharts');
    expect(options.splitting).toBe(true);
  });
});
