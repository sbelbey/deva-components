import { defineConfig } from 'tsup';

export default defineConfig({
  entry: { index: 'src/index.ts', ui: 'src/ui/index.ts' },
  format: ['esm', 'cjs'],
  dts: true,
  clean: true,
  sourcemap: false,
  target: 'es2019',
  // React y ReactDOM los pone la app (peer). Empaquetados, react-dom hace
  // require("react") y en ESM bajo webpack revienta (DEVA-663).
  external: ['react', 'react-dom', /^react\//, /^react-dom\//],
  outExtension({ format }) {
    return { js: format === 'esm' ? '.mjs' : '.cjs' };
  },
});
