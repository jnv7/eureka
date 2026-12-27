import { z } from 'astro/zod';
import { describe, expect, it } from 'vitest';
import { resolveComponents } from './components';

const registry = {
  dado: {
    Component: 'Dado',
    configSchema: z.strictObject({ faces: z.number().int().min(2) }),
    locales: { 'pt-pt': { lancar: 'Lançar' } },
  },
};
const valid = { id: 'dado', config: { faces: 6 } };

describe('resolveComponents', () => {
  it('devolve o componente, a configuração e os textos', () => {
    expect(resolveComponents([valid], 'pt-pt', registry)).toEqual([
      { id: 'dado', Component: 'Dado', config: { faces: 6 }, messages: { lancar: 'Lançar' } },
    ]);
  });

  it.each(['moeda', 'toString'])('rejeita o ID desconhecido "%s"', (id) => {
    expect(() => resolveComponents([{ id, config: {} }], 'pt-pt', registry)).toThrow('desconhecido');
  });

  it('rejeita configuração inválida', () => {
    expect(() => resolveComponents([{ id: 'dado', config: { faces: 1 } }], 'pt-pt', registry)).toThrow(
      'Configuração inválida',
    );
  });

  it('rejeita tradução em falta', () => {
    expect(() => resolveComponents([valid], 'en', registry)).toThrow('sem tradução');
  });
});
