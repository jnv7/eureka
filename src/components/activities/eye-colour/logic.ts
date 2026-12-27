/**
 * Modelo de um jogo, não um modelo científico da cor dos olhos.
 * É uma simplificação: os números foram escolhidos para a atividade.
 */

/** Ordenadas pela regra do jogo: a primeira "ganha" às seguintes. */
export const colours = ['brown', 'green', 'blue'] as const;
export type Colour = (typeof colours)[number];
export type Weights = Record<Colour, number>;

export const faces = 6;

/** Número de faces de cada cor no dado de quem tem olhos dessa cor. */
export const dice: Record<Colour, Weights> = {
  brown: { brown: 4, green: 1, blue: 1 },
  green: { brown: 0, green: 4, blue: 2 },
  blue: { brown: 0, green: 1, blue: 5 },
};

export function isColour(value: unknown): value is Colour {
  return colours.includes(value as Colour);
}

/** Regra do jogo para juntar as faces dos dois dados. */
export function combine(a: Colour, b: Colour): Colour {
  return colours[Math.min(colours.indexOf(a), colours.indexOf(b))];
}

/** Probabilidade de cada cor no descendente, a partir dos dados dos progenitores. */
export function offspring(first: Weights, second: Weights): Weights {
  const total = sum(first) * sum(second);
  const result: Weights = { brown: 0, green: 0, blue: 0 };
  for (const a of colours) {
    for (const b of colours) result[combine(a, b)] += (first[a] * second[b]) / total;
  }
  return result;
}

/**
 * Dado de um progenitor quando se conhece a família: metade vem da sua própria
 * cor e um quarto da cor de cada um dos seus pais (os avós).
 */
export function familyDie(own: Colour, grandmother: Colour, grandfather: Colour): Weights {
  const result: Weights = { brown: 0, green: 0, blue: 0 };
  for (const colour of colours) {
    result[colour] =
      (2 * dice[own][colour] + dice[grandmother][colour] + dice[grandfather][colour]) / 4;
  }
  return result;
}

/** As seis faces de um dado, pela ordem das cores. */
export function faceList(die: Weights): Colour[] {
  return colours.flatMap((colour) => Array<Colour>(die[colour]).fill(colour));
}

/** Inteiro aleatório uniforme em [0, size). */
export function secureIndex(size: number): number {
  const limit = Math.floor(2 ** 32 / size) * size;
  const buffer = new Uint32Array(1);
  do {
    crypto.getRandomValues(buffer);
  } while (buffer[0] >= limit);
  return buffer[0] % size;
}

function sum(weights: Weights): number {
  return colours.reduce((total, colour) => total + weights[colour], 0);
}
