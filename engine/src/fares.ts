// Fares (rules "Fares"): levels with fares from Human Scale Numbers. A raise
// moves an outpost one level up. The first twelve levels are marked by the
// colour of the outpost piece and its ring (white → yellow → orange → white with
// the next ring up, and after the purple ring both); the card of the
// licence shows them all. The levels above have no marking: they do not happen in
// practice.

export const FARES: readonly number[] = [
  10, 13, 16, 20, 25, 32, 40, 50, 64, 80, 100, 125, 160, 200, 250, 320, 400, 500, 640, 800, 1000,
];

/** Levels with a piece colour and a ring: 0–11. */
export const MARKED_LEVELS = 12;

export const MAX_LEVEL = FARES.length - 1;

export type PieceColour = 'white' | 'yellow' | 'orange';
export type RingColour = 'none' | 'red' | 'purple' | 'red and purple';

const PIECES: readonly PieceColour[] = ['white', 'yellow', 'orange'];
const RINGS: readonly RingColour[] = ['none', 'red', 'purple', 'red and purple'];

export function fare(level: number): number {
  const f = FARES[level];
  if (f === undefined) throw new RangeError(`no fare level ${level}`);
  return f;
}

/** The piece colour of a level, or null above the marked levels. */
export function pieceColour(level: number): PieceColour | null {
  return level < MARKED_LEVELS ? PIECES[level % 3] : null;
}

/** The ring of a level, or null above the marked levels. */
export function ringColour(level: number): RingColour | null {
  return level < MARKED_LEVELS ? RINGS[Math.floor(level / 3)] : null;
}

/** One level up; the last level of the table stays (#P9). */
export function raise(level: number): number {
  return Math.min(level + 1, MAX_LEVEL);
}
