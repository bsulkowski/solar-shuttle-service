# S³: Solar Shuttle Service – notatki

Robocze notatki do gry: to, co ustalone, i pomysły do rozważenia. To jeszcze nie są zasady.

## Założenia

- **Plansza:** [Synodic Board](https://github.com/bsulkowski/inner-solar-system-board). Gra korzysta z jej fizyki i modelu lotów.
- **Świat:** początki eksploracji kosmosu. Ludzie latają statkami po wewnętrznym Układzie Słonecznym, choć jest to dla nich wyzwanie, i eksploatują zasoby pasa planetoid.
- **Długość:** typowa ciekawa gra to ok. 30–50 rund. Same rundy mają być proste i krótkie.
- **Prostota:** na koniec zasady mają być proste, żeby przyjemnie się grało.
- **Pas planetoid:** interesujące miejsca pojawiają się losowo i zostają na planszy przez jakiś czas – może rzędu 10 rund.
- **Model lotów:** punktem wyjścia jest model referencyjny planszy (twarda science fiction). Gra może go rozluźniać, ale świadomie.
- **Paliwo:** zapas i zużycie paliwa nie są pomijalne, choćby ze względu na koszt ekonomiczny.

## Nazwa

- **S³: Solar Shuttle Service.**
- Z punktu widzenia świata gry nazwa jest trochę na wyrost, bo trasy nie są ani stałe, ani regularne. Dobrze wpisuje się jednak w zabiegi marketingowe: przywołuje pasażerom obraz, który już znają i który ich uspokaja.
- Historyczne odpowiedniki:
  - Space Shuttle był sprzedawany jako regularna, tania „kosmiczna ciężarówka” – planowano kilkadziesiąt startów rocznie, a wyszło 135 lotów w 30 lat.
  - Eastern Air Lines od 1961 roku reklamowało „Shuttle” między Bostonem, Nowym Jorkiem a Waszyngtonem jako połączenie bez rezerwacji, jak autobus.
- **Nazewnictwo:**
  - główny statek – **prom** (*shuttle*),
  - pojazdy schodzące na powierzchnię – **lądowniki** (*landers*),
  - w opisie planszy, który nie jest przypisany do jednej gry, główny statek nazywa się ogólnie „frachtowiec” (*freighter*).

## Statki i placówki

- **Prom klasy Ceres** (*Ceres-class shuttle*) – główny statek, lata z Ziemi do pasa planetoid. Inspirowany pośrednio statkiem Eagle 1. „Klasa Ceres” ma sugerować, że chodzi o coś większego.
- **Placówka** (*outpost*) na planetoidzie, wyposażona w antenę do dalekiej komunikacji.
- Według modelu planszy:
  - napęd fuzyjny jest za słaby, żeby wystartować z planety albo dużej planetoidy,
  - przy Ziemi i Marsie prom dokuje do stacji orbitalnej, a na powierzchnię kursują lądowniki stacji,
  - na Ceres i Westę potrzebny jest lądownik – miejscowy albo własny, na wyposażeniu promu (kosztem zasięgu lub ładunku),
  - na małych planetoidach, o średnicy do kilku km, prom ląduje bezpośrednio,
  - tankowanie wodą z planetoid: zestaw awaryjny na pokładzie daje ok. 3 jednostki paliwa na turę postoju, stacja wydobywcza tankuje cały zbiornik w turę.

## Pionki 3D

- Modele: prom (`solar_shuttle.stl`) i placówka (`solar_shuttle_base.stl`).
- Plansza jest drukowana w formacie A2. Pole ma wtedy ok. 30 mm między bokami, a pionek mieści się w jednym polu przy szerokości do ok. 27 mm.
- **Prom** (26 × 26 × 36 mm) mieści się bez skalowania. Nie ma podstawki, bo ma się dać swobodnie obracać i wczuć w latanie – podstawka zasłaniałaby też dysze. Dobrze stoi również na boku.
- **Placówka** (30 × 30 × 24 mm) zajmuje prawie całe pole – do zmniejszenia do ok. 0,9 (ok. 27 mm).
- Uwagi techniczne z analizy plików:
  - prom jest wyeksportowany w metrach, placówka w milimetrach – do ujednolicenia,
  - oba modele składają się z nachodzących na siebie brył; przed publikacją warto je połączyć (Boolean Union albo „Make Manifold” w Blenderze),
  - w promie jest zabłąkany podwójny trójkąt o zerowej grubości,
  - antena placówki ma miejsca grube na 0,1–0,5 mm – do pogrubienia do min. ok. 1 mm,
  - prom potrzebuje podpór pod dolnymi modułami; placówka drukuje się bez podpór.

## Pomysły do rozważenia

- **Ceres jako cel wyprawy.** Śledzenie dokładnej pozycji Ceres, z dryfem (2 pola do tyłu co 3 tury), i wymóg lądownika na wyposażeniu promu, żeby ją odwiedzić. Pytanie otwarte: czemu nie mieliby trzymać lądownika na Ceres na stałe? Tam, gdzie powstała stała osada, lądowniki byłyby pewnie miejscowe; własny lądownik pasuje do początków eksploracji pasa.
- **Sukces misji a powrót.** Napięcie między efektywną eksploatacją pasa a zdążeniem z powrotem na Ziemię w dobrym oknie transferowym.
- **Stacja przy Marsie.** Powrót z pasa na Marsa kosztuje 2–2,3 razy mniej paliwa niż na Ziemię, ale okno do Marsa zdarza się trzy razy rzadziej (co 18 rund zamiast co 6). Stacja przy Marsie nie opłaca się jako przystanek w drodze na Ziemię, ale opłaca się jako cel albo stacja paliwowa.
- **Scenariusze.** Wydajność wydobycia wody, zawartość wody w planetoidach i dostępność stacji to pokrętła do konfigurowania różnych scenariuszy gry.
- *(propozycja)* **Obietnica regularności a fizyka.** Nazwa obiecuje regularne połączenia, a okna transferowe na to nie pozwalają – możliwy motyw rozgrywki, np. oczekiwania pasażerów co do rozkładu.
