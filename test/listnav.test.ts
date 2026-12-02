/**
 * Navegación de listas compartida por Select y Menu (flechas, Inicio/Fin, RePág/AvPág, escribir para buscar).
 * Funciones puras: se prueban sin pantalla.
 */
import { describe, expect, it } from 'vitest';
import { firstEnabled, lastEnabled, matchTypeahead, moveBy, nextEnabled } from '../src/ui/primitives/listNav';

const F = false;
const T = true;

describe('nextEnabled', () => {
  it('avanza al siguiente habilitado y salta los deshabilitados', () => {
    expect(nextEnabled([F, T, T, F], 0, 1)).toBe(3);
    expect(nextEnabled([F, F, F], 0, 1)).toBe(1);
  });

  it('retrocede al anterior habilitado y salta los deshabilitados', () => {
    expect(nextEnabled([F, T, T, F], 3, -1)).toBe(0);
    expect(nextEnabled([F, F, F], 2, -1)).toBe(1);
  });

  it('da la vuelta al llegar al final o al principio', () => {
    expect(nextEnabled([F, F, F], 2, 1)).toBe(0);
    expect(nextEnabled([F, F, F], 0, -1)).toBe(2);
    expect(nextEnabled([T, F, F], 2, 1)).toBe(1);
  });

  it('sin dar la vuelta se frena en el extremo y devuelve -1', () => {
    expect(nextEnabled([F, F, F], 2, 1, false)).toBe(-1);
    expect(nextEnabled([F, F, F], 0, -1, false)).toBe(-1);
    expect(nextEnabled([F, F, T], 0, 1, false)).toBe(1);
  });

  it('desde -1 (nada resaltado) entra por el primero al bajar y por el último al subir', () => {
    expect(nextEnabled([F, F, F], -1, 1)).toBe(0);
    expect(nextEnabled([F, F, F], -1, -1)).toBe(2);
    expect(nextEnabled([T, F, F], -1, 1)).toBe(1);
    expect(nextEnabled([F, F, T], -1, -1)).toBe(1);
  });

  it('con todos deshabilitados o sin elementos devuelve -1', () => {
    expect(nextEnabled([T, T], 0, 1)).toBe(-1);
    expect(nextEnabled([], -1, 1)).toBe(-1);
  });

  it('si el único habilitado es el actual, vuelve a él', () => {
    expect(nextEnabled([T, F, T], 1, 1)).toBe(1);
  });
});

describe('firstEnabled y lastEnabled', () => {
  it('el primero y el último habilitados', () => {
    expect(firstEnabled([T, F, F, T])).toBe(1);
    expect(lastEnabled([T, F, F, T])).toBe(2);
  });

  it('sin habilitados devuelven -1', () => {
    expect(firstEnabled([T])).toBe(-1);
    expect(lastEnabled([])).toBe(-1);
  });
});

describe('moveBy (RePág / AvPág)', () => {
  const twenty = Array.from({ length: 20 }, () => F);

  it('salta de a tantos y se frena en los extremos', () => {
    expect(moveBy(twenty, 2, 10)).toBe(12);
    expect(moveBy(twenty, 15, 10)).toBe(19);
    expect(moveBy(twenty, 12, -10)).toBe(2);
    expect(moveBy(twenty, 4, -10)).toBe(0);
  });

  it('si cae en un deshabilitado sigue hasta el siguiente habilitado en esa dirección', () => {
    const disabled = [F, F, F, F, T, T, F];
    expect(moveBy(disabled, 0, 4)).toBe(6);
    expect(moveBy(disabled, 6, -2)).toBe(3);
  });

  it('si en esa dirección no queda ninguno, vuelve hacia el otro lado', () => {
    expect(moveBy([F, F, T, T], 0, 10)).toBe(1);
    expect(moveBy([T, T, F, F], 3, -10)).toBe(2);
  });

  it('desde -1 (nada resaltado) AvPág va al primero y RePág al último', () => {
    expect(moveBy(twenty, -1, 10)).toBe(0);
    expect(moveBy(twenty, -1, -10)).toBe(19);
    expect(moveBy([T, F, F], -1, 10)).toBe(1);
  });

  it('sin habilitados devuelve -1', () => {
    expect(moveBy([T, T], 0, 10)).toBe(-1);
  });
});

describe('matchTypeahead', () => {
  const labels = ['Argentina', 'Brasil', 'Bolivia', 'Chile', 'Costa Rica', 'Uruguay'];
  const none = labels.map(() => F);

  it('una letra busca la primera opción que empieza así, después de la actual', () => {
    expect(matchTypeahead(labels, none, -1, 'b')).toBe(1);
    expect(matchTypeahead(labels, none, 1, 'b')).toBe(2);
    expect(matchTypeahead(labels, none, 2, 'b')).toBe(1);
  });

  it('la misma letra repetida recorre las opciones que empiezan igual', () => {
    expect(matchTypeahead(labels, none, 1, 'bb')).toBe(2);
    expect(matchTypeahead(labels, none, 2, 'bbb')).toBe(1);
  });

  it('varias letras distintas buscan el prefijo completo, empezando por la opción actual', () => {
    expect(matchTypeahead(labels, none, 3, 'co')).toBe(4);
    expect(matchTypeahead(labels, none, 4, 'costa')).toBe(4);
    expect(matchTypeahead(labels, none, 0, 'bo')).toBe(2);
  });

  it('no distingue mayúsculas ni acentos', () => {
    expect(matchTypeahead(['Álvarez', 'Pérez'], [F, F], -1, 'a')).toBe(0);
    expect(matchTypeahead(['Álvarez', 'Pérez'], [F, F], -1, 'PE')).toBe(1);
    expect(matchTypeahead(['Álvarez', 'Pérez'], [F, F], -1, 'á')).toBe(0);
  });

  it('saltea las deshabilitadas', () => {
    expect(matchTypeahead(labels, [F, F, T, F, F, F], 1, 'b')).toBe(1);
    expect(matchTypeahead(labels, [F, T, F, F, F, F], -1, 'b')).toBe(2);
  });

  it('el prefijo completo empieza por la opción actual, no por la siguiente', () => {
    expect(matchTypeahead(['Costa Rica', 'Costarricense'], [F, F], 0, 'cost')).toBe(0);
    expect(matchTypeahead(['Costa Rica', 'Costarricense'], [F, F], 1, 'cost')).toBe(1);
  });

  it('los acentos del medio tampoco cuentan', () => {
    expect(matchTypeahead(['Pérez'], [F], -1, 'pere')).toBe(0);
    expect(matchTypeahead(['Alvarez'], [F], -1, 'álv')).toBe(0);
  });

  it('devuelve -1 si nada coincide o no hay texto', () => {
    expect(matchTypeahead(labels, none, 0, 'z')).toBe(-1);
    expect(matchTypeahead(labels, none, 0, '')).toBe(-1);
  });

  it('el texto con espacios cuenta como prefijo', () => {
    expect(matchTypeahead(labels, none, -1, 'costa r')).toBe(4);
  });
});
