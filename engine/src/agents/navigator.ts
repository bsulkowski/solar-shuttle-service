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
// Options make it smarter. The aware Navigator looks at the other players:
// - yields: it works out from the open state of the game where every captain
//   would like to go and when they would get there. A contested outpost goes to
//   the one who arrives first; the others take their next best. So it flies to
//   an outpost only if nobody who wants it gets there sooner.
//
// Two options make the "smart Navigator" of the benchmarks:
// - tour: it judges an outpost by the best trip through up to that many
//   outposts starting there, by credits per round of the whole trip, so a far
//   outpost with others near it can win over a lone near one. The legs after
//   the first are estimated from flights within the belt;
// - anticipate: it counts the fare an outpost will have on arrival, with the
//   raises due before then.

import type { Agent, Decision } from '../decisions.ts';
import { raisedSectors } from '../engine.ts';
import { CHANGES, orbit, speedLimit, turns, type Change } from '../flight.ts';
import { ZERO, alongRing, beltField, crossed, equals, hexKey, ring, type Hex } from '../hex.ts';
import type { GameState } from '../state.ts';

/** The aware Navigator: does not race for outposts another captain will reach first. */
export const AWARE_NAVIGATOR: Readonly<NavigatorOptions> = { yields: true };

/** The smart Navigator of the benchmarks. */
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
  /** Leaves an outpost to another player who wants it and gets there first, default false. */
  yields?: boolean;
  /**
   * What a unit of fuel is worth, in credits. With it the Navigator weighs slow and cheap flights against
   * fast ones, and a trip is worth its fares less its fuel, per round. Fuel is free towards the end, when
   * there is more of it left than FINAL_BURN per round. Default: undefined, always the fastest flight.
   */
  fuelPrice?: number;
  /** Told every turn which outpost the player heads for (its hex key), or null; for the benchmarks. */
  onTarget?: (player: number, target: number | null) => void;
}

/** Fuel per round that a captain can hardly use up, for the end of the game with fuelPrice. */
const FINAL_BURN = 1.2;

interface Leg {
  rounds: number;
  fuel: number;
}

const legCache = new Map<number, Map<number, Leg>>();
const tradeCache = new Map<number, Map<number, Leg[]>>();

/** As beltLegs, but every leg worth considering: a slower one only if it takes less fuel. Up to 8 fuel and 8 rounds. */
function beltTrades(from: Hex): ReadonlyMap<number, Leg[]> {
  const cacheKey = hexKey(from) * 10 + speedLimit();
  let out = tradeCache.get(cacheKey);
  if (!out) {
    out = new Map();
    for (const [key, hits] of reach(from, ZERO, 8, ZERO, 8, true).trades) if (key !== hexKey(from)) out.set(key, hits.map((h) => ({ rounds: h.rounds + 1, fuel: h.used })));
    tradeCache.set(cacheKey, out);
  }
  return out;
}

/**
 * From a standstill on a belt hex: the fewest rounds to dock on each other belt
 * hex without leaving the belt, with at most 4 fuel, and the fuel that takes.
 */
