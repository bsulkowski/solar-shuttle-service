# The example game, turn by turn

*[Polish version](sample-game_pl.md)*

The full log of the [example game](../../example.md), written by `npm run example` – do not edit by hand.

- **Places:** in the belt as when drawing outposts, 11/5 is sector 11, hex 5; on the inner rings the ring and the hour, 3@10.4 is ring 3 at 10.4 o'clock.
- **Start** – where the shuttle is after the orbital movement. **Before**, **after** – the speed change before and after the move, 1 unit of fuel each. **Speed** – at the end of the turn, one arrow for each hex per round.
- **Fuel** and **credits** – at the end of the turn. A captain without the licence card is marked with ✗.

## Setup

| Captain | White (10) | Yellow (13) | Orange (16) |
|---|---|---|---|
| Ada | 3/2, 2/2 | 2/7, 12/8 | 1/5, 9/5 |
| Bruno | 6/6, 3/7 | 5/6, 5/1 | 11/3, 10/4 |
| Celina | 6/3, 8/3 | 3/3, 10/7 | 3/8, 11/1 |
| Daniel | 12/6, 4/6 | 1/2, 10/6 | 12/7, 4/8 |

## Round 1

The Earth at 11 o'clock, the orbit counter at 1. Raised: 12/8 → 16, 11/3 → 20, 11/1 → 20, 12/6 → 13, 12/7 → 20.

| Captain | Start | Before | Move to | After | Speed | Fuel | Credits | What happens |
|---|---|---|---|---|---|---|---|---|
| Bruno | 2@11 | ↖ | 3@11 | – | ↖ | 17 | 0 | at the station |
| Celina | 2@11 | ↖ | 3@11 | – | ↖ | 17 | 0 | at the station |
| Daniel | 2@11 | ← | 3@10.4 | – | ← | 17 | 0 | at the station |
| Ada | 2@11 | ← | 3@10.4 | – | ← | 17 | 0 | at the station |

## Round 2

The Earth at 9 o'clock, the orbit counter at 1. Raised: 9/5 → 20, 10/4 → 20, 10/7 → 16, 10/6 → 16.

| Captain | Start | Before | Move to | After | Speed | Fuel | Credits | What happens |
|---|---|---|---|---|---|---|---|---|
| Celina | 3@10.4 | – | 11/1 | ↘ | 0 | 16 | 20 | **services 11/1 for 20**; new outpost at 7/6 |
| Daniel | 3@9.6 | ↗ | 10/2 | – | ↖ | 16 | 0 |  |
| Ada | 3@9.6 | – | 10/1 | – | ← | 17 | 0 |  |
| Bruno | 3@10.4 | ↗ | 11/2 | – | ↗↖ | 16 | 0 |  |

## Round 3

The Earth at 7 o'clock, the orbit counter at 1. Raised: 8/3 → 13, 7/6 → 13.

| Captain | Start | Before | Move to | After | Speed | Fuel | Credits | What happens |
|---|---|---|---|---|---|---|---|---|
| Daniel | 10/2 | – | 10/4 | ↘ | 0 | 15 | 20 | **services 10/4 for 20**; new outpost at 8/8 |
| Ada | 10/1 | – | 9/5 | → | 0 | 16 | 20 | **services 9/5 for 20**; new outpost at 2/4 |
| Bruno | 11/2 | ↙ | 11/3 | ↘ | 0 | 14 | 20 | **services 11/3 for 20**; new outpost at 11/3 |
| Celina | 11/1 | ↖ | 10/5 | – | ↖ | 15 | 20 |  |

## Round 4

The Earth at 5 o'clock, the orbit counter at 1. Raised: 6/6 → 13, 5/6 → 16, 5/1 → 16, 6/3 → 13.

| Captain | Start | Before | Move to | After | Speed | Fuel | Credits | What happens |
|---|---|---|---|---|---|---|---|---|
| Ada | 9/5 | ↗ | 10/3 | – | ↗ | 15 | 20 |  |
| Bruno | 11/3 | ← | 10/7 | → | 0 | 12 | 46 | **services 11/3 for 10**; new outpost at 12/5; **services 10/7 for 16**; new outpost at 10/2 |
| Celina | 10/5 | ↙ | 10/6 | → | 0 | 13 | 36 | **services 10/6 for 16**; new outpost at 7/3 |
| Daniel | 10/4 | → | 11/1 | – | → | 14 | 20 |  |

