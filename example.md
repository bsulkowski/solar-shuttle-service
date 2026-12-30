# S³: Solar Shuttle Service – example game

*[Polish version](example_pl.md)*

One whole game: 4 players, 36 rounds. It shows the [rules](rules.md) at work, including those that are rarely needed. The most interesting scenes are described here; the [turn-by-turn log](engine/examples/sample-game.md) has everything: moves, fuel, draws and fare raises.

The game grew out of one played by four Navigators of the [engine](engine/README.md). Some turns were changed by hand to fit more situations into a single game, so the captains sometimes make mistakes. The engine has checked that every turn follows the rules.

Belt hexes are named as when drawing outposts: 4/8 is sector 4, hex 8. Positions on the inner rings are given as an hour.

## The captains

They sit in this order, to the left. Ada starts as the Master of the Spheres, carries out the first neutral turn and passes the token on, so in round 1 Bruno plays first and Ada last.

| Captain | Style | Credits | Outposts | Dockings at the Earth |
|---|---|---|---|---|
| Ada | careful, returns to the Earth at a good moment | 243 | 14 | 2 |
| Bruno | never returns, lives on emergency refuelling in the belt | 214 | 13 | 0 |
| Celina | flies far and fast for the highest fares | 285 | 12 | 1 |
| Daniel | takes one more outpost even when it is time to return | 248 | 12 | 2 |

## Leaving the Earth

- **Straight to the belt (round 1, Celina).** The Earth is at 11 o'clock. Celina accelerates once, away from the Sun. In round 2 the orbital movement carries her one hex along with ring 3, and she reaches 11/1, brakes and earns 20. The flight took 2 rounds and 2 units of fuel.
- **Ahead of the Earth (round 1, Ada and Daniel).** Both leave in the direction in which the Earth orbits. Ada flies straight on and stops at 9/5 in round 3. Daniel turns away from the Sun in round 2 and stops at 10/4 in round 3.
- **Speeding up (round 2, Bruno).** He leaves like Celina, but in the second round accelerates to speed 2. In round 3 he slows down, brakes and services 11/3.
- **With a ride (rounds 18–20, Daniel).** He stays at the station, which carries him from 3 o'clock to 1, and leaves only at the end of his turn in round 18. Then he overtakes the Earth along ring 2, and the orbital movement carries him to the other side of the Sun, to sector 6.

## Returning to the Earth

- **Towards the oncoming Earth (rounds 13–16, Celina).** She enters ring 3 and flies against the orbital movement at speed 2. She meets the Earth at 5 o'clock and docks with empty tanks.
- **With a turn at the last moment (rounds 15–17, Daniel).** He flies along the belt, and when the Earth reaches 3 o'clock, he turns towards it and brakes. He too ends with empty tanks.
- **Touch-and-go (rounds 14–18, Ada).** She waits in the belt on emergency refuelling, then accelerates to speed 2. In round 17 she reaches the Earth's hex but cannot stop in time: she only slows down to 1. In round 18 she moves along with the Earth, brakes before moving, docks, refuels to full and leaves in the same turn.
- **The cheapest way (rounds 27–29, Ada).** She waits a round for the right moment, accelerates once towards the Sun and falls onto ring 2 just as the Earth arrives at 3 o'clock. The whole return costs 2 units of fuel.

## The race for 4/8 (rounds 16–21)

1. **Round 16.** Bruno services 3/8 for 25 but is left without fuel. Three hexes away is outpost 4/8. In round 17 its fare rises from 25 to 32, the highest on the board.
2. **Rounds 17–18.** Bruno takes on emergency fuel, 1 unit per round. Celina leaves the Earth with full tanks and accelerates to speed 2.
3. **Round 19.** Bruno has 2 units by now, exactly what the flight to 4/8 costs, and sets out at once. He will get there in round 21, and in that round he plays before Celina. If she flew at speed 2 at most, he would win. Right after him, Celina accelerates to 3, flies 3 hexes at once and starts braking after the move.
4. **Round 20.** Bruno sees that Celina will be there in this very round. There is no point in flying on, so he brakes at 4/6 and takes 20. Celina slows down, brakes and services 4/8 for 32.
5. **Rounds 21–22.** Celina stays where she is on emergency refuelling, because waiting pays: in round 22 the Earth arrives at 5 o'clock and the fare of the neighbouring 5/6 rises from 25 to 32. Then she collects it.

Speed 3 cost Celina 2 units of fuel more than the fastest flight at speed 2 and gave her one round. That round decided the race.

## Emergency refuelling in the belt

Bruno spends 12 rounds on it. He never returns to the Earth: he stops at an outpost, usually collects 2 units in 2 rounds and hops to the next. It works, but he ends with the lowest score.

Refuelling requires a full turn of stopover. In round 15 Ada stands still at the start of her turn but accelerates at its end, so she gets nothing.

## Emergency delivery and the lost licence (rounds 27–33, Daniel)

1. **Round 27.** The Earth is near, at 7 o'clock, but Daniel prefers to service 7/6 for 32. He has 3 units of fuel left, and the Earth moves away.
2. **Rounds 28–30.** He sets off towards the Sun all the same, too early. He reaches ring 3 and brakes with 1 unit of fuel while the Earth is at 1 o'clock. On rings 2 and 3 there is no emergency refuelling but a delivery from the Earth: a top-up to 4, and the licence card is handed in.
3. **Round 31.** Ring 3 would carry him further away, so Daniel returns to the belt and stops at 7/1. There is an outpost there, but without the card he cannot service it. The outpost stays on the board.
4. **Rounds 32–33.** He flies to meet the Earth at 7 o'clock, docks, refuels to full and gets the card back.

Daniel could have avoided this: had he stopped in the belt in round 29, at 8/1, and used emergency refuelling, he would have reached the Earth in the same round 33, with his licence card.

## Smaller situations

- **A new outpost under the shuttle.** In round 3 Bruno services 11/3, and the dice point to the same hex. He services it again at the start of his turn in round 4, before leaving. In round 24 Ada draws an outpost exactly where Daniel is standing, and he makes use of it at once.
- **Two outposts in one turn.** In that same turn in round 4, Bruno also hops to 10/7 and earns 26 in all.
- **Waiting raises the price.** 4/8 starts with a fare of 16. Before Celina gets there, it is raised three times: 20, 25, 32.
- **The last rounds.** Fuel for the way home is no longer needed. In round 34 Celina collects 1 more unit, and in round 35 she spends everything on 8/7 for 32.
- **The end.** In round 36 the Earth returns to 1 o'clock for the sixth time and the counter shows 7. The players finish the round and compare their results.
