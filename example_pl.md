# S³: Solar Shuttle Service – przykładowa rozgrywka

*[English version](example.md)*

Jedna cała partia: 4 graczy, 30 rund. Pokazuje [zasady](rules_pl.md) w działaniu, także te, które rzadko są potrzebne. Tutaj są opisane najciekawsze sceny; [zapis tura po turze](engine/examples/sample-game_pl.md) zawiera wszystko: ruchy, paliwo, losowania i podbicia stawek.

Partia powstała z gry czterech Nawigatorów [silnika](engine/README_pl.md). Kilka tur i losowań zmieniono ręcznie, żeby zmieścić w jednej grze więcej sytuacji. Kapitanowie czasem się mylą. Silnik sprawdził, że każda tura jest zgodna z zasadami.

Pola pasa nazywa się jak przy losowaniu: 4/8 to sektor 4, pole 8. Położenie na wewnętrznych pierścieniach podaje się jako godzinę.

## Kapitanowie

Siedzą w tej kolejności, w lewo. Ada zaczyna jako Mistrz Sfer, wykonuje pierwszą turę neutralną i przekazuje żeton, więc w rundzie 1 pierwszy gra Bruno, a Ada ostatnia.

| Kapitan | Styl | Kredyty | Placówki | Dokowania na Ziemi |
|---|---|---|---|---|
| Ada | planuje trasy, wraca na Ziemię wcześnie, przyspiesza, gdy warto | 354 | 12 | 1 |
| Bruno | nigdy nie wraca, żyje z awaryjnego tankowania w pasie | 183 | 8 | 0 |
| Celina | nie patrzy, dokąd lecą inni, i zapomina o paliwie | 198 | 7 | 1 |
| Daniel | leci daleko po najwyższe stawki | 237 | 7 | 1 |

## Odloty z Ziemi

- **Od razu z rozpędzaniem (runda 1, Bruno i Daniel).** Ziemia stoi na godzinie 11. Obaj odlatują w stronę, w którą krąży, i w tej samej turze przyspieszają do prędkości 2. W rundzie 3 Daniel obsługuje 8/4 za 16, a Bruno 7/8 za 20.
- **Z przejażdżką (rundy 1–4, Ada i Celina).** W rundzie 1 zostają na stacji, a Ziemia wiezie je z godziny 11 na 9. Odlatują w rundzie 2, a w rundzie 4 Ada staje przy 5/1 i zarabia 25. Cały lot kosztował ją 3 jednostki paliwa.
- **Prosto do pasa (rundy 13–14, Ada).** Przyspiesza raz, od Słońca. W rundzie 14 ruch po orbicie przesuwa ją o pole razem z pierścieniem 3, a ona dolatuje na 12/1, hamuje i zarabia 32. Lot trwał 2 rundy i kosztował 2 jednostki paliwa.

## Powroty na Ziemię

- **W dobrym momencie (rundy 11–12, Ada).** Obsługuje 1/2 i ma jeszcze 4 jednostki paliwa, a Ziemia właśnie nadlatuje. Ada wychodzi jej naprzeciw i w rundzie 12 dokuje na godzinie 1. Powrót trwał 2 rundy i kosztował 3 jednostki.
- **Na oparach (rundy 15–18, Daniel).** Rusza wzdłuż pasa z 3 jednostkami paliwa, w rundzie 16 skręca do Słońca i przez dwie rundy leci już tylko rozpędem. Dokuje na godzinie 1 z pustymi zbiornikami.
- **Postój w przelocie (rundy 24–25, Celina).** W rundzie 24 wlatuje na pole Ziemi, ale nie hamuje. W rundzie 25 porusza się razem z Ziemią, hamuje przed ruchem, dokuje, tankuje do pełna i jeszcze w tej samej turze odlatuje.

## Wyścig o 1/7 (rundy 18–22)

1. **Runda 18.** Ada kończy na 10/8 i rozpędza się do prędkości 2. Daniel dokuje na Ziemi i tankuje. Oboje myślą o 1/7: placówka ma stawkę 32, a w rundzie 21 dostanie 40.
2. **Runda 19.** Daniel gra pierwszy i odlatuje. Przy 1/7 może być w rundzie 22. Gdyby Ada leciała najwyżej z prędkością 2, też dotarłaby tam w rundzie 22, ale Daniel gra w niej przed Adą i by wygrał. Ada przyspiesza więc do 3.
3. **Runda 20.** Ada przelatuje 3 pola naraz i po ruchu zaczyna hamować. Daniel gra ostatni i widzi, że przegrał. Zamiast ścigać się dalej, kieruje się do sąsiedniej 12/8.
4. **Rundy 21–22.** Ada hamuje i obsługuje 1/7 za 40. Daniel rundę później obsługuje 12/8 za 32.

