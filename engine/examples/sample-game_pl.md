# Przykładowa rozgrywka tura po turze

*[English version](sample-game.md)*

Pełny zapis [przykładowej rozgrywki](../../example_pl.md), wygenerowany przez `npm run example` – nie edytować ręcznie.

- **Pola:** w pasie jak przy losowaniu placówek, 11/5 to sektor 11, pole 5; na wewnętrznych pierścieniach pierścień i godzina, 3@10,4 to pierścień 3 na godzinie 10,4.
- **Początek** – gdzie prom jest po ruchu po orbicie. **Przed**, **po** – zmiana prędkości przed ruchem i po ruchu, po 1 jednostce paliwa. **Prędkość** – na koniec tury, jedna strzałka na każde pole na rundę.
- **Paliwo** i **kredyty** – na koniec tury. Kapitan bez karty licencji jest oznaczony ✗.

## Przygotowanie

| Kapitan | Białe (10) | Żółte (13) | Pomarańczowe (16) |
|---|---|---|---|
| Ada | 3/2, 2/2 | 2/7, 12/8 | 1/5, 9/5 |
| Bruno | 6/6, 3/7 | 5/6, 5/1 | 11/3, 10/4 |
| Celina | 6/3, 8/3 | 3/3, 10/7 | 3/8, 11/1 |
| Daniel | 12/6, 4/6 | 1/2, 10/6 | 12/7, 4/8 |

## Runda 1

Ziemia na godzinie 11, licznik okrążeń: 1. Podbite: 12/8 → 16, 11/3 → 20, 11/1 → 20, 12/6 → 13, 12/7 → 20.

| Kapitan | Początek | Przed | Ruch na | Po | Prędkość | Paliwo | Kredyty | Co się dzieje |
|---|---|---|---|---|---|---|---|---|
| Bruno | 2@11 | ↖ | 3@11 | – | ↖ | 17 | 0 | na stacji |
| Celina | 2@11 | ↖ | 3@11 | – | ↖ | 17 | 0 | na stacji |
| Daniel | 2@11 | ← | 3@10,4 | – | ← | 17 | 0 | na stacji |
| Ada | 2@11 | ← | 3@10,4 | – | ← | 17 | 0 | na stacji |

## Runda 2

Ziemia na godzinie 9, licznik okrążeń: 1. Podbite: 9/5 → 20, 10/4 → 20, 10/7 → 16, 10/6 → 16.

| Kapitan | Początek | Przed | Ruch na | Po | Prędkość | Paliwo | Kredyty | Co się dzieje |
|---|---|---|---|---|---|---|---|---|
| Celina | 3@10,4 | – | 11/1 | ↘ | 0 | 16 | 20 | **obsługa 11/1 za 20**; nowa placówka na 7/6 |
| Daniel | 3@9,6 | ↗ | 10/2 | – | ↖ | 16 | 0 |  |
| Ada | 3@9,6 | – | 10/1 | – | ← | 17 | 0 |  |
| Bruno | 3@10,4 | ↗ | 11/2 | – | ↗↖ | 16 | 0 |  |

## Runda 3

Ziemia na godzinie 7, licznik okrążeń: 1. Podbite: 8/3 → 13, 7/6 → 13.

| Kapitan | Początek | Przed | Ruch na | Po | Prędkość | Paliwo | Kredyty | Co się dzieje |
|---|---|---|---|---|---|---|---|---|
| Daniel | 10/2 | – | 10/4 | ↘ | 0 | 15 | 20 | **obsługa 10/4 za 20**; nowa placówka na 8/8 |
| Ada | 10/1 | – | 9/5 | → | 0 | 16 | 20 | **obsługa 9/5 za 20**; nowa placówka na 2/4 |
| Bruno | 11/2 | ↙ | 11/3 | ↘ | 0 | 14 | 20 | **obsługa 11/3 za 20**; nowa placówka na 11/3 |
| Celina | 11/1 | ↖ | 10/5 | – | ↖ | 15 | 20 |  |

## Runda 4

Ziemia na godzinie 5, licznik okrążeń: 1. Podbite: 6/6 → 13, 5/6 → 16, 5/1 → 16, 6/3 → 13.

