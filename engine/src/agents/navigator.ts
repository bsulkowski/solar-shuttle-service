// The Navigator: a simple planning player for the baselines, not part of the
// rules. Every turn it searches its own flights a few rounds ahead and heads
// for the outpost with the best fare per round, keeping enough fuel to get
// home. Without the licence card, or without such an outpost in reach, it heads
// for the Earth.
//
// The search keeps, for each position and velocity, the cheapest way there in
// fuel, round by round (as cheapest() in the board's tools/routes.py). It knows
// where the Earth will be, but not what the other players will do.
//
// Two options make it smarter (the "smart Navigator" of the baselines):
// - tour: it judges an outpost by the best trip through up to that many
//   outposts starting there, by credits per round of the whole trip, so a far
//   outpost with others near it can win over a lone near one. The legs after
//   the first are estimated from flights within the belt;
// - anticipate: it counts the fare an outpost will have on arrival, with the
//   raises due before then.

import type { Agent, Decision } from '../decisions.ts';
import { raisedSectors } from '../engine.ts';
import { CHANGES, orbit, turns, type Change } from '../flight.ts';
import { ZERO, alongRing, beltField, crossed, equals, hexKey, ring, type Hex } from '../hex.ts';
import type { GameState } from '../state.ts';

/** The smart Navigator of the baselines. */
export const SMART_NAVIGATOR: Readonly<NavigatorOptions> = { tour: 3, anticipate: true };

export interface NavigatorOptions {
  /** Rounds searched ahead, default 8. */
  horizon?: number;
  /** Fuel kept for the way home after reaching an outpost, default 4. */
  reserve?: number;
  /** In the last rounds the reserve is dropped: from this many rounds before the end, default 4. */
  finalRounds?: number;
  /** Outposts in a trip judged at once, default 1 (each outpost alone). */
  tour?: number;
  /** Counts the raises due before arrival, default false. */
  anticipate?: boolean;
}

interface Leg {
  rounds: number;
  fuel: number;
}

const legCache = new Map<number, Map<number, Leg>>();

/**
 * From a standstill on a belt hex: the fewest rounds to dock on each other belt
 * hex without leaving the belt, with at most 4 fuel, and the fuel that takes.
 */
export function beltLegs(from: Hex): ReadonlyMap<number, Leg> {
  const cached = legCache.get(hexKey(from));
  if (cached) return cached;
  const legs = new Map<number, Leg>();
  const budget = 4;
  let layer: { at: Hex; v: Hex; used: number }[] = [{ at: from, v: ZERO, used: 0 }];
  for (let k = 0; k < 12 && layer.length; k++) {
    const next = new Map<number, { at: Hex; v: Hex; used: number }>();
    for (const n of layer) {
      for (const t of turns(n.at, n.v, budget - n.used)) {
        if (!crossed(n.at, t.v1).every((h) => ring(h) >= 4)) continue;
        const used = n.used + t.cost;
        const reach = (h: Hex) => {
          const key = hexKey(h);
          const leg = legs.get(key);
          if (key !== hexKey(from) && (!leg || (leg.rounds === k + 1 && used < leg.fuel))) legs.set(key, { rounds: k + 1, fuel: used });
        };
        if (isZero(t.v1) && k > 0) reach(n.at);
        if (isZero(t.v2)) reach(t.to);
        const seen = next.get(t.endKey);
        if (!seen || used < seen.used) next.set(t.endKey, { at: t.to, v: t.v2, used });
      }
    }
    layer = [...next.values()];
  }
  legCache.set(hexKey(from), legs);
  return legs;
}

interface Hit {
  rounds: number;
  used: number;
  /** The first turn of the way there, as an index into FIRSTS. */
  first: number;
}

/** All pairs of changes; a plan's first turn is an index into this list. */
const FIRSTS: [Change, Change][] = CHANGES.flatMap((a) => CHANGES.map((b): [Change, Change] => [a, b]));
const firstIndex = (before: Change, after: Change) => CHANGES.indexOf(before) * CHANGES.length + CHANGES.indexOf(after);

const isZero = (v: Hex) => v.q === 0 && v.r === 0;

// The index of each (position, velocity) in the current layer, valid where the
// stamp equals the layer's number: no clearing between layers.
const SLOTS = 289 * 300;
const slot = new Int32Array(SLOTS);
const stamp = new Int32Array(SLOTS);
let layerNumber = 0;

