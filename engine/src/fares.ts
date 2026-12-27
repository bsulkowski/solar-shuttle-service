// Fares (rules "Fares"): the colour of the outpost piece and its ring give one
// of nine levels, with fares from Human Scale Numbers. A raise moves an outpost
// one level up: white → yellow → orange → white with the next ring up.

export const FARES: readonly number[] = [10, 13, 16, 20, 25, 32, 40, 50, 64];

export const MAX_LEVEL = FARES.length - 1;

export type PieceColour = 'white' | 'yellow' | 'orange';
export type RingColour = 'none' | 'red' | 'purple';

const PIECES: readonly PieceColour[] = ['white', 'yellow', 'orange'];
const RINGS: readonly RingColour[] = ['none', 'red', 'purple'];

export function fare(level: number): number {
  const f = FARES[level];
  if (f === undefined) throw new RangeError(`no fare level ${level}`);
  return f;
}

export function pieceColour(level: number): PieceColour {
  return PIECES[level % 3];
}

export function ringColour(level: number): RingColour {
  return RINGS[Math.floor(level / 3)];
}

/** One level up; the table ends at orange with a purple ring (#P9). */
export function raise(level: number): number {
  return Math.min(level + 1, MAX_LEVEL);
}