export function beltLegs(from: Hex): ReadonlyMap<number, Leg> {
  const cacheKey = hexKey(from) * 10 + speedLimit();
  const cached = legCache.get(cacheKey);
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
  legCache.set(cacheKey, legs);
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

interface Reach {
  /** Every hex where the shuttle can stop, by hex key, in the order found. */
  stops: Map<number, Hit>;
  /** For each of them the ways worth considering, the fastest first: a slower one only if it takes less fuel. */
  trades: Map<number, Hit[]>;
  /** The Earth's station. */
  earth?: Hit;
}

const reachCache = new Map<string, Reach>();

/**
 * Where a shuttle can stop within the given number of rounds, starting its turn
 * at `begin` after the orbital movement, with the Earth at `earth`: the fewest
 * rounds to each hex, and then the least fuel. The last results are kept, as
 * the aware Navigators look at the same shuttles in turn.
 */
function reach(begin: Hex, v: Hex, fuel: number, earth: Hex, rounds: number, belt = false): Reach {
  const cacheKey = `${hexKey(begin)},${v.q},${v.r},${fuel},${hexKey(earth)},${rounds},${belt},${speedLimit()}`;
  const cached = reachCache.get(cacheKey);
  if (cached) return cached;
  const found: Reach = { stops: new Map(), trades: new Map() };
  const better = (best: Hit | undefined, k: number, used: number) => !best || k < best.rounds || (k === best.rounds && used < best.used);
  const hit = (at: number, station: number, k: number, used: number, first: number) => {
    if (at === station) {
      if (better(found.earth, k, used)) found.earth = { rounds: k, used, first };
    } else {
      if (better(found.stops.get(at), k, used)) found.stops.set(at, { rounds: k, used, first });
      const ways = found.trades.get(at);
      if (!ways) found.trades.set(at, [{ rounds: k, used, first }]);
      else if (used < ways[ways.length - 1].used) {
        if (ways[ways.length - 1].rounds === k) ways.pop();
        ways.push({ rounds: k, used, first });
      }
    }
  };

  // One layer of the search per round: positions after the move, velocities,
  // fuel used and the first turn, in parallel arrays.
  let to: Hex[] = [begin];
  let vel: Hex[] = [v];
  let spent: number[] = [0];
  let firsts: number[] = [0];
  for (let k = 0; k < rounds; k++) {
    const station = hexKey(alongRing(earth, 2 * k));
    const layerId = ++layerNumber;
    const nTo: Hex[] = [];
    const nVel: Hex[] = [];
    const nSpent: number[] = [];
    const nFirsts: number[] = [];
    for (let i = 0; i < to.length; i++) {
      const from = k === 0 ? begin : orbit(to[i]);
      for (const t of turns(from, vel[i], fuel - spent[i])) {
        if (belt && !crossed(from, t.v1).every((h) => ring(h) >= 4)) continue;
        const used = spent[i] + t.cost;
        const first = k === 0 ? firstIndex(t.before, t.after) : firsts[i];
        // Arriving between the changes at once: stay there after docking.
        if (isZero(t.v1)) hit(hexKey(from), station, k, used, k === 0 ? firstIndex(t.before, null) : first);
        if (isZero(t.v2)) hit(t.toKey, station, k, used, first);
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
  if (reachCache.size >= 64) reachCache.clear();
  reachCache.set(cacheKey, found);
  return found;
}

/** An outpost a player may head for. */
interface Candidate {
  key: number;
  score: number;
  hit: Hit;
  /** The round of arrival. */
  arrival: number;
}

/** The outposts a player with the licence may head for from the turn in the given round, the best first. */
function candidates(state: Readonly<GameState>, round: number, fuel: number, { stops, trades }: Reach, options: NavigatorOptions): Candidate[] {
  const reserve = options.reserve ?? 4;
  const finalRounds = options.finalRounds ?? 4;
  const outposts = new Map(state.outposts.map((o) => [hexKey(o.hex), o]));
  const tour = options.tour ?? 1;
  const fares = state.variant.fares;
  const priced = options.fuelPrice !== undefined;
  const price = priced && fuel < FINAL_BURN * (state.rounds - round + 1) ? options.fuelPrice! : 0;
  const raisedIn = new Map<number, number[]>();
  /** The fare of an outpost serviced in the given round. */
  const fareAt = (key: number, at: number): number => {
    const o = outposts.get(key)!;
    if (!options.anticipate) return fares[o.level];
    const sector = beltField(o.hex)!.sector;
    let level = o.level;
    for (let r = state.round + 1; r <= at; r++) {
      let sectors = raisedIn.get(r);
      if (!sectors) raisedIn.set(r, (sectors = state.variant.raises ? raisedSectors(state, r) : []));
      if (sectors.includes(sector)) level++;
    }
    return fares[Math.min(level, fares.length - 1)];
  };
  const needed = (at: number) => (state.rounds - at < finalRounds ? 0 : reserve);

  /** Best credits per round of a trip continuing from `key`, reached after `rounds` rounds. */
  const trip = (key: number, rounds: number, credits: number, left: number, depth: number, visited: number[]): number => {
    let best = (credits - price * (fuel - left)) / rounds;
    if (depth >= tour) return best;
    const here = outposts.get(key)!.hex;
    const onward = (next: number, leg: Leg) => {
      const total = rounds + leg.rounds;
      const arrival = round + total - 1;
      if (arrival > state.rounds || left - leg.fuel < needed(arrival)) return;
      const rate = trip(next, total, credits + fareAt(next, arrival), left - leg.fuel, depth + 1, [...visited, next]);
      if (rate > best) best = rate;
    };
    const legs = priced ? undefined : beltLegs(here);
    const ways = priced ? beltTrades(here) : undefined;
    if (legs) for (const [next, leg] of legs) if (outposts.has(next) && !visited.includes(next)) onward(next, leg);
    if (ways) for (const [next, some] of ways) if (outposts.has(next) && !visited.includes(next)) for (const leg of some) onward(next, leg);
    return best;
  };

  const list: Candidate[] = [];
  const consider = (key: number, hit: Hit) => {
    const left = fuel - hit.used;
    const arrival = round + hit.rounds;
    if (left < needed(arrival)) return;
    list.push({ key, score: trip(key, hit.rounds + 1, fareAt(key, arrival), left, 1, [key]), hit, arrival });
  };
  if (priced) {
    for (const [key, ways] of trades) if (outposts.has(key)) for (const hit of ways) consider(key, hit);
  } else for (const [key, hit] of stops) if (outposts.has(key)) consider(key, hit);
  // Equal ones stay in the order found.
  return list.sort((a, b) => b.score - a.score || a.hit.used - b.hit.used);
}

/**
 * Shares out the outposts among the captains: each asks for their best, a
 * contested one goes to whoever arrives first, and the others ask for their
 * next best (deferred acceptance, so nobody is left wanting an outpost they
 * would reach before its holder). Returns the outpost of the given player.
 */
function share(lists: Candidate[][], time: (player: number, round: number) => number, player: number): Candidate | undefined {
  const next = lists.map(() => 0);
  const holder = new Map<number, number>();
  const asking = lists.map((_, p) => p);
  while (asking.length) {
    const p = asking.pop()!;
    const c = lists[p][next[p]];
    if (!c) continue;
    const q = holder.get(c.key);
    if (q === undefined || time(p, c.arrival) < time(q, lists[q][next[q]].arrival)) {
      holder.set(c.key, p);
      if (q === undefined) continue;
      next[q]++;
      asking.push(q);
    } else {
      next[p]++;
      asking.push(p);
    }
  }
  return lists[player][next[player]];
}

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
  const n = state.shuttles.length;
  const ahead = (round: number) => Math.min(horizon, state.rounds - round + 1);
  /** The place of a player in the order of play in a round, the current one or a later one. */
  const place = (p: number, round: number) => (((p - state.master - (round - state.round)) % n) + n) % n;

  const own = reach(begin, v, fuel, state.earth, ahead(state.round));
  let best: Candidate | undefined;
  if (state.shuttles[player].licence) {
    const mine = candidates(state, state.round, fuel, own, options);
    if (!options.yields) best = mine[0];
    else {
      const lists = state.shuttles.map((s, p) => {
        if (p === player) return mine;
        // Those who have already played in this round fly on in the next one.
        const round = place(p, state.round) < place(player, state.round) ? state.round + 1 : state.round;
        if (!s.licence || round > state.rounds) return [];
        const earth = alongRing(state.earth, 2 * (round - state.round));
        return candidates(state, round, s.fuel, reach(orbit(s.pos), s.v, s.fuel, earth, ahead(round)), options);
      });
      best = share(lists, (p, round) => round * n + place(p, round), player);
    }
  }
  options.onTarget?.(player, best ? best.key : null);
  const chosen = best?.hit ?? own.earth;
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