| Kapitan | Początek | Przed | Ruch na | Po | Prędkość | Paliwo | Kredyty | Co się dzieje |
|---|---|---|---|---|---|---|---|---|
| Ada | 9/5 | ↗ | 10/3 | – | ↗ | 15 | 20 |  |
| Bruno | 11/3 | ← | 10/7 | → | 0 | 12 | 46 | **obsługa 11/3 za 10**; nowa placówka na 12/5; **obsługa 10/7 za 16**; nowa placówka na 10/2 |
| Celina | 10/5 | ↙ | 10/6 | → | 0 | 13 | 36 | **obsługa 10/6 za 16**; nowa placówka na 7/3 |
| Daniel | 10/4 | → | 11/1 | – | → | 14 | 20 |  |

## Runda 5

Ziemia na godzinie 3, licznik okrążeń: 1. Podbite: 3/2 → 13, 3/7 → 13, 3/3 → 16, 3/8 → 20, 4/6 → 13, 4/8 → 20.

| Kapitan | Początek | Przed | Ruch na | Po | Prędkość | Paliwo | Kredyty | Co się dzieje |
|---|---|---|---|---|---|---|---|---|
| Bruno | 10/7 | – | 10/7 | → | → | 11 | 46 |  |
| Celina | 10/6 | → | 10/5 | – | → | 12 | 36 |  |
| Daniel | 11/1 | ↗ | 12/1 | – | →↗ | 13 | 20 |  |
| Ada | 10/3 | ↘ | 10/2 | ← | 0 | 13 | 30 | **obsługa 10/2 za 10**; nowa placówka na 2/8 |

## Runda 6

Ziemia na godzinie 1, licznik okrążeń: 2. Podbite: 2/2 → 13, 2/7 → 16, 1/5 → 20, 1/2 → 16, 2/4 → 13, 2/8 → 13.

| Kapitan | Początek | Przed | Ruch na | Po | Prędkość | Paliwo | Kredyty | Co się dzieje |
|---|---|---|---|---|---|---|---|---|
| Celina | 10/5 | → | 12/1 | – | →→ | 11 | 36 |  |
| Daniel | 12/1 | – | 12/4 | – | →↗ | 13 | 20 |  |
| Ada | 10/2 | ↗ | 11/1 | – | ↗ | 12 | 30 |  |
| Bruno | 10/7 | → | 11/5 | – | →→ | 10 | 46 |  |

## Runda 7

Ziemia na godzinie 11, licznik okrążeń: 2. Podbite: 12/8 → 20, 12/6 → 16, 12/7 → 25, 12/5 → 13.

| Kapitan | Początek | Przed | Ruch na | Po | Prędkość | Paliwo | Kredyty | Co się dzieje |
|---|---|---|---|---|---|---|---|---|
| Daniel | 12/4 | ← | 12/6 | ↙ | 0 | 11 | 36 | **obsługa 12/6 za 16**; nowa placówka na 4/5 |
| Ada | 11/1 | → | 12/1 | – | →↗ | 11 | 30 |  |
| Bruno | 11/5 | – | 12/4 | – | →→ | 10 | 46 |  |
| Celina | 12/1 | – | 1/1 | – | →→ | 11 | 36 |  |

## Runda 8

Ziemia na godzinie 9, licznik okrążeń: 2. Podbite: brak placówek do podbicia.

| Kapitan | Początek | Przed | Ruch na | Po | Prędkość | Paliwo | Kredyty | Co się dzieje |
|---|---|---|---|---|---|---|---|---|
| Ada | 12/1 | – | 12/4 | – | →↗ | 11 | 30 |  |
| Bruno | 12/4 | ← | 12/5 | ← | 0 | 8 | 59 | **obsługa 12/5 za 13**; nowa placówka na 9/2 |
| Celina | 1/1 | ← | 1/2 | ← | 0 | 9 | 52 | **obsługa 1/2 za 16**; nowa placówka na 8/7 |
| Daniel | 12/6 | → | 12/7 | ← | 0 | 9 | 61 | **obsługa 12/7 za 25**; nowa placówka na 7/2 |

## Runda 9

Ziemia na godzinie 7, licznik okrążeń: 2. Podbite: 8/3 → 16, 7/6 → 16, 8/8 → 13, 7/3 → 13, 8/7 → 13, 7/2 → 13.

