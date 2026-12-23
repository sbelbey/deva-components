import { defineConfig } from 'vitest/config';

export default defineConfig({
  test: {
    environment: 'jsdom',
    globals: true,
    include: ['test/**/*.test.{ts,tsx}'],
    // Ninguna prueba puede dejar clases de Tailwind que se pisen (ver test/setup.ts).
    setupFiles: ['test/setup.ts'],
  },
});
