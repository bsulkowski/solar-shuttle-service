// The flight model of the rules ("A player's turn"), which is the board's
// reference model: orbital movement of the ring, then own movement with two
// speed changes of at most 1 hex each, one before and one after moving.
//
// Everything here is pure and depends on the position, the velocity and the
// fuel only, so the legal turns are memoized.

import { DIR_NAMES, DIRS, RADIUS, ZERO, add, alongRing, crossed, equals, hexKey, length, ring, type Dir, type Hex } from './hex.ts';

/** Hexes per round along the ring; the belt (rings 4–6) stands still. */
export const ORBIT: Readonly<Record<number, number>> = { 2: 2, 3: 1 };

export const MAX_SPEED = 2;

/** A speed change: one hex in a direction, or none. */
export type Change = Dir | null;

export const CHANGES: readonly Change[] = [null, ...DIR_NAMES];

export function changeVector(c: Change): Hex {
  return c === null ? ZERO : DIRS[c];
}

/** Fuel cost of a change: 1 per hex of change. */
export function changeCost(c: Change): number {
  return c === null ? 0 : 1;
}

const orbitCache = new Map<number, Hex>();

/** Where the orbital movement of its ring takes a hex. */
export function orbit(h: Hex): Hex {
  const key = hexKey(h);
  let out = orbitCache.get(key);
  if (!out) {
    out = alongRing(h, ORBIT[ring(h)] ?? 0);
    orbitCache.set(key, out);
  }
  return out;
}

/** A move by v1 from begin: speed at most 2, ring 1 closed, and the board ends at ring 6 (#P5). */
export function moveAllowed(begin: Hex, v1: Hex): boolean {
  if (length(v1) > MAX_SPEED) return false;
  return crossed(begin, v1).every((h) => ring(h) >= 2 && ring(h) <= RADIUS);
}

/** The second change of a turn, made after moving. */
export interface SecondChange {
  readonly change: Change;
  /** Velocity at the end of the turn. */
  readonly v2: Hex;
  readonly cost: number;
}

/** A whole turn of own movement. */
export interface Turn {
  readonly before: Change;
  readonly after: Change;
  /** Velocity during the move. */
  readonly v1: Hex;
  /** Position after the move. */
  readonly to: Hex;
  /** Velocity at the end of the turn. */
  readonly v2: Hex;
  /** Fuel spent on the two changes. */
  readonly cost: number;
  /** hexKey(to) and hexKey(to) * 300 + hexKey(v2), for fast searches. */
  readonly toKey: number;
  readonly endKey: number;
}

// The fuel constraints cannot bind with 4 units or more (two changes of 1,
// then a speed of at most 2), so the caches cap the fuel at 4.
const capFuel = (fuel: number) => Math.min(fuel, 4);
const memoKey = (h: Hex, v: Hex, fuel: number) => (hexKey(h) * 300 + hexKey(v)) * 5 + capFuel(fuel);

const stopCache = new Map<number, boolean>();

/**
 * Whether a shuttle at begin (after orbital movement) with velocity v and
 * this much fuel can come to a stop within its turn.
 */
export function canStop(begin: Hex, v: Hex, fuel: number): boolean {
  if (equals(v, ZERO)) return true;
  const key = memoKey(begin, v, fuel);
  let result = stopCache.get(key);
  if (result === undefined) {
    result = false;
    search: for (const c1 of CHANGES) {
      const v1 = add(v, changeVector(c1));
      const f1 = fuel - changeCost(c1);
      if (f1 < length(v1) || !moveAllowed(begin, v1)) continue;
      for (const c2 of CHANGES) {
        if (equals(add(v1, changeVector(c2)), ZERO) && f1 - changeCost(c2) >= 0) {
          result = true;
          break search;
        }
      }
    }
    stopCache.set(key, result);
  }
  return result;
}

const secondCache = new Map<number, SecondChange[]>();

/**
 * The legal second changes after moving to `at` with velocity v1 and this much
 * fuel. Fuel must cover the speed after each change ("Flight regulations", #P12),
 * and the shuttle must be able to stop in its next turn (#P6).
 */
export function secondChanges(at: Hex, v1: Hex, fuel: number): readonly SecondChange[] {
  const key = memoKey(at, v1, fuel);
  let out = secondCache.get(key);
  if (!out) {
    out = [];
    const next = orbit(at);
    for (const change of CHANGES) {
      const v2 = add(v1, changeVector(change));
      const cost = changeCost(change);
      const left = fuel - cost;
      if (length(v2) > MAX_SPEED || left < length(v2)) continue;
      if (!canStop(next, v2, left)) continue;
      out.push({ change, v2, cost });
    }
    secondCache.set(key, out);
  }
  return out;
}

const turnCache = new Map<number, Turn[]>();

/** All legal turns from begin (after orbital movement) with velocity v and this much fuel. */
export function turns(begin: Hex, v: Hex, fuel: number): readonly Turn[] {
  const key = memoKey(begin, v, fuel);
  let out = turnCache.get(key);
  if (!out) {
    out = [];
    for (const before of CHANGES) {
      const v1 = add(v, changeVector(before));
      const c1 = changeCost(before);
      if (fuel - c1 < length(v1) || !moveAllowed(begin, v1)) continue;
      const to = add(begin, v1);
      for (const s of secondChanges(to, v1, fuel - c1)) {
        const toKey = hexKey(to);
        out.push({ before, after: s.change, v1, to, v2: s.v2, cost: c1 + s.cost, toKey, endKey: toKey * 300 + hexKey(s.v2) });
      }
    }
    turnCache.set(key, out);
  }
  return out;
}
