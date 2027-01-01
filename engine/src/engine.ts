// The turn loop (rules "Round sequence" and "A player's turn"): the neutral
// turn of the Master of the Spheres, then each player's turn starting with the
// player who has just received the token, until the end of the round in
// which the orbit counter shows the number of orbits in the game + 1.

import { dock, type Emit } from './core.ts';
import type { Agent, AfterOption, BeforeOption, Decision } from './decisions.ts';
import type { GameEvent } from './events.ts';
import { changeCost, changeVector, orbit, secondChanges, turns } from './flight.ts';
import { ZERO, add, alongRing, beltField, equals, hourOf, length, ring } from './hex.ts';
import { EMERGENCY_REFUEL, FULL_TANK, type GameState, type PlayerStats } from './state.ts';

export interface PlayOptions {
  onEvent?: (event: GameEvent) => void;
}

export interface Outcome {
  rounds: number;
  credits: number[];
  stats: PlayerStats[];
}

/** The neutral turn: planets, orbit counter, fare raises, the token passed to the left. */
export function neutralTurn(state: GameState, emit: Emit): void {
  const by = state.master;
  state.earth = alongRing(state.earth, 2);
  state.mars = alongRing(state.mars, 1);
  for (const s of state.shuttles) if (s.atStation) s.pos = state.earth;
  if (hourOf(state.earth) === 1) state.counter++;
  const sectors = raisedSectors(state, state.round);
  for (const o of state.variant.raises ? state.outposts : []) {
    if (sectors.includes(beltField(o.hex)!.sector)) {
      o.level = Math.min(o.level + 1, state.variant.fares.length - 1); // the last level stays (#P9)
      emit({ type: 'raise', hex: o.hex, level: o.level });
    }
  }
  state.master = (by + 1) % state.shuttles.length;
  emit({ type: 'neutral-turn', round: state.round, by, master: state.master, earth: state.earth, mars: state.mars, counter: state.counter });
}

/**
 * Sectors whose fares are raised in the neutral turn of a round, the current
 * one or a later one: with the Earth at h o'clock after its move (#P2), h and
 * h+1, and the opposite h+6 and h+7. In the variants k sectors instead of 2, or
 * only those by the Earth, or k sectors under a marker that moves k sectors per
 * round (with k = 2 the marker covers the same sectors as the Earth).
 */
export function raisedSectors(state: Readonly<GameState>, round: number): number[] {
  const k = state.variant.raiseSectors;
  const first =
    state.variant.raiseBy === 'marker'
      ? ((((12 - k * round) % 12) + 12) % 12) + 1
      : hourOf(alongRing(state.earth, 2 * (round - state.round)));
  const sectors = Array.from({ length: k }, (_, i) => ((first - 1 + i) % 12) + 1);
  return state.variant.raiseBy === 'both-sides' ? [...sectors, ...sectors.map((s) => ((s + 5) % 12) + 1)] : sectors;
}

