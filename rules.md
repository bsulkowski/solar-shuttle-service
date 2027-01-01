# S³: Solar Shuttle Service – rules

*[Wersja polska](rules_pl.md)*

## Goal of the game

The players are captains of space shuttles running between the Earth and the asteroid belt. The goal of the game is to earn as many Solar Credits as possible by servicing outposts in the belt.

The game is for 2–5 players. A whole game, with the more interesting situations described, is shown in the [example game](example.md).

## Components

- the [Hayabusa](https://github.com/bsulkowski/hayabusa) board (the inner Solar System),
- planet pieces: the Earth and Mars,
- a shuttle piece for each player and a speed marker,
- outpost pieces: 25 each of white, yellow and orange, and rings: 20 red and 10 purple,
- three d6 for each player – the fuel tanks,
- a d12 and a d8 – for drawing outposts,
- the Master of the Spheres token,
- a d12 – the Earth orbit counter,
- a carrier licence card for servicing outposts for each player – with a summary of the fares and room for the three fuel dice ([sheet for printing](cards/cards.pdf), together with the title card of the game),
- Solar Credit tokens: 25 × 1 (copper), 20 × 5 (silver), 25 × 20 (gold) and 20 × 100 (light blue).

## Setup

1. Place the Earth and Mars at 1 o'clock. Place the orbit counter – a d12 – showing 1 on the picture of the Earth by the station space.
2. Each player places their shuttle on the Earth's station space, takes a licence card and puts three d6 set to 6 on it – full tanks, 18 units of fuel.
3. The Master of the Spheres token goes to the player who is first to point correctly in the direction of north. A compass decides; if nobody points exactly, the closest one wins.
4. The players take turns drawing outposts in the asteroid belt – the Master of the Spheres starts, then the other players to the left; each draws all their 4 at once: two white (fare 10), one yellow (13) and one orange (16). The hex is drawn with the d12 and d8, as described by the [board](https://github.com/bsulkowski/hayabusa/blob/main/docs/board.md#random-placement-of-objects): the d12 is the sector, the d8 the hex within the sector; a 4 in an odd sector means rolling both dice again. If the result is a hex that already has an outpost, roll again as well.
5. Each player starts with no credits. Credits are not spent on anything – they only track earnings. Tokens may be exchanged at the bank at any time for other denominations of the same total.

## Round sequence

A round corresponds to about 87 days. Every round, the first one included, starts with the neutral turn – in the players' first turns the Earth already stands at 11 o'clock.

1. **Neutral turn.** The player with the Master of the Spheres token:
   - moves the Earth and Mars along their orbits (the Earth 2 hexes, Mars 1 hex) – Mars has no function in the game, it only shows how its ring moves,
   - when the Earth returns to 1 o'clock, turns the orbit counter up by 1,
   - raises by one level the fares of the outposts in the two sectors nearest the Earth and in the two sectors on the opposite side of the Sun: when the Earth is (after its move) at h o'clock, these are sectors h and h+1, and h+6 and h+7 (the Earth at 1 o'clock → sectors 1 and 2, and 7 and 8; in the first round: 11 and 12, and 5 and 6),
   - passes the token to the player on the left.
2. **Players' turns.** The player who has just received the token starts, then the other players to the left. The Master of the Spheres who carried out the neutral turn plays last. In the next round, the new holder of the token carries out the neutral turn.

## A player's turn

1. **Orbital movement.** The shuttle moves together with the ring it is on; the speed marker moves with it. In the asteroid belt (rings 4–6) nothing moves. A shuttle on the Earth's station space moves together with the Earth; when leaving, at the start of its turn it returns to the Earth's hex instead of orbital movement.
2. **Own movement** according to the board's reference model:
   - the shuttle has an own speed: as many hexes per round as it manages to accelerate to, in any direction,
   - during the turn the speed may be changed twice, each time by at most 1 hex in any direction: once before moving and once after moving,
   - each hex of speed change costs 1 unit of fuel; flying at a constant speed costs nothing,
   - between the changes the shuttle moves by its speed,
   - the second change is chosen after the effects of the move and of docking, e.g. seeing a newly drawn outpost,
   - the shuttle flies in a straight line; ring 1 is closed, to flying over it too, and a move may not go beyond ring 6 – the edge of the board (when the line runs along the edge between two hexes, both count),
   - several shuttles may stand on one hex; shuttles do not block one another.

Examples: a hop of 1 hex (+1, move, −1) costs 2; accelerating from a standstill to speed 2 costs 2; braking from speed 2 to a stop after one hex costs 2; accelerating to 3 and braking to a stop costs 6. More examples: [example routes](https://github.com/bsulkowski/hayabusa/blob/main/docs/routes.md).

### Flight regulations

- After every speed change, in the middle of the turn too, there must be at least as much fuel as the shuttle's speed – so that it can always stop.
- The shuttle must be able to stop in time. The second speed change may only be one after which it can still brake – in its next turn or over several turns – without entering ring 1 or leaving the board. Fuel alone does not guarantee this, as the shuttle has to move between its two changes.

In one turn the shuttle can slow down by 2 at most, so the faster it flies, the more room it needs. In the belt, braking straight ahead:

| Speed at the start of the turn | 1 | 2 | 3 | 4 | 5 |
|---|---|---|---|---|---|
| Distance to a stop, hexes | 0 | 1 | 2 | 4 | 6 |
| Fuel | 1 | 2 | 3 | 4 | 5 |

There is no speed limit, but the board is small: in practice, flying faster than 3 is exceptional, and faster than 5 impossible.

### Docking

- A shuttle is docked when it has speed 0 on the target hex – at the start of the turn, at the end, or in between (a touch-and-go stop: −1 before moving, docking, +1 after moving). A shuttle already standing still at the start of its turn docks too – it services, for example, an outpost drawn on its hex since its previous turn. A docking that lasts the whole turn counts once.
- At the Earth, a docked shuttle is placed on the station space.
- Servicing an outpost and refuelling at the Earth are short actions: a touch-and-go stop is enough. On a touch-and-go stop at the Earth, the shuttle refuels before its second speed change.
- Emergency refuelling is a long action: it requires a full turn of stopover – the shuttle has speed 0 already at the start of the turn and does not change it at all. Servicing an outpost at the start of the turn does not interrupt the stopover.

## Fuel

- The fuel supply is the sum of three d6 – three tanks. An empty tank: the die is removed.
- At the Earth's station you refuel to full (18), free of charge.
- In the asteroid belt (rings 4–6): emergency refuelling, 1 unit per full turn of stopover, up to 18.
- On the inner rings (2 and 3, outside the Earth's hex): a shuttle that stops – at any moment of its turn, on a touch-and-go stop too, or standing still from its start – with less than 4 units of fuel immediately receives a free emergency fuel delivery from the Earth – topped up to 4.
- After an emergency delivery, the player hands in their outpost service licence card (the die with the fuel stays with them): until they dock at the Earth's station and get the card back, they cannot service outposts – docking at an outpost gives them nothing, and the outpost stays on the board.

## Outposts and payments

1. A shuttle that docks on an outpost's hex services it: the player receives the outpost's fare in Solar Credits. If several shuttles fly to the same outpost, the one that docks first services it.
2. The piece of the serviced outpost is removed from the board and a new outpost is drawn at once, in the same way as during setup. The new outpost gets fare 10 (white piece). If the draw hits a hex that already has an outpost, roll again.

## Fares

An outpost's fare depends on the colour of its piece and its ring (fares according to [HSN](https://github.com/bsulkowski/human-scale-numbers)). The same fares, in the order of raising, are on the licence card too.

| Piece | no ring | red ring | purple ring | both rings |
|-------|---------|----------|-------------|------------|
| white | 10 | 20 | 40 | 80 |
| yellow | 13 | 25 | 50 | 100 |
| orange | 16 | 32 | 64 | 125 |

Raising a fare by one level: white → yellow → orange → white with the next ring up (no ring → red → purple → both at once). Every outpost is raised once per 3 rounds. Above 125 the fares go on rising by HSN (160, 200…), but in practice this hardly ever happens, as somebody services such an outpost earlier.

If the rings or the pieces of some colour run out, use any other marker in place of the missing one, e.g. a credit token.

## End of the game

The game lasts 30 rounds – 5 orbits of the Earth. Before the game you can agree on a longer one. Estimated playing time, without setup:

| Game | Rounds | Earth orbits | Counter in the last round | 2 players | 3 players | 4 players | 5 players |
|------|--------|--------------|---------------------------|-----------|-----------|-----------|-----------|
| normal | 30 | 5 | 6 | 1 h | 1½ h | 1¾ h | 2¼ h |
| long | 36 | 6 | 7 | 1¼ h | 1¾ h | 2 h | 2½ h |
| very long | 48 | 8 | 9 | 1½ h | 2¼ h | 2¾ h | 3½ h |

When the orbit counter shows the number in the table – one more than the number of orbits – that round is the last.

The goal of the game is to earn as many credits as possible. At the end each player compares their result with the others – the game does not determine a single winner.
