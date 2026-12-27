// Events reported while a game runs, for logs, user interfaces and tests.

import type { Change } from './flight.ts';
import type { Hex } from './hex.ts';

export type GameEvent =
  /** An outpost drawn at setup. */
  | { type: 'setup-outpost'; player: number; hex: Hex; level: number }
  /** The neutral turn: planets moved, counter turned, token passed to `master`. */
  | { type: 'neutral-turn'; round: number; by: number; master: number; earth: Hex; mars: Hex; counter: number }
  /** An outpost's fare raised in the neutral turn. */
  | { type: 'raise'; hex: Hex; level: number }
  | { type: 'turn'; round: number; player: number }
  /** A player's own movement, after orbital movement from `begin`. */
  | { type: 'flight'; player: number; begin: Hex; before: Change; to: Hex; after: Change; v: Hex; fuel: number }
  /** Docked at the Earth's station: refuelled to full, the licence card back. */
  | { type: 'earth-dock'; player: number; fuel: number; licenceReturned: boolean }
  | { type: 'service'; player: number; hex: Hex; level: number; fare: number }
  /** Docked on an outpost without the licence card: no service. */
  | { type: 'unlicensed'; player: number; hex: Hex }
  /** A new outpost drawn after a service. */
  | { type: 'outpost'; hex: Hex; level: number }
  /** Emergency fuel delivery from the Earth on an inner ring; the licence card handed in. */
  | { type: 'delivery'; player: number; fuel: number }
  /** Emergency refuelling in the belt after a full turn of stopover. */
  | { type: 'emergency-refuel'; player: number; fuel: number }
  | { type: 'game-end'; credits: number[] };
