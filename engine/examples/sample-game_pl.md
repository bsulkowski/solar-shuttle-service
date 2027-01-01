# Przykładowa rozgrywka tura po turze

*[English version](sample-game.md)*

Pełny zapis [przykładowej rozgrywki](../../example_pl.md), wygenerowany przez `npm run example` – nie edytować ręcznie.

- **Pola:** w pasie jak przy losowaniu placówek, 11/5 to sektor 11, pole 5; na wewnętrznych pierścieniach pierścień i godzina, 3@10,4 to pierścień 3 na godzinie 10,4.
- **Początek** – gdzie prom jest po ruchu po orbicie. **Przed**, **po** – zmiana prędkości przed ruchem i po ruchu, po 1 jednostce paliwa. **Prędkość** – na koniec tury, jedna strzałka na każde pole na rundę.
- **Paliwo** i **kredyty** – na koniec tury. Kapitan bez karty licencji jest oznaczony ✗.

## Przygotowanie

| Kapitan | Białe (10) | Żółte (13) | Pomarańczowe (16) |
|---|---|---|---|
| Ada | 11/6, 10/5 | 8/4 | 2/1 |
| Bruno | 1/2, 12/6 | 6/6 | 5/8 |
| Celina | 12/1, 2/2 | 2/4 | 7/8 |
| Daniel | 2/8, 12/4 | 4/3 | 5/1 |

## Runda 1

Ziemia na godzinie 11, licznik okrążeń: 1. Podbite: 11/6 → 13, 12/6 → 13, 6/6 → 16, 5/8 → 20, 12/1 → 13, 12/4 → 13, 5/1 → 20.

| Kapitan | Początek | Przed | Ruch na | Po | Prędkość | Paliwo | Kredyty | Co się dzieje |
|---|---|---|---|---|---|---|---|---|
| Bruno | 2@11 | ↙ | 2@10 | ← | ←↙ | 16 | 0 | na stacji |
| Celina | 2@11 | – | 2@11 | – | 0 | 18 | 0 | na stacji |
| Daniel | 2@11 | ↙ | 2@10 | ← | ←↙ | 16 | 0 | na stacji |
| Ada | 2@11 | – | 2@11 | – | 0 | 18 | 0 | na stacji |

## Runda 2

Ziemia na godzinie 9, licznik okrążeń: 1. Podbite: 10/5 → 13, 4/3 → 16.

| Kapitan | Początek | Przed | Ruch na | Po | Prędkość | Paliwo | Kredyty | Co się dzieje |
|---|---|---|---|---|---|---|---|---|
| Celina | 2@9 | ↘ | 2@8 | – | ↘ | 17 | 0 | na stacji |
| Daniel | 2@8 | – | 8/2 | – | ←↙ | 16 | 0 |  |
| Ada | 2@9 | ↘ | 2@8 | – | ↘ | 17 | 0 | na stacji |
| Bruno | 2@8 | ← | 8/4 | → | ←↙ | 14 | 0 |  |

## Runda 3

Ziemia na godzinie 7, licznik okrążeń: 1. Podbite: 8/4 → 16, 2/1 → 20, 1/2 → 13, 2/2 → 13, 2/4 → 16, 7/8 → 20, 2/8 → 13.

| Kapitan | Początek | Przed | Ruch na | Po | Prędkość | Paliwo | Kredyty | Co się dzieje |
|---|---|---|---|---|---|---|---|---|
| Daniel | 8/2 | ↗ | 8/4 | → | 0 | 14 | 16 | **obsługa 8/4 za 16**; nowa placówka na 1/7 |
| Ada | 2@6 | – | 3@5,6 | – | ↘ | 17 | 0 |  |
| Bruno | 8/4 | → | 7/8 | ↗ | 0 | 12 | 20 | **obsługa 7/8 za 20**; nowa placówka na 7/3 |
| Celina | 2@6 | – | 3@5,6 | – | ↘ | 17 | 0 |  |

## Runda 4

Ziemia na godzinie 5, licznik okrążeń: 1. Podbite: 11/6 → 16, 12/6 → 16, 6/6 → 20, 5/8 → 25, 12/1 → 16, 12/4 → 16, 5/1 → 25.