| Kapitan | Początek | Przed | Ruch na | Po | Prędkość | Paliwo | Kredyty | Co się dzieje |
|---|---|---|---|---|---|---|---|---|
| Bruno | 12/5 | ↘ | 1/2 | – | ↘ | 7 | 59 |  |
| Celina | 1/2 | → | 1/5 | ← | 0 | 7 | 72 | **obsługa 1/5 za 20**; nowa placówka na 5/2 |
| Daniel | 12/7 | → | 12/8 | ← | 0 | 7 | 81 | **obsługa 12/8 za 20**; nowa placówka na 11/1 |
| Ada | 12/4 | ↘ | 1/3 | – | →→ | 10 | 30 |  |

## Runda 10

Ziemia na godzinie 5, licznik okrążeń: 2. Podbite: 6/6 → 16, 5/6 → 20, 5/1 → 20, 6/3 → 16, 5/2 → 13.

| Kapitan | Początek | Przed | Ruch na | Po | Prędkość | Paliwo | Kredyty | Co się dzieje |
|---|---|---|---|---|---|---|---|---|
| Celina | 1/5 | ↘ | 2/3 | – | ↘ | 6 | 72 |  |
| Daniel | 12/8 | ↙ | 1/3 | → | ↘ | 5 | 81 |  |
| Ada | 1/3 | ↙ | 1/7 | – | →↘ | 9 | 30 |  |
| Bruno | 1/2 | – | 2/1 | – | ↘ | 7 | 59 |  |

## Runda 11

Ziemia na godzinie 3, licznik okrążeń: 2. Podbite: 3/2 → 16, 3/7 → 16, 3/3 → 20, 3/8 → 25, 4/6 → 16, 4/8 → 25, 4/5 → 13.

| Kapitan | Początek | Przed | Ruch na | Po | Prędkość | Paliwo | Kredyty | Co się dzieje |
|---|---|---|---|---|---|---|---|---|
| Daniel | 1/3 | ↘ | 2/3 | – | ↘↘ | 4 | 81 |  |
| Ada | 1/7 | ↙ | 2/6 | – | ↘↘ | 8 | 30 |  |
| Bruno | 2/1 | – | 2/2 | ↖ | 0 | 6 | 72 | **obsługa 2/2 za 13**; nowa placówka na 4/4 |
| Celina | 2/3 | – | 2/4 | ↖ | 0 | 5 | 85 | **obsługa 2/4 za 13**; nowa placówka na 8/1 |

## Runda 12

Ziemia na godzinie 1, licznik okrążeń: 3. Podbite: 2/7 → 20, 2/8 → 16.

| Kapitan | Początek | Przed | Ruch na | Po | Prędkość | Paliwo | Kredyty | Co się dzieje |
|---|---|---|---|---|---|---|---|---|
| Ada | 2/6 | ↖ | 2/7 | ↖ | 0 | 6 | 50 | **obsługa 2/7 za 20**; nowa placówka na 1/7 |
| Bruno | 2/2 | ↘ | 3/1 | – | ↘ | 5 | 72 |  |
| Celina | 2/4 | ↙ | 3/1 | – | ↙ | 4 | 85 |  |
| Daniel | 2/3 | – | 2/5 | – | ↘↘ | 4 | 81 |  |

## Runda 13

Ziemia na godzinie 11, licznik okrążeń: 3. Podbite: 11/1 → 13.

| Kapitan | Początek | Przed | Ruch na | Po | Prędkość | Paliwo | Kredyty | Co się dzieje |
|---|---|---|---|---|---|---|---|---|
| Bruno | 3/1 | – | 3/2 | ↖ | 0 | 4 | 88 | **obsługa 3/2 za 16**; nowa placówka na 10/2 |
| Celina | 3/1 | ↙ | 3@3,6 | – | ↙↙ | 3 | 85 |  |
| Daniel | 2/5 | ↖ | 3/3 | ↖ | 0 | 2 | 101 | **obsługa 3/3 za 20**; nowa placówka na 1/2 |
| Ada | 2/7 | ↘ | 2/8 | ↖ | 0 | 4 | 66 | **obsługa 2/8 za 16**; nowa placówka na 12/6 |

