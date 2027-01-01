# The example game, turn by turn

*[Polish version](sample-game_pl.md)*

The full log of the [example game](../../example.md), written by `npm run example` – do not edit by hand.

- **Places:** in the belt as when drawing outposts, 11/5 is sector 11, hex 5; on the inner rings the ring and the hour, 3@10.4 is ring 3 at 10.4 o'clock.
- **Start** – where the shuttle is after the orbital movement. **Before**, **after** – the speed change before and after the move, 1 unit of fuel each. **Speed** – at the end of the turn, one arrow for each hex per round.
- **Fuel** and **credits** – at the end of the turn. A captain without the licence card is marked with ✗.

## Setup

| Captain | White (10) | Yellow (13) | Orange (16) |
|---|---|---|---|
| Ada | 11/6, 10/5 | 8/4 | 2/1 |
| Bruno | 1/2, 12/6 | 6/6 | 5/8 |
| Celina | 12/1, 2/2 | 2/4 | 7/8 |
| Daniel | 2/8, 12/4 | 4/3 | 5/1 |

## Round 1

The Earth at 11 o'clock, the orbit counter at 1. Raised: 11/6 → 13, 12/6 → 13, 6/6 → 16, 5/8 → 20, 12/1 → 13, 12/4 → 13, 5/1 → 20.

| Captain | Start | Before | Move to | After | Speed | Fuel | Credits | What happens |
|---|---|---|---|---|---|---|---|---|
| Bruno | 2@11 | ↙ | 2@10 | ← | ←↙ | 16 | 0 | at the station |
| Celina | 2@11 | – | 2@11 | – | 0 | 18 | 0 | at the station |
| Daniel | 2@11 | ↙ | 2@10 | ← | ←↙ | 16 | 0 | at the station |
| Ada | 2@11 | – | 2@11 | – | 0 | 18 | 0 | at the station |

## Round 2

The Earth at 9 o'clock, the orbit counter at 1. Raised: 10/5 → 13, 4/3 → 16.

| Captain | Start | Before | Move to | After | Speed | Fuel | Credits | What happens |
|---|---|---|---|---|---|---|---|---|
| Celina | 2@9 | ↘ | 2@8 | – | ↘ | 17 | 0 | at the station |
| Daniel | 2@8 | – | 8/2 | – | ←↙ | 16 | 0 |  |
| Ada | 2@9 | ↘ | 2@8 | – | ↘ | 17 | 0 | at the station |
| Bruno | 2@8 | ← | 8/4 | → | ←↙ | 14 | 0 |  |

## Round 3

The Earth at 7 o'clock, the orbit counter at 1. Raised: 8/4 → 16, 2/1 → 20, 1/2 → 13, 2/2 → 13, 2/4 → 16, 7/8 → 20, 2/8 → 13.

| Captain | Start | Before | Move to | After | Speed | Fuel | Credits | What happens |
|---|---|---|---|---|---|---|---|---|
| Daniel | 8/2 | ↗ | 8/4 | → | 0 | 14 | 16 | **services 8/4 for 16**; new outpost at 1/7 |
| Ada | 2@6 | – | 3@5.6 | – | ↘ | 17 | 0 |  |
| Bruno | 8/4 | → | 7/8 | ↗ | 0 | 12 | 20 | **services 7/8 for 20**; new outpost at 7/3 |
| Celina | 2@6 | – | 3@5.6 | – | ↘ | 17 | 0 |  |

## Round 4

The Earth at 5 o'clock, the orbit counter at 1. Raised: 11/6 → 16, 12/6 → 16, 6/6 → 20, 5/8 → 25, 12/1 → 16, 12/4 → 16, 5/1 → 25.

| Captain | Start | Before | Move to | After | Speed | Fuel | Credits | What happens |
|---|---|---|---|---|---|---|---|---|
| Ada | 3@5 | ↗ | 5/1 | ← | 0 | 15 | 25 | **services 5/1 for 25**; new outpost at 3/7 |
| Bruno | 7/8 | → | 8/3 | → | →→ | 10 | 20 |  |
| Celina | 3@5 | ← | 6/1 | – | ↙ | 16 | 0 |  |
| Daniel | 8/4 | ↘ | 8/3 | – | ↘ | 13 | 16 |  |

## Round 5

The Earth at 3 o'clock, the orbit counter at 1. Raised: 10/5 → 16, 4/3 → 20, 3/7 → 13.