| Kapitan | Początek | Przed | Ruch na | Po | Prędkość | Paliwo | Kredyty | Co się dzieje |
|---|---|---|---|---|---|---|---|---|
| Ada | 3@5 | ↗ | 5/1 | ← | 0 | 15 | 25 | **obsługa 5/1 za 25**; nowa placówka na 3/7 |
| Bruno | 7/8 | → | 8/3 | → | →→ | 10 | 20 |  |
| Celina | 3@5 | ← | 6/1 | – | ↙ | 16 | 0 |  |
| Daniel | 8/4 | ↘ | 8/3 | – | ↘ | 13 | 16 |  |

## Runda 5

Ziemia na godzinie 3, licznik okrążeń: 1. Podbite: 10/5 → 16, 4/3 → 20, 3/7 → 13.

| Kapitan | Początek | Przed | Ruch na | Po | Prędkość | Paliwo | Kredyty | Co się dzieje |
|---|---|---|---|---|---|---|---|---|
| Bruno | 8/3 | ↙ | 7/2 | ← | ↘ | 8 | 20 |  |
| Celina | 6/1 | ← | 6/4 | – | ←↙ | 15 | 0 |  |
| Daniel | 8/3 | → | 7/2 | – | →↘ | 12 | 16 |  |
| Ada | 5/1 | ↖ | 3@4,4 | → | ↗ | 13 | 25 |  |

## Runda 6

Ziemia na godzinie 1, licznik okrążeń: 2. Podbite: 2/1 → 25, 1/2 → 16, 2/2 → 16, 2/4 → 20, 2/8 → 16, 1/7 → 13, 7/3 → 13.

| Kapitan | Początek | Przed | Ruch na | Po | Prędkość | Paliwo | Kredyty | Co się dzieje |
|---|---|---|---|---|---|---|---|---|
| Celina | 6/4 | → | 6/6 | ↗ | 0 | 13 | 20 | **obsługa 6/6 za 20**; nowa placówka na 6/2 |
| Daniel | 7/2 | – | 6/4 | – | →↘ | 12 | 16 |  |
| Ada | 3@3,6 | ↗ | 3/1 | – | ↗↗ | 12 | 25 |  |
| Bruno | 7/2 | ← | 7/3 | ↗ | 0 | 6 | 33 | **obsługa 7/3 za 13**; nowa placówka na 4/6 |

## Runda 7

Ziemia na godzinie 11, licznik okrążeń: 2. Podbite: 11/6 → 20, 12/6 → 20, 5/8 → 32, 12/1 → 20, 12/4 → 20, 6/2 → 13.

| Kapitan | Początek | Przed | Ruch na | Po | Prędkość | Paliwo | Kredyty | Co się dzieje |
|---|---|---|---|---|---|---|---|---|
| Daniel | 6/4 | ← | 5/8 | ↖ | 0 | 10 | 48 | **obsługa 5/8 za 32**; nowa placówka na 6/1 |
| Ada | 3/1 | ↙ | 2/4 | ↙ | 0 | 10 | 45 | **obsługa 2/4 za 20**; nowa placówka na 4/1 |
| Bruno | 7/3 | ↗ | 7/2 | – | ↗ | 5 | 33 |  |
| Celina | 6/6 | ↗ | 6/4 | – | ↗ | 12 | 20 |  |

## Runda 8

Ziemia na godzinie 9, licznik okrążeń: 2. Podbite: 10/5 → 20, 4/3 → 25, 3/7 → 16, 4/6 → 13, 4/1 → 13.

| Kapitan | Początek | Przed | Ruch na | Po | Prędkość | Paliwo | Kredyty | Co się dzieje |
|---|---|---|---|---|---|---|---|---|
| Ada | 2/4 | ← | 2/2 | → | 0 | 8 | 61 | **obsługa 2/2 za 16**; nowa placówka na 12/8 |
| Bruno | 7/2 | ↗ | 2@7 | – | ↗↗ | 4 | 33 |  |
| Celina | 6/4 | – | 6/2 | ↙ | 0 | 11 | 33 | **obsługa 6/2 za 13**; nowa placówka na 8/3 |
| Daniel | 5/8 | ↗ | 6/3 | ↗ | ↗↗ | 8 | 48 |  |