## Round 5

The Earth at 3 o'clock, the orbit counter at 1. Raised: 3/2 → 13, 3/7 → 13, 3/3 → 16, 3/8 → 20, 4/6 → 13, 4/8 → 20.

| Captain | Start | Before | Move to | After | Speed | Fuel | Credits | What happens |
|---|---|---|---|---|---|---|---|---|
| Bruno | 10/7 | – | 10/7 | → | → | 11 | 46 |  |
| Celina | 10/6 | → | 10/5 | – | → | 12 | 36 |  |
| Daniel | 11/1 | ↗ | 12/1 | – | →↗ | 13 | 20 |  |
| Ada | 10/3 | ↘ | 10/2 | ← | 0 | 13 | 30 | **services 10/2 for 10**; new outpost at 2/8 |

## Round 6

The Earth at 1 o'clock, the orbit counter at 2. Raised: 2/2 → 13, 2/7 → 16, 1/5 → 20, 1/2 → 16, 2/4 → 13, 2/8 → 13.

| Captain | Start | Before | Move to | After | Speed | Fuel | Credits | What happens |
|---|---|---|---|---|---|---|---|---|
| Celina | 10/5 | → | 12/1 | – | →→ | 11 | 36 |  |
| Daniel | 12/1 | – | 12/4 | – | →↗ | 13 | 20 |  |
| Ada | 10/2 | ↗ | 11/1 | – | ↗ | 12 | 30 |  |
| Bruno | 10/7 | → | 11/5 | – | →→ | 10 | 46 |  |

## Round 7

The Earth at 11 o'clock, the orbit counter at 2. Raised: 12/8 → 20, 12/6 → 16, 12/7 → 25, 12/5 → 13.

| Captain | Start | Before | Move to | After | Speed | Fuel | Credits | What happens |
|---|---|---|---|---|---|---|---|---|
| Daniel | 12/4 | ← | 12/6 | ↙ | 0 | 11 | 36 | **services 12/6 for 16**; new outpost at 4/5 |
| Ada | 11/1 | → | 12/1 | – | →↗ | 11 | 30 |  |
| Bruno | 11/5 | – | 12/4 | – | →→ | 10 | 46 |  |
| Celina | 12/1 | – | 1/1 | – | →→ | 11 | 36 |  |

## Round 8

The Earth at 9 o'clock, the orbit counter at 2. Raised: no outposts to raise.

| Captain | Start | Before | Move to | After | Speed | Fuel | Credits | What happens |
|---|---|---|---|---|---|---|---|---|
| Ada | 12/1 | – | 12/4 | – | →↗ | 11 | 30 |  |
| Bruno | 12/4 | ← | 12/5 | ← | 0 | 8 | 59 | **services 12/5 for 13**; new outpost at 9/2 |
| Celina | 1/1 | ← | 1/2 | ← | 0 | 9 | 52 | **services 1/2 for 16**; new outpost at 8/7 |
| Daniel | 12/6 | → | 12/7 | ← | 0 | 9 | 61 | **services 12/7 for 25**; new outpost at 7/2 |

## Round 9

The Earth at 7 o'clock, the orbit counter at 2. Raised: 8/3 → 16, 7/6 → 16, 8/8 → 13, 7/3 → 13, 8/7 → 13, 7/2 → 13.

| Captain | Start | Before | Move to | After | Speed | Fuel | Credits | What happens |
|---|---|---|---|---|---|---|---|---|
| Bruno | 12/5 | ↘ | 1/2 | – | ↘ | 7 | 59 |  |
| Celina | 1/2 | → | 1/5 | ← | 0 | 7 | 72 | **services 1/5 for 20**; new outpost at 5/2 |
| Daniel | 12/7 | → | 12/8 | ← | 0 | 7 | 81 | **services 12/8 for 20**; new outpost at 11/1 |
| Ada | 12/4 | ↘ | 1/3 | – | →→ | 10 | 30 |  |

## Round 10

The Earth at 5 o'clock, the orbit counter at 2. Raised: 6/6 → 16, 5/6 → 20, 5/1 → 20, 6/3 → 16, 5/2 → 13.