## Runda 14

Ziemia na godzinie 9, licznik okrążeń: 3. Podbite: 9/2 → 13, 10/2 → 13.

| Kapitan | Początek | Przed | Ruch na | Po | Prędkość | Paliwo | Kredyty | Co się dzieje |
|---|---|---|---|---|---|---|---|---|
| Celina | 3@3 | – | 3@4,4 | – | ↙↙ | 3 | 85 |  |
| Daniel | 3/3 | – | 3/3 | – | 0 | 3 | 101 | awaryjne tankowanie, +1 |
| Ada | 2/8 | – | 2/8 | – | 0 | 5 | 66 | awaryjne tankowanie, +1 |
| Bruno | 3/2 | ↘ | 3/5 | – | ↘ | 3 | 88 |  |

## Runda 15

Ziemia na godzinie 7, licznik okrążeń: 3. Podbite: 8/3 → 20, 7/6 → 20, 8/8 → 16, 7/3 → 16, 8/7 → 16, 7/2 → 16, 8/1 → 13.

| Kapitan | Początek | Przed | Ruch na | Po | Prędkość | Paliwo | Kredyty | Co się dzieje |
|---|---|---|---|---|---|---|---|---|
| Daniel | 3/3 | ← | 3/2 | – | ← | 2 | 101 |  |
| Ada | 2/8 | – | 2/8 | ← | ← | 4 | 66 |  |
| Bruno | 3/5 | – | 3/7 | ↖ | 0 | 2 | 104 | **obsługa 3/7 za 16**; nowa placówka na 4/7 |
| Celina | 3@3,6 | – | 3@5 | ↗ | ↙ | 2 | 85 |  |

## Runda 16

Ziemia na godzinie 5, licznik okrążeń: 3. Podbite: 6/6 → 20, 5/6 → 25, 5/1 → 25, 6/3 → 20, 5/2 → 16.

| Kapitan | Początek | Przed | Ruch na | Po | Prędkość | Paliwo | Kredyty | Co się dzieje |
|---|---|---|---|---|---|---|---|---|
| Ada | 2/8 | ← | 3/2 | – | ←← | 3 | 66 |  |
| Bruno | 3/7 | ↙ | 3/8 | ↗ | 0 | 0 | 129 | **obsługa 3/8 za 25**; nowa placówka na 7/7 |
| Celina | 3@4,4 | ↖ | 2@5 | → | 0 | 18 | 85 | na stacji Ziemi, zbiorniki pełne |
| Daniel | 3/2 | – | 3@3 | – | ← | 2 | 101 |  |

## Runda 17

Ziemia na godzinie 3, licznik okrążeń: 3. Podbite: 4/6 → 20, 4/8 → 32, 4/5 → 16, 4/4 → 13, 4/7 → 13.

| Kapitan | Początek | Przed | Ruch na | Po | Prędkość | Paliwo | Kredyty | Co się dzieje |
|---|---|---|---|---|---|---|---|---|
| Bruno | 3/8 | – | 3/8 | – | 0 | 1 | 129 | awaryjne tankowanie, +1 |
| Celina | 2@3 | ↘ | 3@3,6 | – | ↘ | 17 | 85 | na stacji |
| Daniel | 3@2,4 | ↘ | 2@3 | ↗ | 0 | 18 | 101 | na stacji Ziemi, zbiorniki pełne |
| Ada | 3/2 | – | 2@3 | → | ← | 2 | 66 |  |

## Runda 18

Ziemia na godzinie 1, licznik okrążeń: 4. Podbite: 1/7 → 13, 1/2 → 13.

| Kapitan | Początek | Przed | Ruch na | Po | Prędkość | Paliwo | Kredyty | Co się dzieje |
|---|---|---|---|---|---|---|---|---|
| Celina | 3@3 | – | 4/1 | – | ↘ | 17 | 85 |  |
| Daniel | 2@1 | – | 2@1 | ↙ | ↙ | 17 | 101 | na stacji |
| Ada | 2@1 | → | 2@1 | ↙ | ↙ | 17 | 66 | na stacji Ziemi, zbiorniki pełne |
| Bruno | 3/8 | – | 3/8 | – | 0 | 2 | 129 | awaryjne tankowanie, +1 |

