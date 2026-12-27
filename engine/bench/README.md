# Baselines

*[Wersja polska](README_pl.md)*

What do play without strategy and a simple planning player earn? How often do they come home, and how often do they run dry?

```sh
npm run baselines          # 100 games per setting, about 6 minutes
npm run baselines -- 20    # fewer games
```

## Setup

- **Agents** (see `src/agents/`):
  - **random**: uniform over all legal options at each decision;
  - **Navigator**, at every seat: every turn it searches its own flights 8 rounds ahead (the cheapest way in fuel to every position and velocity, round by round) and heads for the outpost with the best fare per round, keeping 4 units of fuel for the way home (none in the last 4 rounds). Without the licence card, or with no such outpost in reach, it heads for the Earth. It does not anticipate the other players or future raises.
- **Settings:** 2–5 players, the rules v0.5 without random events.
- **Games:** 100 per setting. Game *i* of every setting uses seed *i*, so both agents face the same outposts at setup.
- **Results** in `results/`: `summary.json` (aggregates per setting) and `tables.md` (every measure as a table).
- **Rules readings:** all open ([AMBIGUITIES.md](../AMBIGUITIES.md)). Those that can change the result: P2, P3, P4, P8.

## Findings

Mean per player, with the 10th–90th percentile in brackets:

| Agent | Players | Credits | Services | Mean fare | Returns to the Earth |
|---|---|---|---|---|---|
| random | 2 | 14 (0–45) | 0.6 | 22.2 | 0.1 |
| random | 3 | 21 (0–53) | 1.0 | 21.7 | 0.1 |
| random | 4 | 28 (0–67) | 1.3 | 22.3 | 0.1 |
| random | 5 | 33 (0–76) | 1.5 | 22.0 | 0.1 |
| Navigator | 2 | 199 (160–240) | 10.4 | 19.1 | 1.0 |
| Navigator | 3 | 203 (154–255) | 10.8 | 18.8 | 1.0 |
| Navigator | 4 | 211 (160–262) | 11.3 | 18.7 | 1.0 |
| Navigator | 5 | 216 (162–271) | 11.7 | 18.5 | 1.0 |

1. **Flying takes planning.** Random play services 0.6–1.5 outposts per game and earns 14–33 credits; 40–45% of random captains need the emergency delivery from the Earth. The Navigator earns about 200.
2. **Earnings hardly depend on the number of players.** With 6 outposts per player, the competition for each outpost stays about the same; more players earn a little more (199 → 216), probably because the belt is denser and the hops shorter.
3. **One return to the Earth per game.** The Navigator comes home exactly once (10th–90th percentile: 1–1), mostly in rounds 11–20: a full tank of 18 lasts about half the game. This is the lower end of the estimate in the [design notes](../../notes.md) (1–2 returns).
4. **The emergency measures are rare in planned play.** Emergency deliveries: under 2% of Navigator captains. Emergency refuelling: 1.5–1.8 turns per player, mostly in the last rounds, when the Navigator stands still with no outpost in reach before the end.
5. **High fares are rare, and 50 is the top.** Fares of 40 make under 2% of the Navigator's services, 50 at most 0.2%; 64 never comes up, as the register says (P9). The Navigator chooses by fare per round, so it takes nearby outposts and more of the 10s than random play does (11–15% against 3–7%). The raises reward far outposts, but a planning player still mostly prefers the near ones.
6. **The spread within a game grows with the number of players:** best minus worst 40 credits with 2 players, 112 with 5, although every seat plays the same strategy. It comes from the setup draw and from who gets to an outpost first.
7. **The seat may matter a little.** With 4 and 5 players, seat 1 – the first to play in round 1 – earns about 5% less than the others. With 100 games this is at the limit of noise.
