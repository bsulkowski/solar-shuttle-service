# Punkty odniesienia

*[English version](README.md)*

Ile zarabia gra bez strategii, a ile prosty gracz planujący trasy? Jak często wracają na Ziemię i jak często kończy im się paliwo?

```sh
npm run baselines          # 100 partii na ustawienie, około 6 minut
npm run baselines -- 20    # mniej partii
```

## Ustawienia

- **Agenci** (zob. `src/agents/`):
  - **losowy**: jednostajnie spośród wszystkich dozwolonych opcji przy każdej decyzji;
  - **Nawigator**, na każdym miejscu: w każdej turze przeszukuje własne loty na 8 rund naprzód (najtańszą w paliwie drogę do każdej pozycji i prędkości, runda po rundzie) i kieruje się do placówki z najlepszą stawką na rundę, zostawiając 4 jednostki paliwa na powrót (w ostatnich 4 rundach żadnej). Bez karty licencji albo gdy żadna taka placówka nie jest w zasięgu, leci na Ziemię. Nie przewiduje ruchów innych graczy ani przyszłych podbić.
- **Ustawienia:** 2–5 graczy, zasady v0.5 bez zdarzeń losowych.
- **Partie:** 100 na ustawienie. Partia *i* każdego ustawienia ma ziarno *i*, więc obaj agenci zaczynają z tymi samymi placówkami.
- **Wyniki** w `results/`: `summary.json` (zbiorcze dane na ustawienie) i `tables.md` (każda miara jako tabela, po angielsku); `outposts.json` i `outposts.md` dla placówek pod koniec gry (niżej).
- **Interpretacje zasad:** wszystkie zatwierdzone przez autora i przeniesione do zasad ([AMBIGUITIES_pl.md](../AMBIGUITIES_pl.md)).

## Wnioski

Średnio na gracza, w nawiasie 10.–90. percentyl:

| Agent | Gracze | Kredyty | Obsługi | Średnia stawka | Powroty na Ziemię |
|---|---|---|---|---|---|
| losowy | 2 | 14 (0–45) | 0,6 | 22,2 | 0,1 |
| losowy | 3 | 21 (0–53) | 1,0 | 21,7 | 0,1 |
| losowy | 4 | 28 (0–67) | 1,3 | 22,3 | 0,1 |
| losowy | 5 | 33 (0–76) | 1,5 | 22,0 | 0,1 |
| Nawigator | 2 | 199 (160–240) | 10,4 | 19,1 | 1,0 |
| Nawigator | 3 | 203 (154–255) | 10,8 | 18,8 | 1,0 |
| Nawigator | 4 | 211 (160–262) | 11,3 | 18,7 | 1,0 |
| Nawigator | 5 | 216 (162–271) | 11,7 | 18,5 | 1,0 |

1. **Latanie wymaga planowania.** Gra losowa obsługuje 0,6–1,5 placówki na partię i zarabia 14–33 kredyty; 40–45% losowych kapitanów potrzebuje awaryjnej dostawy z Ziemi. Nawigator zarabia około 200.
2. **Zarobki prawie nie zależą od liczby graczy.** Przy 6 placówkach na gracza rywalizacja o każdą placówkę jest mniej więcej taka sama; więcej graczy zarabia trochę więcej (199 → 216), pewnie dlatego, że pas jest gęstszy, a przeskoki krótsze.
3. **Jeden powrót na Ziemię na partię.** Nawigator wraca dokładnie raz (10.–90. percentyl: 1–1), najczęściej w rundach 11–20: pełny zbiornik 18 starcza na mniej więcej pół gry. To dolna granica szacunku z [notatek projektowych](../../notes_pl.md) (1–2 powroty).
4. **Środki awaryjne przy planowanej grze są rzadkie.** Awaryjne dostawy: poniżej 2% kapitanów Nawigatora. Awaryjne tankowanie: 1,5–1,8 tury na gracza, głównie w ostatnich rundach, gdy Nawigator stoi, bo żadna placówka nie jest osiągalna przed końcem.
5. **Wysokie stawki są rzadkie, a 50 to szczyt.** Stawki 40 to poniżej 2% obsług Nawigatora, 50 najwyżej 0,2%; 64 nie pojawia się, jak mówi rejestr (P9). Nawigator wybiera według stawki na rundę, więc bierze bliskie placówki i więcej dziesiątek niż gra losowa (11–15% wobec 3–7%). Podbicia nagradzają dalekie placówki, ale gracz planujący i tak woli zwykle bliskie.
6. **Rozrzut w partii rośnie z liczbą graczy:** najlepszy minus najsłabszy to 40 kredytów przy 2 graczach i 112 przy 5, choć każde miejsce gra tą samą strategią. Bierze się z losowania placówek i z tego, kto pierwszy doleci do placówki.
7. **Miejsce przy stole może mieć niewielkie znaczenie.** Przy 4 i 5 graczach miejsce 1 – pierwsze w kolejce w rundzie 1 – zarabia około 5% mniej niż pozostałe. Przy 100 partiach to na granicy szumu.