| Captain | Start | Before | Move to | After | Speed | Fuel | Credits | What happens |
|---|---|---|---|---|---|---|---|---|
| Bruno | 8/3 | ↙ | 7/2 | ← | ↘ | 8 | 20 |  |
| Celina | 6/1 | ← | 6/4 | – | ←↙ | 15 | 0 |  |
| Daniel | 8/3 | → | 7/2 | – | →↘ | 12 | 16 |  |
| Ada | 5/1 | ↖ | 3@4.4 | → | ↗ | 13 | 25 |  |

## Round 6

The Earth at 1 o'clock, the orbit counter at 2. Raised: 2/1 → 25, 1/2 → 16, 2/2 → 16, 2/4 → 20, 2/8 → 16, 1/7 → 13, 7/3 → 13.

| Captain | Start | Before | Move to | After | Speed | Fuel | Credits | What happens |
|---|---|---|---|---|---|---|---|---|
| Celina | 6/4 | → | 6/6 | ↗ | 0 | 13 | 20 | **services 6/6 for 20**; new outpost at 6/2 |
| Daniel | 7/2 | – | 6/4 | – | →↘ | 12 | 16 |  |
| Ada | 3@3.6 | ↗ | 3/1 | – | ↗↗ | 12 | 25 |  |
| Bruno | 7/2 | ← | 7/3 | ↗ | 0 | 6 | 33 | **services 7/3 for 13**; new outpost at 4/6 |

## Round 7

The Earth at 11 o'clock, the orbit counter at 2. Raised: 11/6 → 20, 12/6 → 20, 5/8 → 32, 12/1 → 20, 12/4 → 20, 6/2 → 13.

| Captain | Start | Before | Move to | After | Speed | Fuel | Credits | What happens |
|---|---|---|---|---|---|---|---|---|
| Daniel | 6/4 | ← | 5/8 | ↖ | 0 | 10 | 48 | **services 5/8 for 32**; new outpost at 6/1 |
| Ada | 3/1 | ↙ | 2/4 | ↙ | 0 | 10 | 45 | **services 2/4 for 20**; new outpost at 4/1 |
| Bruno | 7/3 | ↗ | 7/2 | – | ↗ | 5 | 33 |  |
| Celina | 6/6 | ↗ | 6/4 | – | ↗ | 12 | 20 |  |

## Round 8

The Earth at 9 o'clock, the orbit counter at 2. Raised: 10/5 → 20, 4/3 → 25, 3/7 → 16, 4/6 → 13, 4/1 → 13.

| Captain | Start | Before | Move to | After | Speed | Fuel | Credits | What happens |
|---|---|---|---|---|---|---|---|---|
| Ada | 2/4 | ← | 2/2 | → | 0 | 8 | 61 | **services 2/2 for 16**; new outpost at 12/8 |
| Bruno | 7/2 | ↗ | 2@7 | – | ↗↗ | 4 | 33 |  |
| Celina | 6/4 | – | 6/2 | ↙ | 0 | 11 | 33 | **services 6/2 for 13**; new outpost at 8/3 |
| Daniel | 5/8 | ↗ | 6/3 | ↗ | ↗↗ | 8 | 48 |  |

## Round 9

The Earth at 7 o'clock, the orbit counter at 2. Raised: 2/1 → 32, 1/2 → 20, 2/8 → 20, 1/7 → 16, 8/3 → 13.

| Captain | Start | Before | Move to | After | Speed | Fuel | Credits | What happens |
|---|---|---|---|---|---|---|---|---|
| Bruno | 2@5 | ↘ | 3@3.6 | ↙ | → | 2 | 33 |  |
| Celina | 6/2 | ↖ | 3@6.4 | – | ↖ | 10 | 33 |  |
| Daniel | 6/3 | ↖ | 2@5 | – | ↗↗↖ | 7 | 48 |  |
| Ada | 2/2 | ↖ | 2/1 | ↘ | 0 | 6 | 93 | **services 2/1 for 32**; new outpost at 3/8 |

## Round 10

The Earth at 5 o'clock, the orbit counter at 2. Raised: 11/6 → 25, 12/6 → 25, 12/1 → 25, 12/4 → 25, 6/1 → 13, 12/8 → 13.

