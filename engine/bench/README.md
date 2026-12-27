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
- **Results** in `results/`: `summary.json` (aggregates per setting) and `tables.md` (every measure as a table); `outposts.json` and `outposts.md` for the outposts at the end (below).
- **Rules readings:** all approved by the author and synced into the rules ([AMBIGUITIES.md](../AMBIGUITIES.md)).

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

## Outposts at the end of the game

Do the fare raises make the players take care of every outpost? `npm run outposts` (50 games per setting, about 9 minutes) plays the Navigator with the raises of the rules and, for comparison outside the rules, with no raises. A third setting raises fares by just 1 credit (10, 11, 12…, setup fares 10, 13, 16 kept): almost no incentive. How long each outpost has waited is tracked directly, so no setting needs the fare to tell its age. Results in `results/outposts.md`.

Rules / +1 credit / no raises:

| Players | 2 | 3 | 4 | 5 |
|---|---|---|---|---|
| Outposts at the end waiting 24–30 rounds, % | 9 / 12 / 15 | 6 / 8 / 12 | 4 / 7 / 12 | 3 / 6 / 12 |
| Outposts at the end waiting 18+ rounds, % | 24 / 24 / 26 | 20 / 21 / 25 | 17 / 17 / 24 | 14 / 15 / 24 |
| Setup outposts still standing at the end, % | 3.5 / 6.7 / 9.0 | 2.2 / 3.6 / 7.4 | 1.5 / 3.3 / 6.9 | 1.0 / 2.8 / 7.5 |
| The oldest outpost at the end, rounds | 25 / 27 / 28 | 26 / 27 / 28 | 24 / 26 / 29 | 25 / 26 / 29 |
| Credits per player | 196 / 143 / 125 | 203 / 151 / 131 | 211 / 158 / 138 | 217 / 166 / 145 |

1. **The raises shorten the tail of waiting, but do not remove it.** About two thirds of the outposts at the end are under 12 rounds old in every setting. What changes is the tail: without raises 12–15% of the outposts at the end have waited 24 rounds or more, with the raises of the rules 3–9%; setup outposts never serviced: 7–9% without raises, 1–3.5% with them.
2. **The effect grows with the number of players.** With 2 players the raises change little in the 18+ share (24% against 26%); with 5 players they nearly halve it (14% against 24%). More shuttles in the belt pass the raised outposts more often.
3. **Yet nearly every game ends with a forgotten outpost.** The oldest outpost at the end has waited about 25 rounds, against 28–29 without raises. Raised four times, such an outpost pays 25–32, and it still does not attract the Navigator: it chooses by fare per round, and an outpost on the far side of the belt, 6–7 rounds away, loses to a 10 two rounds away. Steeper raises, or a planning player who anticipates them, would change this; the Navigator does not anticipate raises.
4. **Even a raise of 1 credit helps a little,** about halfway between the rules and no raises in the setup outposts left. For the Navigator any raise breaks the tie between outposts equally far away.
5. **Most of the earnings come from the raises.** Without them, a player earns 125–145 instead of 196–217.
6. **At the end the belt holds mostly low fares.** With the rules, about 57% of the outposts standing at the end are at 10 or 13, 16–26% at 16, 11–14% at 20; 25 and above make 6–14%, 40 and 50 almost never.
