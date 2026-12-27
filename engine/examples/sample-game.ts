// The example game of the rules: 4 captains, 36 rounds, every turn and every
// draw written out, so it does not depend on any agent. It grew out of a game
// of Navigators (seed 354); some turns were changed by hand to show more of the
// rules. replay() plays it on the engine, which checks that every turn is legal.
//
//   npm run example     writes the turn logs and the data for visualization

import { neutralTurn, playerTurn, createGame, force, beltHex, equals, FARES, SETUP_LEVELS } from '../src/index.ts';
import type { Change, GameEvent, GameState, Hex } from '../src/index.ts';

export const CAPTAINS = ['Ada', 'Bruno', 'Celina', 'Daniel'] as const;

/** Outposts drawn at setup, by captain: two white, two yellow, two orange each. */
export const SETUP: readonly string[] = [
  '3/2 2/2 2/7 12/8 1/5 9/5', // Ada
  '6/6 3/7 5/6 5/1 11/3 10/4', // Bruno
  '6/3 8/3 3/3 10/7 3/8 11/1', // Celina
  '12/6 4/6 1/2 10/6 12/7 4/8', // Daniel
];

/** One line per round: the speed changes before/after the move, by captain. */
export const TURNS: readonly string[] = [
  'W/-   NW/-  NW/-  W/-', // 1
  '-/-   NE/-  -/SE  NE/-', // 2
  '-/E   SW/SE NW/-  -/SE', // 3
  'NE/-  W/E   SW/E  E/-', // 4
  'SE/W  -/E   E/-   NE/-', // 5
  'NE/-  E/-   E/-   -/-', // 6
  'E/-   -/-   -/-   W/SW', // 7
  '-/-   W/W   W/W   E/W', // 8
  'SE/-  SE/-  E/W   E/W', // 9
  'SW/-  -/-   SE/-  SW/E', // 10
  'SW/-  -/NW  -/NW  SE/-', // 11
  'NW/NW SE/-  SW/-  -/-', // 12
  'SE/NW -/NW  SW/-  NW/NW', // 13
  '-/-   SE/-  -/-   -/-', // 14
  '-/W   -/NW  -/NE  W/-', // 15
  'W/-   SW/NE NW/E  -/-', // 16
  '-/E   -/-   SE/-  SE/NE', // 17
  'E/SW  -/-   -/-   -/SW', // 18
  '-/E   -/-   SW/-  SW/E', // 19
  'SE/-  SW/NE -/-   E/-', // 20
  'NW/NW -/-   NW/NE NW/NW', // 21
  'E/W   W/E   W/E   W/-', // 22
  'NE/SW -/-   -/NW  SE/NE', // 23
  'E/W   -/-   W/-   NW/-', // 24
  'NE/-  SE/NW -/-   -/SE', // 25
  'W/SE  -/-   -/-   SW/NE', // 26
  '-/-   -/-   SE/E  W/E', // 27
  'W/-   W/-   E/W   NE/-', // 28
  '-/E   -/-   NW/-  -/-', // 29
  'E/-   -/E   -/-   -/SW', // 30
  'NW/SW -/-   -/SE  SE/NW', // 31
  'E/W   -/-   W/-   NW/-', // 32
  'E/W   W/E   -/E   -/SE', // 33
  'SE/NW -/-   SE/NW -/-', // 34
  'SE/-  -/-   -/-   SE/-', // 35
  '-/NW  NW/SE -/-   NE/W', // 36
];

/** One line per round: the fields of the outposts drawn after services, in order. */
export const DRAWS: readonly string[] = [
  '', // 1
  '7/6', // 2
  '8/8 2/4 11/3', // 3
  '12/5 10/2 7/3', // 4
  '2/8', // 5
  '', // 6
  '4/5', // 7
  '9/2 8/7 7/2', // 8
  '5/2 11/1', // 9
  '', // 10
  '4/4 8/1', // 11
  '1/7', // 12
  '10/2 1/2 12/6', // 13
  '', // 14
  '4/7', // 15
  '7/7', // 16
  '', // 17
  '', // 18
  '', // 19
  '12/3', // 20
  '2/7 6/1 1/8', // 21
  '3/2 12/2 6/4', // 22
  '8/2 4/1', // 23
  '6/6 11/7', // 24
  '3/3 6/3', // 25
  '12/8 1/3', // 26
  '10/1 1/5', // 27
  '11/2', // 28
  '', // 29
  '7/1', // 30
  '7/2 2/1', // 31
  '8/4', // 32
  '2/8 9/6 2/2', // 33
  '1/6 6/8', // 34
  '', // 35
  '8/3 7/1 7/5', // 36
];

export interface Round {
  /** The state after the neutral turn. */
  neutral: GameState;
  events: GameEvent[];
  turns: { player: number; before: Change; after: Change; events: GameEvent[]; state: GameState }[];
}

const field = (name: string): [number, number] => {
  const [sector, d8] = name.split('/').map(Number);
  return [sector, d8];
};

/** The state after setup, and every round of the game. */
export function replay(): { setup: GameState; rounds: Round[] } {
  const state = createGame({ players: 4 });
  state.outposts = SETUP.flatMap((line) =>
    line.split(' ').map((name, i) => ({ hex: beltHex(...field(name))!, level: SETUP_LEVELS[i] })),
  );
  const setup = structuredClone(state);
  const rounds: Round[] = [];
  TURNS.forEach((line, i) => {
    state.round++;
    const events: GameEvent[] = [];
    neutralTurn(state, (e) => events.push(e));
    const round: Round = { neutral: structuredClone(state), events, turns: [] };
    const choices = line.trim().split(/\s+/).map((t) => t.split('/').map((c) => (c === '-' ? null : c)) as [Change, Change]);
    for (const name of DRAWS[i] ? DRAWS[i].split(' ') : []) force(state, ...field(name));
    for (let k = 0; k < 4; k++) {
      const player = (state.master + k) % 4;
      const [before, after] = choices[player];
      const own: GameEvent[] = [];
      const turn = playerTurn(state, player, (e) => own.push(e));
      let step = turn.next();
      while (!step.done) {
        const { kind, options } = step.value;
        const wanted = kind === 'before' ? before : after;
        const pick = options.findIndex((o) => o.change === wanted);
        if (pick < 0) throw new Error(`round ${state.round}, ${CAPTAINS[player]}: change ${wanted} ${kind} the move is not legal`);
        step = turn.next(pick);
      }
      // A decision with a single option is not asked: check it too.
      const flight = own.find((e) => e.type === 'flight')!;
      if (flight.before !== before || flight.after !== after) throw new Error(`round ${state.round}, ${CAPTAINS[player]}: another turn was forced`);
      round.turns.push({ player, before, after, events: own, state: structuredClone(state) });
    }
    if (state.forced.length) throw new Error(`round ${state.round}: draws left over`);
    state.over = state.counter >= state.lastCounter;
    rounds.push(round);
  });
  if (!state.over) throw new Error('the game is not over');
  return { setup, rounds };
}

/** The fare of the outpost on a hex, for reading the states. */
export function fareAt(state: GameState, hex: Hex): number | undefined {
  const o = state.outposts.find((x) => equals(x.hex, hex));
  return o && FARES[o.level];
}