| Captain | Start | Before | Move to | After | Speed | Fuel | Credits | What happens |
|---|---|---|---|---|---|---|---|---|
| Celina | 1/5 | ↘ | 2/3 | – | ↘ | 6 | 72 |  |
| Daniel | 12/8 | ↙ | 1/3 | → | ↘ | 5 | 81 |  |
| Ada | 1/3 | ↙ | 1/7 | – | →↘ | 9 | 30 |  |
| Bruno | 1/2 | – | 2/1 | – | ↘ | 7 | 59 |  |

## Round 11

The Earth at 3 o'clock, the orbit counter at 2. Raised: 3/2 → 16, 3/7 → 16, 3/3 → 20, 3/8 → 25, 4/6 → 16, 4/8 → 25, 4/5 → 13.

| Captain | Start | Before | Move to | After | Speed | Fuel | Credits | What happens |
|---|---|---|---|---|---|---|---|---|
| Daniel | 1/3 | ↘ | 2/3 | – | ↘↘ | 4 | 81 |  |
| Ada | 1/7 | ↙ | 2/6 | – | ↘↘ | 8 | 30 |  |
| Bruno | 2/1 | – | 2/2 | ↖ | 0 | 6 | 72 | **services 2/2 for 13**; new outpost at 4/4 |
| Celina | 2/3 | – | 2/4 | ↖ | 0 | 5 | 85 | **services 2/4 for 13**; new outpost at 8/1 |

## Round 12

The Earth at 1 o'clock, the orbit counter at 3. Raised: 2/7 → 20, 2/8 → 16.

| Captain | Start | Before | Move to | After | Speed | Fuel | Credits | What happens |
|---|---|---|---|---|---|---|---|---|
| Ada | 2/6 | ↖ | 2/7 | ↖ | 0 | 6 | 50 | **services 2/7 for 20**; new outpost at 1/7 |
| Bruno | 2/2 | ↘ | 3/1 | – | ↘ | 5 | 72 |  |
| Celina | 2/4 | ↙ | 3/1 | – | ↙ | 4 | 85 |  |
| Daniel | 2/3 | – | 2/5 | – | ↘↘ | 4 | 81 |  |

## Round 13

The Earth at 11 o'clock, the orbit counter at 3. Raised: 11/1 → 13.

| Captain | Start | Before | Move to | After | Speed | Fuel | Credits | What happens |
|---|---|---|---|---|---|---|---|---|
| Bruno | 3/1 | – | 3/2 | ↖ | 0 | 4 | 88 | **services 3/2 for 16**; new outpost at 10/2 |
| Celina | 3/1 | ↙ | 3@3.6 | – | ↙↙ | 3 | 85 |  |
| Daniel | 2/5 | ↖ | 3/3 | ↖ | 0 | 2 | 101 | **services 3/3 for 20**; new outpost at 1/2 |
| Ada | 2/7 | ↘ | 2/8 | ↖ | 0 | 4 | 66 | **services 2/8 for 16**; new outpost at 12/6 |

## Round 14

The Earth at 9 o'clock, the orbit counter at 3. Raised: 9/2 → 13, 10/2 → 13.

| Captain | Start | Before | Move to | After | Speed | Fuel | Credits | What happens |
|---|---|---|---|---|---|---|---|---|
| Celina | 3@3 | – | 3@4.4 | – | ↙↙ | 3 | 85 |  |
| Daniel | 3/3 | – | 3/3 | – | 0 | 3 | 101 | emergency refuelling, +1 |
| Ada | 2/8 | – | 2/8 | – | 0 | 5 | 66 | emergency refuelling, +1 |
| Bruno | 3/2 | ↘ | 3/5 | – | ↘ | 3 | 88 |  |

## Round 15

The Earth at 7 o'clock, the orbit counter at 3. Raised: 8/3 → 20, 7/6 → 20, 8/8 → 16, 7/3 → 16, 8/7 → 16, 7/2 → 16, 8/1 → 13.

| Captain | Start | Before | Move to | After | Speed | Fuel | Credits | What happens |
|---|---|---|---|---|---|---|---|---|
| Daniel | 3/3 | ← | 3/2 | – | ← | 2 | 101 |  |
| Ada | 2/8 | – | 2/8 | ← | ← | 4 | 66 |  |
| Bruno | 3/5 | – | 3/7 | ↖ | 0 | 2 | 104 | **services 3/7 for 16**; new outpost at 4/7 |
| Celina | 3@3.6 | – | 3@5 | ↗ | ↙ | 2 | 85 |  |

## Round 16

