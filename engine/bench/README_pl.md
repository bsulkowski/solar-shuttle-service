# Punkty odniesienia

*[English version](README.md)*

Ile zarabia gra bez strategii, a ile prosty gracz planujący trasy? Jak często wracają na Ziemię i jak często kończy im się paliwo?

```sh
npm run baselines          # 100 partii na ustawienie, około 6 minut
npm run baselines -- 20    # mniej partii
```

**Które zasady:** punkty odniesienia i placówki pod koniec gry są zmierzone na v0.5, z 30 rundami przy każdej liczbie graczy; ich skrypty same ustawiają tę długość. [Ostatnia sekcja](#eksperyment-z-ekonomią-nieprzyjęty) dotyczy eksperymentu, który nie został przyjęty: długość zależała w nim od liczby graczy (60, 42, 30, 24 rundy). Obecne zasady (v0.8) to 30 rund przy każdej liczbie graczy albo, po umówieniu się, 36 lub 48, 4 placówki na gracza i podbicia po obu stronach; to też domyślne ustawienie silnika. **„Zasady” w tabelach poniżej to zasady do v0.7**: 6 placówek na gracza i podbicia tylko przy Ziemi; skrypty same je ustawiają (`rules07.ts`). Zmianę na v0.8 uzasadniają sekcje [o szybszym podbijaniu](#4-placówki-na-gracza-i-dwa-razy-szybsze-podbijanie) i [krótszej grze](#krótsza-gra). Wszystkie badania poza [lotami bez limitu prędkości](#loty-bez-limitu-prędkości) zmierzono z limitem prędkości 2, który obowiązywał do v0.6; ich skrypty same go ustawiają.

## Ustawienia

- **Agenci** (zob. `src/agents/`):
  - **losowy**: jednostajnie spośród wszystkich dozwolonych opcji przy każdej decyzji;
  - **Nawigator**, na każdym miejscu: w każdej turze przeszukuje własne loty na 8 rund naprzód (najtańszą w paliwie drogę do każdej pozycji i prędkości, runda po rundzie) i kieruje się do placówki z najlepszą stawką na rundę, zostawiając 4 jednostki paliwa na powrót (w ostatnich 4 rundach żadnej). Bez karty licencji albo gdy żadna taka placówka nie jest w zasięgu, leci na Ziemię. Nie przewiduje ruchów innych graczy ani przyszłych podbić.
- **Ustawienia:** 2–5 graczy, zasady v0.5 (30 rund) bez zdarzeń losowych.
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
5. **Wysokie stawki są rzadkie, a 50 to szczyt.** Stawki 40 to poniżej 2% obsług Nawigatora, 50 najwyżej 0,2%; 64 nie pojawia się w tych partiach na 30 rund. Nawigator wybiera według stawki na rundę, więc bierze bliskie placówki i więcej dziesiątek niż gra losowa (11–15% wobec 3–7%). Podbicia nagradzają dalekie placówki, ale gracz planujący i tak woli zwykle bliskie.
6. **Rozrzut w partii rośnie z liczbą graczy:** najlepszy minus najsłabszy to 40 kredytów przy 2 graczach i 112 przy 5, choć każde miejsce gra tą samą strategią. Bierze się z losowania placówek i z tego, kto pierwszy doleci do placówki.
7. **Przy 4 i 5 graczach pierwszy ruch w rundzie 1 to gorsza pozycja.** Kapitan, który w rundzie 1 gra pierwszy (miejsce 1 w `tables.md`, gdzie miejsca liczy się od 0, a miejsce 0 to pierwszy Mistrz Sfer), zarabia mniej niż średnio pozostali: około 6% mniej przy 4 graczach i 9% przy 5, czyli o 3–3,6 błędu standardowego. Przy 3 graczach różnica to około 4% (2 błędy standardowe), przy 2 mieści się w szumie. Zmierzone z Nawigatorem na każdym miejscu; Nawigator nie zważa na innych graczy i leci do placówki także wtedy, gdy ktoś inny dotrze tam pierwszy, więc nie jest miarodajnym sprawdzianem miejsc: prawdziwi gracze będą działać inaczej.

## Placówki pod koniec gry

Czy podbijanie stawek sprawia, że gracze zaopiekują się wszystkimi placówkami? `npm run outposts` (50 partii na ustawienie, około 9 minut) rozgrywa partie Nawigatora z podbiciami według zasad i, dla porównania poza zasadami, bez podbić. Trzecie ustawienie podbija stawki tylko o 1 kredyt (10, 11, 12…, stawki startowe 10, 13, 16 bez zmian): prawie bez zachęty. Czas oczekiwania każdej placówki jest śledzony wprost, więc żadne ustawienie nie potrzebuje stawki, żeby poznać wiek placówki. Wyniki w `results/outposts.md`.

Zasady / +1 kredyt / bez podbić:

| Gracze | 2 | 3 | 4 | 5 |
|---|---|---|---|---|
| Placówki na koniec czekające 24–30 rund, % | 9 / 12 / 15 | 6 / 8 / 12 | 4 / 7 / 12 | 3 / 6 / 12 |
| Placówki na koniec czekające 18+ rund, % | 24 / 24 / 26 | 20 / 21 / 25 | 17 / 17 / 24 | 14 / 15 / 24 |
| Placówki z przygotowania stojące na koniec, % | 3,5 / 6,7 / 9,0 | 2,2 / 3,6 / 7,4 | 1,5 / 3,3 / 6,9 | 1,0 / 2,8 / 7,5 |
| Najstarsza placówka na koniec, średnio w partii, rundy | 25 / 27 / 28 | 26 / 27 / 28 | 24 / 26 / 29 | 25 / 26 / 29 |
| Kredyty na gracza | 196 / 143 / 125 | 203 / 151 / 131 | 211 / 158 / 138 | 217 / 166 / 145 |

1. **Podbicia skracają ogon oczekiwania, ale go nie usuwają.** We wszystkich ustawieniach około dwóch trzecich placówek na koniec ma mniej niż 12 rund. Zmienia się ogon: bez podbić 12–15% placówek na koniec czeka 24 rundy lub dłużej, z podbiciami według zasad 3–9%; placówki z przygotowania nigdy nie obsłużone: 7–9% bez podbić, 1–3,5% z nimi.
2. **Efekt rośnie z liczbą graczy.** Przy 2 graczach podbicia mało zmieniają w udziale czekających 18+ rund (24% wobec 26%); przy 5 graczach prawie go połowią (14% wobec 24%). Więcej promów w pasie częściej mija podbite placówki.
3. **A jednak prawie każda partia kończy się z zapomnianą placówką.** Najstarsza placówka na koniec czeka około 25 rund, wobec 28–29 bez podbić. Po czterech podbiciach płaci 25–32, a i tak nie przyciąga Nawigatora: wybiera on według stawki na rundę, a placówka po drugiej stronie pasa, 6–7 rund lotu, przegrywa z dziesiątką oddaloną o dwie rundy. Zmieniłyby to bardziej strome podbicia albo gracz planujący z ich wyprzedzeniem; Nawigator podbić nie przewiduje.
4. **Nawet podbicie o 1 kredyt trochę pomaga,** w placówkach z przygotowania mniej więcej w połowie między zasadami a brakiem podbić. Dla Nawigatora każde podbicie rozstrzyga remis między równie odległymi placówkami.
5. **Około jednej trzeciej zarobków pochodzi z podbić.** Bez nich gracz zarabia 125–145 zamiast 196–217.
6. **Na koniec w pasie stoją głównie niskie stawki.** Według zasad około 57% placówek stojących na koniec ma stawkę 10 albo 13, 16–26% stawkę 16, 11–14% stawkę 20; 25 i więcej to 6–14%, 40 i 50 prawie nigdy.

## Czekanie w dłuższych partiach

Czy czekanie stabilizuje się, gdy gra trwa dłużej? `npm run waiting` (40 partii na ustawienie, około 5 minut) rozgrywa Nawigatorem 72 rundy z 6 placówkami na gracza i zapisuje, jak długo czeka każda stojąca placówka po 30, 40, 50 i 60 rundach. Wyniki w `results/waiting.md`.

![Histogramy czasu czekania po 30, 40, 50 i 60 rundach dla 2–5 graczy](results/waiting.svg)

Słupki pokazują liczbę stojących placówek, średnio na partię (jest ich 6 na gracza); każdy to 3 rundy czekania (ten zaczynający się przy 36: 36–38 rund). Po 30 / 40 / 50 / 60 rundach:

| Gracze | 2 | 3 | 4 | 5 |
|---|---|---|---|---|
| Czekające 24+ rund, zasady, % | 14,8 / 8,5 / 15,6 / 13,5 | 9,2 / 6,7 / 10,4 / 9,0 | 6,8 / 4,9 / 8,4 / 7,3 | 4,3 / 4,3 / 4,3 / 6,0 |
| Czekające 24+ rund, bez podbić, % | 18,8 / 18,3 / 24,0 / 24,4 | 16,8 / 12,8 / 16,5 / 16,4 | 14,8 / 15,3 / 19,8 / 16,6 | 14,8 / 15,1 / 17,2 / 18,8 |
| Czekające 24+ rund, szybsze podbicia, % | 10,6 / 7,1 / 15,0 / 12,9 | 7,5 / 4,7 / 11,9 / 8,1 | 4,6 / 3,2 / 7,2 / 6,1 | 4,4 / 3,8 / 4,8 / 5,3 |
| Najstarsza placówka w partii, średnia z 40 partii, zasady, rundy | 28 / 28 / 29 / 30 | 27 / 28 / 28 / 27 | 27 / 27 / 28 / 27 | 26 / 26 / 26 / 26 |
| Najstarsza placówka we wszystkich 40 partiach, zasady, rundy | 30 / 40 / 42 / 48 | 30 / 40 / 47 / 41 | 30 / 40 / 45 / 41 | 30 / 34 / 41 / 41 |
| Najstarsza placówka w partii, średnia z 40 partii, bez podbić, rundy | 29 / 35 / 40 / 44 | 29 / 34 / 37 / 41 | 29 / 37 / 43 / 43 | 30 / 37 / 42 / 49 |
| Najstarsza placówka we wszystkich 40 partiach, bez podbić, rundy | 30 / 40 / 50 / 60 | 30 / 40 / 50 / 60 | 30 / 40 / 50 / 60 | 30 / 40 / 50 / 60 |

1. **Z podbiciami ogon ustala się na około 30 rundach.** Najstarsza placówka w partii czeka średnio 26–30 rund, niezależnie od tego, jak długo trwa gra. Dłuższe czekanie się zdarza, ale rzadko: 36 rund lub więcej czeka najwyżej 2,5% placówek przy 2 graczach i poniżej 1% przy 3–5; rekord to 48.
2. **Bez podbić się nie ustala:** najstarsza placówka w partii starzeje się razem z grą, średnio do 41–49 rund po 60 rundach. To podbicia sprawiają, że placówki nie zostają zapomniane na dobre.
3. **Ogon potrzebuje około 30 rund, żeby powstać.** W krótszej grze żadna placówka nie może czekać tak długo, więc gracze nie zobaczą efektu w pełni.
4. **Szybsze podbicia niewiele zmieniają w czekaniu:** najwyżej około 4 punktów procentowych w udziale czekających 24+ rund, wobec 7–13 między zasadami a brakiem podbić po 60 rundach.
5. **Stabilny jest tylko ogon.** Reszta histogramu nadal faluje, bo wszyscy kapitanowie startują razem i obsługują pas falami.

### Nawigatorzy, którzy patrzą na innych

Zwykły Nawigator leci do placówki także wtedy, gdy ktoś inny dotrze tam pierwszy. **Czujny** ustala, dokąd chciałby lecieć każdy kapitan; sporna placówka przypada temu, kto dotrze pierwszy, a pozostali biorą następną najlepszą. Przegrane wyścigi spadają z 4–8 na gracza w 72 rundach do mniej niż 1. `npm run waiting -- 40 --agents` porównuje Nawigatora zwykłego, czujnego, sprytnego oraz sprytnego i czujnego naraz po 36, 48 i 60 rundach, czyli w długościach gry z zasad. Wyniki w `results/waiting-agents.md`.

![Histogramy czasu czekania po 36 rundach z czterema rodzajami Nawigatora dla 2–5 graczy](results/waiting-agents.svg)

Po 36 / 48 / 60 rundach (żadna placówka nie może być starsza niż gra):

| Gracze | 2 | 3 | 4 | 5 |
|---|---|---|---|---|
| Zwykły: czekające 24+ rund, % | 13,5 / 14,8 / 13,5 | 10,4 / 13,3 / 9,0 | 7,9 / 10,1 / 7,3 | 5,2 / 5,1 / 6,0 |
| Czujny: czekające 24+ rund, % | 9,8 / 10,2 / 7,7 | 5,6 / 6,3 / 5,4 | 4,9 / 4,2 / 5,7 | 3,3 / 3,1 / 3,8 |
| Sprytny: czekające 24+ rund, % | 13,8 / 15,0 / 9,8 | 10,1 / 10,4 / 8,6 | 9,2 / 11,0 / 7,3 | 6,5 / 7,8 / 7,8 |
| Sprytny i czujny: czekające 24+ rund, % | 12,3 / 14,4 / 12,1 | 7,4 / 7,1 / 7,6 | 3,9 / 4,9 / 7,2 | 3,3 / 3,7 / 3,8 |
| Zwykły: najstarsza placówka w partii, średnia z 40 partii, rundy | 29 / 29 / 30 | 28 / 29 / 27 | 27 / 28 / 27 | 26 / 26 / 26 |
| Zwykły: najstarsza placówka we wszystkich 40 partiach, rundy | 36 / 43 / 48 | 36 / 45 / 41 | 36 / 43 / 41 | 36 / 40 / 41 |
| Czujny: najstarsza placówka w partii, średnia z 40 partii, rundy | 26 / 27 / 26 | 25 / 25 / 25 | 26 / 25 / 26 | 24 / 25 / 25 |
| Czujny: najstarsza placówka we wszystkich 40 partiach, rundy | 36 / 45 / 41 | 36 / 36 / 34 | 36 / 39 / 37 | 36 / 31 / 35 |
| Sprytny: najstarsza placówka w partii, średnia z 40 partii, rundy | 29 / 29 / 29 | 29 / 29 / 27 | 28 / 29 / 29 | 27 / 28 / 28 |
| Sprytny: najstarsza placówka we wszystkich 40 partiach, rundy | 36 / 42 / 41 | 36 / 40 / 41 | 36 / 40 / 39 | 36 / 40 / 41 |
| Sprytny i czujny: najstarsza placówka w partii, średnia z 40 partii, rundy | 28 / 28 / 28 | 27 / 26 / 28 | 25 / 27 / 27 | 25 / 25 / 26 |
| Sprytny i czujny: najstarsza placówka we wszystkich 40 partiach, rundy | 36 / 43 / 40 | 36 / 42 / 44 | 36 / 36 / 42 | 36 / 37 / 41 |

1. **Patrzenie na innych skraca ogon.** Przy czujnych kapitanach o jedną trzecią do połowy mniej placówek czeka 24 rundy lub dłużej, a najstarsza placówka w partii czeka średnio 24–27 rund zamiast 26–30. Pojedyncze placówki czekają dłużej: najwyżej 45 rund przy 2 graczach i 36–39 przy 3–5. Pewnie dlatego, że kapitanowie rozlatują się po pasie, zamiast na próżno lecieć w to samo miejsce.
2. **Planowanie tras i przewidywanie podbić – nie.** Sprytny Nawigator zostawia mniej więcej taki sam ogon jak zwykły, a przy 5 graczach trochę dłuższy.
3. **Jedno i drugie naraz** skraca ogon przy 3–5 graczach, ale nie bardziej niż samo patrzenie na innych; przy 2 graczach prawie wcale.
4. **Ogon jest stabilny** od 36 do 60 rund przy każdym Nawigatorze.

### Partie różnej długości

Sekcje wyżej pokazują chwile z dłuższej gry. Tutaj partie naprawdę kończą się po 36, 48 albo 60 rundach, razem z końcówką, a wzorcowym graczem jest Nawigator sprytny i czujny. `npm run waiting -- 40 --lengths`, 40 partii na ustawienie; wyniki w `results/waiting-lengths.md`.

![Histogramy czasu czekania na koniec partii na 36, 48 i 60 rund dla 2–5 graczy](results/waiting-lengths.svg)

Na koniec partii na 36 / 48 / 60 rund:

| Gracze | 2 | 3 | 4 | 5 |
|---|---|---|---|---|
| Placówki czekające 24+ rund, na partię, zasady | 1,4 / 1,2 / 1,2 | 1,4 / 1,3 / 0,8 | 1,5 / 1,3 / 1,0 | 1,3 / 1,1 / 1,0 |
| Placówki czekające 24+ rund, na partię, bez podbić | 2,6 / 2,6 / 1,7 | 3,0 / 3,2 / 2,6 | 3,2 / 3,4 / 3,4 | 3,6 / 4,4 / 4,3 |
| Placówki czekające 30+ rund, na partię, zasady | 0,4 / 0,1 / 0,3 | 0,3 / 0,1 / 0,2 | 0,4 / 0,1 / 0,0 | 0,2 / 0,0 / 0,1 |
| Placówki czekające 30+ rund, na partię, bez podbić | 1,4 / 1,5 / 1,1 | 1,6 / 1,7 / 1,4 | 1,4 / 1,7 / 1,8 | 1,7 / 2,1 / 2,5 |
| Najstarsza placówka w partii, średnia z 40 partii, zasady, rundy | 27 / 26 / 27 | 27 / 26 / 25 | 27 / 25 / 24 | 26 / 24 / 24 |
| Najstarsza placówka w partii, średnia z 40 partii, bez podbić, rundy | 33 / 40 / 38 | 33 / 40 / 43 | 32 / 38 / 41 | 33 / 39 / 42 |
| Najstarsza placówka we wszystkich 40 partiach, zasady, rundy | 36 / 33 / 40 | 36 / 42 / 39 | 36 / 35 / 29 | 36 / 30 / 31 |

1. **Partia na 36 rund pokazuje już ustalony ogon.** Z podbiciami na koniec 24 rundy lub dłużej czeka 1,3–1,5 placówki na partię, niezależnie od liczby graczy; w partii na 60 rund 0,8–1,2.
2. **Dłuższe partie nie wydłużają ogona, tylko trochę go skracają.** Najstarsza placówka w partii czeka średnio 26–27 rund po 36 rundach i 24–27 po 60. Część ogona w krótkiej partii to placówki z przygotowania, wylosowane wszystkie naraz.
3. **Podbicia mają znaczenie także przy tym Nawigatorze.** Bez nich 24 rundy lub dłużej czeka 1,7–4,4 placówki na partię, a najstarsza czeka średnio 32–33 rundy po 36 rundach i 38–43 po 60. Dzięki podbiciom najstarsza placówka jest więc młodsza o 5–7 rund w partii na 36 rund i o 11–18 w partii na 60.

## Loty bez limitu prędkości

Do v0.6 zasady zakazywały prędkości ponad 2. Jak często gracze latają szybciej, gdy limitu nie ma? Prom nadal musi umieć zatrzymać się w porę: na planszy, poza pierścieniem 1, z paliwem, które ma, choćby w kilku turach. Przy prędkościach do 2 to dokładnie to samo, co wcześniej. Po tym badaniu limit został zniesiony. `npm run speed` (40 par partii na ustawienie, około 12 minut) rozgrywa te same ziarna z limitem i bez; na każdym miejscu Nawigator sprytny i czujny w kilku stylach: zawsze najszybciej albo z paliwem wycenionym w kredytach, z różną rezerwą na powrót. Wyniki w `results/speed.md`.

| 4 graczy, styl | Ruchy z prędkością > 2, % | Na gracza w partii | Gracze, którzy użyli choć raz, % | Zysk bez limitu, kredyty |
|---|---|---|---|---|
| najszybciej, rezerwa 4 | 3,0 | 1,0 | 64 | 3,4 ± 3,3 |
| najszybciej, rezerwa 6 | 3,9 | 1,3 | 76 | 4,3 ± 2,6 |
| najszybciej, rezerwa 8 | 5,0 | 1,7 | 81 | −4,3 ± 3,0 |
| paliwo po 0,5, rezerwa 4 | 1,9 | 0,6 | 48 | −3,4 ± 3,0 |
| paliwo po 0,5, rezerwa 6 | 3,0 | 1,0 | 63 | −0,4 ± 2,8 |
| paliwo po 1, rezerwa 4 | 1,2 | 0,4 | 29 | −2,0 ± 2,4 |

1. **Rzadko: mniej więcej raz na gracza w partii.** To prawie zawsze prędkość 3. Plansza dopuszcza najwyżej 5.
2. **Na krótkich trasach nie daje nic.** W pasie do 4 pól nie skraca żadnego lotu; od 5 pól skraca 52–77% tras, zwykle o rundę, za 1–2 jednostki paliwa więcej. Nawigator lata głównie blisko.
3. **Głównie przez pierścienie wewnętrzne:** około 70–90% szybkich ruchów. Pod prąd idzie 15–34% wszystkich szybkich ruchów, z prądem 41–56%. Z ruchów pod prąd szybkich jest 3–11%, z ruchów w samym pasie około 1%.
4. **Zarobków prawie nie zmienia.** Tylko przy 5 graczach zysk przekracza dwa błędy standardowe (7,4 ± 3,4).

## Mniej placówek na planszy

Badanie dla pytania z testów z ludźmi: większość lotów to krótkie przeskoki do sąsiednich placówek. Czy 4 albo 3 placówki na gracza zamiast 6 je wydłużą? Po 16 partii na ustawienie, sprytny i czujny Nawigator ([pełne tabele](results/density.md)). W komórkach: 6 / 4 / 3 placówki na gracza. Przelot to droga między kolejnymi obsłużonymi placówkami bez wizyty na Ziemi, mierzona w linii prostej.

| Gracze | 2 | 3 | 4 | 5 |
|---|---|---|---|---|
| Średnia odległość przelotu, pola | 2,8 / 3,0 / 3,7 | 2,3 / 2,8 / 3,3 | 1,9 / 2,7 / 2,9 | 1,9 / 2,1 / 2,6 |
| Przeloty o 1 pole, % | 42 / 35 / 29 | 55 / 45 / 37 | 66 / 50 / 46 | 70 / 60 / 49 |
| Przeloty o 1 pole, % czasu wszystkich przelotów | 19 / 16 / 11 | 31 / 23 / 17 | 40 / 25 / 21 | 43 / 34 / 25 |
| Loty do najbliższej placówki, % | 69 / 67 / 66 | 70 / 66 / 59 | 75 / 64 / 62 | 76 / 69 / 62 |
| Cele o stawce na rundę co najmniej 80% najlepszej | 1,5 / 1,4 / 1,3 | 1,5 / 1,5 / 1,4 | 1,6 / 1,6 / 1,5 | 1,7 / 1,6 / 1,5 |
| Kredyty na gracza | 229 / 192 / 158 | 253 / 197 / 166 | 269 / 205 / 179 | 270 / 222 / 184 |

Loty się wydłużają, ale wybór celu nie staje się bogatszy. O długości lotów decyduje głównie liczba placówek na całej planszy: przy 12 jest to ok. 2,8 pola niezależnie od liczby graczy.

### Stała liczba 12 placówek

Skoro o długości lotów decyduje liczba placówek na całej planszy, to może lepiej ustalić ją na 12 przy każdej liczbie graczy? `npm run fixed` (32 partie na ustawienie, ok. 3 minut; [pełne tabele](results/fixed.md)) mierzy, jak długo placówki wtedy czekają. W komórkach: 12 placówek / 6 na gracza (przy 2 graczach to to samo).

| Gracze | 2 | 3 | 4 | 5 |
|---|---|---|---|---|
| Połowa placówek obsłużona w ciągu, rundy | 15 | 10 / 14 | 8 / 13 | 6 / 12 |
| Placówki czekające 18+ rund, % | 41 | 21 / 38 | 9 / 32 | 4 / 29 |
| Najdłuższe czekanie w partii, średnio, rundy | 32 | 26 / 31 | 23 / 31 | 20 / 30 |
| Obsługi za 20 kredytów i więcej, % | 52 | 34 / 48 | 21 / 44 | 13 / 43 |
| Przeloty o 1 pole, % | 45 | 46 / 55 | 46 / 65 | 46 / 71 |

Loty są takie same przy każdej liczbie graczy, ale czekanie już nie: im więcej graczy, tym szybciej placówki znikają i tym rzadziej zdążą podrożeć.

### 4 placówki na gracza i dwa razy szybsze podbijanie

Ta konfiguracja weszła do zasad w v0.8. Podbicie obejmuje 2 sektory przy Ziemi i 2 po przeciwnej stronie, więc każda placówka drożeje co 3 rundy zamiast co 6. `npm run raises` (24 partie na ustawienie, ok. 4 minuty; [pełne tabele](results/raises.md)). W komórkach: zasady (6 na gracza) / 4 na gracza / 4 na gracza i szybsze podbijanie.

| Gracze | 2 | 3 | 4 | 5 |
|---|---|---|---|---|
| Połowa placówek obsłużona w ciągu, rundy | 16 / 11 / 12 | 14 / 10 / 12 | 13 / 9 / 11 | 13 / 8 / 10 |
| Placówki czekające 18+ rund, % | 43 / 26 / 28 | 39 / 21 / 25 | 31 / 17 / 22 | 31 / 17 / 19 |
| Średnia odległość przelotu, pola | 2,7 / 3,1 / 3,5 | 2,4 / 2,7 / 3,1 | 2,0 / 2,5 / 3,1 | 1,9 / 2,2 / 2,7 |
| Przeloty o 1 pole, % czasu wszystkich przelotów | 21 / 18 / 15 | 28 / 23 / 18 | 40 / 26 / 20 | 43 / 33 / 27 |
| Loty do najbliższej placówki, % | 69 / 67 / 62 | 71 / 68 / 62 | 76 / 69 / 59 | 78 / 72 / 65 |
| Obsługi za 32 kredyty i więcej, % | 12 / 4 / 39 | 9 / 2 / 35 | 6 / 2 / 34 | 5 / 2 / 32 |
| Kredyty na gracza | 234 / 189 / 298 | 246 / 199 / 303 | 268 / 209 / 305 | 276 / 220 / 311 |

Oba efekty się łączą: loty są jeszcze dłuższe niż przy samych 4 placówkach, a drogie placówki stają się częste. Najwyższa stawka w partiach to 125, czyli ostatnia oznaczana pierścieniami.

Placówki stojące na planszy po 36 rundach, według tego, ile już czekają:

![Histogramy czasu czekania po 36 rundach dla 2–5 graczy: zasady, 4 placówki na gracza, 4 na gracza z szybszym podbijaniem](results/raises.svg)

### Krótsza gra

Czy gra w tej konfiguracji może być krótsza niż 36 rund? Może: w v0.8 ma 30 rund. `npm run lengths` (24 partie na ustawienie, ok. 4 minuty; [pełne tabele](results/lengths.md)).

![Histogramy czasu czekania po 18, 24, 30 i 36 rundach dla 2–5 graczy, 4 placówki na gracza i szybsze podbijanie](results/lengths.svg)

Czekanie ustala się już po ok. 24 rundach: udział placówek czekających 12+ rund prawie się potem nie zmienia. O długości gry decydują więc raczej powroty na Ziemię. W komórkach: gra na 24 / 30 / 36 rund.

| Gracze | 2 | 3 | 4 | 5 |
|---|---|---|---|---|
| Kapitanowie bez powrotu na Ziemię, % | 19 / 2 / 0 | 25 / 0 / 0 | 23 / 1 / 0 | 22 / 1 / 0 |
| Kapitanowie z co najmniej 2 powrotami, % | 0 / 6 / 60 | 3 / 1 / 53 | 0 / 3 / 47 | 0 / 5 / 50 |
| Kredyty na gracza | 186 / 242 / 298 | 194 / 249 / 303 | 196 / 252 / 305 | 205 / 258 / 311 |
| Obsługi za 32 kredyty i więcej, % | 31 / 38 / 39 | 29 / 33 / 35 | 28 / 31 / 34 | 24 / 28 / 32 |

W 30 rundach prawie każdy kapitan wraca na Ziemię dokładnie raz, a w 24 co czwarty–piąty nie wraca wcale.

## Eksperyment z ekonomią (nieprzyjęty)

Punkty odniesienia i placówki opisane wyżej pochodzą z v0.5, z 30 rundami przy każdej liczbie graczy. `npm run economics` porównuje z v0.5 długość gry odwrotnie proporcjonalną do liczby graczy (10, 7, 5, 4 okrążenia Ziemi: 60, 42, 30, 24 rundy) i dokłada na nią dwie zmiany poza zasadami: 4 placówki na gracza zamiast 6 (2 × 10, 1 × 13, 1 × 16) i szybsze podbicia (3 sąsiednie sektory na rundę pod niezależnym wskaźnikiem: każdy sektor raz na 4 rundy zamiast 6). Nawigator i sprytny Nawigator (trasy przez najwyżej 3 placówki, przewidywanie podbić) na każdym miejscu, 25 partii na ustawienie; pojedynek obu, 5 partii na ustawienie i rozsadzenie. Wyniki w `results/economics.md`.

Nawigator na każdym miejscu, kolumny 2 / 3 / 4 / 5 graczy:

| Wariant | Kredyty na partię, wszyscy gracze | Powroty na Ziemię na gracza | Średnia stawka | Placówki z przygotowania nigdy nieobsłużone, % | Najstarsza placówka na koniec, średnio w partii, rundy |
|---|---|---|---|---|---|
| v0.5: 5 okrążeń | 400 / 614 / 854 / 1095 | 1 / 1 / 1 / 1 | 18–19 | 2,3 / 2,2 / 1,0 / 0,5 | 24–26 |
| długość znormalizowana | 824 / 881 / 854 / 829 | 3 / 1,9 / 1 / 0,5 | 18–21 | 0 / 0 / 1,0 / 9,5 | 24–28 |
| + 4 placówki na gracza zamiast 6 | 606 / 648 / 625 / 596 | 2,9 / 1,9 / 1 / 0,6 | 16–18 | 0 / 0 / 0,3 / 5,8 | 19–23 |
| + szybsze podbicia | 1170 / 1144 / 1075 / 1019 | 3 / 1,8 / 1 / 0,6 | 23–31 | 0 / 0 / 0,7 / 8,1 | 23–27 |
| + oba | 782 / 803 / 778 / 691 | 2,9 / 1,8 / 1 / 0,6 | 20–25 | 0 / 0 / 0,3 / 4,6 | 19–22 |

1. **Znormalizowana długość wyrównuje pulę:** 824–881 kredytów na partię przy 2–5 graczach, wobec 400–1095 w v0.5. Na gracza: 412, 294, 213, 166.
2. **Powroty na Ziemię idą za długością gry:** 3 przy 2 graczach, pół powrotu przy 5 – w 24 rundach połowa kapitanów w ogóle nie wraca, bo pełny zbiornik starcza na ok. 15 rund planowanego latania.
3. **Krótkie partie zostawiają placówki.** Przy 5 graczach (24 rundy) 9,5% placówek z przygotowania nigdy nie zostaje obsłużonych; w długich partiach 2 i 3 graczy – żadna.
4. **Mniej placówek to mniej pieniędzy i mniej zaniedbań.** 4 placówki na gracza zmniejszają pulę o ćwierć, a średnią stawkę do 16–18, ale najstarsza placówka na koniec jest młodsza: o 7–8 rund przy 2 i 3 graczach, o 3,5 przy 4 i o niecałą rundę przy 5.
5. **Szybsze podbicia dają pieniądze, a nie opiekę.** Pula rośnie o jedną piątą do dwóch piątych, średnia stawka do 23–31, najwyższe wypłaty do 64–125; zapomniane placówki są mniej więcej tak samo stare. Przy 5 graczach więcej kapitanom kończy się paliwo (awaryjna dostawa u 9,6% graczy wobec 4%).
6. **Obie zmiany razem najlepiej dbają o placówki:** czekające 24 rundy lub dłużej to na koniec 0,8–4,6%, najstarsza ma 19–22 rundy, a pula jest o ok. jedną dziesiątą mniejsza niż przy samej znormalizowanej długości.
7. **Sprytny Nawigator nic nie zyskuje, gdy wszyscy są sprytni.** Na każdym miejscu zarabia w granicach ok. 5% tego co zwykły, czasem mniej: sprytni kapitanowie lecą w te same bogate miejsca i wchodzą sobie w drogę. W pojedynku ze zwykłymi Nawigatorami zwykle wygrywa – przy znormalizowanej długości o 4–25% więcej na gracza – choć przy 5 partiach na rozsadzenie pojedynek jest tylko orientacyjny.
