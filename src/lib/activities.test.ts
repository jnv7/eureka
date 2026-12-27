import { describe, expect, it } from 'vitest';
import { parseEntryId, withBase } from './activities';

describe('parseEntryId', () => {
  it('separa idioma e slug', () => {
    expect(parseEntryId('pt-pt/lotaria')).toEqual({ locale: 'pt-pt', slug: 'lotaria' });
  });

  it.each(['lotaria', 'xx/lotaria', 'pt-pt/a/b'])('rejeita "%s"', (id) => {
    expect(() => parseEntryId(id)).toThrow();
  });
});

describe('withBase', () => {
  it.each(['/eureka', '/eureka/'])('respeita o caminho de projeto "%s"', (base) => {
    expect(withBase('/', base)).toBe('/eureka/');
    expect(withBase('/fichas/x/', base)).toBe('/eureka/fichas/x/');
  });
});