## Placówki pod koniec gry

Czy podbijanie stawek sprawia, że gracze zaopiekują się wszystkimi placówkami? `npm run outposts` (50 partii na ustawienie, około 9 minut) rozgrywa partie Nawigatora z podbiciami według zasad i, dla porównania poza zasadami, bez podbić. Trzecie ustawienie podbija stawki tylko o 1 kredyt (10, 11, 12…, stawki startowe 10, 13, 16 bez zmian): prawie bez zachęty. Czas oczekiwania każdej placówki jest śledzony wprost, więc żadne ustawienie nie potrzebuje stawki, żeby poznać wiek placówki. Wyniki w `results/outposts.md`.

Zasady / +1 kredyt / bez podbić:

| Gracze | 2 | 3 | 4 | 5 |
|---|---|---|---|---|
| Placówki na koniec czekające 24–30 rund, % | 9 / 12 / 15 | 6 / 8 / 12 | 4 / 7 / 12 | 3 / 6 / 12 |
| Placówki na koniec czekające 18+ rund, % | 24 / 24 / 26 | 20 / 21 / 25 | 17 / 17 / 24 | 14 / 15 / 24 |
| Placówki z przygotowania stojące na koniec, % | 3,5 / 6,7 / 9,0 | 2,2 / 3,6 / 7,4 | 1,5 / 3,3 / 6,9 | 1,0 / 2,8 / 7,5 |
| Najstarsza placówka na koniec, rundy | 25 / 27 / 28 | 26 / 27 / 28 | 24 / 26 / 29 | 25 / 26 / 29 |
| Kredyty na gracza | 196 / 143 / 125 | 203 / 151 / 131 | 211 / 158 / 138 | 217 / 166 / 145 |

1. **Podbicia skracają ogon oczekiwania, ale go nie usuwają.** We wszystkich ustawieniach około dwóch trzecich placówek na koniec ma mniej niż 12 rund. Zmienia się ogon: bez podbić 12–15% placówek na koniec czeka 24 rundy lub dłużej, z podbiciami według zasad 3–9%; placówki z przygotowania nigdy nie obsłużone: 7–9% bez podbić, 1–3,5% z nimi.
2. **Efekt rośnie z liczbą graczy.** Przy 2 graczach podbicia mało zmieniają w udziale czekających 18+ rund (24% wobec 26%); przy 5 graczach prawie go połowią (14% wobec 24%). Więcej promów w pasie częściej mija podbite placówki.
3. **A jednak prawie każda partia kończy się z zapomnianą placówką.** Najstarsza placówka na koniec czeka około 25 rund, wobec 28–29 bez podbić. Po czterech podbiciach płaci 25–32, a i tak nie przyciąga Nawigatora: wybiera on według stawki na rundę, a placówka po drugiej stronie pasa, 6–7 rund lotu, przegrywa z dziesiątką oddaloną o dwie rundy. Zmieniłyby to bardziej strome podbicia albo gracz planujący z ich wyprzedzeniem; Nawigator podbić nie przewiduje.
4. **Nawet podbicie o 1 kredyt trochę pomaga,** w placówkach z przygotowania mniej więcej w połowie między zasadami a brakiem podbić. Dla Nawigatora każde podbicie rozstrzyga remis między równie odległymi placówkami.
5. **Większość zarobków pochodzi z podbić.** Bez nich gracz zarabia 125–145 zamiast 196–217.
6. **Na koniec w pasie stoją głównie niskie stawki.** Według zasad około 57% placówek stojących na koniec ma stawkę 10 albo 13, 16–26% stawkę 16, 11–14% stawkę 20; 25 i więcej to 6–14%, 40 i 50 prawie nigdy.