/** The first turn of the best plan, or undefined to stand still. */
export function plan(
  state: Readonly<GameState>,
  player: number,
  begin: Hex,
  v: Hex,
  fuel: number,
  options: NavigatorOptions = {},
): [Change, Change] | undefined {
  const horizon = options.horizon ?? 8;
  const reserve = options.reserve ?? 4;
  const finalRounds = options.finalRounds ?? 4;
  const s = state.shuttles[player];
  const outposts = new Map(state.outposts.map((o) => [hexKey(o.hex), o]));
  const hits = new Map<number, Hit>(); // outposts by hex key; the Earth under key −1

  const hit = (key: number, rounds: number, used: number, first: number) => {
    const best = hits.get(key);
    if (!best || rounds < best.rounds || (rounds === best.rounds && used < best.used)) hits.set(key, { rounds, used, first });
  };

  // One layer of the search per round: positions after the move, velocities,
  // fuel used and the first turn, in parallel arrays.
  let to: Hex[] = [begin];
  let vel: Hex[] = [v];
  let spent: number[] = [0];
  let firsts: number[] = [0];
  for (let k = 0; k < horizon && state.round + k <= state.rounds; k++) {
    const earth = hexKey(alongRing(state.earth, 2 * k));
    const layerId = ++layerNumber;
    const nTo: Hex[] = [];
    const nVel: Hex[] = [];
    const nSpent: number[] = [];
    const nFirsts: number[] = [];
    for (let i = 0; i < to.length; i++) {
      const from = k === 0 ? begin : orbit(to[i]);
      for (const t of turns(from, vel[i], fuel - spent[i])) {
        const used = spent[i] + t.cost;
        const first = k === 0 ? firstIndex(t.before, t.after) : firsts[i];
        if (isZero(t.v1)) {
          // Arriving between the changes at once: stay there after docking.
          const way = k === 0 ? firstIndex(t.before, null) : first;
          const at = hexKey(from);
          if (at === earth) hit(-1, k, used, way);
          else if (outposts.has(at)) hit(at, k, used, way);
        }
        if (isZero(t.v2)) {
          const at = t.toKey;
          if (at === earth) hit(-1, k, used, first);
          else if (outposts.has(at)) hit(at, k, used, first);
        }
        const key = t.endKey;
        if (stamp[key] !== layerId) {
          stamp[key] = layerId;
          slot[key] = nTo.length;
          nTo.push(t.to);
          nVel.push(t.v2);
          nSpent.push(used);
          nFirsts.push(first);
        } else if (used < nSpent[slot[key]]) {
          nSpent[slot[key]] = used;
          nFirsts[slot[key]] = first;
        }
      }
    }
    [to, vel, spent, firsts] = [nTo, nVel, nSpent, nFirsts];
  }

  const tour = options.tour ?? 1;
  const fares = state.variant.fares;
  const raisedIn = new Map<number, number[]>();
  /** The fare of an outpost serviced in the given round. */
  const fareAt = (key: number, round: number): number => {
    const o = outposts.get(key)!;
    if (!options.anticipate) return fares[o.level];
    const sector = beltField(o.hex)!.sector;
    let level = o.level;
    for (let r = state.round + 1; r <= round; r++) {
      let sectors = raisedIn.get(r);
      if (!sectors) raisedIn.set(r, (sectors = state.variant.raises ? raisedSectors(state, r) : []));
      if (sectors.includes(sector)) level++;
    }
    return fares[Math.min(level, fares.length - 1)];
  };
  const needed = (round: number) => (state.rounds - round < finalRounds ? 0 : reserve);

  /** Best credits per round of a trip continuing from `key`, reached after `rounds` rounds. */
  const trip = (key: number, rounds: number, credits: number, left: number, depth: number, visited: number[]): number => {
    let best = credits / rounds;
    if (depth >= tour) return best;
    const here = outposts.get(key)!.hex;
    for (const [next, leg] of beltLegs(here)) {
      if (!outposts.has(next) || visited.includes(next)) continue;
      const total = rounds + leg.rounds;
      const arrival = state.round + total - 1;
      if (arrival > state.rounds || left - leg.fuel < needed(arrival)) continue;
      const rate = trip(next, total, credits + fareAt(next, arrival), left - leg.fuel, depth + 1, [...visited, next]);
      if (rate > best) best = rate;
    }
    return best;
  };

  let best: { score: number; hit: Hit } | undefined;
  if (s.licence) {
    for (const [key, h] of hits) {
      if (key < 0) continue;
      const left = fuel - h.used;
      const arrival = state.round + h.rounds;
      if (left < needed(arrival)) continue;
      const score = trip(key, h.rounds + 1, fareAt(key, arrival), left, 1, [key]);
      if (!best || score > best.score || (score === best.score && h.used < best.hit.used)) best = { score, hit: h };
    }
  }
  const chosen = best?.hit ?? hits.get(-1);
  return chosen && FIRSTS[chosen.first];
}

export function navigator(options: NavigatorOptions = {}): Agent {
  const pending = new Map<number, Change>();
  return {
    decide(d: Decision, state: Readonly<GameState>): number {
      if (d.kind === 'before') {
        const p = plan(state, d.player, d.begin, d.v, d.fuel, options) ?? [null, null];
        const i = d.options.findIndex((o) => o.change === p[0]);
        pending.set(d.player, p[1]);
        return i >= 0 ? i : 0;
      }
      const wanted = pending.get(d.player) ?? null;
      pending.delete(d.player);
      const i = d.options.findIndex((o) => o.change === wanted);
      if (i >= 0) return i;
      const stop = d.options.findIndex((o) => equals(o.v2, ZERO));
      return stop >= 0 ? stop : 0;
    },
  };
}