| Captain | Start | Before | Move to | After | Speed | Fuel | Credits | What happens |
|---|---|---|---|---|---|---|---|---|
| Celina | 3@5.6 | – | 2@6 | – | ↖ | 10 | 33 |  |
| Daniel | 2@3 | ↙ | 3@1.6 | – | ↗↖ | 6 | 48 |  |
| Ada | 2/1 | ↖ | 1/2 | ↘ | 0 | 4 | 113 | **services 1/2 for 20**; new outpost at 7/8 |
| Bruno | 3@3 | ↙ | 4/1 | – | ↘ | 1 | 33 |  |

## Round 11

The Earth at 3 o'clock, the orbit counter at 2. Raised: 10/5 → 25, 4/3 → 32, 3/7 → 20, 4/6 → 16, 4/1 → 16, 3/8 → 13.

| Captain | Start | Before | Move to | After | Speed | Fuel | Credits | What happens |
|---|---|---|---|---|---|---|---|---|
| Daniel | 3@1 | ↙ | 1/1 | – | ↖ | 5 | 48 |  |
| Ada | 1/2 | ↙ | 3@1 | – | ↙ | 3 | 113 |  |
| Bruno | 4/1 | – | 4/3 | ↖ | 0 | 0 | 65 | **services 4/3 for 32**; new outpost at 5/3 |
| Celina | 2@4 | → | 2@3 | – | ↗ | 9 | 33 |  |

## Round 12

The Earth at 1 o'clock, the orbit counter at 3. Raised: 2/8 → 25, 1/7 → 20, 8/3 → 16, 7/8 → 13.

| Captain | Start | Before | Move to | After | Speed | Fuel | Credits | What happens |
|---|---|---|---|---|---|---|---|---|
| Ada | 3@0.4 | → | 2@1 | ↖ | 0 | 18 | 113 | at the Earth's station, tanks full |
| Bruno | 4/3 | – | 4/3 | – | 0 | 1 | 65 | emergency refuelling, +1 |
| Celina | 2@1 | ↖ | 1/1 | – | ↗↖ | 8 | 33 |  |
| Daniel | 1/1 | – | 12/4 | ↘ | 0 | 4 | 73 | **services 12/4 for 25**; new outpost at 3/6 |

## Round 13

The Earth at 11 o'clock, the orbit counter at 3. Raised: 11/6 → 32, 12/6 → 32, 12/1 → 32, 6/1 → 16, 12/8 → 16, 5/3 → 13.

| Captain | Start | Before | Move to | After | Speed | Fuel | Credits | What happens |
|---|---|---|---|---|---|---|---|---|
| Bruno | 4/3 | – | 4/3 | – | 0 | 2 | 65 | emergency refuelling, +1 |
| Celina | 1/1 | – | 12/6 | ↙ | ↖ | 7 | 33 |  |
| Daniel | 12/4 | ↗ | 12/6 | ↙ | 0 | 2 | 105 | **services 12/6 for 32**; new outpost at 7/1 |
| Ada | 2@11 | ↗ | 3@11.6 | – | ↗ | 17 | 113 | at the station |

## Round 14

The Earth at 9 o'clock, the orbit counter at 3. Raised: 10/5 → 32, 3/7 → 25, 4/6 → 20, 4/1 → 20, 3/8 → 16, 3/6 → 13.

| Captain | Start | Before | Move to | After | Speed | Fuel | Credits | What happens |
|---|---|---|---|---|---|---|---|---|
| Celina | 12/6 | ↙ | 11/8 | – | ← | 6 | 33 |  |
| Daniel | 12/6 | – | 12/6 | – | 0 | 3 | 105 | emergency refuelling, +1 |
| Ada | 3@11 | – | 12/1 | ↙ | 0 | 16 | 145 | **services 12/1 for 32**; new outpost at 3/1 |
| Bruno | 4/3 | → | 3/7 | ← | 0 | 0 | 90 | **services 3/7 for 25**; new outpost at 10/8 |

## Round 15

The Earth at 7 o'clock, the orbit counter at 3. Raised: 2/8 → 32, 1/7 → 25, 8/3 → 20, 7/8 → 16, 7/1 → 13.

| Captain | Start | Before | Move to | After | Speed | Fuel | Credits | What happens |
|---|---|---|---|---|---|---|---|---|
| Daniel | 12/6 | ↙ | 12/4 | – | ↙ | 2 | 105 |  |
| Ada | 12/1 | ↖ | 11/5 | – | ↖ | 15 | 145 |  |
| Bruno | 3/7 | – | 3/7 | – | 0 | 1 | 90 | emergency refuelling, +1 |
| Celina | 11/8 | – | 11/7 | – | ← | 6 | 33 |  |

