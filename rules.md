# S³: Solar Shuttle Service – rules

*[Wersja polska](rules_pl.md)*

## Goal of the game

The players are captains of space shuttles running between the Earth and the asteroid belt. The goal of the game is to earn as many Solar Credits as possible by servicing outposts in the belt.

The game is for 2–5 players.

## Components

- the [Hayabusa](https://github.com/bsulkowski/hayabusa) board (the inner Solar System),
- planet pieces: the Earth and Mars,
- a shuttle piece for each player and a speed marker,
- outpost pieces: 30 each of white, yellow and orange, and rings: 30 each of red and purple,
- three d6 for each player – the fuel tanks,
- a d12 and a d8 – for drawing outposts,
- the Master of the Spheres token,
- a d6 – the Earth orbit counter,
- an outpost service licence card for each player – with the fare table,
- Solar Credit tokens: 25 × 1, 20 × 5, 25 × 20 and 20 × 100.

## Setup

1. Place the Earth and Mars at 1 o'clock. Place the orbit counter – a d6 – showing 1 on the picture of the Earth by the station space.
2. Each player places their shuttle on the Earth's station space, sets three d6 to 6 – full tanks, 18 units of fuel – and takes a licence card.
3. The Master of the Spheres token goes to the player who is first to point correctly in the direction of north. A compass decides; if nobody points exactly, the closest one wins.
4. The players take turns drawing outposts in the asteroid belt – the Master of the Spheres starts, then the other players to the left; each draws 6: two white (fare 10), two yellow (13) and two orange (16). The hex is drawn with the d12 and d8, as described by the [board](https://github.com/bsulkowski/hayabusa/blob/main/docs/board.md#random-placement-of-objects): the d12 is the sector, the d8 the hex within the sector; a 4 in an odd sector means rolling both dice again. If the result is a hex that already has an outpost, roll again as well.
5. Each player starts with no credits. Credits are not spent on anything – they only track earnings. Tokens may be exchanged at the bank at any time for other denominations of the same total.

## Round sequence

A round corresponds to about 87 days.

1. **Neutral turn.** The player with the Master of the Spheres token:
   - moves the Earth and Mars along their orbits (the Earth 2 hexes, Mars 1 hex) – Mars has no function in the game, it only shows how its ring moves,
   - when the Earth returns to 1 o'clock, turns the orbit counter up by 1,
   - raises the fares of the outposts in the two sectors nearest the Earth by one level: when the Earth is at h o'clock, these are sectors h and h+1 (the Earth at 1 o'clock → sectors 1 and 2),
   - passes the token to the player on the left.
2. **Players' turns.** The player who has just received the token starts, then the other players to the left. The Master of the Spheres who carried out the neutral turn plays last. In the next round, the new holder of the token carries out the neutral turn.

## A player's turn

1. **Orbital movement.** The shuttle moves together with the ring it is on; the speed marker moves with it. In the asteroid belt (rings 4–6) nothing moves. A shuttle on the Earth's station space moves together with the Earth; when leaving, at the start of its turn it returns to the Earth's hex instead of orbital movement.
2. **Own movement** according to the board's reference model:
   - the shuttle has an own speed of 0–2 hexes per round in any direction,
   - during the turn the speed may be changed twice, each time by at most 1 hex in any direction: once before moving and once after moving,
   - each hex of speed change costs 1 unit of fuel; flying at a constant speed costs nothing,
   - between the changes the shuttle moves by its speed,
   - a speed above 2 is forbidden, and ring 1 is closed.

Examples: a hop of 1 hex (+1, move, −1) costs 2; accelerating from a standstill to speed 2 costs 2; braking from speed 2 to a stop after one hex costs 2. More examples: [example routes](https://github.com/bsulkowski/hayabusa/blob/main/docs/routes.md).

### Flight regulations

- There must always be at least as much fuel as the shuttle's speed – so that it can always stop.

### Docking

- A shuttle is docked when it has speed 0 on the target hex – at the start of the turn, at the end, or in between (a touch-and-go stop: −1 before moving, docking, +1 after moving).
- At the Earth, a docked shuttle is placed on the station space.
- Servicing an outpost is a short action: a touch-and-go stop is enough.
- Emergency refuelling is a long action: it requires a full turn of stopover – the shuttle has speed 0 and does not change it at all.

## Fuel

- The fuel supply is the sum of three d6 – three tanks. An empty tank: the die is removed.
- At the Earth's station you refuel to full (18), free of charge.
- In the asteroid belt: emergency refuelling, 1 unit per full turn of stopover.
- On the inner rings: a shuttle that stops with less than 4 units of fuel immediately receives a free emergency fuel delivery from the Earth – topped up to 4.
- After an emergency delivery, the player hands in their outpost service licence card: until they dock at the Earth's station and get the card back, they receive no payment from outposts.

## Outposts and payments

1. A shuttle that docks on an outpost's hex services it: the player receives the outpost's fare in Solar Credits.
2. The piece of the serviced outpost is removed from the board and a new outpost is drawn at once, in the same way as during setup. The new outpost gets fare 10 (white piece). If the draw hits a hex that already has an outpost, roll again.

## Fares

An outpost's fare depends on the colour of its piece and its ring (fares according to [HSN](https://github.com/bsulkowski/human-scale-numbers)). The same table is on the licence card.

| Piece | no ring | red ring | purple ring |
|-------|---------|----------|-------------|
| white | 10 | 20 | 40 |
| yellow | 13 | 25 | 50 |
| orange | 16 | 32 | 64 |

Raising a fare by one level: white → yellow → orange → white with the next ring up (no ring → red → purple).

## End of the game

The game lasts 30 rounds – 5 orbits of the Earth. When the orbit counter shows 6, that round is the last.

The goal of the game is to earn as many credits as possible. At the end each player compares their result with the others – the game does not determine a single winner.