The Earth at 5 o'clock, the orbit counter at 3. Raised: 6/6 → 20, 5/6 → 25, 5/1 → 25, 6/3 → 20, 5/2 → 16.

| Captain | Start | Before | Move to | After | Speed | Fuel | Credits | What happens |
|---|---|---|---|---|---|---|---|---|
| Ada | 2/8 | ← | 3/2 | – | ←← | 3 | 66 |  |
| Bruno | 3/7 | ↙ | 3/8 | ↗ | 0 | 0 | 129 | **services 3/8 for 25**; new outpost at 7/7 |
| Celina | 3@4.4 | ↖ | 2@5 | → | 0 | 18 | 85 | at the Earth's station, tanks full |
| Daniel | 3/2 | – | 3@3 | – | ← | 2 | 101 |  |

## Round 17

The Earth at 3 o'clock, the orbit counter at 3. Raised: 4/6 → 20, 4/8 → 32, 4/5 → 16, 4/4 → 13, 4/7 → 13.

| Captain | Start | Before | Move to | After | Speed | Fuel | Credits | What happens |
|---|---|---|---|---|---|---|---|---|
| Bruno | 3/8 | – | 3/8 | – | 0 | 1 | 129 | emergency refuelling, +1 |
| Celina | 2@3 | ↘ | 3@3.6 | – | ↘ | 17 | 85 | at the station |
| Daniel | 3@2.4 | ↘ | 2@3 | ↗ | 0 | 18 | 101 | at the Earth's station, tanks full |
| Ada | 3/2 | – | 2@3 | → | ← | 2 | 66 |  |

## Round 18

The Earth at 1 o'clock, the orbit counter at 4. Raised: 1/7 → 13, 1/2 → 13.

| Captain | Start | Before | Move to | After | Speed | Fuel | Credits | What happens |
|---|---|---|---|---|---|---|---|---|
| Celina | 3@3 | – | 4/1 | – | ↘ | 17 | 85 |  |
| Daniel | 2@1 | – | 2@1 | ↙ | ↙ | 17 | 101 | at the station |
| Ada | 2@1 | → | 2@1 | ↙ | ↙ | 17 | 66 | at the Earth's station, tanks full |
| Bruno | 3/8 | – | 3/8 | – | 0 | 2 | 129 | emergency refuelling, +1 |

## Round 19

The Earth at 11 o'clock, the orbit counter at 4. Raised: 11/1 → 16, 12/6 → 13.

| Captain | Start | Before | Move to | After | Speed | Fuel | Credits | What happens |
|---|---|---|---|---|---|---|---|---|
| Daniel | 2@11 | ↙ | 2@9 | → | ↙↘ | 15 | 101 |  |
| Ada | 2@11 | – | 2@10 | → | ↘ | 16 | 66 |  |
| Bruno | 3/8 | – | 3/8 | – | 0 | 3 | 129 | emergency refuelling, +1 |
| Celina | 4/1 | ↙ | 4/4 | – | ↙↘ | 16 | 85 |  |

## Round 20

The Earth at 9 o'clock, the orbit counter at 4. Raised: 9/2 → 16, 10/2 → 16.

| Captain | Start | Before | Move to | After | Speed | Fuel | Credits | What happens |
|---|---|---|---|---|---|---|---|---|
| Ada | 2@8 | ↘ | 3@6.4 | – | ↘↘ | 15 | 66 |  |
| Bruno | 3/8 | ↙ | 4/6 | ↗ | 0 | 1 | 149 | **services 4/6 for 20**; new outpost at 12/3 |
| Celina | 4/4 | – | 4/7 | – | ↙↘ | 16 | 85 |  |
| Daniel | 2@7 | → | 6/2 | – | ↘↘ | 14 | 101 |  |

## Round 21

The Earth at 7 o'clock, the orbit counter at 4. Raised: 8/3 → 25, 7/6 → 25, 8/8 → 20, 7/3 → 20, 8/7 → 20, 7/2 → 20, 8/1 → 16, 7/7 → 13.

| Captain | Start | Before | Move to | After | Speed | Fuel | Credits | What happens |
|---|---|---|---|---|---|---|---|---|
| Bruno | 4/6 | – | 4/6 | – | 0 | 2 | 149 | emergency refuelling, +1 |
| Celina | 4/7 | ↖ | 4/8 | ↗ | 0 | 14 | 117 | **services 4/8 for 32**; new outpost at 2/7 |
| Daniel | 6/2 | ↖ | 6/3 | ↖ | 0 | 12 | 121 | **services 6/3 for 20**; new outpost at 6/1 |
| Ada | 3@5.6 | ↖ | 6/1 | ↖ | 0 | 13 | 76 | **services 6/1 for 10**; new outpost at 1/8 |

