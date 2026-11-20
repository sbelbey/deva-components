// El build no puede llevar React ni ReactDOM adentro: los pone la app (peer).
// Un react-dom empaquetado hace `require("react")`, que en ESM bajo webpack
// revienta con «Dynamic require of "react" is not supported» (DEVA-663).
// Correr después de `npm run build`.
import { existsSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

const dist = (file: string) => join(__dirname, '..', 'dist', file);
const files = ['ui.mjs', 'ui.cjs', 'index.mjs', 'index.cjs'];

describe.skipIf(!existsSync(dist('ui.mjs')))('build: React y ReactDOM quedan afuera', () => {
  it.each(files)('%s no incluye react-dom', (file) => {
    const code = readFileSync(dist(file), 'utf8');
    expect(code).not.toContain('react-dom.development');
    expect(code).not.toContain('react-dom.production');
  });

  it('ui.mjs importa react-dom como dependencia externa', () => {
    const code = readFileSync(dist('ui.mjs'), 'utf8');
    expect(code).toMatch(/from ["']react-dom["']/);
  });

  it('react-dom es peerDependency', () => {
    const pkg = JSON.parse(readFileSync(join(__dirname, '..', 'package.json'), 'utf8'));
    expect(pkg.peerDependencies['react-dom']).toBeDefined();
  });
});