## Round 16

The Earth at 5 o'clock, the orbit counter at 3. Raised: 11/6 → 40, 6/1 → 20, 12/8 → 20, 5/3 → 16.

| Captain | Start | Before | Move to | After | Speed | Fuel | Credits | What happens |
|---|---|---|---|---|---|---|---|---|
| Ada | 11/5 | – | 11/6 | ↘ | 0 | 14 | 185 | **services 11/6 for 40**; new outpost at 12/1 |
| Bruno | 3/7 | – | 3/7 | – | 0 | 2 | 90 | emergency refuelling, +1 |
| Celina | 11/7 | – | 11/6 | – | ← | 6 | 33 |  |
| Daniel | 12/4 | → | 1/1 | – | ↘ | 1 | 105 |  |

## Round 17

The Earth at 3 o'clock, the orbit counter at 3. Raised: 10/5 → 40, 4/6 → 25, 4/1 → 25, 3/8 → 20, 3/6 → 16, 3/1 → 13, 10/8 → 13.

| Captain | Start | Before | Move to | After | Speed | Fuel | Credits | What happens |
|---|---|---|---|---|---|---|---|---|
| Bruno | 3/7 | ↙ | 3/8 | ↗ | 0 | 0 | 110 | **services 3/8 for 20**; new outpost at 7/3 |
| Celina | 11/6 | ↘ | 11/3 | – | ↙ | 5 | 33 |  |
| Daniel | 1/1 | – | 3@1 | – | ↘ | 1 | 105 |  |
| Ada | 11/6 | ← | 10/8 | → | 0 | 12 | 198 | **services 10/8 for 13**; new outpost at 10/2 |

## Round 18

The Earth at 1 o'clock, the orbit counter at 4. Raised: 2/8 → 40, 1/7 → 32, 8/3 → 25, 7/8 → 20, 7/1 → 16, 7/3 → 13.

| Captain | Start | Before | Move to | After | Speed | Fuel | Credits | What happens |
|---|---|---|---|---|---|---|---|---|
| Celina | 11/3 | – | 10/5 | ↗ | 0 | 4 | 73 | **services 10/5 for 40**; new outpost at 8/1 |
| Daniel | 3@0.4 | – | 2@1 | ↖ | 0 | 18 | 105 | at the Earth's station, tanks full |
| Ada | 10/8 | → | 11/6 | → | →→ | 10 | 198 |  |
| Bruno | 3/8 | – | 3/8 | – | 0 | 1 | 110 | emergency refuelling, +1 |

## Round 19

The Earth at 11 o'clock, the orbit counter at 4. Raised: 6/1 → 25, 12/8 → 25, 5/3 → 20, 12/1 → 13.

| Captain | Start | Before | Move to | After | Speed | Fuel | Credits | What happens |
|---|---|---|---|---|---|---|---|---|
| Daniel | 2@11 | ↗ | 3@11.6 | – | ↗ | 17 | 105 | at the station |
| Ada | 11/6 | ↘ | 12/4 | – | →→↘ | 9 | 198 |  |
| Bruno | 3/8 | – | 3/8 | – | 0 | 2 | 110 | emergency refuelling, +1 |
| Celina | 10/5 | ↘ | 11/1 | – | ↘ | 3 | 73 |  |

## Round 20

The Earth at 9 o'clock, the orbit counter at 4. Raised: 4/6 → 32, 4/1 → 32, 3/6 → 20, 3/1 → 16, 10/2 → 13.

| Captain | Start | Before | Move to | After | Speed | Fuel | Credits | What happens |
|---|---|---|---|---|---|---|---|---|
| Ada | 12/4 | – | 1/5 | ↖ | →→ | 8 | 198 |  |
| Bruno | 3/8 | ↙ | 4/6 | ↗ | 0 | 0 | 142 | **services 4/6 for 32**; new outpost at 2/7 |
| Celina | 11/1 | – | 3@10.4 | – | ↘ | 3 | 73 |  |
| Daniel | 3@11 | → | 12/2 | – | →↗ | 16 | 105 |  |

## Round 21