## Runda 9

Ziemia na godzinie 7, licznik okrążeń: 2. Podbite: 2/1 → 32, 1/2 → 20, 2/8 → 20, 1/7 → 16, 8/3 → 13.

| Kapitan | Początek | Przed | Ruch na | Po | Prędkość | Paliwo | Kredyty | Co się dzieje |
|---|---|---|---|---|---|---|---|---|
| Bruno | 2@5 | ↘ | 3@3,6 | ↙ | → | 2 | 33 |  |
| Celina | 6/2 | ↖ | 3@6,4 | – | ↖ | 10 | 33 |  |
| Daniel | 6/3 | ↖ | 2@5 | – | ↗↗↖ | 7 | 48 |  |
| Ada | 2/2 | ↖ | 2/1 | ↘ | 0 | 6 | 93 | **obsługa 2/1 za 32**; nowa placówka na 3/8 |

## Runda 10

Ziemia na godzinie 5, licznik okrążeń: 2. Podbite: 11/6 → 25, 12/6 → 25, 12/1 → 25, 12/4 → 25, 6/1 → 13, 12/8 → 13.

| Kapitan | Początek | Przed | Ruch na | Po | Prędkość | Paliwo | Kredyty | Co się dzieje |
|---|---|---|---|---|---|---|---|---|
| Celina | 3@5,6 | – | 2@6 | – | ↖ | 10 | 33 |  |
| Daniel | 2@3 | ↙ | 3@1,6 | – | ↗↖ | 6 | 48 |  |
| Ada | 2/1 | ↖ | 1/2 | ↘ | 0 | 4 | 113 | **obsługa 1/2 za 20**; nowa placówka na 7/8 |
| Bruno | 3@3 | ↙ | 4/1 | – | ↘ | 1 | 33 |  |

## Runda 11

Ziemia na godzinie 3, licznik okrążeń: 2. Podbite: 10/5 → 25, 4/3 → 32, 3/7 → 20, 4/6 → 16, 4/1 → 16, 3/8 → 13.

| Kapitan | Początek | Przed | Ruch na | Po | Prędkość | Paliwo | Kredyty | Co się dzieje |
|---|---|---|---|---|---|---|---|---|
| Daniel | 3@1 | ↙ | 1/1 | – | ↖ | 5 | 48 |  |
| Ada | 1/2 | ↙ | 3@1 | – | ↙ | 3 | 113 |  |
| Bruno | 4/1 | – | 4/3 | ↖ | 0 | 0 | 65 | **obsługa 4/3 za 32**; nowa placówka na 5/3 |
| Celina | 2@4 | → | 2@3 | – | ↗ | 9 | 33 |  |

## Runda 12

Ziemia na godzinie 1, licznik okrążeń: 3. Podbite: 2/8 → 25, 1/7 → 20, 8/3 → 16, 7/8 → 13.

| Kapitan | Początek | Przed | Ruch na | Po | Prędkość | Paliwo | Kredyty | Co się dzieje |
|---|---|---|---|---|---|---|---|---|
| Ada | 3@0,4 | → | 2@1 | ↖ | 0 | 18 | 113 | na stacji Ziemi, zbiorniki pełne |
| Bruno | 4/3 | – | 4/3 | – | 0 | 1 | 65 | awaryjne tankowanie, +1 |
| Celina | 2@1 | ↖ | 1/1 | – | ↗↖ | 8 | 33 |  |
| Daniel | 1/1 | – | 12/4 | ↘ | 0 | 4 | 73 | **obsługa 12/4 za 25**; nowa placówka na 3/6 |

## Runda 13

Ziemia na godzinie 11, licznik okrążeń: 3. Podbite: 11/6 → 32, 12/6 → 32, 12/1 → 32, 6/1 → 16, 12/8 → 16, 5/3 → 13.