/** One player's turn; yields the decisions with more than one option. */
export function* playerTurn(state: GameState, player: number, emit: Emit): Generator<Decision, void, number | undefined> {
  const s = state.shuttles[player];
  emit({ type: 'turn', round: state.round, player });

  // 1. Orbital movement; a shuttle at the station has already moved with the Earth.
  if (!s.atStation) s.pos = orbit(s.pos);
  const begin = s.pos;
  const v0 = s.v;
  const still = equals(v0, ZERO);
  // Speed 0 at the start of the turn: docked there (#P3).
  if (still) dock(state, player, begin, emit);

  // 2. Own movement: first change, move, second change.
  const legal = turns(begin, v0, s.fuel);
  if (legal.length === 0) throw new Error(`no legal turn for player ${player} at round ${state.round}`);
  const before: BeforeOption[] = [];
  for (const t of legal) {
    if (!before.some((o) => o.change === t.before)) before.push({ change: t.before, v1: t.v1, to: t.to, cost: changeCost(t.before) });
  }
  const b = before[yield* ask({ kind: 'before', player, round: state.round, begin, v: v0, fuel: s.fuel, options: before })];
  s.fuel -= b.cost;
  s.v = b.v1;
  // Speed 0 between the changes: a touch-and-go stop (if not already docked from the start).
  if (equals(b.v1, ZERO) && !still) dock(state, player, begin, emit);
  s.pos = b.to;
  if (!equals(b.v1, ZERO)) s.atStation = false;

  const after: AfterOption[] = secondChanges(s.pos, s.v, s.fuel).map((c) => ({ change: c.change, v2: c.v2, cost: c.cost }));
  const a = after[yield* ask({ kind: 'after', player, round: state.round, at: s.pos, v1: s.v, fuel: s.fuel, options: after })];
  s.fuel -= a.cost;
  s.v = add(s.v, changeVector(a.change));
  emit({ type: 'flight', player, begin, before: b.change, to: s.pos, after: a.change, v: s.v, fuel: s.fuel });
  // Speed 0 at the end: docked, unless the whole turn already was one docking.
  if (equals(s.v, ZERO) && !equals(b.v1, ZERO)) dock(state, player, s.pos, emit);
  // Leaving after a touch-and-go stop at the Earth: off the station space.
  if (!equals(s.v, ZERO)) s.atStation = false;

  // A full turn of stopover in the belt: emergency refuelling, up to a full tank (#P10).
  if (still && b.change === null && a.change === null && ring(s.pos) >= 4 && s.fuel < FULL_TANK) {
    s.fuel = Math.min(FULL_TANK, s.fuel + EMERGENCY_REFUEL);
    s.stats.emergencyRefuels++;
    emit({ type: 'emergency-refuel', player, fuel: s.fuel });
  }
  if (s.fuel < length(s.v)) throw new Error('fuel below speed'); // guarded by the legal turns
}

/** Issues a decision, or takes the only option without asking. */
function* ask(decision: Decision): Generator<Decision, number, number | undefined> {
  const n = decision.options.length;
  if (n === 1) return 0;
  const pick = yield decision;
  if (pick === undefined || !Number.isInteger(pick) || pick < 0 || pick >= n) {
    throw new RangeError(`answer ${pick} to a ${decision.kind} decision with ${n} options`);
  }
  return pick;
}

/** One round: the neutral turn, then the players from the new holder of the token. */
export function* playRound(state: GameState, emit: Emit = () => {}): Generator<Decision, void, number | undefined> {
  if (state.over) throw new Error('the game is over');
  const n = state.shuttles.length;
  state.round++;
  neutralTurn(state, emit);
  for (let i = 0; i < n; i++) yield* playerTurn(state, (state.master + i) % n, emit);
  if (state.counter >= state.lastCounter) state.over = true;
}

/** Drives a generator of decisions with agents: one for every seat, or one per seat. */
export function drive<T>(game: Generator<Decision, T, number | undefined>, state: GameState, agents: Agent | Agent[]): T {
  const bySeat = (p: number) => (Array.isArray(agents) ? agents[p] : agents);
  let step = game.next();
  while (!step.done) step = game.next(bySeat(step.value.player).decide(step.value, state));
  return step.value;
}

/**
 * Plays the game from its current state: yields each decision and takes the
 * index of the chosen option in return. Changes the state in place.
 */
export function* play(state: GameState, options: PlayOptions = {}): Generator<Decision, Outcome, number | undefined> {
  const emit: Emit = options.onEvent ?? (() => {});
  while (!state.over) yield* playRound(state, emit);
  const outcome = outcomeOf(state);
  emit({ type: 'game-end', credits: outcome.credits });
  return outcome;
}

export function outcomeOf(state: GameState): Outcome {
  return {
    rounds: state.round,
    credits: state.shuttles.map((s) => s.credits),
    stats: state.shuttles.map((s) => ({ ...s.stats })),
  };
}

/** Plays a whole game with one agent for every seat, or one per seat. */
export function runGame(state: GameState, agents: Agent | Agent[], options: PlayOptions = {}): Outcome {
  return drive(play(state, options), state, agents);
}
