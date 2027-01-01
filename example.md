# S³: Solar Shuttle Service – example game

*[Polish version](example_pl.md)*

One whole game: 4 players, 30 rounds. It shows the [rules](rules.md) at work, including those that are rarely needed. The most interesting scenes are described here; the [turn-by-turn log](engine/examples/sample-game.md) has everything: moves, fuel, draws and fare raises.

The game grew out of one played by four Navigators of the [engine](engine/README.md). A few turns and draws were changed by hand to fit more situations into a single game. The captains sometimes make mistakes. The engine has checked that every turn follows the rules.

Belt hexes are named as when drawing outposts: 4/8 is sector 4, hex 8. Positions on the inner rings are given as an hour.

## The captains

They sit in this order, to the left. Ada starts as the Master of the Spheres, carries out the first neutral turn and passes the token on, so in round 1 Bruno plays first and Ada last.

| Captain | Style | Credits | Outposts | Dockings at the Earth |
|---|---|---|---|---|
| Ada | plans her routes, returns to the Earth early, speeds up when it pays | 354 | 12 | 1 |
| Bruno | never returns, lives on emergency refuelling in the belt | 183 | 8 | 0 |
| Celina | does not look where the others are going, and forgets about fuel | 198 | 7 | 1 |
| Daniel | flies far for the highest fares | 237 | 7 | 1 |

## Leaving the Earth

- **Speeding up at once (round 1, Bruno and Daniel).** The Earth is at 11 o'clock. Both leave in the direction in which it orbits and accelerate to speed 2 in the same turn. In round 3 Daniel services 8/4 for 16 and Bruno 7/8 for 20.
- **With a ride (rounds 1–4, Ada and Celina).** In round 1 they stay at the station, and the Earth carries them from 11 o'clock to 9. They leave in round 2, and in round 4 Ada stops at 5/1 and earns 25. The whole flight cost her 3 units of fuel.
- **Straight to the belt (rounds 13–14, Ada).** She accelerates once, away from the Sun. In round 14 the orbital movement carries her one hex along with ring 3, and she reaches 12/1, brakes and earns 32. The flight took 2 rounds and 2 units of fuel.

## Returning to the Earth

- **At a good moment (rounds 11–12, Ada).** She has serviced 1/2 and still has 4 units of fuel, and the Earth is just coming up. Ada goes out to meet it and docks at 1 o'clock in round 12. The return took 2 rounds and 3 units.
- **On fumes (rounds 15–18, Daniel).** He sets off along the belt with 3 units of fuel, turns towards the Sun in round 16 and coasts for two rounds. He docks at 1 o'clock with empty tanks.
- **Touch-and-go (rounds 24–25, Celina).** In round 24 she reaches the Earth's hex but does not brake. In round 25 she moves along with the Earth, brakes before moving, docks, refuels to full and leaves in the same turn.

## The race for 1/7 (rounds 18–22)

1. **Round 18.** Ada is done at 10/8 and accelerates to speed 2. Daniel docks at the Earth and refuels. Both have 1/7 in mind: its fare is 32, and in round 21 it will go up to 40.
2. **Round 19.** Daniel plays first and leaves. He can be at 1/7 in round 22. If Ada flew at speed 2 at most, she would get there in round 22 too, but Daniel plays before her in that round and would win. So Ada accelerates to 3.
3. **Round 20.** Ada flies 3 hexes at once and starts braking after the move. Daniel plays last and sees that he has lost. Instead of racing on, he heads for the neighbouring 12/8.
4. **Rounds 21–22.** Ada brakes and services 1/7 for 40. A round later Daniel services 12/8 for 32.

Speed 3 cost Ada 1 unit of fuel more than the cheapest flight at speed 2 and gave her one round. That round decided the race.

In round 16 Celina loses a similar race without knowing that she is in one. She has been flying to 11/6 for two rounds. Ada has a shorter way, plays first in that round and takes 40. Celina arrives at an empty hex.

## Fares rise on both sides

The Earth raises the fares in the two nearest sectors and in the two on the opposite side, so every outpost goes up once per 3 rounds.

- **8/3** appears in round 8 with a fare of 10. Then it rises: 13, 16, 20, 25, 32, 40, 50. Celina services it in round 27 for 50.
- **2/8** has been on the board since the start. When Ada leaves 1/7 in round 22, its fare is 50. Ada flies slowly, at speed 1, because she knows that in round 24 the Earth will return to 1 o'clock and raise it once more. In round 25 she earns 64, the most in this game.
- **Two long flights (rounds 23–29, Daniel).** After the race Daniel passes by the cheap outposts. He flies to 4/1 and then to 6/1, and gets 50 for each.

## Emergency refuelling in the belt

Bruno spends 11 rounds on it. He never returns to the Earth: he stops at an outpost, usually collects 2 units in 2 rounds and hops to the next. It works, but he ends with the lowest score, because he reaches only for what is next to him.

## Emergency delivery and the lost licence (rounds 12–25, Celina)

1. **Round 12.** Celina is on the Earth's hex, in full flight, with 9 units of fuel. She could have braked and refuelled to full. She prefers to accelerate and fly on.
2. **Rounds 19–21.** She has serviced 10/5 for 40 and is on her way back with 3 units. The Earth is near, at 9 o'clock. Had Celina turned towards it in round 20, she would have docked in round 21. But she flies straight on, and the Earth moves away.
3. **Round 22.** She brakes on ring 2 and has 2 units left. On rings 2 and 3 there is no emergency refuelling but a delivery from the Earth: a top-up to 4, and the licence card is handed in. Until she gets the card back, Celina cannot service outposts.
4. **Rounds 23–25.** She catches up with the Earth, docks, refuels to full and gets the card back.

Even in round 22 she could still have avoided this: had she not braked but turned after the Earth at once, she would have docked in round 23, with empty tanks but with her card.

## Smaller situations

- **A new outpost under the shuttle.** In round 27 Celina services 8/3, and the dice point to the same hex. She services it again at the start of her turn in round 28, before leaving.
- **Two outposts in one turn.** In that same turn in round 28, Celina also hops to 7/8 and earns 50 in all.
- **The last rounds.** Fuel for the way home is no longer needed. In round 29 Ada spends her last unit of fuel on 3/1 for 32.
- **The end.** In round 30 the Earth returns to 1 o'clock for the fifth time and the counter shows 6. The players finish the round and compare their results. Bruno plays last and still has time to service 4/3 for 16.