Prędkość 3 kosztowała Adę 1 jednostkę paliwa więcej niż najtańszy lot z prędkością 2 i dała jej jedną rundę. Ta runda rozstrzygnęła wyścig.

Celina w rundzie 16 przegrywa podobny wyścig, nie wiedząc, że w nim bierze udział. Od dwóch rund leci do 11/6. Ada ma tam bliżej, gra w tej rundzie pierwsza i zgarnia 40. Celina wlatuje na puste pole.

## Stawki rosną po obu stronach

Ziemia podbija stawki w dwóch najbliższych sektorach i w dwóch po przeciwnej stronie, więc każda placówka drożeje co 3 rundy.

- **8/3** pojawia się w rundzie 8 ze stawką 10. Potem rośnie: 13, 16, 20, 25, 32, 40, 50. Celina obsługuje ją w rundzie 27 za 50.
- **2/8** leży na planszy od początku. Gdy w rundzie 22 Ada rusza z 1/7, stawka wynosi 50. Ada leci powoli, z prędkością 1, bo wie, że w rundzie 24 Ziemia wróci na godzinę 1 i podbije ją jeszcze raz. W rundzie 25 zarabia 64, najwięcej w tej partii.
- **Dwa dalekie loty (rundy 23–29, Daniel).** Po wyścigu Daniel omija tanie placówki. Leci do 4/1, a potem do 6/1, i za każdą dostaje 50.

## Awaryjne tankowanie w pasie

Bruno spędza na nim 11 rund. Ani razu nie wraca na Ziemię: staje przy placówce, zbiera zwykle 2 jednostki przez 2 rundy i przeskakuje do następnej. To działa, ale kończy z najniższym wynikiem, bo sięga tylko po to, co ma obok.

## Awaryjna dostawa i utrata licencji (rundy 12–25, Celina)

1. **Runda 12.** Celina stoi na polu Ziemi, w pełnym locie, z 9 jednostkami paliwa. Mogła zahamować i zatankować do pełna. Woli przyspieszyć i lecieć dalej.
2. **Rundy 19–21.** Obsłużyła 10/5 za 40 i wraca z 3 jednostkami. Ziemia jest blisko, na godzinie 9. Gdyby Celina w rundzie 20 skręciła w jej stronę, w rundzie 21 by zadokowała. Leci jednak prosto, a Ziemia odlatuje.
3. **Runda 22.** Hamuje na pierścieniu 2 i zostają jej 2 jednostki. Na pierścieniach 2 i 3 nie ma awaryjnego tankowania, jest dostawa z Ziemi: uzupełnienie do 4 i oddanie karty licencji. Dopóki Celina nie odzyska karty, nie może obsługiwać placówek.
4. **Rundy 23–25.** Dogania Ziemię, dokuje, tankuje do pełna i odzyskuje kartę.

Nawet w rundzie 22 mogła jeszcze tego uniknąć: gdyby nie hamowała, tylko od razu skręciła za Ziemią, zadokowałaby w rundzie 23, z pustymi zbiornikami, ale z kartą.

## Drobniejsze sytuacje

- **Nowa placówka pod promem.** W rundzie 27 Celina obsługuje 8/3, a kości wskazują to samo pole. Obsługuje je znowu na początku tury 28, przed odlotem.
- **Dwie placówki w jednej turze.** W tej samej turze 28 Celina przeskakuje jeszcze na 7/8 i zarabia razem 50.
- **Ostatnie rundy.** Zapas na powrót nie jest już potrzebny. W rundzie 29 Ada wydaje ostatnią jednostkę paliwa na 3/1 za 32.
- **Koniec.** W rundzie 30 Ziemia piąty raz wraca na godzinę 1 i licznik pokazuje 6. Gracze kończą tę rundę i porównują wyniki. Bruno gra ostatni i zdąży jeszcze obsłużyć 4/3 za 16.
