# S³: Solar Shuttle Service – notes

*[Wersja polska](notes_pl.md)*

Game mechanics – decisions and their rationale. The rules for players, step by step, are in [rules.md](rules.md), the game world and its tone in [world.md](world.md), random events in [events.md](events.md).

The current version of the rules is a draft for the first playtests: without random events and without narrative inserts.

## Board and pieces

- Board: [Hayabusa](https://github.com/bsulkowski/hayabusa) – the game uses its physics, flight model and 3D pieces. General ideas for game themes and components are in the [board repository](https://github.com/bsulkowski/hayabusa/blob/main/docs/ideas.md).
- Pieces: dedicated ones (3D-printable models) or universal ones – from the separate Universal Board Game Pieces project.
- Solar Credit tokens: a custom 3D-printable model (a faceted dodecagon with a hexagon and the denomination in the middle).
- Mars does not affect the course of the game, but its position is tracked: it reminds players and makes visible how movement on Mars's orbit (1 hex per round) differs from the Earth's orbit (2 hexes).

## Mechanics

### Players and shuttles

- The goal of the game is to earn as many credits as possible. Determining a single winner is not needed for anything: competition is there to provide pressure and a point of reference for optimising one's result, not to divide players into winners and losers.
- 2–5 players.
- Each player is the captain of one shuttle, which starts at the Earth's space station.
- Shuttles fly according to the [reference model](https://github.com/bsulkowski/hayabusa/blob/main/docs/board.md#reference-model) of the Hayabusa board.

### Fuel

- Tank: 18 units – 3 tanks of 6.
- Refuelling at the Earth: to full, free of charge.
- Emergency refuelling in the asteroid belt: 1 unit per full turn docked. With an 18-unit tank and refuelling at 1 per turn, a trip to the Earth is clearly more worthwhile than emergency refuelling (with refuelling at 2 per turn it came out roughly even).
- Lore of emergency refuelling and of the ship's resources: [world.md](world.md#emergency-refuelling-and-the-ships-resources).
- The game tracks only propellant – the rest need not be a concern, because in practice the fuel limits force regular returns to the Earth.
- Additional flight regulations:
  - there must be at least as much fuel as the ship's speed – so that it can always stop,
  - the shuttle must be able to stop in time, without entering ring 1 or leaving the board.
- No speed limit, as in the board's reference model (since version 1.0.2):
  - freedom of decision and minimalism: a restriction without a justification is redundant; fuel and braking keep the speed in check by themselves,
  - physics does not call for a limit either: the cost of flights at speeds 3–5 agrees with the board's model as well as at 1–2 (checked with its tools),
  - flying fast pays off from about 5 hexes: it usually saves a round for 1–2 units of fuel more,
  - in the [simulation](engine/bench/README.md#flying-without-the-speed-limit) players fly faster than 2 about once per game, and earnings hardly change – such flights are rare but spectacular, and can decide a race for an attractive fare.
- No ban on stopping without fuel on the inner rings (lifted: it could leave a shuttle that flew too close to the Sun with no legal move).
- Emergency refuelling from the Earth: a shuttle that stops on an inner ring with less than 4 units of fuel receives fuel sent from the Earth (not from water mined from an asteroid) – topped up to 4:
  - help arrives at once – it is usually known a few turns in advance that the ship will get stuck, so the expedition with fuel is planned ahead,
  - a smaller ship arrives, flying only on the inner rings, with a small amount of fuel – a kind of "spare tyre", just enough to reach the Earth,
  - proper refuelling away from the Earth on request is out of the question, even for an extra fee – the aim is to force the ship to reach the Earth and to make that possible (in the game world, for reasons other than just fuel),
  - no fee – the time lost on manoeuvres is felt anyway,
  - threshold 4 instead of 0: a shuttle with a remnant of fuel that is not enough to get back does not have to burn it off on purpose first.
- After an emergency delivery from the Earth, the ship loses its outpost service licence until it visits the Earth and completes a mandatory navigation course – until then it cannot service outposts: docking at one gives nothing and the outpost stays on the board (were it serviced without payment, a captain without the card could clear away the outposts the others are flying to). This discourages clever captains who would like to shuttle only between Mars's ring and the asteroids. Instead of a marker – an outpost service licence card (with the fare table as a cheat sheet): after emergency refuelling the player loses it until the visit to the Earth.
- How much fuel is needed to reach the Earth's station from any place on the inner rings (calculated in the reference model, the shuttle at speed 0, every position of the Earth):
  - the Earth's ring (2): from 2 to 4 units; with 4 units at most 5 rounds (about 3 on average),
  - Mars's ring (3): 2 units are always enough, but waiting for the Earth can take up to 8 rounds; with 4 units at most 5 rounds (about 3 on average),
  - so 4 units are always enough, from both rings – one rule for both, with no separate treatment of Mars's orbit.
- Flying at speed 1 against the direction of Mars's orbital motion means effectively standing still in one place on the board – once the ship stops, the emergency delivery from the Earth resolves it.
- The course on the Earth costs nothing in the game – docking alone is enough. A player who has to refuel in an emergency is already struggling; there is no point in punishing them further.

### Turn order

- The player with the **Master of the Spheres** token carries out the neutral turn, then passes the token to the player on the left. That player takes their turn, followed by the other players.
- So in each round the role of Master of the Spheres passes to the next player, and the Master is also the last player to take a turn in the round.
- Purposes of the rotating Master of the Spheres role:
  - spreading the administrative work of swapping pieces among the players,
  - evening out an unfair turn order – otherwise one player would always be the first to fly somewhere during the round, especially after a fare has been raised.
- The player who has just been first is last in the next round, so they wait almost twice as long for their turn – but as a consolation, halfway through that wait they have the honour of being Master of the Spheres.

### Outposts and earnings

- Players earn Solar Credits for servicing outposts in the asteroid belt. The ship's cargo is not tracked.
- At the start of the game, outposts to visit are drawn (4 × the number of players) and marked with pieces on the board. After an outpost has been serviced, another one is drawn, so that the number of outposts stays constant throughout the game.
- Each outpost has a fare, paid to the player who visits it.
- When docking at an outpost, first the random event, only then the outpost service: the event may affect the amount of the payment, and in an extreme case the service does not happen (a change of location, a queue at the airlock, etc.).
- A new outpost drawn onto a hex that already has an outpost: the roll is repeated.
- The game does not track when the ship returns from the outpost to the Earth – with limited fuel it is known that sooner or later it will.
- Assumption: emergency refuelling and circling around a nearby area of the belt are meant to be hardly worthwhile. Such exploitation quickly exhausts the high fares, and those grow everywhere else. Few of the outposts are "plums" with a high fare.
- Why 4 per player and not 6: in the playtests most of the time went into very short flights to neighbouring outposts. With sparser outposts and faster raises the mean flight in the belt grows from 2 to 3 hexes, and fares of 32 and more make up every third service instead of every seventeenth ([engine](engine/bench/README.md#fewer-outposts-on-the-board), simulations for 4 players).

### Fares

- Fares follow [HSN](https://github.com/bsulkowski/human-scale-numbers), from 10 upwards (12.5 rounded to 13).
- Outposts at the start of the game: half with fare 10, a quarter each with fares 13 and 16.
- Outposts drawn during the game get the lowest fare, 10.
- Fare growth: every round the outposts in the 2 sectors nearest the Earth and in the 2 sectors on the opposite side go up 1 HSN level (the Earth at 1 o'clock → sectors 1, 2, 7 and 8).
- Over a longer time this gives:
  - every 3 rounds – all outposts up 1 level (apart from those that appeared in the meantime),
  - every ~2 years of game time (9 rounds) – fares double.
- Purpose: a single forgotten outpost at the "end" of the asteroid belt eventually becomes relatively tempting to visit.
- Lore of the fare raises and how to explain it in the rulebook: [world.md](world.md#fare-raises).
- Fares exactly by HSN – the ring multiplier (×2, ×4, ×8) is only an approximation. They are marked by the colour of the piece and the ring; in the rulebook as a 3 × 4 table, on the licence card as coloured circles with rings, linked by arrows in the order of raising. The table:

| Piece | no ring | red ring | purple ring | both rings |
|-------|---------|----------|-------------|------------|
| white | 10 | 20 | 40 | 80 |
| yellow | 13 | 25 | 50 | 100 |
| orange | 16 | 32 | 64 | 125 |

- In 30 rounds an outpost can be raised at most 10 times, so in theory a fare reaches 160. In the engine's simulations the highest fare on the board is usually 50–80. 100 and 125 are rare, and 160 came up once, in a game of 48 rounds. So the card and the table end at 125. Fares of 80–125 are marked with both rings at once, without new components.
- Number of components: 25 pieces of each colour, 20 red and 10 purple rings (numbers by HSN). In the engine's simulations (2–5 players, 30 and 48 rounds) players who plan their routes had at most 14 pieces of one colour, 15 red and 7 purple rings on the board at once; the rest is a reserve for beginners. If even that runs out, a substitute marker is enough.
- The pace of the raises: 2 sectors by the Earth and 2 on the opposite side, twice as fast as up to version 0.7. The rule still rests on the Earth's position alone, so it is clear to the players, and far outposts become worth a flight sooner.

### Game length

- 30 rounds – 5 orbits of the Earth, for every number of players; a longer game to choose from: 36 or 48 rounds, with the estimated playing time given. Any balance adjustments after playtests.
- Why 30: the players should have time to see how the economic pressure works on the whole system, and to return to the Earth for fuel at least once. According to the [engine](engine/bench/README.md#a-shorter-game), with the faster raises the waiting of the outposts settles after about 24 rounds already, but in a game of 24 rounds every fifth to every fourth captain never returns. In 30 rounds nearly everyone does.
- Up to version 0.7 the game lasted 36 rounds, with 6 outposts per player and raises only by the Earth. The games dragged on.
- Rejected: the number of rounds inversely proportional to the number of players (60, 42, 30, 24 rounds for 2–5 players) – it evened out the pool of credits, but with 5 players the game was too short for this effect.
- Estimates: one trip from the Earth to the belt and back is about 15–25 rounds, so in 30 rounds each player usually returns to the Earth once, and in 48 twice. Playing time: about 45 s per player turn and 30 s per neutral turn, so a round takes about 2 min with 2 players, 3.5 min with 4 and over 4 min with 5 (to be checked in playtests).
- Orbit counter: a d12 placed on the picture of the Earth (a d6 is not enough, as in the last round the counter may show 7 or 9); the Master of the Spheres turns it when the Earth returns to 1 o'clock.

### Tracking

- Fuel and earnings: suitable tokens or a track on the board.
- S³ tracks cannot be on the board – Hayabusa is a board for various games. The player mat is the licence card ([sheet for printing](cards/cards.pdf), 95 × 94 mm): a summary of the fares and room for three fuel d6 of 16 mm. The card reminds of the basic rules, not of the exceptions, and is meant to encourage, not to scare.
- Fuel: the sum of three d6 – the contents of 3 propellant tanks; this matches well the ship models from the Hayabusa board, which have threefold symmetry. "0" in a tank: removing the die from the card uncovers a printed zero.
- Denominations of 1, 5, 20, 100 instead of the 1, 2, 5, 10, 20, 50, 100 usual around the world:
  - with four denominations each has its own colour (copper, silver, gold, shiny light blue), recognisable at a glance; seven colours would look garish, and in a single colour the denominations would get mixed up,
  - an unusual set, unlike today's money, suits the pulp style,
  - the usual denominations would need only slightly fewer tokens per payout: 2.1 instead of 2.9 on average (computed on simulated games).
- Settling earnings needs small denominations anyway, because the differences between consecutive levels are small (10, 13, 16, 20, 25) – one has to be able to count to the unit. Denominations: 1, 5, 20, 100; number of tokens: 25 × 1, 20 × 5, 25 × 20, 20 × 100. With strict exchanging, e.g. 4 × 5 = 20 ones would be enough (all in use only when each of 5 players has a remainder of 4), but players are not forced to exchange to the optimal breakdown whenever possible – on average players need about 2 × 5 = 10 ones. Estimated earnings: about 200–250 credits per player in 30 rounds, the whole pool with 5 players about 1000–1500 (to be checked in playtests).

### Random events

- They add colour to the game but do not disturb the optimisation economy much – their effect on play is meant to be mild.
- No requirement of a "mirror" (a positive counterpart of the same weight) for every event with an effect.
- All event ideas – in a single table: [events.md](events.md). At this stage without mapping to roll results and without a clear division into positive and negative events and "near miss" stories.
- Delayed effects (acting at the next opportunity) need a marker showing whom they affect.
- One random event system, only when docking at an outpost.
- Considered and set aside: separate event groups for powered manoeuvres, and global events (in the neutral turn there would be no way to choose which outpost they affect).
- Roll: both dice from the game at once, d8 and d12, plus a table describing the events:
  - d12 = 12 – a positive event,
  - d12 = 1 – a negative event,
  - d8 – the kind of event; not all values need to be active.
- A narrative effect for free: a d12 other than 1 and 12 also means something. If, for example, d8 = 4 is a software update, then a d12 without a trigger means that the update had no significant effect on the manoeuvre.
- Descriptions for all results, including neutral ones – a different one for each combination. That way they rarely repeat, so it is not boring, and they add atmosphere:
  - for a given d8 value the texts stay around one theme – migrants, the captain, fuel, etc.,
  - d12 = 2 or 11 – a story of a near miss: a hair's breadth from a disaster, or from a great result that would have affected the game,
  - intermediate d12 values – the game's lore served in pieces: corporate propaganda documents, stories of compliance training, audits carried out, interesting stories from life on the outposts.
- Barely significant events may have an effect of adding or removing a few credits (e.g. a fine for some absurd irregularities found during an audit). Compared with the fares for visiting outposts it hardly matters, yet it is a gentle signal.
- For now we collect interesting material without assigning it to specific roll values – it will be arranged later. The important division: heavy effect, light effect or no effect; plus positive and negative effects.
- An event description has 3 fixed parts:
  - an official heading (one sentence) – the corporation's point of view,
  - a casual explanation – from the point of view of an ordinary person (this matters especially for neutral events, e.g. a description of how splendidly the corporate police forces pacified a mutiny at an outpost),
  - a short technical note on the effect – in the language of the game rules.
- The tone may be deliberately contrary – e.g. the heading suggests a success, while the effect is negative.
- Room for role-play: descriptions do not address the player directly and do not point out that they may add something – they subtly leave room for the players' creativity. No breaking of the fourth wall: e.g. for the colour of the year the captain has no say in choosing it, so the description talks about a new colour without naming it; at the childbirth the parents ask the captain for a name, and the description does not give the name.
- Lite version: rolling the dice and reading the result from a booklet. Boxed version: dedicated cards (96 cards can still be shuffled sensibly).
- Considered and set aside alternative: drawing a card from a deck of random events.