## Runda 19

Ziemia na godzinie 11, licznik okrążeń: 4. Podbite: 11/1 → 16, 12/6 → 13.

| Kapitan | Początek | Przed | Ruch na | Po | Prędkość | Paliwo | Kredyty | Co się dzieje |
|---|---|---|---|---|---|---|---|---|
| Daniel | 2@11 | ↙ | 2@9 | → | ↙↘ | 15 | 101 |  |
| Ada | 2@11 | – | 2@10 | → | ↘ | 16 | 66 |  |
| Bruno | 3/8 | – | 3/8 | – | 0 | 3 | 129 | awaryjne tankowanie, +1 |
| Celina | 4/1 | ↙ | 4/4 | – | ↙↘ | 16 | 85 |  |

## Runda 20

Ziemia na godzinie 9, licznik okrążeń: 4. Podbite: 9/2 → 16, 10/2 → 16.

| Kapitan | Początek | Przed | Ruch na | Po | Prędkość | Paliwo | Kredyty | Co się dzieje |
|---|---|---|---|---|---|---|---|---|
| Ada | 2@8 | ↘ | 3@6,4 | – | ↘↘ | 15 | 66 |  |
| Bruno | 3/8 | ↙ | 4/6 | ↗ | 0 | 1 | 149 | **obsługa 4/6 za 20**; nowa placówka na 12/3 |
| Celina | 4/4 | – | 4/7 | – | ↙↘ | 16 | 85 |  |
| Daniel | 2@7 | → | 6/2 | – | ↘↘ | 14 | 101 |  |

## Runda 21

Ziemia na godzinie 7, licznik okrążeń: 4. Podbite: 8/3 → 25, 7/6 → 25, 8/8 → 20, 7/3 → 20, 8/7 → 20, 7/2 → 20, 8/1 → 16, 7/7 → 13.

| Kapitan | Początek | Przed | Ruch na | Po | Prędkość | Paliwo | Kredyty | Co się dzieje |
|---|---|---|---|---|---|---|---|---|
| Bruno | 4/6 | – | 4/6 | – | 0 | 2 | 149 | awaryjne tankowanie, +1 |
| Celina | 4/7 | ↖ | 4/8 | ↗ | 0 | 14 | 117 | **obsługa 4/8 za 32**; nowa placówka na 2/7 |
| Daniel | 6/2 | ↖ | 6/3 | ↖ | 0 | 12 | 121 | **obsługa 6/3 za 20**; nowa placówka na 6/1 |
| Ada | 3@5,6 | ↖ | 6/1 | ↖ | 0 | 13 | 76 | **obsługa 6/1 za 10**; nowa placówka na 1/8 |

## Runda 22

Ziemia na godzinie 5, licznik okrążeń: 4. Podbite: 6/6 → 25, 5/6 → 32, 5/1 → 32, 5/2 → 20.

| Kapitan | Początek | Przed | Ruch na | Po | Prędkość | Paliwo | Kredyty | Co się dzieje |
|---|---|---|---|---|---|---|---|---|
| Celina | 4/8 | ← | 5/6 | → | 0 | 12 | 149 | **obsługa 5/6 za 32**; nowa placówka na 3/2 |
| Daniel | 6/3 | ← | 6/4 | – | ← | 11 | 121 |  |
| Ada | 6/1 | → | 5/2 | ← | 0 | 11 | 96 | **obsługa 5/2 za 20**; nowa placówka na 12/2 |
| Bruno | 4/6 | ← | 4/5 | → | 0 | 0 | 165 | **obsługa 4/5 za 16**; nowa placówka na 6/4 |

## Runda 23

Ziemia na godzinie 3, licznik okrążeń: 4. Podbite: 4/4 → 16, 4/7 → 16, 3/2 → 13.

| Kapitan | Początek | Przed | Ruch na | Po | Prędkość | Paliwo | Kredyty | Co się dzieje |
|---|---|---|---|---|---|---|---|---|
| Daniel | 6/4 | ↘ | 6/6 | ↗ | 0 | 9 | 146 | **obsługa 6/6 za 25**; nowa placówka na 8/2 |
| Ada | 5/2 | ↗ | 5/1 | ↙ | 0 | 9 | 128 | **obsługa 5/1 za 32**; nowa placówka na 4/1 |
| Bruno | 4/5 | – | 4/5 | – | 0 | 1 | 165 | awaryjne tankowanie, +1 |
| Celina | 5/6 | – | 5/6 | ↖ | ↖ | 11 | 149 |  |