## Round 22

The Earth at 5 o'clock, the orbit counter at 4. Raised: 6/6 → 25, 5/6 → 32, 5/1 → 32, 5/2 → 20.

| Captain | Start | Before | Move to | After | Speed | Fuel | Credits | What happens |
|---|---|---|---|---|---|---|---|---|
| Celina | 4/8 | ← | 5/6 | → | 0 | 12 | 149 | **services 5/6 for 32**; new outpost at 3/2 |
| Daniel | 6/3 | ← | 6/4 | – | ← | 11 | 121 |  |
| Ada | 6/1 | → | 5/2 | ← | 0 | 11 | 96 | **services 5/2 for 20**; new outpost at 12/2 |
| Bruno | 4/6 | ← | 4/5 | → | 0 | 0 | 165 | **services 4/5 for 16**; new outpost at 6/4 |

## Round 23

The Earth at 3 o'clock, the orbit counter at 4. Raised: 4/4 → 16, 4/7 → 16, 3/2 → 13.

| Captain | Start | Before | Move to | After | Speed | Fuel | Credits | What happens |
|---|---|---|---|---|---|---|---|---|
| Daniel | 6/4 | ↘ | 6/6 | ↗ | 0 | 9 | 146 | **services 6/6 for 25**; new outpost at 8/2 |
| Ada | 5/2 | ↗ | 5/1 | ↙ | 0 | 9 | 128 | **services 5/1 for 32**; new outpost at 4/1 |
| Bruno | 4/5 | – | 4/5 | – | 0 | 1 | 165 | emergency refuelling, +1 |
| Celina | 5/6 | – | 5/6 | ↖ | ↖ | 11 | 149 |  |

## Round 24

The Earth at 1 o'clock, the orbit counter at 5. Raised: 1/7 → 16, 1/2 → 16, 2/7 → 13, 1/8 → 13.

| Captain | Start | Before | Move to | After | Speed | Fuel | Credits | What happens |
|---|---|---|---|---|---|---|---|---|
| Ada | 5/1 | → | 4/4 | ← | 0 | 7 | 144 | **services 4/4 for 16**; new outpost at 6/6 |
| Bruno | 4/5 | – | 4/5 | – | 0 | 2 | 165 | emergency refuelling, +1 |
| Celina | 5/6 | ← | 6/3 | – | ↖← | 10 | 149 |  |
| Daniel | 6/6 | ↖ | 6/5 | – | ↖ | 8 | 156 | **services 6/6 for 10**; new outpost at 11/7 |

## Round 25

The Earth at 11 o'clock, the orbit counter at 5. Raised: 11/1 → 20, 12/6 → 16, 12/3 → 13, 12/2 → 13, 11/7 → 13.

| Captain | Start | Before | Move to | After | Speed | Fuel | Credits | What happens |
|---|---|---|---|---|---|---|---|---|
| Bruno | 4/5 | ↘ | 4/7 | ↖ | 0 | 0 | 181 | **services 4/7 for 16**; new outpost at 3/3 |
| Celina | 6/3 | – | 7/1 | – | ↖← | 10 | 149 |  |
| Daniel | 6/5 | – | 7/2 | ↘ | 0 | 7 | 176 | **services 7/2 for 20**; new outpost at 6/3 |
| Ada | 4/4 | ↗ | 4/3 | – | ↗ | 6 | 144 |  |

## Round 26

The Earth at 9 o'clock, the orbit counter at 5. Raised: 9/2 → 20, 10/2 → 20.

| Captain | Start | Before | Move to | After | Speed | Fuel | Credits | What happens |
|---|---|---|---|---|---|---|---|---|
| Celina | 7/1 | – | 8/1 | – | ↖← | 10 | 149 |  |
| Daniel | 7/2 | ↙ | 7/3 | ↗ | 0 | 5 | 196 | **services 7/3 for 20**; new outpost at 12/8 |
| Ada | 4/3 | ← | 4/1 | ↘ | 0 | 4 | 154 | **services 4/1 for 10**; new outpost at 1/3 |
| Bruno | 4/7 | – | 4/7 | – | 0 | 1 | 181 | emergency refuelling, +1 |

