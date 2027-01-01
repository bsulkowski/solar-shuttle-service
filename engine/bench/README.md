# Baselines

*[Wersja polska](README_pl.md)*

What do play without strategy and a simple planning player earn? How often do they come home, and how often do they run dry?

```sh
npm run baselines          # 100 games per setting, about 6 minutes
npm run baselines -- 20    # fewer games
```

**Which rules:** the baselines and the outposts at the end are measured on v0.5, with 30 rounds for every number of players; their scripts set this length themselves. The [last section](#an-economics-experiment-not-kept) covers an experiment that was not kept, where the length depends on the number of players (60, 42, 30, 24 rounds). The rules now (v0.8) have 30 rounds for every number of players, or 36 or 48 by agreement, 4 outposts per player and raises on both sides; this is also the default of the engine. **"The rules" in the tables below are those up to v0.7**: 6 outposts per player and raises only by the Earth; the scripts set them themselves (`rules07.ts`). The sections on [faster raises](#4-outposts-per-player-and-raises-twice-as-often) and [a shorter game](#a-shorter-game) are the reasons for the change to v0.8. All studies except [flying without the speed limit](#flying-without-the-speed-limit) were measured with the speed limit of 2 that was in force up to v0.6; their scripts set it themselves.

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
7. **Playing first in round 1 is a disadvantage with 4 and 5 players.** The captain who plays first in round 1 (seat 1 in `tables.md`, where seats count from 0 and seat 0 is the first Master of the Spheres) earns less than the average of the others: about 6% less with 4 players and 9% with 5, or 3–3.6 standard errors. With 3 players the difference is about 4% (2 standard errors), with 2 it is within the noise. This is measured with the Navigator at every seat; the Navigator ignores the other players and flies to an outpost even when someone else will get there first, so it is not a reliable test of the seats: real players will act differently.

## Outposts at the end of the game

Do the fare raises make the players take care of every outpost? `npm run outposts` (50 games per setting, about 9 minutes) plays the Navigator with the raises of the rules and, for comparison outside the rules, with no raises. A third setting raises fares by just 1 credit (10, 11, 12…, setup fares 10, 13, 16 kept): almost no incentive. How long each outpost has waited is tracked directly, so no setting needs the fare to tell its age. Results in `results/outposts.md`.

Rules / +1 credit / no raises:

| Players | 2 | 3 | 4 | 5 |
|---|---|---|---|---|
| Outposts at the end waiting 24–30 rounds, % | 9 / 12 / 15 | 6 / 8 / 12 | 4 / 7 / 12 | 3 / 6 / 12 |
| Outposts at the end waiting 18+ rounds, % | 24 / 24 / 26 | 20 / 21 / 25 | 17 / 17 / 24 | 14 / 15 / 24 |
| Setup outposts still standing at the end, % | 3.5 / 6.7 / 9.0 | 2.2 / 3.6 / 7.4 | 1.5 / 3.3 / 6.9 | 1.0 / 2.8 / 7.5 |
| The oldest outpost at the end, mean over games, rounds | 25 / 27 / 28 | 26 / 27 / 28 | 24 / 26 / 29 | 25 / 26 / 29 |
| Credits per player | 196 / 143 / 125 | 203 / 151 / 131 | 211 / 158 / 138 | 217 / 166 / 145 |

1. **The raises shorten the tail of waiting, but do not remove it.** About two thirds of the outposts at the end are under 12 rounds old in every setting. What changes is the tail: without raises 12–15% of the outposts at the end have waited 24 rounds or more, with the raises of the rules 3–9%; setup outposts never serviced: 7–9% without raises, 1–3.5% with them.
2. **The effect grows with the number of players.** With 2 players the raises change little in the 18+ share (24% against 26%); with 5 players they nearly halve it (14% against 24%). More shuttles in the belt pass the raised outposts more often.
3. **Yet nearly every game ends with a forgotten outpost.** The oldest outpost at the end has waited about 25 rounds, against 28–29 without raises. Raised four times, such an outpost pays 25–32, and it still does not attract the Navigator: it chooses by fare per round, and an outpost on the far side of the belt, 6–7 rounds away, loses to a 10 two rounds away. Steeper raises, or a planning player who anticipates them, would change this; the Navigator does not anticipate raises.
4. **Even a raise of 1 credit helps a little,** about halfway between the rules and no raises in the setup outposts left. For the Navigator any raise breaks the tie between outposts equally far away.
5. **About a third of the earnings come from the raises.** Without them, a player earns 125–145 instead of 196–217.
6. **At the end the belt holds mostly low fares.** With the rules, about 57% of the outposts standing at the end are at 10 or 13, 16–26% at 16, 11–14% at 20; 25 and above make 6–14%, 40 and 50 almost never.

## Waiting in longer games

Does the waiting settle down when the game goes on? `npm run waiting` (40 games per setting, about 5 minutes) plays the Navigator for 72 rounds with 6 outposts per player and records how long each standing outpost has waited after 30, 40, 50 and 60 rounds. Results in `results/waiting.md`.

![Histograms of the rounds waited after 30, 40, 50 and 60 rounds, for 2–5 players](results/waiting.svg)

The bars show the number of standing outposts, mean per game (there are 6 per player); each covers 3 rounds of waiting (the one starting at 36: 36–38 rounds). After 30 / 40 / 50 / 60 rounds:

| Players | 2 | 3 | 4 | 5 |
|---|---|---|---|---|
| Waiting 24+ rounds, rules, % | 14.8 / 8.5 / 15.6 / 13.5 | 9.2 / 6.7 / 10.4 / 9.0 | 6.8 / 4.9 / 8.4 / 7.3 | 4.3 / 4.3 / 4.3 / 6.0 |
| Waiting 24+ rounds, no raises, % | 18.8 / 18.3 / 24.0 / 24.4 | 16.8 / 12.8 / 16.5 / 16.4 | 14.8 / 15.3 / 19.8 / 16.6 | 14.8 / 15.1 / 17.2 / 18.8 |
| Waiting 24+ rounds, faster raises, % | 10.6 / 7.1 / 15.0 / 12.9 | 7.5 / 4.7 / 11.9 / 8.1 | 4.6 / 3.2 / 7.2 / 6.1 | 4.4 / 3.8 / 4.8 / 5.3 |
| Oldest outpost in a game, mean of 40 games, rules, rounds | 28 / 28 / 29 / 30 | 27 / 28 / 28 / 27 | 27 / 27 / 28 / 27 | 26 / 26 / 26 / 26 |
| Oldest outpost in all 40 games, rules, rounds | 30 / 40 / 42 / 48 | 30 / 40 / 47 / 41 | 30 / 40 / 45 / 41 | 30 / 34 / 41 / 41 |
| Oldest outpost in a game, mean of 40 games, no raises, rounds | 29 / 35 / 40 / 44 | 29 / 34 / 37 / 41 | 29 / 37 / 43 / 43 | 30 / 37 / 42 / 49 |
| Oldest outpost in all 40 games, no raises, rounds | 30 / 40 / 50 / 60 | 30 / 40 / 50 / 60 | 30 / 40 / 50 / 60 | 30 / 40 / 50 / 60 |

1. **With the raises the tail settles at about 30 rounds.** The oldest outpost in a game stays at 26–30 rounds on average however long the game lasts. Longer waits happen but are rare: 36 rounds or more for at most 2.5% of the outposts with 2 players and under 1% with 3–5; the record is 48.
2. **Without raises it does not settle:** the oldest outpost in a game keeps ageing with it, on average to 41–49 rounds after 60. It is the raises that keep outposts from being forgotten for good.
3. **The tail needs about 30 rounds to form.** In a shorter game no outpost can wait that long, so the players do not see the effect in full.
4. **Faster raises change little in the waiting:** at most about 4 percentage points in the 24+ share, against 7–13 between the rules and no raises after 60 rounds.
5. **Only the tail is stable.** The rest of the histogram still moves in waves, as all captains start together and service the belt in rounds of visits.

### Navigators that look at the others

The plain Navigator flies to an outpost even when someone else will get there first. The **aware** one works out where every captain would like to go; a contested outpost goes to the one who arrives first, and the others take their next best. Races lost fall from 4–8 per player in 72 rounds to under 1. `npm run waiting -- 40 --agents` compares the plain, the aware, the smart Navigator and one both smart and aware, after 36, 48 and 60 rounds: the lengths of the game in the rules. Results in `results/waiting-agents.md`.

![Histograms of the rounds waited after 36 rounds with four kinds of the Navigator, for 2–5 players](results/waiting-agents.svg)

After 36 / 48 / 60 rounds (no outpost can be older than the game):

| Players | 2 | 3 | 4 | 5 |
|---|---|---|---|---|
| Plain: waiting 24+ rounds, % | 13.5 / 14.8 / 13.5 | 10.4 / 13.3 / 9.0 | 7.9 / 10.1 / 7.3 | 5.2 / 5.1 / 6.0 |
| Aware: waiting 24+ rounds, % | 9.8 / 10.2 / 7.7 | 5.6 / 6.3 / 5.4 | 4.9 / 4.2 / 5.7 | 3.3 / 3.1 / 3.8 |
| Smart: waiting 24+ rounds, % | 13.8 / 15.0 / 9.8 | 10.1 / 10.4 / 8.6 | 9.2 / 11.0 / 7.3 | 6.5 / 7.8 / 7.8 |
| Smart and aware: waiting 24+ rounds, % | 12.3 / 14.4 / 12.1 | 7.4 / 7.1 / 7.6 | 3.9 / 4.9 / 7.2 | 3.3 / 3.7 / 3.8 |
| Plain: oldest outpost in a game, mean of 40 games, rounds | 29 / 29 / 30 | 28 / 29 / 27 | 27 / 28 / 27 | 26 / 26 / 26 |
| Plain: oldest outpost in all 40 games, rounds | 36 / 43 / 48 | 36 / 45 / 41 | 36 / 43 / 41 | 36 / 40 / 41 |
| Aware: oldest outpost in a game, mean of 40 games, rounds | 26 / 27 / 26 | 25 / 25 / 25 | 26 / 25 / 26 | 24 / 25 / 25 |
| Aware: oldest outpost in all 40 games, rounds | 36 / 45 / 41 | 36 / 36 / 34 | 36 / 39 / 37 | 36 / 31 / 35 |
| Smart: oldest outpost in a game, mean of 40 games, rounds | 29 / 29 / 29 | 29 / 29 / 27 | 28 / 29 / 29 | 27 / 28 / 28 |
| Smart: oldest outpost in all 40 games, rounds | 36 / 42 / 41 | 36 / 40 / 41 | 36 / 40 / 39 | 36 / 40 / 41 |
| Smart and aware: oldest outpost in a game, mean of 40 games, rounds | 28 / 28 / 28 | 27 / 26 / 28 | 25 / 27 / 27 | 25 / 25 / 26 |
| Smart and aware: oldest outpost in all 40 games, rounds | 36 / 43 / 40 | 36 / 42 / 44 | 36 / 36 / 42 | 36 / 37 / 41 |

1. **Looking at the others shortens the tail.** With aware captains a third to a half fewer outposts wait 24 rounds or more, and the oldest outpost in a game has waited 24–27 rounds on average instead of 26–30. Single outposts wait longer: at most 45 rounds with 2 players and 36–39 with 3–5. Probably because the captains spread over the belt instead of flying in vain to the same place.
2. **Planning trips and anticipating raises does not.** The smart Navigator leaves about the same tail as the plain one, with 5 players a slightly longer one.
3. **Both at once** shorten the tail with 3–5 players, but no more than looking at the others alone; with 2 players hardly at all.
4. **The tail stays stable** from 36 to 60 rounds with every Navigator.

### Games of different lengths

The sections above look at moments of a longer game. Here the games really end after 36, 48 or 60 rounds, the last rounds included, and the model player is the smart and aware Navigator. `npm run waiting -- 40 --lengths`, 40 games per setting; results in `results/waiting-lengths.md`.

![Histograms of the rounds waited at the end of games of 36, 48 and 60 rounds, for 2–5 players](results/waiting-lengths.svg)

At the end of a game of 36 / 48 / 60 rounds:

| Players | 2 | 3 | 4 | 5 |
|---|---|---|---|---|
| Outposts waiting 24+ rounds, per game, rules | 1.4 / 1.2 / 1.2 | 1.4 / 1.3 / 0.8 | 1.5 / 1.3 / 1.0 | 1.3 / 1.1 / 1.0 |
| Outposts waiting 24+ rounds, per game, no raises | 2.6 / 2.6 / 1.7 | 3.0 / 3.2 / 2.6 | 3.2 / 3.4 / 3.4 | 3.6 / 4.4 / 4.3 |
| Outposts waiting 30+ rounds, per game, rules | 0.4 / 0.1 / 0.3 | 0.3 / 0.1 / 0.2 | 0.4 / 0.1 / 0.0 | 0.2 / 0.0 / 0.1 |
| Outposts waiting 30+ rounds, per game, no raises | 1.4 / 1.5 / 1.1 | 1.6 / 1.7 / 1.4 | 1.4 / 1.7 / 1.8 | 1.7 / 2.1 / 2.5 |
| Oldest outpost in a game, mean of 40 games, rules, rounds | 27 / 26 / 27 | 27 / 26 / 25 | 27 / 25 / 24 | 26 / 24 / 24 |
| Oldest outpost in a game, mean of 40 games, no raises, rounds | 33 / 40 / 38 | 33 / 40 / 43 | 32 / 38 / 41 | 33 / 39 / 42 |
| Oldest outpost in all 40 games, rules, rounds | 36 / 33 / 40 | 36 / 42 / 39 | 36 / 35 / 29 | 36 / 30 / 31 |

1. **A game of 36 rounds already shows the settled tail.** With the raises 1.3–1.5 outposts per game have waited 24 rounds or more at the end, whatever the number of players; in 60 rounds 0.8–1.2.
2. **Longer games do not lengthen the tail, they shorten it a little.** The oldest outpost in a game has waited 26–27 rounds on average after 36 rounds and 24–27 after 60. Part of the tail in the short game are outposts from the setup, drawn all at once.
3. **The raises matter with this Navigator too.** Without them 1.7–4.4 outposts per game wait 24 rounds or more, and the oldest one has waited 32–33 rounds on average after 36 rounds and 38–43 after 60. So the raises keep the oldest outpost 5–7 rounds younger in a game of 36 rounds, and 11–18 in one of 60.

## Flying without the speed limit

Up to v0.6 the rules forbade speeds above 2. How often do players fly faster when there is no limit? A shuttle must still be able to stop in time: on the board, off ring 1, with the fuel it has, over several turns if need be. At speeds up to 2 this is exactly the same as before. After this study the limit was dropped. `npm run speed` (40 pairs of games per setting, about 12 minutes) plays the same seeds with the limit and without; the smart and aware Navigator at every seat, in several styles: always the fastest flight, or fuel at a price in credits, with different reserves for the way home. Results in `results/speed.md`.

| 4 players, style | Moves faster than 2, % | Per captain and game | Captains who used it at least once, % | Gain without the limit, credits |
|---|---|---|---|---|
| fastest, reserve 4 | 3.0 | 1.0 | 64 | 3.4 ± 3.3 |
| fastest, reserve 6 | 3.9 | 1.3 | 76 | 4.3 ± 2.6 |
| fastest, reserve 8 | 5.0 | 1.7 | 81 | −4.3 ± 3.0 |
| fuel at 0.5, reserve 4 | 1.9 | 0.6 | 48 | −3.4 ± 3.0 |
| fuel at 0.5, reserve 6 | 3.0 | 1.0 | 63 | −0.4 ± 2.8 |
| fuel at 1, reserve 4 | 1.2 | 0.4 | 29 | −2.0 ± 2.4 |

1. **Rarely: about once per captain and game.** Almost always at speed 3. The board allows 5 at most.
2. **It gives nothing on short flights.** Up to 4 hexes within the belt no flight gets shorter; from 5 hexes 52–77% of them do, usually by a round, for 1–2 units of fuel more. The Navigator mostly flies to near outposts.
3. **Mostly across the inner rings:** about 70–90% of the fast moves. 15–34% of all fast moves go against the motion of the rings, 41–56% along it. Of the moves against it 3–11% are fast, of those within the belt about 1%.
4. **Earnings hardly change.** Only with 5 players is the gain above two standard errors (7.4 ± 3.4).

## Fewer outposts on the board

A study for an observation from playtests: most flights are short hops to neighbouring outposts. Would 4 or 3 outposts per player instead of 6 make them longer? 16 games per setting, the smart and aware Navigator ([full tables](results/density.md)). In the cells: 6 / 4 / 3 outposts per player. A flight goes from one serviced outpost to the next without a visit to the Earth, measured in a straight line.

| Players | 2 | 3 | 4 | 5 |
|---|---|---|---|---|
| Mean distance of a flight, hexes | 2.8 / 3.0 / 3.7 | 2.3 / 2.8 / 3.3 | 1.9 / 2.7 / 2.9 | 1.9 / 2.1 / 2.6 |
| Flights of 1 hex, % | 42 / 35 / 29 | 55 / 45 / 37 | 66 / 50 / 46 | 70 / 60 / 49 |
| Flights of 1 hex, % of the time of all flights | 19 / 16 / 11 | 31 / 23 / 17 | 40 / 25 / 21 | 43 / 34 / 25 |
| Flights to the nearest outpost, % | 69 / 67 / 66 | 70 / 66 / 59 | 75 / 64 / 62 | 76 / 69 / 62 |
| Targets with at least 80% of the best fare per round | 1.5 / 1.4 / 1.3 | 1.5 / 1.5 / 1.4 | 1.6 / 1.6 / 1.5 | 1.7 / 1.6 / 1.5 |
| Credits per player | 229 / 192 / 158 | 253 / 197 / 166 | 269 / 205 / 179 | 270 / 222 / 184 |

The flights get longer, but the choice of a target does not get richer. What sets their length is mainly the number of outposts on the whole board: with 12 it is about 2.8 hexes, whatever the number of players.

### A fixed number of 12 outposts

As the length of flights depends on the number of outposts on the whole board, why not fix it at 12 for every number of players? `npm run fixed` (32 games per setting, about 3 minutes; [full tables](results/fixed.md)) measures how long outposts wait then. In the cells: 12 outposts / 6 per player (the same for 2 players).

| Players | 2 | 3 | 4 | 5 |
|---|---|---|---|---|
| Half of the outposts serviced within, rounds | 15 | 10 / 14 | 8 / 13 | 6 / 12 |
| Outposts waiting 18+ rounds, % | 41 | 21 / 38 | 9 / 32 | 4 / 29 |
| The longest wait in a game, mean, rounds | 32 | 26 / 31 | 23 / 31 | 20 / 30 |
| Services for 20 credits or more, % | 52 | 34 / 48 | 21 / 44 | 13 / 43 |
| Flights of 1 hex, % | 45 | 46 / 55 | 46 / 65 | 46 / 71 |

The flights are the same for every number of players, but the waiting is not: the more players, the sooner outposts are gone and the less often they get to be dear.

### 4 outposts per player and raises twice as often

This configuration entered the rules in v0.8. A raise covers 2 sectors by the Earth and 2 on the opposite side, so every outpost is raised every 3 rounds instead of every 6. `npm run raises` (24 games per setting, about 4 minutes; [full tables](results/raises.md)). In the cells: the rules (6 per player) / 4 per player / 4 per player and faster raises.

| Players | 2 | 3 | 4 | 5 |
|---|---|---|---|---|
| Half of the outposts serviced within, rounds | 16 / 11 / 12 | 14 / 10 / 12 | 13 / 9 / 11 | 13 / 8 / 10 |
| Outposts waiting 18+ rounds, % | 43 / 26 / 28 | 39 / 21 / 25 | 31 / 17 / 22 | 31 / 17 / 19 |
| Mean distance of a flight, hexes | 2.7 / 3.1 / 3.5 | 2.4 / 2.7 / 3.1 | 2.0 / 2.5 / 3.1 | 1.9 / 2.2 / 2.7 |
| Flights of 1 hex, % of the time of all flights | 21 / 18 / 15 | 28 / 23 / 18 | 40 / 26 / 20 | 43 / 33 / 27 |
| Flights to the nearest outpost, % | 69 / 67 / 62 | 71 / 68 / 62 | 76 / 69 / 59 | 78 / 72 / 65 |
| Services for 32 credits or more, % | 12 / 4 / 39 | 9 / 2 / 35 | 6 / 2 / 34 | 5 / 2 / 32 |
| Credits per player | 234 / 189 / 298 | 246 / 199 / 303 | 268 / 209 / 305 | 276 / 220 / 311 |

The two effects add up: the flights are longer still than with 4 outposts alone, and dear outposts become common. The highest fare in the games is 125, the last one marked with rings.

The outposts standing on the board after 36 rounds, by how long they have waited:

![Histograms of the waiting time after 36 rounds for 2–5 players: the rules, 4 outposts per player, 4 per player with faster raises](results/raises.svg)

### A shorter game

Could a game in this configuration be shorter than 36 rounds? It can: in v0.8 it has 30 rounds. `npm run lengths` (24 games per setting, about 4 minutes; [full tables](results/lengths.md)).

![Histograms of the waiting time after 18, 24, 30 and 36 rounds for 2–5 players, 4 outposts per player and faster raises](results/lengths.svg)

The waiting settles after about 24 rounds: the share of outposts waiting 12+ rounds hardly changes later. So it is rather the returns to the Earth that set the length of the game. In the cells: a game of 24 / 30 / 36 rounds.

| Players | 2 | 3 | 4 | 5 |
|---|---|---|---|---|
| Captains with no return to the Earth, % | 19 / 2 / 0 | 25 / 0 / 0 | 23 / 1 / 0 | 22 / 1 / 0 |
| Captains with 2 returns or more, % | 0 / 6 / 60 | 3 / 1 / 53 | 0 / 3 / 47 | 0 / 5 / 50 |
| Credits per player | 186 / 242 / 298 | 194 / 249 / 303 | 196 / 252 / 305 | 205 / 258 / 311 |
| Services for 32 credits or more, % | 31 / 38 / 39 | 29 / 33 / 35 | 28 / 31 / 34 | 24 / 28 / 32 |

In 30 rounds almost every captain returns to the Earth exactly once, and in 24 every fourth or fifth one does not return at all.

## An economics experiment (not kept)

The baselines and outposts above were measured on v0.5, with 30 rounds for every number of players. `npm run economics` compares the game length inversely proportional to the number of players (10, 7, 5, 4 Earth orbits: 60, 42, 30, 24 rounds) with v0.5, and adds two changes outside the rules on top of it: 4 outposts per player instead of 6 (2 × 10, 1 × 13, 1 × 16) and faster raises (3 neighbouring sectors per round under an independent marker: every sector once per 4 rounds instead of 6). The Navigator and the smart Navigator (trips through up to 3 outposts, raises anticipated) at every seat, 25 games per setting; a duel of the two, 5 games per setting and seating. Results in `results/economics.md`.

Navigator at every seat, columns 2 / 3 / 4 / 5 players:

| Variant | Credits per game, all players | Returns to the Earth per player | Mean fare | Setup outposts never serviced, % | Oldest outpost at the end, mean over games, rounds |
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
