// The example game of the rules: 4 captains, 30 rounds, every turn and every
// draw written out, so it does not depend on any agent. It grew out of a game
// of Navigators (seed 205); some turns were changed by hand to show more of the
// rules. replay() plays it on the engine, which checks that every turn is legal.
//
//   npm run example     writes the turn logs and the data for visualization

import { neutralTurn, playerTurn, createGame, force, beltHex, equals, FARES, SETUP_LEVELS } from '../src/index.ts';
import type { Change, GameEvent, GameState, Hex } from '../src/index.ts';

export const CAPTAINS = ['Ada', 'Bruno', 'Celina', 'Daniel'] as const;

/** Outposts drawn at setup, by captain: two white, one yellow, one orange each. */
export const SETUP: readonly string[] = [
  '11/6 10/5 8/4 2/1', // Ada
  '1/2 12/6 6/6 5/8', // Bruno
  '12/1 2/2 2/4 7/8', // Celina
  '2/8 12/4 4/3 5/1', // Daniel
];

/** One line per round: the speed changes before/after the move, by captain. */
export const TURNS: readonly string[] = [
  '-/-   SW/W  -/-   SW/W', // 1
  'SE/-  W/E   SE/-  -/-', // 2
  '-/-   E/NE  -/-   NE/E', // 3
  'NE/W  E/E   W/-   SE/-', // 4
  'NW/E  SW/W  W/-   E/-', // 5
  'NE/-  W/NE  E/NE  -/-', // 6
  'SW/SW NE/-  NE/-  W/NW', // 7
  'W/E   NE/-  -/SW  NE/NE', // 8
  'NW/SE SE/SW NW/-  NW/-', // 9
  'NW/SE SW/-  -/-   SW/-', // 10
  'SW/-  -/NW  E/-   SW/-', // 11
  'E/NW  -/-   NW/-  -/SE', // 12
  'NE/-  -/-   -/SW  NE/SW', // 13
  '-/SW  E/W   SW/-  -/-', // 14
  'NW/-  -/-   -/-   SW/-', // 15
  '-/SE  -/-   -/-   E/-', // 16
  'W/E   SW/NE SE/-  -/-', // 17
  'E/E   -/-   -/NE  -/NW', // 18
  'SE/-  -/-   SE/-  NE/-', // 19
  '-/NW  SW/NE -/-   E/-', // 20
  'W/W   -/-   -/-   E/W', // 21
  'SE/-  -/-   NW/-  W/SW', // 22
  '-/-   NE/-  NE/-  SE/-', // 23
  '-/-   -/-   W/-   SW/-', // 24
  '-/NW  -/SW  SE/SW SE/NW', // 25
  'NW/-  -/-   SW/-  NW/NE', // 26
  'SE/-  -/-   NE/NE SW/-', // 27
  'W/-   -/-   W/E   SW/NE', // 28
  '-/E   W/-   E/-   NW/E', // 29
  '-/-   SE/NE -/W   -/-', // 30
];

/** One line per round: the fields of the outposts drawn after services, in order. */
export const DRAWS: readonly string[] = [
  '', // 1
  '', // 2
  '1/7 7/3', // 3
  '3/7', // 4
  '', // 5
  '6/2 4/6', // 6
  '6/1 4/1', // 7
  '12/8 8/3', // 8
  '3/8', // 9
  '7/8', // 10
  '5/3', // 11
  '3/6', // 12
  '7/1', // 13
  '3/1 10/8', // 14
  '', // 15
  '12/1', // 16
  '7/3 10/2', // 17
  '8/1', // 18
  '', // 19
  '2/7', // 20
  '7/2', // 21
  '4/7', // 22
  '', // 23
  '', // 24
  '4/3 10/7', // 25
  '8/8', // 26
  '12/5 8/3', // 27
  '11/1 8/6', // 28
  '6/3 9/8', // 29
  '2/2 9/7', // 30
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
