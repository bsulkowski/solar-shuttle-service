// The Navigator: a simple planning player for the baselines, not part of the
// rules. Every turn it searches its own flights a few rounds ahead and heads
// for the outpost with the best fare per round, keeping enough fuel to get
// home. Without the licence card, or without such an outpost in reach, it heads
// for the Earth.
//
// The search keeps, for each position and velocity, the cheapest way there in
// fuel, round by round (as cheapest() in the board's tools/routes.py). It knows
// where the Earth will be, but not what the other players will do.

import type { Agent, Decision } from '../decisions.ts';
import { fare } from '../fares.ts';
import { CHANGES, orbit, turns, type Change } from '../flight.ts';
import { ZERO, alongRing, equals, hexKey, type Hex } from '../hex.ts';
import { ROUNDS, type GameState } from '../state.ts';

export interface NavigatorOptions {
  /** Rounds searched ahead, default 8. */
  horizon?: number;
  /** Fuel kept for the way home after reaching an outpost, default 4. */
  reserve?: number;
  /** In the last rounds the reserve is dropped: from this many rounds before the end, default 4. */
  finalRounds?: number;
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
  for (let k = 0; k < horizon && state.round + k <= ROUNDS; k++) {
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

  let best: { score: number; hit: Hit } | undefined;
  if (s.licence) {
    for (const [key, h] of hits) {
      if (key < 0) continue;
      const left = fuel - h.used;
      const needed = ROUNDS - (state.round + h.rounds) < finalRounds ? 0 : reserve;
      if (left < needed) continue;
      const score = fare(outposts.get(key)!.level) / (h.rounds + 1);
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
