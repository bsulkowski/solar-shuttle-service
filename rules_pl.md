# S³: Solar Shuttle Service – instrukcja

*[English version](rules.md)*

## Cel gry

Gracze są kapitanami promów kosmicznych, które kursują między Ziemią a pasem planetoid. Celem gry jest zarobienie jak największej liczby solarnych kredytów za obsługę placówek w pasie.

Gra jest dla 2–5 graczy. Całą partię, z opisem ciekawszych sytuacji, pokazuje [przykładowa rozgrywka](example_pl.md).

## Elementy

- plansza [Hayabusa](https://github.com/bsulkowski/hayabusa) (wewnętrzny Układ Słoneczny),
- pionki planet: Ziemi i Marsa,
- pionek promu dla każdego gracza i znacznik prędkości,
- pionki placówek: po 25 białych, żółtych i pomarańczowych, oraz pierścienie: 20 czerwonych i 10 fioletowych,
- trzy kości k6 dla każdego gracza – zbiorniki paliwa,
- kości k12 i k8 – do losowania placówek,
- żeton Mistrza Sfer,
- kość k12 – licznik okrążeń Ziemi,
- karta licencji przewoźnika na obsługę placówek dla każdego gracza – ze skrótem stawek i miejscem na trzy kości paliwa ([arkusz do druku](cards/cards_pl.pdf), razem z kartą tytułową gry),
- żetony solarnych kredytów: 25 × 1 (miedziane), 20 × 5 (srebrne), 25 × 20 (złote) i 20 × 100 (jasnoniebieskie).

## Przygotowanie

1. Ziemię i Marsa stawia się na godzinie 1. Licznik okrążeń – kość k12 – stawia się na 1 na obrazku Ziemi przy polu stacji.
2. Każdy gracz stawia swój prom na polu stacji Ziemi, bierze kartę licencji i kładzie na niej trzy k6 ustawione na 6 – pełne zbiorniki, 18 jednostek paliwa.
3. Żeton Mistrza Sfer dostaje gracz, który jako pierwszy prawidłowo wskaże, w którym kierunku jest północ. Rozstrzyga kompas; jeśli nikt nie wskaże dokładnie, wygrywa ten, kto był najbliżej.
4. Gracze po kolei losują placówki w pasie planetoid – zaczyna Mistrz Sfer, potem kolejni gracze w lewo; każdy losuje od razu wszystkie swoje 4: dwie białe (stawka 10), jedną żółtą (13) i jedną pomarańczową (16). Pole losuje się kośćmi k12 i k8, jak opisuje [plansza](https://github.com/bsulkowski/hayabusa/blob/main/docs/board_pl.md#losowe-rozmieszczenie-obiektów): k12 to sektor, k8 to pole w sektorze; przy 4 w sektorze nieparzystym rzuca się jeszcze raz obiema kośćmi. Jeśli wypadnie pole, na którym już jest placówka, też rzuca się jeszcze raz.
5. Każdy gracz zaczyna bez kredytów. Kredytów na nic się nie wydaje – służą tylko do śledzenia zarobków. Żetony można w każdej chwili wymieniać w banku na inne nominały o tej samej sumie.

## Przebieg rundy

Runda odpowiada ok. 87 dniom. Każda runda, także pierwsza, zaczyna się od tury neutralnej – w pierwszych turach graczy Ziemia stoi już na godzinie 11.

1. **Tura neutralna.** Gracz z żetonem Mistrza Sfer:
   - przesuwa Ziemię i Marsa po orbitach (Ziemia o 2 pola, Mars o 1 pole) – Mars nie pełni w grze żadnej funkcji, pokazuje tylko, jak porusza się jego pierścień,
   - gdy Ziemia wróci na godzinę 1, przekręca licznik okrążeń o 1,
   - podbija o jeden poziom stawki placówek w dwóch sektorach najbliższych Ziemi i w dwóch sektorach po przeciwnej stronie Słońca: gdy Ziemia stoi (już po przesunięciu) na godzinie h, są to sektory h i h+1 oraz h+6 i h+7 (Ziemia na godzinie 1 → sektory 1 i 2 oraz 7 i 8; w pierwszej rundzie: 11 i 12 oraz 5 i 6),
   - przekazuje żeton graczowi po lewej.
2. **Tury graczy.** Zaczyna gracz, który właśnie dostał żeton, potem kolejni gracze w lewo. Mistrz Sfer, który wykonał turę neutralną, gra ostatni. W następnej rundzie turę neutralną wykonuje nowy posiadacz żetonu.

## Tura gracza

1. **Ruch po orbicie.** Prom przesuwa się razem z pierścieniem, na którym stoi; znacznik prędkości przesuwa się razem z nim. W pasie planetoid (pierścienie 4–6) nic się nie przesuwa. Prom na polu stacji Ziemi porusza się razem z Ziemią; odlatując, na początku tury wraca na pole Ziemi zamiast ruchu po orbicie.
2. **Ruch własny** według modelu referencyjnego planszy:
   - prom ma prędkość własną: tyle pól na rundę, ile zdoła się rozpędzić, w dowolnym kierunku,
   - w turze prędkość można zmienić dwa razy, za każdym razem najwyżej o 1 pole w dowolnym kierunku: raz przed ruchem i raz po ruchu,
   - każde pole zmiany prędkości kosztuje 1 jednostkę paliwa; lot ze stałą prędkością nic nie kosztuje,
   - między zmianami prom przesuwa się o swoją prędkość,
   - drugą zmianę wybiera się już po skutkach ruchu i dokowania, np. widząc nowo wylosowaną placówkę,
   - prom leci w linii prostej; pierścień 1 jest zamknięty, także dla przelotu, a ruch nie może wyjść poza pierścień 6 – krawędź planszy (gdy linia biegnie wzdłuż krawędzi między dwoma polami, liczą się oba),
   - na jednym polu może stać kilka promów; promy się nie blokują.

Przykłady: przeskok o 1 pole (+1, ruch, −1) kosztuje 2; rozpędzanie z postoju do prędkości 2 kosztuje 2; hamowanie z prędkości 2 do postoju po jednym polu kosztuje 2; rozpędzenie się do 3 i wyhamowanie kosztuje 6. Więcej przykładów: [przykładowe trasy](https://github.com/bsulkowski/hayabusa/blob/main/docs/routes_pl.md).

### Przepisy lotów

- Po każdej zmianie prędkości, także w środku tury, paliwa musi być co najmniej tyle, ile wynosi prędkość promu – tak, żeby zawsze mógł się zatrzymać.
- Prom musi umieć zatrzymać się w porę. Drugą zmianę prędkości można wybrać tylko taką, po której zdoła jeszcze wyhamować – w następnej turze albo w kilku kolejnych – nie wlatując na pierścień 1 ani poza planszę. Samo paliwo tego nie gwarantuje, bo między dwiema zmianami prom musi się przesunąć.

W ciągu tury prom może zwolnić najwyżej o 2, więc im szybciej leci, tym więcej miejsca potrzebuje. W pasie, hamując na wprost:

| Prędkość na początku tury | 1 | 2 | 3 | 4 | 5 |
|---|---|---|---|---|---|
| Droga do zatrzymania, pola | 0 | 1 | 2 | 4 | 6 |
| Paliwo | 1 | 2 | 3 | 4 | 5 |

Limitu prędkości nie ma, ale plansza jest mała: w praktyce szybciej niż 3 leci się wyjątkowo, a szybciej niż 5 się nie da.

### Dokowanie

- Prom jest zadokowany, gdy ma prędkość 0 na polu celu – na początku tury, na końcu albo pomiędzy (postój w przelocie: −1 przed ruchem, dokowanie, +1 po ruchu). Prom stojący już na początku tury też dokuje – obsługuje np. placówkę wylosowaną na jego polu od jego poprzedniej tury. Dokowanie trwające całą turę liczy się raz.
- Przy Ziemi zadokowany prom stawia się na polu stacji.
- Obsługa placówki i tankowanie na Ziemi to krótkie działania: wystarczy postój w przelocie. Przy postoju w przelocie na Ziemi prom tankuje przed drugą zmianą prędkości.
- Awaryjne tankowanie to długie działanie: wymaga pełnej tury postoju – prom ma prędkość 0 już na początku tury i w ogóle jej nie zmienia. Obsługa placówki na początku tury nie przerywa postoju.

## Paliwo

- Zapas paliwa to suma trzech k6 – trzech zbiorników. Pusty zbiornik: kość się zdejmuje.
- Na stacji Ziemi tankuje się do pełna (18), za darmo.
- W pasie planetoid (pierścienie 4–6): awaryjne tankowanie, 1 jednostka za pełną turę postoju, najwyżej do 18.
- Na wewnętrznych pierścieniach (2 i 3, poza polem Ziemi): prom, który zatrzyma się – w dowolnej chwili tury, także w przelocie albo stojąc już na jej początku – mając mniej niż 4 jednostki paliwa, dostaje od razu bezpłatną awaryjną dostawę paliwa z Ziemi – uzupełnienie do 4.
- Po awaryjnej dostawie gracz oddaje kartę licencji na obsługę placówek (kość z paliwem zostaje przy nim): dopóki nie zadokuje na stacji Ziemi i nie odzyska karty, nie może obsługiwać placówek – dokowanie przy placówce nic mu nie daje, a placówka zostaje na planszy.

## Placówki i wypłaty

1. Prom, który zadokuje na polu placówki, obsługuje ją: gracz dostaje stawkę placówki w solarnych kredytach. Jeśli do jednej placówki leci kilka promów, obsługuje ją ten, który zadokuje pierwszy.
2. Pionek obsłużonej placówki zdejmuje się z planszy i od razu losuje się nową placówkę, tak samo jak w przygotowaniu. Nowa placówka dostaje stawkę 10 (biały pionek). Jeśli losowanie trafi w pole, na którym już jest placówka, rzuca się jeszcze raz.

## Stawki

Stawka placówki zależy od koloru pionka i pierścienia (stawki według [HSN](https://github.com/bsulkowski/human-scale-numbers)). Te same stawki, w kolejności podbijania, są też na karcie licencji.

| Pionek | bez pierścienia | czerwony pierścień | fioletowy pierścień | oba pierścienie |
|--------|-----------------|--------------------|---------------------|-----------------|
| biały | 10 | 20 | 40 | 80 |
| żółty | 13 | 25 | 50 | 100 |
| pomarańczowy | 16 | 32 | 64 | 125 |

Podbicie stawki o jeden poziom: biały → żółty → pomarańczowy → biały z pierścieniem o stopień wyższym (bez pierścienia → czerwony → fioletowy → oba naraz). Każda placówka jest podbijana co 3 rundy. Ponad 125 stawki rosną dalej według HSN (160, 200…), ale w praktyce prawie się to nie zdarza, bo ktoś wcześniej obsłuży taką placówkę.

Jeśli zabraknie pierścieni albo pionków jakiegoś koloru, brakujący zastępuje się dowolnym znacznikiem, np. żetonem kredytów.

## Koniec gry

Gra trwa 30 rund – 5 okrążeń Ziemi. Przed grą można się umówić na dłuższą. Szacowany czas gry, bez przygotowania:

| Gra | Rundy | Okrążenia Ziemi | Licznik w ostatniej rundzie | 2 graczy | 3 graczy | 4 graczy | 5 graczy |
|-----|-------|-----------------|-----------------------------|----------|----------|----------|----------|
| zwykła | 30 | 5 | 6 | 1 h | 1½ h | 1¾ h | 2¼ h |
| długa | 36 | 6 | 7 | 1¼ h | 1¾ h | 2 h | 2½ h |
| bardzo długa | 48 | 8 | 9 | 1½ h | 2¼ h | 2¾ h | 3½ h |

Gdy licznik okrążeń pokaże liczbę z tabeli – o 1 większą niż liczba okrążeń – ta runda jest ostatnia.

Celem gry jest zarobienie jak największej liczby kredytów. Na koniec każdy gracz porównuje swój wynik z innymi – gra nie wyłania jednego zwycięzcy.