| Kapitan | Początek | Przed | Ruch na | Po | Prędkość | Paliwo | Kredyty | Co się dzieje |
|---|---|---|---|---|---|---|---|---|
| Bruno | 4/3 | – | 4/3 | – | 0 | 2 | 65 | awaryjne tankowanie, +1 |
| Celina | 1/1 | – | 12/6 | ↙ | ↖ | 7 | 33 |  |
| Daniel | 12/4 | ↗ | 12/6 | ↙ | 0 | 2 | 105 | **obsługa 12/6 za 32**; nowa placówka na 7/1 |
| Ada | 2@11 | ↗ | 3@11,6 | – | ↗ | 17 | 113 | na stacji |

## Runda 14

Ziemia na godzinie 9, licznik okrążeń: 3. Podbite: 10/5 → 32, 3/7 → 25, 4/6 → 20, 4/1 → 20, 3/8 → 16, 3/6 → 13.

| Kapitan | Początek | Przed | Ruch na | Po | Prędkość | Paliwo | Kredyty | Co się dzieje |
|---|---|---|---|---|---|---|---|---|
| Celina | 12/6 | ↙ | 11/8 | – | ← | 6 | 33 |  |
| Daniel | 12/6 | – | 12/6 | – | 0 | 3 | 105 | awaryjne tankowanie, +1 |
| Ada | 3@11 | – | 12/1 | ↙ | 0 | 16 | 145 | **obsługa 12/1 za 32**; nowa placówka na 3/1 |
| Bruno | 4/3 | → | 3/7 | ← | 0 | 0 | 90 | **obsługa 3/7 za 25**; nowa placówka na 10/8 |

## Runda 15

Ziemia na godzinie 7, licznik okrążeń: 3. Podbite: 2/8 → 32, 1/7 → 25, 8/3 → 20, 7/8 → 16, 7/1 → 13.

| Kapitan | Początek | Przed | Ruch na | Po | Prędkość | Paliwo | Kredyty | Co się dzieje |
|---|---|---|---|---|---|---|---|---|
| Daniel | 12/6 | ↙ | 12/4 | – | ↙ | 2 | 105 |  |
| Ada | 12/1 | ↖ | 11/5 | – | ↖ | 15 | 145 |  |
| Bruno | 3/7 | – | 3/7 | – | 0 | 1 | 90 | awaryjne tankowanie, +1 |
| Celina | 11/8 | – | 11/7 | – | ← | 6 | 33 |  |

## Runda 16

Ziemia na godzinie 5, licznik okrążeń: 3. Podbite: 11/6 → 40, 6/1 → 20, 12/8 → 20, 5/3 → 16.

| Kapitan | Początek | Przed | Ruch na | Po | Prędkość | Paliwo | Kredyty | Co się dzieje |
|---|---|---|---|---|---|---|---|---|
| Ada | 11/5 | – | 11/6 | ↘ | 0 | 14 | 185 | **obsługa 11/6 za 40**; nowa placówka na 12/1 |
| Bruno | 3/7 | – | 3/7 | – | 0 | 2 | 90 | awaryjne tankowanie, +1 |
| Celina | 11/7 | – | 11/6 | – | ← | 6 | 33 |  |
| Daniel | 12/4 | → | 1/1 | – | ↘ | 1 | 105 |  |

## Runda 17

Ziemia na godzinie 3, licznik okrążeń: 3. Podbite: 10/5 → 40, 4/6 → 25, 4/1 → 25, 3/8 → 20, 3/6 → 16, 3/1 → 13, 10/8 → 13.

| Kapitan | Początek | Przed | Ruch na | Po | Prędkość | Paliwo | Kredyty | Co się dzieje |
|---|---|---|---|---|---|---|---|---|
| Bruno | 3/7 | ↙ | 3/8 | ↗ | 0 | 0 | 110 | **obsługa 3/8 za 20**; nowa placówka na 7/3 |
| Celina | 11/6 | ↘ | 11/3 | – | ↙ | 5 | 33 |  |
| Daniel | 1/1 | – | 3@1 | – | ↘ | 1 | 105 |  |
| Ada | 11/6 | ← | 10/8 | → | 0 | 12 | 198 | **obsługa 10/8 za 13**; nowa placówka na 10/2 |

