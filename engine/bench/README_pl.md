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
- **Wyniki** w `results/`: `summary.json` (zbiorcze dane na ustawienie) i `tables.md` (każda miara jako tabela, po angielsku).
- **Interpretacje zasad:** wszystkie otwarte ([AMBIGUITIES_pl.md](../AMBIGUITIES_pl.md)). Te, które mogą zmienić wynik: P2, P3, P4, P8.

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
