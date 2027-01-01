# Ambiguity Register

*[Wersja polska](AMBIGUITIES_pl.md)*

Places where the [rules](../rules.md) (v0.5) could be read more than one way, or said nothing, and the engine had to pick a reading. The code marks each spot with its number (`#P1`, …).

The engine implements the rules as they stand. Where they are ambiguous, it adopts a reading and records it here. Once the author decides, the clarifications go into the rules, and from then on the engine follows the rules text.

**Synced into the rules in v0.5** (2026-12-27): every reading below was approved by the author as it stands and is now in the rules text; P14 concerns the engine only. Since then the rules text is the reference; new ambiguities are added here and synced the same way.

*Outcome* marks readings that can change the result of a game.

## Setup and rounds

### P1. Order of the setup draws

- **Where:** Setup, point 4 ("The players take turns drawing outposts … each draws 6").
- **Readings:** (a) each player draws all four in turn; (b) one outpost at a time, around the table, until everyone has four.
- **Adopted:** (a).
- **Why:** it reads more naturally, and the order changes nothing for the players: the hexes are random either way.
- **Code:** `state.ts` `createGame`.

### P2. The neutral turn of the first round — *outcome*

- **Where:** Setup, point 1; Round sequence, point 1.
- **Readings:** (a) the first round starts with a neutral turn like every other, so in the players' first turns the Earth is already at 11 o'clock and sectors 11, 12, 5 and 6 are raised; (b) the first round has no neutral turn, the Earth stays at 1 o'clock.
- **Adopted:** (a). The fare raise uses the Earth's hour after its move.
- **Why:** the rules list no exception. Reading (a) also gives exactly 6 rounds per orbit: the Earth returns to 1 o'clock in the neutral turns of rounds 6, 12, 18 and so on, so the counter shows 6 in round 30, the last. With (b) that would be round 31.
- **Code:** `engine.ts` `neutralTurn`.

### P14. The first Master of the Spheres

- **Where:** Setup, point 3 (pointing to north).
- **Adopted:** outside the engine: the option `firstMaster`, seat 0 by default.

## Flight

### P5. The edge of the board

- **Where:** A player's turn, point 2. The rules close ring 1 and say nothing of the outer edge.
- **Readings:** (a) a move may not pass beyond ring 6; (b) a shuttle may leave the board.
- **Adopted:** (a).
- **Flying over:** every hex on the straight line of the move counts, and both when it runs along the edge between two hexes. This goes for the closed ring 1 too.
- **Why:** the board ends there, and the board's own route search (`routes.py`) does the same. Leaving the belt outwards gains nothing.
- **Code:** `flight.ts` `moveAllowed`.

### P6. No flying into a dead end

- **Where:** Flight regulations ("at least as much fuel as the shuttle's speed – so that it can always stop").
- **Problem:** fuel alone does not guarantee a stop. A shuttle heading for ring 1 or the edge of the board may have no legal turn left: braking takes at least two changes, and the move between them would cross the closed ring.
- **Readings:** (a) a second change is allowed only if the shuttle can still stop, in its next turn or over several turns; (b) any change within the fuel rule is allowed, and the rules need a penalty for a shuttle with no legal turn.
- **Adopted:** (a).
- **Why:** it keeps the game going without a new rule, and it is what a careful captain does anyway. It rarely bites: every example route of the board is allowed, and from every reachable position a legal turn exists (tested). Up to version 0.6 there was a speed limit of 2 and one turn was enough; at speeds up to 2 both versions mean the same (tested too).
- **Code:** `flight.ts` `secondChanges`, `canStop`.

### P12. When the fuel rule is checked

- **Where:** Flight regulations ("always").
- **Adopted:** after each speed change, in the middle of the turn too, not only at its end.
- **Code:** `flight.ts`.

### P11. Several shuttles on one hex

- **Where:** the rules say nothing.
- **Adopted:** allowed; shuttles do not block one another. Two shuttles may dock at the same outpost; the first to dock services it.

## Docking

### P3. Speed 0 at the start of the turn — *outcome*

- **Where:** Docking ("at the start of the turn, at the end, or in between").
- **Readings:** (a) a shuttle standing still at the start of its turn (after orbital movement) docks there again: it services an outpost drawn on its hex since its last turn; (b) only a stop made during the turn docks.
- **Adopted:** (a), as the rules list the start of the turn. A docking that lasts the whole turn counts once.
- **Effect:** a new outpost may be drawn on the hex of a standing shuttle (the redraw rule covers only hexes with an outpost); that shuttle services it at the start of its next turn.
- **Code:** `engine.ts` `playerTurn`.

### P4. Refuelling at the Earth: short or long action — *outcome*

- **Where:** Docking (servicing is short, emergency refuelling long); Fuel ("At the Earth's station you refuel to full").
- **Readings:** (a) short: any docking at the Earth, a touch-and-go stop too, refuels to full and returns the licence card; (b) long: it needs a full turn of stopover.
- **Adopted:** (a). On a touch-and-go stop, the shuttle refuels before its second change.
- **Why:** the rules name only emergency refuelling as long, and the shuttle is placed on the station space on docking.
- **Code:** `core.ts` `dock`.

### P7. What counts as stopping for the emergency delivery

- **Where:** Fuel ("a shuttle that stops with less than 4 units of fuel").
- **Adopted:** any moment of docking on ring 2 or 3, outside the Earth's hex: a touch-and-go stop, a stop at the end, speed 0 at the start of the turn.
- **Code:** `core.ts` `dock`.

### P8. Docking on an outpost without the licence card — *outcome*

- **Where:** Fuel ("they receive no payment from outposts").
- **Readings:** (a) no service at all: the outpost stays; (b) the outpost is serviced, removed and redrawn, without payment.
- **Adopted:** (a).
- **Why:** the card is the licence to service outposts. Reading (b) would let a captain without the card clear away the outposts the others are flying to.
- **Code:** `core.ts` `dock`.

### P10. Emergency refuelling

- **Where:** Fuel; Docking ("a full turn of stopover – speed 0 and no change at all").
- **Adopted:** speed 0 at the start of the turn and no change in it, on ring 4–6; +1 at the end of the turn, up to 18. A turn on an outpost's hex counts too (the service at the start does not interrupt it). No emergency refuelling on the inner rings: there the delivery from the Earth applies.
- **Code:** `engine.ts` `playerTurn`.

## Fares

### P9. A raise beyond the top of the table

- **Where:** Fares (above 125 by HSN).
- **Adopted:** the fare stays at 1000.
- **Why:** it cannot happen. Each sector is raised twice per Earth orbit, so 10 times in a game of 30 rounds (up to 160) and 16 times in the longest one (48 rounds, up to 640).
- **Code:** `fares.ts` `raise`, `engine.ts` `neutralTurn`.

## The engine's interface

### P13. Two decisions per turn

- **Where:** A player's turn, point 2.
- **Adopted:** the player chooses the first change (with it the move), and only then the second, after anything the move brought about, such as an outpost drawn after a touch-and-go service. As at the table.
- **Code:** `decisions.ts`, `engine.ts`.