## Runda 18

Ziemia na godzinie 1, licznik okrążeń: 4. Podbite: 2/8 → 40, 1/7 → 32, 8/3 → 25, 7/8 → 20, 7/1 → 16, 7/3 → 13.

| Kapitan | Początek | Przed | Ruch na | Po | Prędkość | Paliwo | Kredyty | Co się dzieje |
|---|---|---|---|---|---|---|---|---|
| Celina | 11/3 | – | 10/5 | ↗ | 0 | 4 | 73 | **obsługa 10/5 za 40**; nowa placówka na 8/1 |
| Daniel | 3@0,4 | – | 2@1 | ↖ | 0 | 18 | 105 | na stacji Ziemi, zbiorniki pełne |
| Ada | 10/8 | → | 11/6 | → | →→ | 10 | 198 |  |
| Bruno | 3/8 | – | 3/8 | – | 0 | 1 | 110 | awaryjne tankowanie, +1 |

## Runda 19

Ziemia na godzinie 11, licznik okrążeń: 4. Podbite: 6/1 → 25, 12/8 → 25, 5/3 → 20, 12/1 → 13.

| Kapitan | Początek | Przed | Ruch na | Po | Prędkość | Paliwo | Kredyty | Co się dzieje |
|---|---|---|---|---|---|---|---|---|
| Daniel | 2@11 | ↗ | 3@11,6 | – | ↗ | 17 | 105 | na stacji |
| Ada | 11/6 | ↘ | 12/4 | – | →→↘ | 9 | 198 |  |
| Bruno | 3/8 | – | 3/8 | – | 0 | 2 | 110 | awaryjne tankowanie, +1 |
| Celina | 10/5 | ↘ | 11/1 | – | ↘ | 3 | 73 |  |

## Runda 20

Ziemia na godzinie 9, licznik okrążeń: 4. Podbite: 4/6 → 32, 4/1 → 32, 3/6 → 20, 3/1 → 16, 10/2 → 13.

| Kapitan | Początek | Przed | Ruch na | Po | Prędkość | Paliwo | Kredyty | Co się dzieje |
|---|---|---|---|---|---|---|---|---|
| Ada | 12/4 | – | 1/5 | ↖ | →→ | 8 | 198 |  |
| Bruno | 3/8 | ↙ | 4/6 | ↗ | 0 | 0 | 142 | **obsługa 4/6 za 32**; nowa placówka na 2/7 |
| Celina | 11/1 | – | 3@10,4 | – | ↘ | 3 | 73 |  |
| Daniel | 3@11 | → | 12/2 | – | →↗ | 16 | 105 |  |

## Runda 21

Ziemia na godzinie 7, licznik okrążeń: 4. Podbite: 2/8 → 50, 1/7 → 40, 8/3 → 32, 7/8 → 25, 7/1 → 20, 7/3 → 16, 8/1 → 13, 2/7 → 13.

| Kapitan | Początek | Przed | Ruch na | Po | Prędkość | Paliwo | Kredyty | Co się dzieje |
|---|---|---|---|---|---|---|---|---|
| Bruno | 4/6 | – | 4/6 | – | 0 | 1 | 142 | awaryjne tankowanie, +1 |
| Celina | 3@9,6 | – | 2@9 | – | ↘ | 3 | 73 |  |
| Daniel | 12/2 | → | 1/3 | ← | →↗ | 14 | 105 |  |
| Ada | 1/5 | ← | 1/7 | ← | 0 | 6 | 238 | **obsługa 1/7 za 40**; nowa placówka na 7/2 |

## Runda 22

Ziemia na godzinie 5, licznik okrążeń: 4. Podbite: 6/1 → 32, 12/8 → 32, 5/3 → 25, 12/1 → 16.

