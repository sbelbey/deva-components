import { defineConfig } from 'tsup';

export default defineConfig({
  entry: { index: 'src/index.ts', ui: 'src/ui/index.ts', charts: 'src/ui/charts/index.ts' },
  format: ['esm', 'cjs'],
  dts: true,
  clean: true,
  sourcemap: false,
  target: 'es2019',
  // Lo que comparten `ui` y `charts` sale en archivos aparte: duplicado, cada entrada tendría su propio estado
  // (la pila de diálogos, los contextos).
  splitting: true,
  // React y ReactDOM los pone la app (peer). Empaquetados, react-dom hace
  // require("react") y en ESM bajo webpack revienta (DEVA-663).
  external: ['react', 'react-dom', 'recharts', /^react\//, /^react-dom\//, /^recharts\//],
  outExtension({ format }) {
    return { js: format === 'esm' ? '.mjs' : '.cjs' };
  },
});
