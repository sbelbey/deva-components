/**
 * Corre en todas las pruebas: ninguna puede dejar clases de Tailwind que se pisen.
 *
 * Testing Library se importa antes de registrar el `afterEach` de acá porque los `afterEach` corren en orden inverso:
 * así el control mira la pantalla antes de que la limpieza automática la borre.
 */
import { cleanup } from '@testing-library/react';
import { afterEach, beforeEach } from 'vitest';
import { assertNoClassConflicts, watchClasses } from './support/classConflicts';

if (typeof document !== 'undefined') {
  const watcher = watchClasses(document);
  // Lo que quedó de la prueba anterior (su limpieza) no se le cuenta a la siguiente.
  beforeEach(() => void watcher.take());
  afterEach(async () => {
    try {
      await assertNoClassConflicts(document, watcher.take());
    } finally {
      // Cuando el control falla, vitest saltea la limpieza automática y el choque pasaría a la prueba siguiente.
      cleanup();
    }
  });
}