## Runda 24

Ziemia na godzinie 1, licznik okrążeń: 5. Podbite: 1/7 → 16, 1/2 → 16, 2/7 → 13, 1/8 → 13.

| Kapitan | Początek | Przed | Ruch na | Po | Prędkość | Paliwo | Kredyty | Co się dzieje |
|---|---|---|---|---|---|---|---|---|
| Ada | 5/1 | → | 4/4 | ← | 0 | 7 | 144 | **obsługa 4/4 za 16**; nowa placówka na 6/6 |
| Bruno | 4/5 | – | 4/5 | – | 0 | 2 | 165 | awaryjne tankowanie, +1 |
| Celina | 5/6 | ← | 6/3 | – | ↖← | 10 | 149 |  |
| Daniel | 6/6 | ↖ | 6/5 | – | ↖ | 8 | 156 | **obsługa 6/6 za 10**; nowa placówka na 11/7 |

## Runda 25

Ziemia na godzinie 11, licznik okrążeń: 5. Podbite: 11/1 → 20, 12/6 → 16, 12/3 → 13, 12/2 → 13, 11/7 → 13.

| Kapitan | Początek | Przed | Ruch na | Po | Prędkość | Paliwo | Kredyty | Co się dzieje |
|---|---|---|---|---|---|---|---|---|
| Bruno | 4/5 | ↘ | 4/7 | ↖ | 0 | 0 | 181 | **obsługa 4/7 za 16**; nowa placówka na 3/3 |
| Celina | 6/3 | – | 7/1 | – | ↖← | 10 | 149 |  |
| Daniel | 6/5 | – | 7/2 | ↘ | 0 | 7 | 176 | **obsługa 7/2 za 20**; nowa placówka na 6/3 |
| Ada | 4/4 | ↗ | 4/3 | – | ↗ | 6 | 144 |  |

## Runda 26

Ziemia na godzinie 9, licznik okrążeń: 5. Podbite: 9/2 → 20, 10/2 → 20.

| Kapitan | Początek | Przed | Ruch na | Po | Prędkość | Paliwo | Kredyty | Co się dzieje |
|---|---|---|---|---|---|---|---|---|
| Celina | 7/1 | – | 8/1 | – | ↖← | 10 | 149 |  |
| Daniel | 7/2 | ↙ | 7/3 | ↗ | 0 | 5 | 196 | **obsługa 7/3 za 20**; nowa placówka na 12/8 |
| Ada | 4/3 | ← | 4/1 | ↘ | 0 | 4 | 154 | **obsługa 4/1 za 10**; nowa placówka na 1/3 |
| Bruno | 4/7 | – | 4/7 | – | 0 | 1 | 181 | awaryjne tankowanie, +1 |

## Runda 27

Ziemia na godzinie 7, licznik okrążeń: 5. Podbite: 8/3 → 32, 7/6 → 32, 8/8 → 25, 8/7 → 25, 8/1 → 20, 7/7 → 16, 8/2 → 13.

| Kapitan | Początek | Przed | Ruch na | Po | Prędkość | Paliwo | Kredyty | Co się dzieje |
|---|---|---|---|---|---|---|---|---|
| Daniel | 7/3 | ← | 7/6 | → | 0 | 3 | 228 | **obsługa 7/6 za 32**; nowa placówka na 10/1 |
| Ada | 4/1 | – | 4/1 | – | 0 | 5 | 154 | awaryjne tankowanie, +1 |
| Bruno | 4/7 | – | 4/7 | – | 0 | 2 | 181 | awaryjne tankowanie, +1 |
| Celina | 8/1 | ↘ | 8/3 | → | 0 | 8 | 181 | **obsługa 8/3 za 32**; nowa placówka na 1/5 |

## Runda 28

Ziemia na godzinie 5, licznik okrążeń: 5. Podbite: 6/4 → 13, 6/3 → 13.