## Round 27

The Earth at 7 o'clock, the orbit counter at 5. Raised: 8/3 → 32, 7/6 → 32, 8/8 → 25, 8/7 → 25, 8/1 → 20, 7/7 → 16, 8/2 → 13.

| Captain | Start | Before | Move to | After | Speed | Fuel | Credits | What happens |
|---|---|---|---|---|---|---|---|---|
| Daniel | 7/3 | ← | 7/6 | → | 0 | 3 | 228 | **services 7/6 for 32**; new outpost at 10/1 |
| Ada | 4/1 | – | 4/1 | – | 0 | 5 | 154 | emergency refuelling, +1 |
| Bruno | 4/7 | – | 4/7 | – | 0 | 2 | 181 | emergency refuelling, +1 |
| Celina | 8/1 | ↘ | 8/3 | → | 0 | 8 | 181 | **services 8/3 for 32**; new outpost at 1/5 |

## Round 28

The Earth at 5 o'clock, the orbit counter at 5. Raised: 6/4 → 13, 6/3 → 13.

| Captain | Start | Before | Move to | After | Speed | Fuel | Credits | What happens |
|---|---|---|---|---|---|---|---|---|
| Ada | 4/1 | ← | 3@3.6 | – | ← | 4 | 154 |  |
| Bruno | 4/7 | ← | 5/3 | – | ← | 1 | 181 |  |
| Celina | 8/3 | → | 8/1 | ← | 0 | 6 | 201 | **services 8/1 for 20**; new outpost at 11/2 |
| Daniel | 7/6 | ↗ | 7/5 | – | ↗ | 2 | 228 |  |

## Round 29

The Earth at 3 o'clock, the orbit counter at 5. Raised: 3/2 → 16, 3/3 → 13.

| Captain | Start | Before | Move to | After | Speed | Fuel | Credits | What happens |
|---|---|---|---|---|---|---|---|---|
| Bruno | 5/3 | – | 5/5 | – | ← | 1 | 181 |  |
| Celina | 8/1 | ↖ | 8/2 | – | ↖ | 5 | 201 |  |
| Daniel | 7/5 | – | 8/1 | – | ↗ | 2 | 228 |  |
| Ada | 3@3 | – | 2@3 | → | 0 | 18 | 154 | at the Earth's station, tanks full |

## Round 30

The Earth at 1 o'clock, the orbit counter at 6. Raised: 1/7 → 20, 1/2 → 20, 2/7 → 16, 1/8 → 16, 1/3 → 13, 1/5 → 13.

| Captain | Start | Before | Move to | After | Speed | Fuel | Credits | What happens |
|---|---|---|---|---|---|---|---|---|
| Celina | 8/2 | – | 9/1 | – | ↖ | 5 | 201 |  |
| Daniel ✗ | 8/1 | – | 3@7.6 | ↙ | 0 | 4 | 228 | emergency delivery up to 4, the licence card handed in |
| Ada | 2@1 | → | 3@1.6 | – | → | 17 | 154 | at the station |
| Bruno | 5/5 | – | 6/3 | → | 0 | 0 | 194 | **services 6/3 for 13**; new outpost at 7/1 |

## Round 31

The Earth at 11 o'clock, the orbit counter at 6. Raised: 11/1 → 25, 12/6 → 20, 12/3 → 16, 12/2 → 16, 11/7 → 16, 12/8 → 13, 11/2 → 13.

| Captain | Start | Before | Move to | After | Speed | Fuel | Credits | What happens |
|---|---|---|---|---|---|---|---|---|
| Daniel ✗ | 3@7 | ↘ | 7/1 | ↖ | 0 | 2 | 228 | docks at 7/1 without the licence card: no service |
| Ada | 3@1 | ↖ | 1/2 | ↙ | 0 | 15 | 174 | **services 1/2 for 20**; new outpost at 7/2 |
| Bruno | 6/3 | – | 6/3 | – | 0 | 1 | 194 | emergency refuelling, +1 |
| Celina | 9/1 | – | 9/2 | ↘ | 0 | 4 | 221 | **services 9/2 for 20**; new outpost at 2/1 |

## Round 32

The Earth at 9 o'clock, the orbit counter at 6. Raised: 10/2 → 25, 10/1 → 13.

