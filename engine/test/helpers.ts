// Test helpers: scripted agents and event recording.

import type { Agent, Decision } from '../src/decisions.ts';
import type { GameEvent } from '../src/events.ts';
import type { Change } from '../src/flight.ts';
import type { GameState } from '../src/state.ts';

/** An agent answering with a function of the decision. */
export function agent(decide: (d: Decision, s: Readonly<GameState>) => number): Agent {
  return { decide };
}

/** Never changes speed when it can help it. */
export const stayer: Agent = agent((d) => Math.max(0, d.options.findIndex((o) => o.change === null)));

/**
 * Plays the given changes for one player as [before, after] pairs, one per
 * round from `fromRound`; other players and other rounds stand still. Fails on
 * an illegal change.
 */
export function script(player: number, turns: [Change, Change][], fromRound = 1): Agent {
  return agent((d, s) => {
    const t = turns[d.round - fromRound];
    if (d.player !== player || !t) return stayer.decide(d, s);
    const wanted = d.kind === 'before' ? t[0] : t[1];
    const i = d.options.findIndex((o) => o.change === wanted);
    if (i < 0) throw new Error(`${d.kind} change ${wanted} is not legal for player ${player} in round ${d.round}`);
    return i;
  });
}

/** Collects the events of a game. */
export function recorder(): { events: GameEvent[]; onEvent: (e: GameEvent) => void } {
  const events: GameEvent[] = [];
  return { events, onEvent: (e) => events.push(e) };
}