| Kapitan | Początek | Przed | Ruch na | Po | Prędkość | Paliwo | Kredyty | Co się dzieje |
|---|---|---|---|---|---|---|---|---|
| Ada | 4/1 | ← | 3@3,6 | – | ← | 4 | 154 |  |
| Bruno | 4/7 | ← | 5/3 | – | ← | 1 | 181 |  |
| Celina | 8/3 | → | 8/1 | ← | 0 | 6 | 201 | **obsługa 8/1 za 20**; nowa placówka na 11/2 |
| Daniel | 7/6 | ↗ | 7/5 | – | ↗ | 2 | 228 |  |

## Runda 29

Ziemia na godzinie 3, licznik okrążeń: 5. Podbite: 3/2 → 16, 3/3 → 13.

| Kapitan | Początek | Przed | Ruch na | Po | Prędkość | Paliwo | Kredyty | Co się dzieje |
|---|---|---|---|---|---|---|---|---|
| Bruno | 5/3 | – | 5/5 | – | ← | 1 | 181 |  |
| Celina | 8/1 | ↖ | 8/2 | – | ↖ | 5 | 201 |  |
| Daniel | 7/5 | – | 8/1 | – | ↗ | 2 | 228 |  |
| Ada | 3@3 | – | 2@3 | → | 0 | 18 | 154 | na stacji Ziemi, zbiorniki pełne |

## Runda 30

Ziemia na godzinie 1, licznik okrążeń: 6. Podbite: 1/7 → 20, 1/2 → 20, 2/7 → 16, 1/8 → 16, 1/3 → 13, 1/5 → 13.

| Kapitan | Początek | Przed | Ruch na | Po | Prędkość | Paliwo | Kredyty | Co się dzieje |
|---|---|---|---|---|---|---|---|---|
| Celina | 8/2 | – | 9/1 | – | ↖ | 5 | 201 |  |
| Daniel ✗ | 8/1 | – | 3@7,6 | ↙ | 0 | 4 | 228 | awaryjna dostawa do 4, karta licencji oddana |
| Ada | 2@1 | → | 3@1,6 | – | → | 17 | 154 | na stacji |
| Bruno | 5/5 | – | 6/3 | → | 0 | 0 | 194 | **obsługa 6/3 za 13**; nowa placówka na 7/1 |

## Runda 31

Ziemia na godzinie 11, licznik okrążeń: 6. Podbite: 11/1 → 25, 12/6 → 20, 12/3 → 16, 12/2 → 16, 11/7 → 16, 12/8 → 13, 11/2 → 13.

| Kapitan | Początek | Przed | Ruch na | Po | Prędkość | Paliwo | Kredyty | Co się dzieje |
|---|---|---|---|---|---|---|---|---|
| Daniel ✗ | 3@7 | ↘ | 7/1 | ↖ | 0 | 2 | 228 | dokuje przy 7/1 bez karty licencji: bez obsługi |
| Ada | 3@1 | ↖ | 1/2 | ↙ | 0 | 15 | 174 | **obsługa 1/2 za 20**; nowa placówka na 7/2 |
| Bruno | 6/3 | – | 6/3 | – | 0 | 1 | 194 | awaryjne tankowanie, +1 |
| Celina | 9/1 | – | 9/2 | ↘ | 0 | 4 | 221 | **obsługa 9/2 za 20**; nowa placówka na 2/1 |

## Runda 32

Ziemia na godzinie 9, licznik okrążeń: 6. Podbite: 10/2 → 25, 10/1 → 13.

| Kapitan | Początek | Przed | Ruch na | Po | Prędkość | Paliwo | Kredyty | Co się dzieje |
|---|---|---|---|---|---|---|---|---|
| Ada | 1/2 | → | 1/5 | ← | 0 | 13 | 187 | **obsługa 1/5 za 13**; nowa placówka na 8/4 |
| Bruno | 6/3 | – | 6/3 | – | 0 | 2 | 194 | awaryjne tankowanie, +1 |
| Celina | 9/2 | ← | 9/3 | – | ← | 3 | 221 |  |
| Daniel ✗ | 7/1 | ↖ | 3@7 | – | ↖ | 1 | 228 | dokuje przy 7/1 bez karty licencji: bez obsługi |

## Runda 33

