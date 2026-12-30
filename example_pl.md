# S³: Solar Shuttle Service – przykładowa rozgrywka

*[English version](example.md)*

Jedna cała partia: 4 graczy, 36 rund. Pokazuje [zasady](rules_pl.md) w działaniu, także te, które rzadko są potrzebne. Tutaj są opisane najciekawsze sceny; [zapis tura po turze](engine/examples/sample-game_pl.md) zawiera wszystko: ruchy, paliwo, losowania i podbicia stawek.

Partia powstała z gry czterech Nawigatorów [silnika](engine/README_pl.md). Część tur zmieniono ręcznie, żeby zmieścić w jednej grze więcej sytuacji, więc kapitanowie czasem się mylą. Silnik sprawdził, że każda tura jest zgodna z zasadami.

Pola pasa nazywa się jak przy losowaniu: 4/8 to sektor 4, pole 8. Położenie na wewnętrznych pierścieniach podaje się jako godzinę.

## Kapitanowie

Siedzą w tej kolejności, w lewo. Ada zaczyna jako Mistrz Sfer, wykonuje pierwszą turę neutralną i przekazuje żeton, więc w rundzie 1 pierwszy gra Bruno, a Ada ostatnia.

| Kapitan | Styl | Kredyty | Placówki | Dokowania na Ziemi |
|---|---|---|---|---|
| Ada | ostrożna, wraca na Ziemię w dobrym momencie | 243 | 14 | 2 |
| Bruno | nigdy nie wraca, żyje z awaryjnego tankowania w pasie | 214 | 13 | 0 |
| Celina | leci daleko i szybko po najwyższe stawki | 285 | 12 | 1 |
| Daniel | bierze jeszcze jedną placówkę, nawet gdy pora wracać | 248 | 12 | 2 |

## Odloty z Ziemi

- **Prosto do pasa (runda 1, Celina).** Ziemia stoi na godzinie 11. Celina przyspiesza raz, od Słońca. W rundzie 2 ruch po orbicie przesuwa ją o pole razem z pierścieniem 3, a ona dolatuje na 11/1, hamuje i zarabia 20. Lot trwał 2 rundy i kosztował 2 jednostki paliwa.
- **Z wyprzedzeniem Ziemi (runda 1, Ada i Daniel).** Oboje odlatują w stronę, w którą krąży Ziemia. Ada leci dalej prosto i w rundzie 3 staje przy 9/5. Daniel w rundzie 2 skręca od Słońca i w rundzie 3 staje przy 10/4.
- **Z rozpędzaniem (runda 2, Bruno).** Odlatuje jak Celina, ale w drugiej rundzie przyspiesza do prędkości 2. W rundzie 3 zwalnia, hamuje i obsługuje 11/3.
- **Z przejażdżką (rundy 18–20, Daniel).** Zostaje na stacji, która wiezie go z godziny 3 na 1, i odlatuje dopiero pod koniec tury 18. Potem wyprzedza Ziemię po pierścieniu 2, a ruch po orbicie przenosi go na drugą stronę Słońca, do sektora 6.

## Powroty na Ziemię

- **Naprzeciw Ziemi (rundy 13–16, Celina).** Wlatuje na pierścień 3 i leci pod prąd ruchu orbitalnego, z prędkością 2. Spotyka Ziemię na godzinie 5 i dokuje z pustymi zbiornikami.
- **Z zakrętem w ostatniej chwili (rundy 15–17, Daniel).** Leci wzdłuż pasa, a gdy Ziemia dociera na godzinę 3, skręca do niej i hamuje. On też kończy z pustymi zbiornikami.
- **Postój w przelocie (rundy 14–18, Ada).** Czeka w pasie, tankując awaryjnie, a potem rozpędza się do prędkości 2. W rundzie 17 wlatuje na pole Ziemi, ale nie zdąży się zatrzymać: zwalnia tylko do 1. W rundzie 18 porusza się razem z Ziemią, hamuje przed ruchem, dokuje, tankuje do pełna i jeszcze w tej samej turze odlatuje.
- **Najtaniej (rundy 27–29, Ada).** Czeka rundę na właściwy moment, przyspiesza raz w stronę Słońca i spada na pierścień 2 dokładnie wtedy, gdy na godzinę 3 dociera Ziemia. Cały powrót kosztuje 2 jednostki paliwa.

## Wyścig o 4/8 (rundy 16–21)

