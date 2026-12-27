import { describe, expect, it } from 'vitest';
import { colours, combine, dice, faces, faceList, familyDie, offspring, secureIndex } from './logic';

const total = (weights: Record<string, number>) => Object.values(weights).reduce((a, b) => a + b, 0);

describe('dados', () => {
  it.each(colours)('o dado %s tem 6 faces e nunca é sempre igual', (colour) => {
    const list = faceList(dice[colour]);
    expect(list).toHaveLength(faces);
    expect(new Set(list).size).toBeGreaterThan(1);
  });
});

describe('combine', () => {
  it('castanho ganha a verde e verde ganha a azul', () => {
    expect(combine('blue', 'brown')).toBe('brown');
    expect(combine('green', 'blue')).toBe('green');
    expect(combine('blue', 'blue')).toBe('blue');
  });
});

describe('offspring', () => {
  it('as probabilidades somam 1', () => {
    for (const a of colours) {
      for (const b of colours) expect(total(offspring(dice[a], dice[b]))).toBeCloseTo(1);
    }
  });

  it('calcula o caso de dois progenitores de olhos azuis', () => {
    const result = offspring(dice.blue, dice.blue);
    expect(result.blue).toBeCloseTo(25 / 36);
    expect(result.green).toBeCloseTo(11 / 36);
    expect(result.brown).toBe(0);
  });
});

describe('familyDie', () => {
  it('é igual ao dado base quando os três têm a mesma cor', () => {
    expect(familyDie('green', 'green', 'green')).toEqual(dice.green);
  });

  it('é influenciado pelos avós', () => {
    expect(familyDie('blue', 'brown', 'brown')).toEqual({ brown: 2, green: 1, blue: 3 });
  });
});

describe('secureIndex', () => {
  it('o índice aleatório fica dentro dos limites', () => {
    for (let i = 0; i < 1000; i++) {
      const index = secureIndex(faces);
      expect(index).toBeGreaterThanOrEqual(0);
      expect(index).toBeLessThan(faces);
    }
  });
});
