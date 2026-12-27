// The decision interface. Whenever the rules leave a choice to a player, the
// engine issues a Decision listing every legal option, and an agent answers
// with the index of the option it picks.
//
// A turn has two decisions, as the player makes them at the table: the first
// speed change (which also fixes the move), then the second, after anything the
// move brought about, such as a newly drawn outpost (#P13).
//
// Decisions with a single legal option are not issued; the engine takes that
// option itself.

import type { Change } from './flight.ts';
import type { Hex } from './hex.ts';
import type { GameState } from './state.ts';

export interface BeforeOption {
  readonly change: Change;
  /** Velocity during the move. */
  readonly v1: Hex;
  /** Where the move ends. */
  readonly to: Hex;
  readonly cost: number;
}

export interface AfterOption {
  readonly change: Change;
  /** Velocity at the end of the turn. */
  readonly v2: Hex;
  readonly cost: number;
}

export type Decision =
  | {
      kind: 'before';
      player: number;
      round: number;
      /** Position after orbital movement. */
      begin: Hex;
      v: Hex;
      fuel: number;
      options: BeforeOption[];
    }
  | {
      kind: 'after';
      player: number;
      round: number;
      /** Position after the move. */
      at: Hex;
      v1: Hex;
      fuel: number;
      options: AfterOption[];
    };

export interface Agent {
  decide(decision: Decision, state: Readonly<GameState>): number;
}
