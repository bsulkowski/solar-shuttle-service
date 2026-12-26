# S³: Solar Shuttle Service – instrukcja

Szkic zasad dla graczy, po kolei. Na razie same reguły, bez wstawek fabularnych. Miejsca jeszcze nieustalone są oznaczone **[do ustalenia]**.

## Cel gry

Gracze są kapitanami promów kosmicznych, które kursują między Ziemią a pasem planetoid. Celem gry jest zarobienie jak największej liczby solarnych kredytów za obsługę placówek w pasie.

## Elementy

- plansza [Hayabusa](https://github.com/bsulkowski/hayabusa) (wewnętrzny Układ Słoneczny),
- pionki planet: Ziemi i Marsa,
- pionek promu dla każdego gracza i znacznik prędkości,
- pionki placówek w trzech kolorach – białe, żółte, pomarańczowe – oraz pierścienie: czerwone i fioletowe,
- trzy kości k6 dla każdego gracza – zbiorniki paliwa,
- kości k12 i k8 – do losowania placówek i zdarzeń,
- żeton Mistrza Sfer,
- kość k6 – licznik okrążeń Ziemi,
- karta licencji na obsługę placówek dla każdego gracza – z tabelą stawek,
- żetony solarnych kredytów o nominałach 1, 5, 20 i 100,
- tabela zdarzeń losowych.

## Przygotowanie

1. Ziemię i Marsa stawia się na godzinie 1. Licznik okrążeń – kość k6 – stawia się na 1 na obrazku Ziemi przy polu stacji.
2. Każdy gracz stawia swój prom na polu stacji Ziemi, ustawia trzy k6 na 6 – pełne zbiorniki, 18 jednostek paliwa – i bierze kartę licencji.
3. Żeton Mistrza Sfer dostaje gracz, który ostatnio zrobił coś związanego z kosmosem, na przykład patrzył na gwiazdy.
4. Gracze po kolei losują placówki w pasie planetoid – każdy po 6: dwie białe (stawka 10), dwie żółte (13) i dwie pomarańczowe (16). Pole losuje się kośćmi k12 i k8, jak opisuje [plansza](https://github.com/bsulkowski/hayabusa/blob/main/docs/board_pl.md#losowe-rozmieszczenie-obiektów): k12 to sektor, k8 to pole w sektorze; przy 4 w sektorze nieparzystym rzuca się jeszcze raz obiema kośćmi. Jeśli wypadnie pole, na którym już jest placówka, też rzuca się jeszcze raz.
5. Każdy gracz zaczyna bez kredytów. Kredytów na nic się nie wydaje – służą tylko do śledzenia zarobków.

## Przebieg rundy

Runda odpowiada ok. 87 dniom.

1. **Tura neutralna.** Gracz z żetonem Mistrza Sfer:
   - przesuwa Ziemię i Marsa po orbitach (Ziemia o 2 pola, Mars o 1 pole) – Mars nie pełni w grze żadnej funkcji, pokazuje tylko, jak porusza się jego pierścień,
   - gdy Ziemia wróci na godzinę 1, przekręca licznik okrążeń o 1,
   - podbija stawki placówek w dwóch sektorach najbliższych Ziemi o jeden poziom: gdy Ziemia stoi na godzinie h, są to sektory h i h+1 (Ziemia na godzinie 1 → sektory 1 i 2),
   - przekazuje żeton graczowi po lewej.
2. **Tury graczy.** Zaczyna gracz, który właśnie dostał żeton, potem kolejni gracze w lewo. Mistrz Sfer, który wykonał turę neutralną, gra ostatni. W następnej rundzie turę neutralną wykonuje nowy posiadacz żetonu.

## Tura gracza

1. **Ruch po orbicie.** Prom przesuwa się razem z pierścieniem, na którym stoi; znacznik prędkości przesuwa się razem z nim. W pasie planetoid (pierścienie 4–6) nic się nie przesuwa. Prom na polu stacji Ziemi porusza się razem z Ziemią; odlatując, na początku tury wraca na pole Ziemi zamiast ruchu po orbicie.
2. **Ruch własny** według modelu referencyjnego planszy:
   - prom ma prędkość własną 0–2 pola na rundę w dowolnym kierunku,
   - w turze prędkość można zmienić dwa razy, za każdym razem najwyżej o 1 pole w dowolnym kierunku: raz przed ruchem i raz po ruchu,
   - każde pole zmiany prędkości kosztuje 1 jednostkę paliwa; lot ze stałą prędkością nic nie kosztuje,
   - między zmianami prom przesuwa się o swoją prędkość,
   - prędkość ponad 2 jest zakazana, a pierścień 1 jest zamknięty.

Przykłady: przeskok o 1 pole (+1, ruch, −1) kosztuje 2; rozpędzanie z postoju do prędkości 2 kosztuje 2; hamowanie z prędkości 2 do postoju po jednym polu kosztuje 2. Więcej przykładów: [przykładowe trasy](https://github.com/bsulkowski/hayabusa/blob/main/docs/routes_pl.md).

### Przepisy lotów

- Paliwa musi być zawsze co najmniej tyle, ile wynosi prędkość promu – tak, żeby zawsze mógł się zatrzymać.

### Dokowanie

- Prom jest zadokowany, gdy ma prędkość 0 na polu celu – na początku tury, na końcu albo pomiędzy (postój w przelocie: −1 przed ruchem, dokowanie, +1 po ruchu).
- Przy Ziemi zadokowany prom stawia się na polu stacji.
- Obsługa placówki to krótkie działanie: wystarczy postój w przelocie.
- Awaryjne tankowanie to długie działanie: wymaga pełnej tury postoju – prom ma prędkość 0 i w ogóle jej nie zmienia.

## Paliwo

- Zapas paliwa to suma trzech k6 – trzech zbiorników. Pusty zbiornik: kość się zdejmuje.
- Na stacji Ziemi tankuje się do pełna (18), za darmo.
- W pasie planetoid: awaryjne tankowanie, 1 jednostka za pełną turę postoju.
- Na wewnętrznych pierścieniach: prom, który zatrzyma się, mając mniej niż 4 jednostki paliwa, dostaje od razu bezpłatną awaryjną dostawę paliwa z Ziemi – uzupełnienie do 4.
- Po awaryjnej dostawie gracz oddaje kartę licencji na obsługę placówek: dopóki nie zadokuje na stacji Ziemi i nie odzyska karty, nie dostaje wynagrodzenia z placówek.

## Placówki i wypłaty

1. Prom, który zadokuje na polu placówki, najpierw rzuca na zdarzenie losowe (niżej). Zdarzenie może zmienić wysokość wypłaty, a w skrajnym wypadku do obsługi nie dojdzie (np. placówka okaże się gdzie indziej albo trzeba czekać w kolejce do śluzy).
2. Potem prom obsługuje placówkę: gracz dostaje stawkę placówki w solarnych kredytach.
3. Pionek obsłużonej placówki zdejmuje się z planszy i od razu losuje się nową placówkę, tak samo jak w przygotowaniu. Nowa placówka dostaje stawkę 10 (biały pionek). Jeśli losowanie trafi w pole, na którym już jest placówka, rzuca się jeszcze raz.

## Stawki

Stawka placówki zależy od koloru pionka i pierścienia (stawki według [HSN](https://github.com/bsulkowski/human-scale-numbers)). Ta sama tabela jest na karcie licencji.

| Pionek | bez pierścienia | czerwony pierścień | fioletowy pierścień |
|--------|-----------------|--------------------|---------------------|
| biały | 10 | 20 | 40 |
| żółty | 13 | 25 | 50 |
| pomarańczowy | 16 | 32 | 64 |

Podbicie stawki o jeden poziom: biały → żółty → pomarańczowy → biały z pierścieniem o stopień wyższym (bez pierścienia → czerwony → fioletowy).

## Zdarzenia losowe

- Przy dokowaniu do placówki gracz rzuca k8 i k12.
- k12 = 12 – zdarzenie pozytywne, k12 = 1 – zdarzenie negatywne; pozostałe wyniki – sam opis zdarzenia, zwykle bez wpływu na grę.
- k8 wskazuje rodzaj zdarzenia w tabeli zdarzeń. **[do ustalenia]** Tabela – pomysły na zdarzenia są w [events_pl.md](events_pl.md).
- Opis zdarzenia: oficjalny nagłówek, wyjaśnienie, a jeśli zdarzenie zmienia coś w grze – efekt.
- Zdarzenie, które działa przy najbliższej okazji, oznacza się znacznikiem przy promie gracza.

## Koniec gry

Gra trwa 30 rund – 5 okrążeń Ziemi. Gdy licznik okrążeń pokaże 6, ta runda jest ostatnia.

Celem gry jest zarobienie jak największej liczby kredytów. Na koniec każdy gracz porównuje swój wynik z innymi – gra nie wyłania jednego zwycięzcy.
