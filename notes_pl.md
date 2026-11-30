# S³: Solar Shuttle Service – notatki

Robocze notatki do gry.

## Klimat

- Styl pulpowy, ale z mechaniką twardej science fiction.
- Plansza: [Hayabusa](https://github.com/bsulkowski/hayabusa) – gra korzysta z jej fizyki, modelu lotów i pionków 3D. Ogólne pomysły na motywy i elementy gier są w [repo planszy](https://github.com/bsulkowski/hayabusa/blob/main/docs/ideas_pl.md).

## Świat gry

- „S³: Solar Shuttle Service” to nazwa gry, ale zarazem nazwa mega-korporacji (exo-korporacji?), która ma monopol na transport do pasa planetoid i z powrotem.
- Koszty i zależności czasowe takich lotów są dosłownie astronomiczne, więc potrzeby jednostek są podporządkowane ekonomii lotów:
  - nie ma lotów indywidualnych, a nawet celów podróży,
  - specjalista albo zespół, który zgłosi się do programu lotów na pas planetoid, zostaje zaokrętowany na najbliższy prom i dostarczony na pierwszą (według kolejki) pasującą planetoidę; taka podróż może zająć do kilku lat,
  - podobnie przy powrotach na Ziemię – czas oczekiwania i podróży nie jest z góry określony.
- Korporacja nie narzuca sztywnego grafiku lotów. Zamiast tego stosuje system zachęt dla promów, który gwarantuje, że każdego pasażera i każdą placówkę w pasie planetoid w końcu opłaca się obsłużyć.

## Nazwa

- **S³: Solar Shuttle Service.**
- Z punktu widzenia świata gry nazwa jest trochę na wyrost, bo trasy nie są ani stałe, ani regularne. Dobrze wpisuje się jednak w zabiegi marketingowe: przywołuje pasażerom obraz, który już znają i który ich uspokaja.
- Historyczne odpowiedniki:
  - Space Shuttle był sprzedawany jako regularna, tania „kosmiczna ciężarówka” – planowano kilkadziesiąt startów rocznie, a wyszło 135 lotów w 30 lat.
  - Eastern Air Lines od 1961 roku reklamowało „Shuttle” między Bostonem, Nowym Jorkiem a Waszyngtonem jako połączenie bez rezerwacji, jak autobus.

## Statki

- **Prom kosmiczny klasy Ceres** (*Ceres-class shuttle*) – główny statek, lata z Ziemi do pasa planetoid. „Klasa Ceres” ma sugerować, że chodzi o coś większego. Pionek: [statek transportowy](https://github.com/bsulkowski/hayabusa/tree/main/models) z repo planszy.
- Pojazdy schodzące na powierzchnię to **lądowniki** (*landers*) – tak jak w opisie planszy.

## Mechanika

### Gracze i promy

- 2–5 graczy.
- Każdy gracz jest kapitanem jednego promu, który zaczyna przy ziemskiej stacji kosmicznej.
- Promy latają według [modelu referencyjnego](https://github.com/bsulkowski/hayabusa/blob/main/docs/board_pl.md#model-referencyjny) planszy Hayabusa.

### Paliwo

- Zbiornik: 20 jednostek (jednostka to 5% pełnego zbiornika).
- Tankowanie przy Ziemi: do pełna, za darmo.
- Awaryjne tankowanie w pasie planetoid: 2 jednostki za pełną turę dokowania.
- Dodatkowe przepisy lotów:
  - paliwa musi być co najmniej tyle, ile wynosi prędkość statku – tak, żeby zawsze mógł się zatrzymać,
  - bez paliwa nie wolno się zatrzymywać na wewnętrznych orbitach (chyba że przy stacji kosmicznej).

### Kolejność tur

- Gracz z żetonem **Mistrza Sfer** (Mistrza Orbit?) wykonuje turę neutralną, po czym przekazuje żeton graczowi po lewej. Ten wykonuje swoją turę, a po nim kolejni gracze.
- W każdej rundzie rola Mistrza Sfer przechodzi więc na kolejnego gracza, a Mistrz jest zarazem ostatnim graczem wykonującym turę w rundzie.
- Cele przechodniej roli Mistrza Sfer:
  - rozłożenie administracyjnej obsługi przekładania pionków między graczy,
  - zniwelowanie niesprawiedliwej kolejności – inaczej jeden gracz zawsze byłby pierwszy w doleceniu gdzieś podczas rundy, szczególnie po podbiciu stawki.
- Gracz, który dopiero co był pierwszy, w następnej rundzie jest ostatni, więc na swoją turę czeka prawie 2 razy dłużej – ale na pocieszenie w połowie tego czekania pełni honory Mistrza Sfer.

### Placówki i zarobki

- Gracze zarabiają solarne kredyty za obsługę placówek w pasie planetoid. Ładunek statku nie jest śledzony.
- Na początku gry losuje się placówki do odwiedzenia (6 × liczba graczy) i oznacza je pionkami na planszy. Po obsłużeniu placówki losuje się kolejną, tak żeby liczba placówek była stała przez całą grę.
- Każda placówka ma stawkę, wypłacaną graczowi, który ją odwiedzi.
- Gra nie śledzi, kiedy statek wróci z placówki na Ziemię – przy ograniczonym paliwie wiadomo, że prędzej czy później to nastąpi.
- Założenie: awaryjne tankowanie i krążenie po bliskim obszarze pasa mają być mało opłacalne. Taka eksploatacja szybko wyczerpie wysokie stawki, a te rosną wszędzie poza nim. Placówek jest dużo, ale niewiele z nich to „rodzynki” z wysoką stawką.

### Stawki

- Stawki idą według [HSN](https://github.com/bsulkowski/human-scale-numbers), od 10 w górę (12,5 zaokrąglone do 13).
- Placówki z początku gry: po 1/3 ze stawkami 10, 13 i 16.
- Placówki losowane w trakcie gry dostają najniższą stawkę, 10.
- Wzrost stawek: co rundę placówki w 2 sektorach najbliższych Ziemi dostają 1 poziom HSN (Ziemia na godzinie 1 → sektory 1 i 2).
- W dłuższym czasie daje to:
  - co 6 rund – wszystkie placówki o 1 poziom (z dokładnością do tych, które pojawiły się w trakcie),
  - co ok. 4 lata czasu w grze (18 rund) – podwojenie stawek.
- Cel: pojedyncza zapomniana placówka na „końcu” pasa planetoid w końcu staje się względnie kusząca do odwiedzenia.
- Stawki oznacza się kolorami pionków:

| Oznaczenie | Stawka |
|------------|--------|
| biały pionek | 10 |
| żółty pionek | 13 |
| pomarańczowy pionek | 16 |
| pionek + czerwony pierścień | ×2 |
| pionek + fioletowy pierścień | ×4 |
| pionek + czarny pierścień | ×8 |

### Śledzenie

- Paliwo i zarobki: odpowiednie żetony albo ścieżka na planszy.