| Kapitan | Początek | Przed | Ruch na | Po | Prędkość | Paliwo | Kredyty | Co się dzieje |
|---|---|---|---|---|---|---|---|---|
| Celina ✗ | 2@7 | ↖ | 2@7 | – | 0 | 4 | 73 | awaryjna dostawa do 4, karta licencji oddana |
| Daniel | 1/3 | ← | 12/8 | ↙ | 0 | 12 | 137 | **obsługa 12/8 za 32**; nowa placówka na 4/7 |
| Ada | 1/7 | ↘ | 1/8 | – | ↘ | 5 | 238 |  |
| Bruno | 4/6 | – | 4/6 | – | 0 | 2 | 142 | awaryjne tankowanie, +1 |

## Runda 23

Ziemia na godzinie 3, licznik okrążeń: 4. Podbite: 4/1 → 40, 3/6 → 25, 3/1 → 20, 10/2 → 16, 4/7 → 13.

| Kapitan | Początek | Przed | Ruch na | Po | Prędkość | Paliwo | Kredyty | Co się dzieje |
|---|---|---|---|---|---|---|---|---|
| Daniel | 12/8 | ↘ | 1/6 | – | ↘ | 11 | 137 |  |
| Ada | 1/8 | – | 2/6 | – | ↘ | 5 | 238 |  |
| Bruno | 4/6 | ↗ | 3/8 | – | ↗ | 1 | 142 |  |
| Celina ✗ | 2@5 | ↗ | 2@4 | – | ↗ | 3 | 73 |  |

## Runda 24

Ziemia na godzinie 1, licznik okrążeń: 5. Podbite: 2/8 → 64, 8/3 → 40, 7/8 → 32, 7/1 → 25, 7/3 → 20, 8/1 → 16, 2/7 → 16, 7/2 → 13.

| Kapitan | Początek | Przed | Ruch na | Po | Prędkość | Paliwo | Kredyty | Co się dzieje |
|---|---|---|---|---|---|---|---|---|
| Ada | 2/6 | – | 2/7 | – | ↘ | 5 | 238 |  |
| Bruno | 3/8 | – | 3/7 | – | ↗ | 1 | 142 |  |
| Celina ✗ | 2@2 | ← | 2@1 | – | ↖ | 2 | 73 |  |
| Daniel | 1/6 | ↙ | 2/3 | – | ↙↘ | 10 | 137 |  |

## Runda 25

Ziemia na godzinie 11, licznik okrążeń: 5. Podbite: 6/1 → 40, 5/3 → 32, 12/1 → 20.

| Kapitan | Początek | Przed | Ruch na | Po | Prędkość | Paliwo | Kredyty | Co się dzieje |
|---|---|---|---|---|---|---|---|---|
| Bruno | 3/7 | – | 3/6 | ↙ | 0 | 0 | 167 | **obsługa 3/6 za 25**; nowa placówka na 4/3 |
| Celina | 2@11 | ↘ | 2@11 | ↙ | ↙ | 17 | 73 | na stacji Ziemi, zbiorniki pełne, karta licencji wraca |
| Daniel | 2/3 | ↘ | 3/2 | ↖ | ↙↘ | 8 | 137 |  |
| Ada | 2/7 | – | 2/8 | ↖ | 0 | 4 | 302 | **obsługa 2/8 za 64**; nowa placówka na 10/7 |

## Runda 26

Ziemia na godzinie 9, licznik okrążeń: 5. Podbite: 4/1 → 50, 3/1 → 25, 10/2 → 20, 4/7 → 16, 4/3 → 13, 10/7 → 13.

| Kapitan | Początek | Przed | Ruch na | Po | Prędkość | Paliwo | Kredyty | Co się dzieje |
|---|---|---|---|---|---|---|---|---|
| Celina | 2@9 | ↙ | 8/2 | – | ↙↙ | 16 | 73 |  |
| Daniel | 3/2 | ↖ | 4/1 | ↗ | 0 | 6 | 187 | **obsługa 4/1 za 50**; nowa placówka na 8/8 |
| Ada | 2/8 | ↖ | 2/7 | – | ↖ | 3 | 302 |  |
| Bruno | 3/6 | – | 3/6 | – | 0 | 1 | 167 | awaryjne tankowanie, +1 |

## Runda 27

Ziemia na godzinie 7, licznik okrążeń: 5. Podbite: 8/3 → 50, 7/8 → 40, 7/1 → 32, 7/3 → 25, 8/1 → 20, 2/7 → 20, 7/2 → 16, 8/8 → 13.