The Earth at 7 o'clock, the orbit counter at 4. Raised: 2/8 → 50, 1/7 → 40, 8/3 → 32, 7/8 → 25, 7/1 → 20, 7/3 → 16, 8/1 → 13, 2/7 → 13.

| Captain | Start | Before | Move to | After | Speed | Fuel | Credits | What happens |
|---|---|---|---|---|---|---|---|---|
| Bruno | 4/6 | – | 4/6 | – | 0 | 1 | 142 | emergency refuelling, +1 |
| Celina | 3@9.6 | – | 2@9 | – | ↘ | 3 | 73 |  |
| Daniel | 12/2 | → | 1/3 | ← | →↗ | 14 | 105 |  |
| Ada | 1/5 | ← | 1/7 | ← | 0 | 6 | 238 | **services 1/7 for 40**; new outpost at 7/2 |

## Round 22

The Earth at 5 o'clock, the orbit counter at 4. Raised: 6/1 → 32, 12/8 → 32, 5/3 → 25, 12/1 → 16.

| Captain | Start | Before | Move to | After | Speed | Fuel | Credits | What happens |
|---|---|---|---|---|---|---|---|---|
| Celina ✗ | 2@7 | ↖ | 2@7 | – | 0 | 4 | 73 | emergency delivery up to 4, the licence card handed in |
| Daniel | 1/3 | ← | 12/8 | ↙ | 0 | 12 | 137 | **services 12/8 for 32**; new outpost at 4/7 |
| Ada | 1/7 | ↘ | 1/8 | – | ↘ | 5 | 238 |  |
| Bruno | 4/6 | – | 4/6 | – | 0 | 2 | 142 | emergency refuelling, +1 |

## Round 23

The Earth at 3 o'clock, the orbit counter at 4. Raised: 4/1 → 40, 3/6 → 25, 3/1 → 20, 10/2 → 16, 4/7 → 13.

| Captain | Start | Before | Move to | After | Speed | Fuel | Credits | What happens |
|---|---|---|---|---|---|---|---|---|
| Daniel | 12/8 | ↘ | 1/6 | – | ↘ | 11 | 137 |  |
| Ada | 1/8 | – | 2/6 | – | ↘ | 5 | 238 |  |
| Bruno | 4/6 | ↗ | 3/8 | – | ↗ | 1 | 142 |  |
| Celina ✗ | 2@5 | ↗ | 2@4 | – | ↗ | 3 | 73 |  |

## Round 24

The Earth at 1 o'clock, the orbit counter at 5. Raised: 2/8 → 64, 8/3 → 40, 7/8 → 32, 7/1 → 25, 7/3 → 20, 8/1 → 16, 2/7 → 16, 7/2 → 13.

| Captain | Start | Before | Move to | After | Speed | Fuel | Credits | What happens |
|---|---|---|---|---|---|---|---|---|
| Ada | 2/6 | – | 2/7 | – | ↘ | 5 | 238 |  |
| Bruno | 3/8 | – | 3/7 | – | ↗ | 1 | 142 |  |
| Celina ✗ | 2@2 | ← | 2@1 | – | ↖ | 2 | 73 |  |
| Daniel | 1/6 | ↙ | 2/3 | – | ↙↘ | 10 | 137 |  |

## Round 25

The Earth at 11 o'clock, the orbit counter at 5. Raised: 6/1 → 40, 5/3 → 32, 12/1 → 20.

| Captain | Start | Before | Move to | After | Speed | Fuel | Credits | What happens |
|---|---|---|---|---|---|---|---|---|
| Bruno | 3/7 | – | 3/6 | ↙ | 0 | 0 | 167 | **services 3/6 for 25**; new outpost at 4/3 |
| Celina | 2@11 | ↘ | 2@11 | ↙ | ↙ | 17 | 73 | at the Earth's station, tanks full, the licence card back |
| Daniel | 2/3 | ↘ | 3/2 | ↖ | ↙↘ | 8 | 137 |  |
| Ada | 2/7 | – | 2/8 | ↖ | 0 | 4 | 302 | **services 2/8 for 64**; new outpost at 10/7 |

## Round 26

The Earth at 9 o'clock, the orbit counter at 5. Raised: 4/1 → 50, 3/1 → 25, 10/2 → 20, 4/7 → 16, 4/3 → 13, 10/7 → 13.