| Captain | Start | Before | Move to | After | Speed | Fuel | Credits | What happens |
|---|---|---|---|---|---|---|---|---|
| Ada | 1/2 | → | 1/5 | ← | 0 | 13 | 187 | **services 1/5 for 13**; new outpost at 8/4 |
| Bruno | 6/3 | – | 6/3 | – | 0 | 2 | 194 | emergency refuelling, +1 |
| Celina | 9/2 | ← | 9/3 | – | ← | 3 | 221 |  |
| Daniel ✗ | 7/1 | ↖ | 3@7 | – | ↖ | 1 | 228 | docks at 7/1 without the licence card: no service |

## Round 33

The Earth at 7 o'clock, the orbit counter at 6. Raised: 8/8 → 32, 8/7 → 32, 7/7 → 20, 8/2 → 16, 7/1 → 13, 7/2 → 13, 8/4 → 13.

| Captain | Start | Before | Move to | After | Speed | Fuel | Credits | What happens |
|---|---|---|---|---|---|---|---|---|
| Bruno | 6/3 | ← | 6/4 | → | 0 | 0 | 207 | **services 6/4 for 13**; new outpost at 2/8 |
| Celina | 9/3 | – | 8/8 | → | 0 | 2 | 253 | **services 8/8 for 32**; new outpost at 9/6 |
| Daniel | 3@6.4 | – | 2@7 | ↘ | 0 | 18 | 228 | at the Earth's station, tanks full, the licence card back |
| Ada | 1/5 | → | 1/7 | ← | 0 | 11 | 207 | **services 1/7 for 20**; new outpost at 2/2 |

## Round 34

The Earth at 5 o'clock, the orbit counter at 6. Raised: no outposts to raise.

| Captain | Start | Before | Move to | After | Speed | Fuel | Credits | What happens |
|---|---|---|---|---|---|---|---|---|
| Celina | 8/8 | ↘ | 8/7 | ↖ | 0 | 0 | 285 | **services 8/7 for 32**; new outpost at 1/6 |
| Daniel | 2@5 | – | 2@5 | – | 0 | 18 | 228 | at the station |
| Ada | 1/7 | ↘ | 1/8 | ↖ | 0 | 9 | 223 | **services 1/8 for 16**; new outpost at 6/8 |
| Bruno | 6/4 | – | 6/4 | – | 0 | 1 | 207 | emergency refuelling, +1 |

## Round 35

The Earth at 3 o'clock, the orbit counter at 6. Raised: 3/2 → 20, 3/3 → 16.

| Captain | Start | Before | Move to | After | Speed | Fuel | Credits | What happens |
|---|---|---|---|---|---|---|---|---|
| Daniel | 2@3 | ↘ | 3@3.6 | – | ↘ | 17 | 228 | at the station |
| Ada | 1/8 | ↘ | 2/6 | – | ↘ | 8 | 223 |  |
| Bruno | 6/4 | – | 6/4 | – | 0 | 2 | 207 | emergency refuelling, +1 |
| Celina | 8/7 | – | 8/7 | – | 0 | 1 | 285 | emergency refuelling, +1 |

## Round 36

The Earth at 1 o'clock, the orbit counter at 7. Raised: 2/7 → 20, 1/3 → 16, 2/1 → 13, 2/8 → 13, 2/2 → 13, 1/6 → 13.

| Captain | Start | Before | Move to | After | Speed | Fuel | Credits | What happens |
|---|---|---|---|---|---|---|---|---|
| Ada | 2/6 | – | 2/7 | ↖ | 0 | 7 | 243 | **services 2/7 for 20**; new outpost at 8/3 |
| Bruno | 6/4 | ↖ | 7/1 | ↘ | 0 | 0 | 220 | **services 7/1 for 13**; new outpost at 7/1 |
| Celina | 8/7 | – | 8/7 | – | 0 | 2 | 285 | emergency refuelling, +1 |
| Daniel | 3@3 | ↗ | 3/2 | ← | 0 | 15 | 248 | **services 3/2 for 20**; new outpost at 7/5 |

## Final result

| Captain | Credits | Outposts serviced | Dockings at the Earth | Emergency refuelling, rounds | Emergency deliveries |
|---|---|---|---|---|---|
| Ada | 243 | 14 | 2 | 2 | 0 |
| Bruno | 220 | 14 | 0 | 12 | 0 |
| Celina | 285 | 12 | 1 | 2 | 0 |
| Daniel | 248 | 12 | 2 | 1 | 1 |
