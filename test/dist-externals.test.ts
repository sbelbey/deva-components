// El build no puede llevar React ni ReactDOM adentro: los pone la app (peer).
// Un react-dom empaquetado hace `require("react")`, que en ESM bajo webpack
// revienta con «Dynamic require of "react" is not supported» (DEVA-663).
// Correr después de `npm run build`. Con `DEVA_DIST` se revisa otra carpeta.
import { existsSync, readFileSync } from 'node:fs';
import { join, resolve } from 'node:path';

const folder = process.env.DEVA_DIST ? resolve(process.env.DEVA_DIST) : join(__dirname, '..', 'dist');
const dist = (file: string) => join(folder, file);

/** El archivo y los pedazos que importa: con división de código, lo suyo está repartido. */
function code(file: string, seen = new Set<string>()): string {
  if (seen.has(file)) return '';
  seen.add(file);
  const own = readFileSync(dist(file), 'utf8');
  const chunks = [...own.matchAll(/(?:from\s*|import\s*|require\()["']\.\/([^"']+)["']/g)].map((match) => match[1]);
  return [own, ...chunks.map((chunk) => code(chunk, seen))].join('\n');
}

const files = ['ui.mjs', 'ui.cjs', 'index.mjs', 'index.cjs', 'charts.mjs', 'charts.cjs'].filter((file) =>
  // Un `dist` publicado antes de los gráficos no trae `charts`.
  file.startsWith('charts') ? existsSync(dist(file)) : true,
);

describe.skipIf(!existsSync(dist('ui.mjs')))('build: React y ReactDOM quedan afuera', () => {
  it.each(files)('%s no incluye react-dom', (file) => {
    expect(code(file)).not.toContain('react-dom.development');
    expect(code(file)).not.toContain('react-dom.production');
  });

  it('ui.mjs importa react-dom como dependencia externa', () => {
    expect(code('ui.mjs')).toMatch(/from ["']react-dom["']/);
  });

  it.each(['ui.mjs', 'ui.cjs', 'index.mjs', 'index.cjs'])('%s no nombra a recharts', (file) => {
    expect(code(file)).not.toMatch(/["']recharts/);
  });

  it.skipIf(!existsSync(dist('charts.mjs')))('charts importa recharts de afuera', () => {
    expect(code('charts.mjs')).toMatch(/from ["']recharts["']/);
    expect(code('charts.cjs')).toMatch(/require\(["']recharts["']\)/);
  });

  it('react-dom es peerDependency', () => {
    const pkg = JSON.parse(readFileSync(join(__dirname, '..', 'package.json'), 'utf8'));
    expect(pkg.peerDependencies['react-dom']).toBeDefined();
  });
});