| Captain | Start | Before | Move to | After | Speed | Fuel | Credits | What happens |
|---|---|---|---|---|---|---|---|---|
| Celina | 2@9 | ↙ | 8/2 | – | ↙↙ | 16 | 73 |  |
| Daniel | 3/2 | ↖ | 4/1 | ↗ | 0 | 6 | 187 | **services 4/1 for 50**; new outpost at 8/8 |
| Ada | 2/8 | ↖ | 2/7 | – | ↖ | 3 | 302 |  |
| Bruno | 3/6 | – | 3/6 | – | 0 | 1 | 167 | emergency refuelling, +1 |

## Round 27

The Earth at 7 o'clock, the orbit counter at 5. Raised: 8/3 → 50, 7/8 → 40, 7/1 → 32, 7/3 → 25, 8/1 → 20, 2/7 → 20, 7/2 → 16, 8/8 → 13.

| Captain | Start | Before | Move to | After | Speed | Fuel | Credits | What happens |
|---|---|---|---|---|---|---|---|---|
| Daniel | 4/1 | ↙ | 4/2 | – | ↙ | 5 | 187 |  |
| Ada | 2/7 | ↘ | 2/7 | – | 0 | 2 | 322 | **services 2/7 for 20**; new outpost at 12/5 |
| Bruno | 3/6 | – | 3/6 | – | 0 | 2 | 167 | emergency refuelling, +1 |
| Celina | 8/2 | ↗ | 8/3 | ↗ | 0 | 14 | 123 | **services 8/3 for 50**; new outpost at 8/3 |

## Round 28

The Earth at 5 o'clock, the orbit counter at 5. Raised: 6/1 → 50, 5/3 → 40, 12/1 → 25, 12/5 → 13.

| Captain | Start | Before | Move to | After | Speed | Fuel | Credits | What happens |
|---|---|---|---|---|---|---|---|---|
| Ada | 2/7 | ← | 2/5 | – | ← | 1 | 322 |  |
| Bruno | 3/6 | – | 3/6 | – | 0 | 3 | 167 | emergency refuelling, +1 |
| Celina | 8/3 | ← | 7/8 | → | 0 | 12 | 173 | **services 8/3 for 10**; new outpost at 11/1; **services 7/8 for 40**; new outpost at 8/6 |
| Daniel | 4/2 | ↙ | 5/2 | ↗ | ↙ | 3 | 187 |  |

## Round 29

The Earth at 3 o'clock, the orbit counter at 5. Raised: 3/1 → 32, 10/2 → 25, 4/7 → 20, 4/3 → 16, 10/7 → 16.

| Captain | Start | Before | Move to | After | Speed | Fuel | Credits | What happens |
|---|---|---|---|---|---|---|---|---|
| Bruno | 3/6 | ← | 3/5 | – | ← | 2 | 167 |  |
| Celina | 7/8 | → | 8/3 | – | → | 11 | 173 |  |
| Daniel | 5/2 | ↖ | 6/1 | → | 0 | 1 | 237 | **services 6/1 for 50**; new outpost at 6/3 |
| Ada | 2/5 | – | 3/1 | → | 0 | 0 | 354 | **services 3/1 for 32**; new outpost at 9/8 |

## Round 30

The Earth at 1 o'clock, the orbit counter at 6. Raised: 7/1 → 40, 7/3 → 32, 8/1 → 25, 7/2 → 20, 8/8 → 16, 8/6 → 13.

| Captain | Start | Before | Move to | After | Speed | Fuel | Credits | What happens |
|---|---|---|---|---|---|---|---|---|
| Celina | 8/3 | – | 8/1 | ← | 0 | 10 | 198 | **services 8/1 for 25**; new outpost at 2/2 |
| Daniel | 6/1 | – | 6/1 | – | 0 | 2 | 237 | emergency refuelling, +1 |
| Ada | 3/1 | – | 3/1 | – | 0 | 1 | 354 | emergency refuelling, +1 |
| Bruno | 3/5 | ↘ | 4/3 | ↗ | 0 | 0 | 183 | **services 4/3 for 16**; new outpost at 9/7 |

## Final result

| Captain | Credits | Outposts serviced | Dockings at the Earth | Emergency refuelling, rounds | Emergency deliveries |
|---|---|---|---|---|---|
| Ada | 354 | 12 | 1 | 1 | 0 |
| Bruno | 183 | 8 | 0 | 11 | 0 |
| Celina | 198 | 7 | 1 | 0 | 1 |
| Daniel | 237 | 7 | 1 | 2 | 0 |
