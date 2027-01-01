# S³: Solar Shuttle Service — Rules Engine

*[Wersja polska](README_pl.md)*

A reference implementation of the [rules](../rules.md) of S³: Solar Shuttle Service (v0.6, without random events), on the [Hayabusa](https://github.com/bsulkowski/hayabusa) board. It serves three purposes:

1. **Verifying the rules.** Writing them down as code surfaces ambiguities.
2. **Checking the flight model** against the board's [example routes](https://github.com/bsulkowski/hayabusa/blob/main/docs/routes.md).
3. **Baselines.** What do random play and a simple planning player earn, how often do they come home, how often do they run dry?

## Status

The engine plays whole games: setup, the neutral turn, flights, docking, fuel, payments and the end of the game. The example routes of the board are replayed by the tests. Baselines for random play and the Navigator are in [bench/](bench/README.md).

Where the rules can be read more than one way, the engine's reading is recorded in the [ambiguity register](AMBIGUITIES.md).

| Module | Contents |
|---|---|
| `src/hex.ts` | The board: axial hexes, rings, the clock face, the Earth's corners, the numbered belt fields (d12 sector, d8 field). A port of the board's `tools/board_svg.py` and `routes.py` |
| `src/flight.ts` | The flight model: orbital movement, speed changes, the closed ring 1, the fuel rule; all legal turns from a position |
| `src/fares.ts` | Fare levels: piece colour × ring, fares from HSN, raises |
| `src/random.ts` | Seeded random numbers; the same seed always gives the same game |
| `src/state.ts` | The game state as plain data; a new game set up by the rules; variants for comparisons (fare table, setup fares, raises off); forcing die results (for tests) |
| `src/core.ts` | Dice, drawing outposts, docking (the Earth's station, the emergency delivery, servicing) |
| `src/decisions.ts` | The decision interface between the engine and the agents |
| `src/events.ts` | Events reported while a game runs |
| `src/engine.ts` | The turn loop: the neutral turn, the players' turns, the end of the game |
| `src/agents/random.ts` | The random agent: uniform over all legal options |
| `src/agents/navigator.ts` | The Navigator: plans a few rounds ahead and flies for the best fare per round; smarter with options: trips through several outposts, raises anticipated; the aware one does not race for outposts someone else will reach first |
| `examples/` | The [example game](../example.md): every turn and draw, the turn-by-turn log and JSON data for visualization |

### Decisions

Whenever the rules leave a choice to a player, the engine issues a decision listing every legal option, and an agent answers with the index of its pick. A turn has two:

- `before`: the first speed change, which also fixes the move,
- `after`: the second speed change, after anything the move brought about (an outpost serviced on a touch-and-go stop, the new outpost drawn).

A decision with a single legal option is not asked: an empty tank in the belt, for example, leaves nothing to choose.

## Design

- **No dependencies, no DOM.** Plain TypeScript modules that run in Node and in the browser.
- **TypeScript source is the package.** Node runs it directly with `--experimental-strip-types`, so there is no build step. The code therefore uses only erasable syntax (no `enum`, `namespace` or parameter properties) and imports with `.ts` extensions.
- **Plain data state.** The state, the random generator included, can be copied with `structuredClone`.
- **Deterministic.** All randomness comes from a seeded generator. Die results can also be forced, which the tests use.
- **The flight model is pure.** Legal turns depend only on the position, the velocity and the fuel, so they are memoized; the Navigator's search relies on it.

## Usage

Play a whole game with an agent:

```ts
import { createGame, runGame, navigator } from 's3-engine';

const outcome = runGame(createGame({ players: 4, seed: 42 }), navigator());
// { rounds: 36, credits: [...], stats: [{ services, earned, earthReturns, deliveries, ... }, ...] }
```

Or drive it step by step, e.g. from a user interface:

```ts
import { createGame, play } from 's3-engine';

const game = play(createGame({ seed: 42 }), { onEvent: (event) => console.log(event) });
let step = game.next();
while (!step.done) step = game.next(0); // step.value is the decision; answer with an option index
```

Variants outside the rules, for comparisons – here raises of 1 credit, with the setup fares 10, 13, 16 kept:

```ts
const fares = Array.from({ length: 55 }, (_, i) => 10 + i); // 10, 11, 12, …
createGame({ players: 4, variant: { fares, setupLevels: [0, 0, 3, 3, 6, 6] } });
createGame({ players: 4, variant: { raises: false } });
```

The longer games of the rules, 48 and 60 rounds:

```ts
createGame({ players: 4, variant: { orbits: 8 } }); // or 10
```

The building blocks can be used on their own:

```ts
import { beltHex, earthHex, turns, orbit, fare } from 's3-engine';

const belt = beltHex(11, 5)!;  // d12 = 11, d8 = 5
turns(orbit(belt), { q: 0, r: 0 }, 18).length; // legal turns from a standstill
earthHex(1);                   // the Earth at 1 o'clock: a corner of ring 2
fare(4);                       // 25: yellow with a red ring
```

## Development

Requires Node.js 22.12 or newer.

```sh
npm test
npm run example                 # the log of the example game in examples/
npm run baselines
npm run outposts
npm run waiting                 # also: -- 40 --agents, -- 40 --lengths
npm run speed                   # flying with a speed limit of 2 and without; also: -- flights
npm run density                 # fewer outposts on the board: the length of flights
npm run fixed                   # a fixed number of 12 outposts: how long they wait
npm run raises                  # 4 outposts per player and faster raises
npm run lengths                 # a shorter game in that configuration: 24, 30 and 36 rounds
npm run economics -- 25 plain   # also: smart, duel; then: tables
```

Node strips the types without checking them. To check the sources, use a one-off TypeScript compiler (it is not a dependency):

```sh
npx -p typescript@5.8 tsc --noEmit --strict --target es2022 --module nodenext \
  --allowImportingTsExtensions --verbatimModuleSyntax --erasableSyntaxOnly src/*.ts src/agents/*.ts
```

## License

The code in this directory is under the [MIT License](LICENSE). The game rules and the rest of the repository are under [CC BY 4.0](../LICENSE).
