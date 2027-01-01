// The game state as plain data, and a new game set up by the rules ("Setup").
// The engine changes the state in place as the game runs; copy it with
// structuredClone to keep a position.

import { drawOutpost } from './core.ts';
import type { GameEvent } from './events.ts';
import { ZERO, earthHex, hexAtHour, type Hex } from './hex.ts';
import { FARES } from './fares.ts';
import { createRng, type Rng } from './random.ts';

/** Full tanks: three d6 showing 6. */
export const FULL_TANK = 18;
/** The emergency delivery from the Earth tops the fuel up to this. */
export const DELIVERY = 4;
/** Emergency refuelling in the belt, per full turn of stopover. */
export const EMERGENCY_REFUEL = 1;
/** Orbits of the Earth in a game: 30 rounds. */
export const ORBITS = 5;
/** Orbits in the longer games the players can agree on: 36 and 48 rounds. */
export const LONGER_ORBITS: readonly number[] = [6, 8];
/** Rounds per orbit of the Earth. */
export const ROUNDS_PER_ORBIT = 6;
export const MIN_PLAYERS = 2;
export const MAX_PLAYERS = 5;
/** Outposts each player draws at setup, by fare level: two white, one yellow, one orange. */
export const SETUP_LEVELS: readonly number[] = [0, 0, 1, 2];

/**
 * Variants for comparisons outside the rules. The rules: the HSN fare table,
 * setup levels 0, 0, 1, 2 (fares 10, 10, 13, 16), raises on both sides.
 */
export interface Variant {
  /** Fare by level; a raise moves one level up, and the last level stays. */
  fares: number[];
  /** Fare levels of the outposts each player draws at setup, one per outpost; four in the rules. */
  setupLevels: number[];
  /** Whether the neutral turn raises fares. */
  raises: boolean;
  /** Sectors raised per round, default 2; with 'both-sides' as many again on the opposite side. */
  raiseSectors: number;
  /**
   * Raised sectors: 'both-sides', the rules, are those by the Earth (h, h+1)
   * and the opposite ones (h+6, h+7), so that every sector is raised twice per
   * orbit of the Earth, once per 3 rounds. 'earth': only those by the Earth,
   * the rules up to version 0.7. 'marker': by an independent marker moving
   * raiseSectors sectors per round, so that every sector is raised once per
   * 12 / raiseSectors rounds.
   */
  raiseBy: 'earth' | 'marker' | 'both-sides';
  /** Orbits of the Earth in the game: ORBITS by default; LONGER_ORBITS are within the rules too. */
  orbits: number;
}

export const RULES_VARIANT: Readonly<Variant> = {
  fares: [...FARES],
  setupLevels: [...SETUP_LEVELS],
  raises: true,
  raiseSectors: 2,
  raiseBy: 'both-sides',
  orbits: ORBITS,
};

export interface Outpost {
  hex: Hex;
  /** Fare level, an index into the fares of the variant: see fares.ts. */
  level: number;
}

/** Counters for the baselines; not part of the rules. */
export interface PlayerStats {
  services: number;
  earned: number;
  /** Dockings at the Earth's station after having left it. */
  earthReturns: number;
  deliveries: number;
  emergencyRefuels: number;
  /** Dockings on an outpost without the licence card. */
  unlicensed: number;
}

export interface Shuttle {
  pos: Hex;
  /** Own velocity: the speed marker. */
  v: Hex;
  fuel: number;
  credits: number;
  /** Holds the outpost service licence card. */
  licence: boolean;
  /** On the Earth's station space. */
  atStation: boolean;
  stats: PlayerStats;
}

export interface GameState {
  /** The round being played, from 1; 0 before the first. */
  round: number;
  /** The Earth orbit counter, from 1 to lastCounter. */
  counter: number;
  /** Seat holding the Master of the Spheres token. */
  master: number;
  earth: Hex;
  mars: Hex;
  outposts: Outpost[];
  /** By seat; seat i + 1 sits to the left of seat i. */
  shuttles: Shuttle[];
  rng: Rng;
  /** Die results to use before the generator's, for tests: see force(). */
  forced: number[];
  over: boolean;
  variant: Variant;
  /** The game ends with the round in which the orbit counter shows this: the number of orbits + 1. */
  lastCounter: number;
  /** Rounds in the game. */
  rounds: number;
}

export interface GameOptions {
  /** 2–5, default 4. */
  players?: number;
  seed?: number;
  /** Seat of the first Master of the Spheres (the first to point to north), default 0 (#P14). */
  firstMaster?: number;
  /** A variant outside the rules, for comparisons; the rules by default. */
  variant?: Partial<Variant>;
  onEvent?: (event: GameEvent) => void;
}

export function newStats(): PlayerStats {
  return { services: 0, earned: 0, earthReturns: 0, deliveries: 0, emergencyRefuels: 0, unlicensed: 0 };
}

/** A new game, set up by the rules: planets at 1 o'clock, shuttles at the station, outposts drawn. */
export function createGame(options: GameOptions = {}): GameState {
  const players = options.players ?? 4;
  if (!Number.isInteger(players) || players < MIN_PLAYERS || players > MAX_PLAYERS) {
    throw new RangeError(`the game is for ${MIN_PLAYERS}–${MAX_PLAYERS} players, not ${players}`);
  }
  const master = options.firstMaster ?? 0;
  if (!Number.isInteger(master) || master < 0 || master >= players) throw new RangeError(`no seat ${master}`);
  const earth = earthHex(1);
  const variant: Variant = { ...structuredClone(RULES_VARIANT), ...structuredClone(options.variant ?? {}) };
  const state: GameState = {
    round: 0,
    counter: 1,
    master,
    earth,
    mars: hexAtHour(3, 1)!,
    outposts: [],
    shuttles: Array.from({ length: players }, () => ({
      pos: earth,
      v: ZERO,
      fuel: FULL_TANK,
      credits: 0,
      licence: true,
      atStation: true,
      stats: newStats(),
    })),
    rng: createRng(options.seed ?? 0),
    forced: [],
    over: false,
    variant,
    lastCounter: variant.orbits + 1,
    rounds: variant.orbits * ROUNDS_PER_ORBIT,
  };
  // The Master starts, then the others to the left; each draws all four in turn (#P1).
  for (let i = 0; i < players; i++) {
    const seat = (master + i) % players;
    for (const level of state.variant.setupLevels) {
      const o = drawOutpost(state, level);
      options.onEvent?.({ type: 'setup-outpost', player: seat, hex: o.hex, level });
    }
  }
  return state;
}

/** Makes the next die rolls give these results, in order (d12 and d8 alternately when drawing outposts). */
export function force(state: GameState, ...results: number[]): void {
  state.forced.push(...results);
}