| Kapitan | Początek | Przed | Ruch na | Po | Prędkość | Paliwo | Kredyty | Co się dzieje |
|---|---|---|---|---|---|---|---|---|
| Daniel | 4/1 | ↙ | 4/2 | – | ↙ | 5 | 187 |  |
| Ada | 2/7 | ↘ | 2/7 | – | 0 | 2 | 322 | **obsługa 2/7 za 20**; nowa placówka na 12/5 |
| Bruno | 3/6 | – | 3/6 | – | 0 | 2 | 167 | awaryjne tankowanie, +1 |
| Celina | 8/2 | ↗ | 8/3 | ↗ | 0 | 14 | 123 | **obsługa 8/3 za 50**; nowa placówka na 8/3 |

## Runda 28

Ziemia na godzinie 5, licznik okrążeń: 5. Podbite: 6/1 → 50, 5/3 → 40, 12/1 → 25, 12/5 → 13.

| Kapitan | Początek | Przed | Ruch na | Po | Prędkość | Paliwo | Kredyty | Co się dzieje |
|---|---|---|---|---|---|---|---|---|
| Ada | 2/7 | ← | 2/5 | – | ← | 1 | 322 |  |
| Bruno | 3/6 | – | 3/6 | – | 0 | 3 | 167 | awaryjne tankowanie, +1 |
| Celina | 8/3 | ← | 7/8 | → | 0 | 12 | 173 | **obsługa 8/3 za 10**; nowa placówka na 11/1; **obsługa 7/8 za 40**; nowa placówka na 8/6 |
| Daniel | 4/2 | ↙ | 5/2 | ↗ | ↙ | 3 | 187 |  |

## Runda 29

Ziemia na godzinie 3, licznik okrążeń: 5. Podbite: 3/1 → 32, 10/2 → 25, 4/7 → 20, 4/3 → 16, 10/7 → 16.

| Kapitan | Początek | Przed | Ruch na | Po | Prędkość | Paliwo | Kredyty | Co się dzieje |
|---|---|---|---|---|---|---|---|---|
| Bruno | 3/6 | ← | 3/5 | – | ← | 2 | 167 |  |
| Celina | 7/8 | → | 8/3 | – | → | 11 | 173 |  |
| Daniel | 5/2 | ↖ | 6/1 | → | 0 | 1 | 237 | **obsługa 6/1 za 50**; nowa placówka na 6/3 |
| Ada | 2/5 | – | 3/1 | → | 0 | 0 | 354 | **obsługa 3/1 za 32**; nowa placówka na 9/8 |

## Runda 30

Ziemia na godzinie 1, licznik okrążeń: 6. Podbite: 7/1 → 40, 7/3 → 32, 8/1 → 25, 7/2 → 20, 8/8 → 16, 8/6 → 13.

| Kapitan | Początek | Przed | Ruch na | Po | Prędkość | Paliwo | Kredyty | Co się dzieje |
|---|---|---|---|---|---|---|---|---|
| Celina | 8/3 | – | 8/1 | ← | 0 | 10 | 198 | **obsługa 8/1 za 25**; nowa placówka na 2/2 |
| Daniel | 6/1 | – | 6/1 | – | 0 | 2 | 237 | awaryjne tankowanie, +1 |
| Ada | 3/1 | – | 3/1 | – | 0 | 1 | 354 | awaryjne tankowanie, +1 |
| Bruno | 3/5 | ↘ | 4/3 | ↗ | 0 | 0 | 183 | **obsługa 4/3 za 16**; nowa placówka na 9/7 |

## Wynik końcowy

| Kapitan | Kredyty | Obsłużone placówki | Dokowania na Ziemi | Awaryjne tankowanie, rundy | Awaryjne dostawy |
|---|---|---|---|---|---|
| Ada | 354 | 12 | 1 | 1 | 0 |
| Bruno | 183 | 8 | 0 | 11 | 0 |
| Celina | 198 | 7 | 1 | 0 | 1 |
| Daniel | 237 | 7 | 1 | 2 | 0 |