Ziemia na godzinie 7, licznik okrążeń: 6. Podbite: 8/8 → 32, 8/7 → 32, 7/7 → 20, 8/2 → 16, 7/1 → 13, 7/2 → 13, 8/4 → 13.

| Kapitan | Początek | Przed | Ruch na | Po | Prędkość | Paliwo | Kredyty | Co się dzieje |
|---|---|---|---|---|---|---|---|---|
| Bruno | 6/3 | ← | 6/4 | → | 0 | 0 | 207 | **obsługa 6/4 za 13**; nowa placówka na 2/8 |
| Celina | 9/3 | – | 8/8 | → | 0 | 2 | 253 | **obsługa 8/8 za 32**; nowa placówka na 9/6 |
| Daniel | 3@6,4 | – | 2@7 | ↘ | 0 | 18 | 228 | na stacji Ziemi, zbiorniki pełne, karta licencji wraca |
| Ada | 1/5 | → | 1/7 | ← | 0 | 11 | 207 | **obsługa 1/7 za 20**; nowa placówka na 2/2 |

## Runda 34

Ziemia na godzinie 5, licznik okrążeń: 6. Podbite: brak placówek do podbicia.

| Kapitan | Początek | Przed | Ruch na | Po | Prędkość | Paliwo | Kredyty | Co się dzieje |
|---|---|---|---|---|---|---|---|---|
| Celina | 8/8 | ↘ | 8/7 | ↖ | 0 | 0 | 285 | **obsługa 8/7 za 32**; nowa placówka na 1/6 |
| Daniel | 2@5 | – | 2@5 | – | 0 | 18 | 228 | na stacji |
| Ada | 1/7 | ↘ | 1/8 | ↖ | 0 | 9 | 223 | **obsługa 1/8 za 16**; nowa placówka na 6/8 |
| Bruno | 6/4 | – | 6/4 | – | 0 | 1 | 207 | awaryjne tankowanie, +1 |

## Runda 35

Ziemia na godzinie 3, licznik okrążeń: 6. Podbite: 3/2 → 20, 3/3 → 16.

| Kapitan | Początek | Przed | Ruch na | Po | Prędkość | Paliwo | Kredyty | Co się dzieje |
|---|---|---|---|---|---|---|---|---|
| Daniel | 2@3 | ↘ | 3@3,6 | – | ↘ | 17 | 228 | na stacji |
| Ada | 1/8 | ↘ | 2/6 | – | ↘ | 8 | 223 |  |
| Bruno | 6/4 | – | 6/4 | – | 0 | 2 | 207 | awaryjne tankowanie, +1 |
| Celina | 8/7 | – | 8/7 | – | 0 | 1 | 285 | awaryjne tankowanie, +1 |

## Runda 36

Ziemia na godzinie 1, licznik okrążeń: 7. Podbite: 2/7 → 20, 1/3 → 16, 2/1 → 13, 2/8 → 13, 2/2 → 13, 1/6 → 13.

| Kapitan | Początek | Przed | Ruch na | Po | Prędkość | Paliwo | Kredyty | Co się dzieje |
|---|---|---|---|---|---|---|---|---|
| Ada | 2/6 | – | 2/7 | ↖ | 0 | 7 | 243 | **obsługa 2/7 za 20**; nowa placówka na 8/3 |
| Bruno | 6/4 | ↖ | 7/1 | ↘ | 0 | 0 | 220 | **obsługa 7/1 za 13**; nowa placówka na 7/1 |
| Celina | 8/7 | – | 8/7 | – | 0 | 2 | 285 | awaryjne tankowanie, +1 |
| Daniel | 3@3 | ↗ | 3/2 | ← | 0 | 15 | 248 | **obsługa 3/2 za 20**; nowa placówka na 7/5 |

## Wynik końcowy

| Kapitan | Kredyty | Obsłużone placówki | Dokowania na Ziemi | Awaryjne tankowanie, rundy | Awaryjne dostawy |
|---|---|---|---|---|---|
| Ada | 243 | 14 | 2 | 2 | 0 |
| Bruno | 220 | 14 | 0 | 12 | 0 |
| Celina | 285 | 12 | 1 | 2 | 0 |
| Daniel | 248 | 12 | 2 | 1 | 1 |