1. **Runda 16.** Bruno obsługuje 3/8 za 25, ale zostaje bez paliwa. Trzy pola dalej jest placówka 4/8. W rundzie 17 jej stawka rośnie z 25 do 32, najwyższej na planszy.
2. **Rundy 17–18.** Bruno tankuje awaryjnie po 1 jednostce na rundę. Celina odlatuje z Ziemi z pełnymi zbiornikami i rozpędza się do prędkości 2.
3. **Runda 19.** Bruno ma już 2 jednostki, dokładnie tyle, ile kosztuje lot do 4/8, i rusza od razu. Dotrze tam w rundzie 21, a w tej rundzie gra przed Celiną. Gdyby leciała ona najwyżej z prędkością 2, wygrałby. Zaraz po nim Celina przyspiesza do 3, przelatuje 3 pola naraz i po ruchu zaczyna hamować.
4. **Runda 20.** Bruno widzi, że Celina będzie na miejscu jeszcze w tej rundzie. Nie ma już po co lecieć dalej, więc hamuje przy 4/6 i bierze 20. Celina zwalnia, hamuje i obsługuje 4/8 za 32.
5. **Rundy 21–22.** Celina zostaje na miejscu i tankuje awaryjnie, bo opłaca się poczekać: w rundzie 22 Ziemia staje na godzinie 5 i stawka sąsiedniej 5/6 rośnie z 25 do 32. Wtedy Celina ją zgarnia.

Prędkość 3 kosztowała Celinę 2 jednostki paliwa więcej niż najszybszy lot z prędkością 2 i dała jej jedną rundę. Ta runda rozstrzygnęła wyścig.

## Awaryjne tankowanie w pasie

Bruno spędza na nim 12 rund. Ani razu nie wraca na Ziemię: staje przy placówce, zbiera zwykle 2 jednostki przez 2 rundy i przeskakuje do następnej. To działa, ale kończy z najniższym wynikiem.

Tankowanie wymaga pełnej tury postoju. W rundzie 15 Ada stoi na początku tury, ale na jej końcu przyspiesza, więc nie dostaje nic.

## Awaryjna dostawa i utrata licencji (rundy 27–33, Daniel)

1. **Runda 27.** Ziemia jest blisko, na godzinie 7, ale Daniel woli obsłużyć 7/6 za 32. Zostają mu 3 jednostki paliwa, a Ziemia odlatuje.
2. **Rundy 28–30.** Mimo to rusza w stronę Słońca, za wcześnie. Dolatuje na pierścień 3 i hamuje z 1 jednostką paliwa, gdy Ziemia jest na godzinie 1. Na pierścieniach 2 i 3 nie ma awaryjnego tankowania, jest dostawa z Ziemi: uzupełnienie do 4 i oddanie karty licencji.
3. **Runda 31.** Pierścień 3 uniósłby go dalej, więc Daniel wraca do pasa i staje na 7/1. Jest tam placówka, ale bez karty nie może jej obsłużyć. Placówka zostaje na planszy.
4. **Rundy 32–33.** Leci na spotkanie Ziemi na godzinie 7, dokuje, tankuje do pełna i odzyskuje kartę.

Daniel mógł tego uniknąć: gdyby w rundzie 29 zatrzymał się w pasie, na 8/1, i tankował awaryjnie, dotarłby na Ziemię w tej samej rundzie 33, z kartą licencji.

## Drobniejsze sytuacje

- **Nowa placówka pod promem.** W rundzie 3 Bruno obsługuje 11/3, a kości wskazują to samo pole. Obsługuje je znowu na początku tury 4, przed odlotem. W rundzie 24 Ada losuje placówkę dokładnie tam, gdzie stoi Daniel, a on od razu z tego korzysta.
- **Dwie placówki w jednej turze.** W tej samej turze 4 Bruno przeskakuje jeszcze na 10/7 i zarabia razem 26.
- **Czekanie podnosi stawkę.** 4/8 zaczyna ze stawką 16. Zanim dotrze tam Celina, jest podbita trzy razy: 20, 25, 32.
- **Ostatnie rundy.** Zapas na powrót nie jest już potrzebny. W rundzie 34 Celina zbiera jeszcze 1 jednostkę, a w rundzie 35 wydaje wszystko na 8/7 za 32.
- **Koniec.** W rundzie 36 Ziemia szósty raz wraca na godzinę 1 i licznik pokazuje 7. Gracze kończą tę rundę i porównują wyniki.
