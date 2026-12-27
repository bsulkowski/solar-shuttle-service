# Baselines

*[Wersja polska](README_pl.md)*

What do play without strategy and a simple planning player earn? How often do they come home, and how often do they run dry?

```sh
npm run baselines          # 100 games per setting, about 6 minutes
npm run baselines -- 20    # fewer games
```

**Which rules:** the baselines and the outposts at the end are measured on v0.5, with 30 rounds for every number of players; their scripts set this length themselves. The [last section](#the-economics-tweak-branch-economics-tweak) covers the experiment of this branch, where the length depends on the number of players (60, 42, 30, 24 rounds), which is now the default of the engine.

## Setup

- **Agents** (see `src/agents/`):
  - **random**: uniform over all legal options at each decision;
  - **Navigator**, at every seat: every turn it searches its own flights 8 rounds ahead (the cheapest way in fuel to every position and velocity, round by round) and heads for the outpost with the best fare per round, keeping 4 units of fuel for the way home (none in the last 4 rounds). Without the licence card, or with no such outpost in reach, it heads for the Earth. It does not anticipate the other players or future raises.
- **Settings:** 2–5 players, the rules v0.5 (30 rounds) without random events.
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
5. **High fares are rare, and 50 is the top.** Fares of 40 make under 2% of the Navigator's services, 50 at most 0.2%; 64 never comes up in these 30-round games. The Navigator chooses by fare per round, so it takes nearby outposts and more of the 10s than random play does (11–15% against 3–7%). The raises reward far outposts, but a planning player still mostly prefers the near ones.
6. **The spread within a game grows with the number of players:** best minus worst 40 credits with 2 players, 112 with 5, although every seat plays the same strategy. It comes from the setup draw and from who gets to an outpost first.
7. **Playing first in round 1 is a disadvantage with 4 and 5 players.** The captain who plays first in round 1 (seat 1 in `tables.md`, where seats count from 0 and seat 0 is the first Master of the Spheres) earns less than the average of the others: about 6% less with 4 players and 9% with 5, or 3–3.6 standard errors. With 3 players the difference is about 4% (2 standard errors), with 2 it is within the noise. This is measured with the Navigator at every seat; other strategies may differ.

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
5. **About a third of the earnings come from the raises.** Without them, a player earns 125–145 instead of 196–217.
6. **At the end the belt holds mostly low fares.** With the rules, about 57% of the outposts standing at the end are at 10 or 13, 16–26% at 16, 11–14% at 20; 25 and above make 6–14%, 40 and 50 almost never.

## The economics tweak (branch `economics-tweak`)

The baselines and outposts above were measured on v0.5, with 30 rounds for every number of players. `npm run economics` compares the game length inversely proportional to the number of players (10, 7, 5, 4 Earth orbits: 60, 42, 30, 24 rounds) with v0.5, and adds two changes outside the rules on top of it: 4 outposts per player instead of 6 (2 × 10, 1 × 13, 1 × 16) and faster raises (3 neighbouring sectors per round under an independent marker: every sector once per 4 rounds instead of 6). The Navigator and the smart Navigator (trips through up to 3 outposts, raises anticipated) at every seat, 25 games per setting; a duel of the two, 5 games per setting and seating. Results in `results/economics.md`.

Navigator at every seat, columns 2 / 3 / 4 / 5 players:

| Variant | Credits per game, all players | Returns to the Earth per player | Mean fare | Setup outposts never serviced, % | Oldest outpost at the end, rounds |
|---|---|---|---|---|---|
| v0.5: 5 orbits | 400 / 614 / 854 / 1095 | 1 / 1 / 1 / 1 | 18–19 | 2.3 / 2.2 / 1.0 / 0.5 | 24–26 |
| normalized length | 824 / 881 / 854 / 829 | 3 / 1.9 / 1 / 0.5 | 18–21 | 0 / 0 / 1.0 / 9.5 | 24–28 |
| + 4 outposts per player instead of 6 | 606 / 648 / 625 / 596 | 2.9 / 1.9 / 1 / 0.6 | 16–18 | 0 / 0 / 0.3 / 5.8 | 19–23 |
| + faster raises | 1170 / 1144 / 1075 / 1019 | 3 / 1.8 / 1 / 0.6 | 23–31 | 0 / 0 / 0.7 / 8.1 | 23–27 |
| + both | 782 / 803 / 778 / 691 | 2.9 / 1.8 / 1 / 0.6 | 20–25 | 0 / 0 / 0.3 / 4.6 | 19–22 |

1. **The normalized length evens out the pool:** 824–881 credits per game for 2–5 players, against 400–1095 in v0.5. Per player: 412, 294, 213, 166.
2. **Returns to the Earth follow the length of the game:** 3 with 2 players, half a return with 5 – in 24 rounds half the captains never come home, as a full tank lasts about 15 rounds of planned flying.
3. **Short games leave outposts behind.** With 5 players (24 rounds) 9.5% of the setup outposts are never serviced; in the long games of 2 and 3 players, none.
4. **Fewer outposts mean less money and less neglect.** 4 outposts per player cut the pool by a quarter and the mean fare to 16–18, but the oldest outpost at the end is younger: by 7–8 rounds with 2 and 3 players, 3.5 with 4, and under 1 with 5.
5. **Faster raises bring money, not care.** The pool grows by a fifth to two fifths, the mean fare to 23–31, the highest fares paid to 64–125; the forgotten outposts stay about as old. With 5 players more captains run dry (emergency deliveries for 9.6% of players against 4%).
6. **Both together take the best care of the outposts:** outposts waiting 24 rounds or more make 0.8–4.6% at the end, the oldest is 19–22 rounds old, and the pool is about a tenth below the normalized length alone.
7. **The smart Navigator gains nothing when everyone is smart.** At every seat it earns within about 5% of the plain Navigator, sometimes less: the smart captains fly to the same rich places and crowd each other. In a duel against plain Navigators it mostly wins – with the normalized length 4–25% more per player – though with 5 games per seating the duel is only indicative.
