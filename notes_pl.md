# S³: Solar Shuttle Service – notatki

*[English version](notes.md)*

Mechanika gry – ustalenia i ich uzasadnienia. Zasady dla graczy po kolei są w [rules_pl.md](rules_pl.md), świat gry i klimat w [world_pl.md](world_pl.md), zdarzenia losowe w [events_pl.md](events_pl.md).

Obecna wersja instrukcji to szkic do pierwszych testów: bez zdarzeń losowych i bez wstawek fabularnych.

## Plansza i pionki

- Plansza: [Hayabusa](https://github.com/bsulkowski/hayabusa) – gra korzysta z jej fizyki, modelu lotów i pionków 3D. Ogólne pomysły na motywy i elementy gier są w [repo planszy](https://github.com/bsulkowski/hayabusa/blob/main/docs/ideas_pl.md).
- Pionki: dedykowane (modele 3D do druku) albo uniwersalne – z osobnego projektu Universal Board Game Pieces.
- Żetony solarnych kredytów: własny model do druku 3D (fasetowany dwunastokąt z sześciokątem i nominałem pośrodku).
- Mars nie wpływa na przebieg gry, ale jego położenie się śledzi: przypomina i uwidacznia, jak ruch na orbicie Marsa (1 pole na rundę) różni się od orbity Ziemi (2 pola).

## Mechanika

### Gracze i promy

- Celem gry jest zarobienie jak największej liczby kredytów. Rozstrzyganie jedynego zwycięzcy nie jest do niczego potrzebne: konkurencja jest po to, żeby była presja i punkt odniesienia do optymalizacji wyniku, a nie żeby dzielić na zwycięzców i przegranych.
- 2–5 graczy.
- Każdy gracz jest kapitanem jednego promu, który zaczyna przy ziemskiej stacji kosmicznej.
- Promy latają według [modelu referencyjnego](https://github.com/bsulkowski/hayabusa/blob/main/docs/board_pl.md#model-referencyjny) planszy Hayabusa.

### Paliwo

- Zbiornik: 18 jednostek – 3 zbiorniki po 6.
- Tankowanie przy Ziemi: do pełna, za darmo.
- Awaryjne tankowanie w pasie planetoid: 1 jednostka za pełną turę dokowania. Przy zbiorniku 18 i tankowaniu po 1 wypad na Ziemię wyraźnie opłaca się bardziej niż awaryjne tankowanie (przy tankowaniu po 2 wychodziło mniej więcej na zero).
- Lore awaryjnego tankowania i zasobów statku: [world_pl.md](world_pl.md#awaryjne-tankowanie-i-zasoby-statku).
- Gra śledzi tylko materiał pędny – resztą nie trzeba się przejmować, bo w praktyce ograniczenia paliwa wymuszają regularne powroty na Ziemię.
- Dodatkowe przepisy lotów:
  - paliwa musi być co najmniej tyle, ile wynosi prędkość statku – tak, żeby zawsze mógł się zatrzymać,
  - prom musi umieć zatrzymać się w porę, nie wlatując na pierścień 1 ani poza planszę.
- Bez limitu prędkości, jak w modelu referencyjnym planszy (od wersji 1.0.2):
  - swoboda decyzji i minimalizm: ograniczenie, które nie ma uzasadnienia, jest zbędne; paliwo i hamowanie same trzymają prędkość w ryzach,
  - fizyka też nie wymaga limitu: koszt lotów z prędkością 3–5 zgadza się z modelem planszy tak samo dobrze jak przy 1–2 (sprawdzone jej narzędziami),
  - szybki lot opłaca się od ok. 5 pól odległości: oszczędza zwykle rundę za 1–2 jednostki paliwa więcej,
  - w [symulacji](engine/bench/README_pl.md#loty-bez-limitu-prędkości) gracze latają szybciej niż 2 mniej więcej raz na partię, a zarobki prawie się nie zmieniają – przeloty są rzadkie, ale efektowne, i mogą rozstrzygnąć wyścig po atrakcyjną stawkę.
- Bez zakazu zatrzymywania się bez paliwa na wewnętrznych pierścieniach (zdjęty: mógł zostawić prom, który doleciał za blisko Słońca, bez żadnego dozwolonego ruchu).
- Awaryjne tankowanie z Ziemi: prom, który zatrzyma się na wewnętrznym pierścieniu, mając mniej niż 4 jednostki paliwa, dostaje paliwo przysłane z Ziemi (nie z wydobycia wody z planetoidy) – uzupełnienie do 4:
  - pomoc nadchodzi od razu – zwykle już parę tur wcześniej wiadomo, że statek utknie, więc ekspedycję z paliwem planuje się z wyprzedzeniem,
  - przylatuje mniejszy statek, latający tylko po wewnętrznych pierścieniach, z małą ilością paliwa – takie „koło dojazdowe”, tylko tyle, żeby dolecieć do Ziemi,
  - nie wchodzi w grę porządne tankowanie poza Ziemią na życzenie, nawet za dodatkową opłatą – cel jest taki, żeby zmusić statek do dotarcia na Ziemię i mu to umożliwić (według świata gry z innych powodów niż tylko paliwo),
  - bez opłaty – stracony czas na manewry i tak jest odczuwalny,
  - próg 4 zamiast 0: prom z resztką paliwa, która nie wystarcza na powrót, nie musi jej najpierw celowo spalać.
- Po awaryjnej dostawie z Ziemi statek traci licencję na obsługę placówek do czasu wizyty na Ziemi i odbycia obowiązkowego szkolenia z nawigacji – do tego czasu nie może obsługiwać placówek: dokowanie przy placówce nic nie daje, a placówka zostaje na planszy (gdyby była obsługiwana bez zapłaty, kapitan bez karty mógłby sprzątać placówki, do których lecą inni). Zniechęca to sprytnych kapitanów, którzy chcieliby kursować tylko między pierścieniem Marsa a planetoidami. Zamiast znacznika – karta licencji na obsługę placówek (z tabelą stawek jako ściągawką): po awaryjnym tankowaniu gracz ją traci do wizyty na Ziemi.
- Ile paliwa trzeba, żeby z dowolnego miejsca na wewnętrznych pierścieniach dotrzeć do stacji Ziemi (wyliczenie w modelu referencyjnym, prom stoi z prędkością 0, każde położenie Ziemi):
  - pierścień Ziemi (2): od 2 do 4 jednostek; z 4 jednostkami najwyżej 5 rund (średnio ok. 3),
  - pierścień Marsa (3): zawsze wystarczą 2 jednostki, ale czekanie na Ziemię może trwać do 8 rund; z 4 jednostkami najwyżej 5 rund (średnio ok. 3),
  - 4 jednostki wystarczają więc zawsze, z obu pierścieni – jedna reguła dla obu, bez osobnego traktowania orbity Marsa.
- Lot z prędkością 1 w kierunku przeciwnym do ruchu orbity Marsa oznacza faktyczne stanie w jednym miejscu planszy – po zatrzymaniu rozwiązuje to awaryjna dostawa z Ziemi.
- Szkolenie na Ziemi nie kosztuje nic w grze – wystarczy samo zadokowanie. Gracz, który musi awaryjnie tankować, i tak ma już pod górkę; nie ma co go dodatkowo karać.

### Kolejność tur

- Gracz z żetonem **Mistrza Sfer** wykonuje turę neutralną, po czym przekazuje żeton graczowi po lewej. Ten wykonuje swoją turę, a po nim kolejni gracze.
- W każdej rundzie rola Mistrza Sfer przechodzi więc na kolejnego gracza, a Mistrz jest zarazem ostatnim graczem wykonującym turę w rundzie.
- Cele przechodniej roli Mistrza Sfer:
  - rozłożenie administracyjnej obsługi przekładania pionków między graczy,
  - zniwelowanie niesprawiedliwej kolejności – inaczej jeden gracz zawsze byłby pierwszy w doleceniu gdzieś podczas rundy, szczególnie po podbiciu stawki.
- Gracz, który dopiero co był pierwszy, w następnej rundzie jest ostatni, więc na swoją turę czeka prawie 2 razy dłużej – ale na pocieszenie w połowie tego czekania pełni honory Mistrza Sfer.

### Placówki i zarobki

- Gracze zarabiają solarne kredyty za obsługę placówek w pasie planetoid. Ładunek statku nie jest śledzony.
- Na początku gry losuje się placówki do odwiedzenia (4 × liczba graczy) i oznacza je pionkami na planszy. Po obsłużeniu placówki losuje się kolejną, tak żeby liczba placówek była stała przez całą grę.
- Każda placówka ma stawkę, wypłacaną graczowi, który ją odwiedzi.
- Przy dokowaniu do placówki najpierw zdarzenie losowe, dopiero potem obsługa placówki: zdarzenie może wpłynąć na wysokość wypłaty, a w skrajnym wypadku do obsługi nie dojdzie (zmiana lokalizacji, kolejka do śluzy itd.).
- Losowanie nowej placówki na pole z już istniejącą placówką: rzut się powtarza.
- Gra nie śledzi, kiedy statek wróci z placówki na Ziemię – przy ograniczonym paliwie wiadomo, że prędzej czy później to nastąpi.
- Założenie: awaryjne tankowanie i krążenie po bliskim obszarze pasa mają być mało opłacalne. Taka eksploatacja szybko wyczerpie wysokie stawki, a te rosną wszędzie poza nim. Niewiele placówek to „rodzynki” z wysoką stawką.
- Dlaczego 4 na gracza, a nie 6: w testowych rozgrywkach większość czasu zajmowały bardzo krótkie loty do sąsiednich placówek. Przy rzadszych placówkach i szybszych podbiciach średni lot w pasie wydłuża się z 2 do 3 pól, a stawki od 32 wzwyż to co trzecia obsługa, a nie co siedemnasta ([silnik](engine/bench/README_pl.md#mniej-placówek-na-planszy), symulacje dla 4 graczy).

### Stawki

- Stawki idą według [HSN](https://github.com/bsulkowski/human-scale-numbers), od 10 w górę (12,5 zaokrąglone do 13).
- Placówki z początku gry: połowa ze stawką 10, po 1/4 ze stawkami 13 i 16.
- Placówki losowane w trakcie gry dostają najniższą stawkę, 10.
- Wzrost stawek: co rundę placówki w 2 sektorach najbliższych Ziemi i w 2 sektorach po przeciwnej stronie dostają 1 poziom HSN (Ziemia na godzinie 1 → sektory 1, 2, 7 i 8).
- W dłuższym czasie daje to:
  - co 3 rundy – wszystkie placówki o 1 poziom (z dokładnością do tych, które pojawiły się w trakcie),
  - co ok. 2 lata czasu w grze (9 rund) – podwojenie stawek.
- Cel: pojedyncza zapomniana placówka na „końcu” pasa planetoid w końcu staje się względnie kusząca do odwiedzenia.
- Lore podbijania stawek i sposób tłumaczenia go w instrukcji: [world_pl.md](world_pl.md#podbijanie-stawek).
- Stawki dokładnie według HSN – mnożnik pierścienia (×2, ×4, ×8) to tylko przybliżenie. Oznacza się je kolorem pionka i pierścieniem; w instrukcji jako tabela 3 × 4, a na karcie licencji jako kolorowe koła z pierścieniami, połączone strzałkami w kolejności podbijania. Tabela:

| Pionek | bez pierścienia | czerwony pierścień | fioletowy pierścień | oba pierścienie |
|--------|-----------------|--------------------|---------------------|-----------------|
| biały | 10 | 20 | 40 | 80 |
| żółty | 13 | 25 | 50 | 100 |
| pomarańczowy | 16 | 32 | 64 | 125 |

- W 30 rundach placówka może być podbita najwyżej 10 razy, więc teoretycznie stawka sięga 160. W symulacjach silnika najwyższa stawka na planszy to zwykle 50–80. 100 i 125 zdarzają się rzadko, a 160 pojawiło się raz, w grze na 48 rund. Karta i tabela kończą się więc na 125. Stawki 80–125 oznacza się oboma pierścieniami naraz, bez nowych elementów.
- Liczba elementów: po 25 pionków każdego koloru, 20 czerwonych i 10 fioletowych pierścieni (liczby według HSN). W symulacjach silnika (2–5 graczy, 30 i 48 rund) gracze planujący trasy mieli naraz na planszy najwyżej 14 pionków jednego koloru, 15 czerwonych i 7 fioletowych pierścieni; reszta to zapas dla początkujących. Gdyby i to nie wystarczyło, wystarczy zastępczy znacznik.
- Tempo podbić: 2 sektory przy Ziemi i 2 po przeciwnej stronie, czyli dwa razy szybciej niż do wersji 0.7. Zasada nadal opiera się na samej pozycji Ziemi, więc jest czytelna dla graczy, a dalekie placówki szybciej stają się warte lotu.

### Długość gry

- 30 rund – 5 okrążeń Ziemi, przy każdej liczbie graczy; do wyboru dłuższa gra: 36 albo 48 rund, z podanym szacunkowym czasem gry. Ewentualne poprawki do balansu po testowych rozgrywkach.
- Dlaczego 30: gracze mają zdążyć zobaczyć, jak presja ekonomiczna działa na cały system, i choć raz wrócić na Ziemię po paliwo. Według [silnika](engine/bench/README_pl.md#krótsza-gra) przy szybszych podbiciach czas czekania placówek ustala się już po ok. 24 rundach, ale w grze na 24 rundy co piąty–co czwarty kapitan nie wraca ani razu. W 30 rundach wraca prawie każdy.
- Do wersji 0.7 gra trwała 36 rund, z 6 placówkami na gracza i podbiciami tylko przy Ziemi. Rozgrywki ciągnęły się długo.
- Odrzucone: liczba rund odwrotnie proporcjonalna do liczby graczy (60, 42, 30, 24 rundy przy 2–5 graczach) – wyrównywała pulę kredytów, ale przy 5 graczach gra była za krótka na ten efekt.
- Szacunki: jeden wypad z Ziemi do pasa i z powrotem to ok. 15–25 rund, więc w 30 rundach każdy gracz wraca na Ziemię zwykle raz, a w 48 – dwa razy. Czas gry: ok. 45 s na turę gracza i 30 s na turę neutralną, czyli runda trwa ok. 2 min przy 2 graczach, 3,5 min przy 4 i ponad 4 min przy 5 (do sprawdzenia na testach).
- Licznik okrążeń: kość k12 stawiana na obrazku Ziemi (k6 nie wystarcza, bo w ostatniej rundzie licznik może pokazywać 7 albo 9); przekręca ją Mistrz Sfer, gdy Ziemia wraca na godzinę 1.

### Śledzenie

- Paliwo i zarobki: odpowiednie żetony albo ścieżka na planszy.
- Ścieżki S³ nie mogą być na planszy – Hayabusa jest planszą dla różnych gier. Planszetką gracza jest karta licencji ([arkusz do druku](cards/cards_pl.pdf), 95 × 94 mm): skrót stawek i miejsce na trzy k6 paliwa o boku 16 mm. Karta przypomina o podstawowych regułach, nie o wyjątkach, i ma zachęcać, a nie straszyć.
- Paliwo: suma wartości z trzech k6 – zawartość 3 zbiorników z paliwem (materiałem pędnym); dobrze koresponduje z modelami statków z planszy Hayabusa, które mają potrójną symetrię. „0” w zbiorniku: zdjęcie danej kostki z karty odsłania wydrukowane zero.
- Nominały 1, 5, 20, 100 zamiast zwykłych na świecie 1, 2, 5, 10, 20, 50, 100:
  - przy czterech nominałach każdy ma własny kolor (miedziany, srebrny, złoty, błyszczący jasnoniebieski) i widać go na pierwszy rzut oka; siedem kolorów wyglądałoby jarmarcznie, a w jednym kolorze nominały by się myliły,
  - nietypowy układ, niepodobny do dzisiejszych pieniędzy, pasuje do pulpowego klimatu,
  - zwykłe nominały dałyby tylko trochę mniej żetonów na wypłatę: średnio 2,1 zamiast 2,9 (policzone na symulowanych partiach).
- Rozliczanie dochodów i tak wymaga małych nominałów, bo różnice między kolejnymi stopniami są małe (10, 13, 16, 20, 25) – trzeba móc liczyć co do jednego. Nominały: 1, 5, 20, 100; liczba żetonów: 25 × 1, 20 × 5, 25 × 20, 20 × 100. Przy ścisłej wymianie wystarczyłoby np. 4 × 5 = 20 jedynek (wszystkie zajęte dopiero, gdy każdy z 5 graczy ma resztę 4), ale nie zmuszamy graczy do wymiany do optymalnego rozkładu zawsze, gdy się da – średnio gracze potrzebują ok. 2 × 5 = 10 jedynek. Szacunek zarobku: ok. 200–250 kredytów na gracza w 30 rundach, cała pula przy 5 graczach ok. 1000–1500 (do sprawdzenia na testach).

### Zdarzenia losowe

- Nadają grze koloru, ale nie zaburzają bardzo ekonomii optymalizacji – wpływ na rozgrywkę ma być łagodny.
- Bez wymogu „lustra” (pozytywnego odpowiednika tej samej wagi) dla każdego zdarzenia z efektem.
- Wszystkie pomysły na zdarzenia – w jednej tabeli: [events_pl.md](events_pl.md). Na tym etapie bez przypisywania do wyników rzutu i bez wyraźnego podziału na zdarzenia pozytywne, negatywne i historie „o włos”.
- Efekty odroczone (działające przy najbliższej okazji) wymagają znacznika, kogo dotyczą.
- Jeden system zdarzeń losowych, tylko przy dokowaniu do placówki.
- Rozważane i odłożone: osobne grupy zdarzeń dla manewrów z napędem i zdarzenia globalne (w turze neutralnej nie byłoby jak wybrać, której placówki dotyczą).
- Rzut: obie kości z gry naraz, k8 i k12, do tego tabelka z opisem zdarzeń:
  - k12 = 12 – zdarzenie pozytywne,
  - k12 = 1 – zdarzenie negatywne,
  - k8 – rodzaj zdarzenia; nie wszystkie wartości muszą być aktywne.
- Efekt fabularny gratis: k12 inne niż 1 i 12 też coś znaczy. Jeśli np. k8 = 4 to aktualizacja oprogramowania, to k12 bez wyzwalacza oznacza, że aktualizacja nie miała istotnego wpływu na manewr.
- Opisy dla wszystkich wyników, także neutralnych – dla każdej kombinacji inny. Dzięki temu raczej się nie powtarzają, więc nie jest nudno, a dodają klimatu:
  - dla danej wartości k8 teksty trzymają się wokół jednego tematu – migrantów, kapitana, paliwa itp.,
  - k12 = 2 lub 11 – historia o włos od katastrofy albo od super wyniku, który wpłynąłby na grę,
  - pośrednie wartości k12 – lore gry podawany w kawałkach: korpo-propagandowe dokumenty, historie o szkoleniach compliance, wykonywanych audytach, ciekawe historie z życia placówek.
- Prawie nieznaczące zdarzenia mogą mieć efekt w postaci dodania albo odjęcia paru kredytów (np. kara za jakieś absurdalne nieprawidłowości znalezione przy audycie). Przy stawkach za odwiedzanie placówek nie ma to praktycznie znaczenia, a jednak jest delikatnym sygnałem.
- Na razie zbieramy ciekawy materiał bez przypisywania do konkretnych wartości rzutów – ułoży się go później. Istotny podział: ciężki efekt, lekki efekt albo brak efektu; do tego efekty pozytywne i negatywne.
- Opis zdarzenia ma 3 stałe części:
  - oficjalny nagłówek (jedno zdanie) – punkt widzenia korporacji,
  - swobodne wyjaśnienie – z punktu widzenia zwykłego człowieka (ma to znaczenie zwłaszcza przy zdarzeniach neutralnych, np. opis, jak wspaniale siły policyjne korporacji spacyfikowały bunt na placówce),
  - krótka techniczna informacja o efekcie – w języku reguł gry.
- Ton może być celowo przekorny – np. nagłówek sugeruje sukces, a jest to efekt negatywny.
- Miejsce na odgrywanie roli: opisy nie zwracają się wprost do gracza i nie zaznaczają, że może coś dopowiedzieć – subtelnie zostawiają miejsce na kreatywność graczy. Bez łamania czwartej ściany: np. przy kolorze roku kapitan nie ma nic do jego wyboru, więc opis mówi o nowym kolorze, nie nazywając go; przy porodzie rodzice proszą kapitana o imię, a opis imienia nie podaje.
- Wersja lite: rzut kośćmi i odczytanie wyniku z książeczki. Wersja pudełkowa: dedykowane karty (96 kart da się jeszcze sensownie potasować).
- Rozważana i odłożona alternatywa: ciągnięcie karty ze stosu zdarzeń losowych.
