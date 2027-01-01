# S³: Solar Shuttle Service

*[Wersja polska](README_pl.md)*

A board game about the early days of space travel in the inner Solar System – pulp in style, hard science fiction in its mechanics. Played on the [Hayabusa](https://github.com/bsulkowski/hayabusa) board.

Work in progress – see the [rules draft](rules.md), the [design notes](notes.md), the [game world](world.md) and the [random events](events.md). An [example game](example.md) shows the rules at work. The [cards for printing](cards/cards.pdf) are one A4 sheet to cut: 5 carrier licences and the title card. The [rules engine](engine/README.md) is a reference implementation of the rules in TypeScript.

## Revision History

| Version | Date | Changes |
|---|---|---|
| 0.8 | 2027-01-01 | Fewer outposts: 4 per player instead of 6<br>Faster fare raises: also in the 2 sectors on the opposite side of the Sun<br>A game of 30 rounds, with longer ones to choose: 36 or 48<br>Licence card with fares up to 125<br>New example game<br>Engine: studies of flight lengths, faster raises and a shorter game |
| 0.7 | 2026-12-30 | No speed limit: a shuttle only has to be able to stop in time<br>Example game, with a race decided by speed 3<br>Engine: a study of flights without the speed limit |
| 0.6 | 2026-12-27 | A game of 36 rounds for every number of players, with longer ones to choose: 48 or 60<br>Fares of 80–125 marked with both rings<br>Fewer components: 25 pieces of each colour, 20 red and 10 purple rings<br>Engine: the aware Navigator, a study of how long outposts wait<br>Carrier licences and the title card for printing |
| 0.5 | 2026-12-27 | Rules draft for the first playtests (without random events)<br>30-round game measured in Earth orbits<br>Emergency fuel delivery from Earth<br>Licence cards<br>All documents in English and Polish<br>Rules engine; rules clarified with it |
| 0.4.1 | 2026-12-23 | Repository opened to the public<br>Design notes split into mechanics, game world and random events<br>Life on board the shuttle |
| 0.4 | 2026-12-15 | Random event system: d8 and d12 roll when docking at an outpost<br>Fuel tracked on three d6 (18-unit tank), slower emergency refuelling<br>Narrative style: idealised rulebook, the truth revealed in events |
| 0.3 | 2026-11-30 | Game world: S³ megacorporation and the economics of flights<br>Mechanics rebuilt and refined: shuttles, fuel, Master of the Spheres, outposts, fares rising by HSN |
| 0.2 | 2026-11-22 | Hard science fiction mechanics on the Hayabusa board<br>Design notes repository |
| 0.1.2 | 2026-01-18 | Credit token model |
| 0.1.1 | 2025-11-02 | Name: S³: Solar Shuttle Service<br>Pulp style for the game's aesthetics<br>Currency name: Solar Credits, symbol S₡ |
| 0.1 | 2025-10-18 | First concept of a space transport game<br>First draft of the mechanics and the economics of flights<br>Idea of rising fares |

## Licence

[CC BY 4.0](LICENSE) – © 2026 Bartosz Sułkowski. The code of the rules engine and of the card generator ([tools](tools/cards_svg.py)) is under the [MIT License](engine/LICENSE).
