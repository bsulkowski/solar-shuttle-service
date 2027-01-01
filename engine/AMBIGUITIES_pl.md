# Rejestr niejednoznaczności

*[English version](AMBIGUITIES.md)*

Miejsca, w których [zasady](../rules_pl.md) (v0.5) dało się odczytać na więcej niż jeden sposób albo milczały, a silnik musiał przyjąć jakąś interpretację. W kodzie każde takie miejsce jest oznaczone numerem (`#P1`, …).

Silnik implementuje zasady w obecnym brzmieniu. Tam, gdzie są niejednoznaczne, przyjmuje interpretację i zapisuje ją tutaj. Gdy autor rozstrzygnie, wyjaśnienia trafiają do zasad i od tej chwili silnik idzie za tekstem zasad.

**Przeniesione do zasad w v0.5** (2026-12-27): każdą interpretację poniżej autor zatwierdził w obecnym brzmieniu i jest już w tekście zasad; P14 dotyczy tylko silnika. Od tej chwili odniesieniem jest tekst zasad; nowe niejednoznaczności dopisuje się tutaj i przenosi tak samo.

*Wynik* oznacza interpretacje, które mogą zmienić rezultat gry.

## Przygotowanie i rundy

### P1. Kolejność losowania placówek

- **Gdzie:** Przygotowanie, punkt 4 („Gracze po kolei losują placówki … każdy po 4”).
- **Interpretacje:** (a) każdy gracz losuje po kolei wszystkie cztery; (b) po jednej placówce, dookoła stołu, aż każdy ma cztery.
- **Przyjęto:** (a).
- **Dlaczego:** tak brzmi naturalniej, a kolejność niczego graczom nie zmienia: pola i tak są losowe.
- **Kod:** `state.ts` `createGame`.

### P2. Tura neutralna w pierwszej rundzie — *wynik*

- **Gdzie:** Przygotowanie, punkt 1; Przebieg rundy, punkt 1.
- **Interpretacje:** (a) pierwsza runda zaczyna się od tury neutralnej jak każda inna, więc w pierwszych turach graczy Ziemia jest już na godzinie 11, a stawki w sektorach 11, 12, 5 i 6 są podbite; (b) pierwsza runda nie ma tury neutralnej, Ziemia zostaje na godzinie 1.
- **Przyjęto:** (a). Podbicie stawek bierze godzinę Ziemi po jej ruchu.
- **Dlaczego:** zasady nie wymieniają wyjątku. Interpretacja (a) daje też dokładnie 6 rund na okrążenie: Ziemia wraca na godzinę 1 w turach neutralnych rund 6, 12, 18 itd., więc licznik pokazuje 6 w rundzie 30, ostatniej. Przy (b) byłaby to runda 31.
- **Kod:** `engine.ts` `neutralTurn`.

### P14. Pierwszy Mistrz Sfer

- **Gdzie:** Przygotowanie, punkt 3 (wskazanie północy).
- **Przyjęto:** poza silnikiem: opcja `firstMaster`, domyślnie miejsce 0.

## Lot

### P5. Krawędź planszy

- **Gdzie:** Tura gracza, punkt 2. Zasady zamykają pierścień 1, a o zewnętrznej krawędzi milczą.
- **Interpretacje:** (a) ruch nie może wyjść poza pierścień 6; (b) prom może opuścić planszę.
- **Przyjęto:** (a).
- **Przelot:** liczy się każde pole na prostej linii ruchu, a gdy biegnie ona wzdłuż krawędzi między dwoma polami – oba. Dotyczy to też zamkniętego pierścienia 1.
- **Dlaczego:** tam kończy się plansza, a jej własne wyszukiwanie tras (`routes.py`) robi to samo. Wylot z pasa na zewnątrz nic nie daje.
- **Kod:** `flight.ts` `moveAllowed`.

### P6. Bez wlatywania w ślepy zaułek

- **Gdzie:** Przepisy lotów („co najmniej tyle, ile wynosi prędkość promu – tak, żeby zawsze mógł się zatrzymać”).
- **Problem:** samo paliwo nie gwarantuje zatrzymania. Prom lecący na pierścień 1 albo na krawędź planszy może nie mieć już żadnej dozwolonej tury: hamowanie wymaga co najmniej dwóch zmian, a ruch między nimi przeciąłby zamknięty pierścień.
- **Interpretacje:** (a) druga zmiana jest dozwolona tylko wtedy, gdy prom zdoła się jeszcze zatrzymać, w następnej turze albo w kilku kolejnych; (b) dozwolona jest każda zmiana w granicach paliwa, a zasady potrzebują kary dla promu bez dozwolonej tury.
- **Przyjęto:** (a).
- **Dlaczego:** gra toczy się dalej bez nowej zasady, a ostrożny kapitan i tak tak robi. Rzadko ma znaczenie: wszystkie przykładowe trasy planszy są dozwolone, a z każdej osiągalnej pozycji istnieje dozwolona tura (sprawdzone testem). Do wersji 0.6 obowiązywał limit prędkości 2 i wystarczała jedna tura; przy prędkościach do 2 obie wersje znaczą to samo (też sprawdzone).
- **Kod:** `flight.ts` `secondChanges`, `canStop`.

### P12. Kiedy sprawdzana jest zasada paliwa

- **Gdzie:** Przepisy lotów („zawsze”).
- **Przyjęto:** po każdej zmianie prędkości, także w środku tury, nie tylko na jej końcu.
- **Kod:** `flight.ts`.

### P11. Kilka promów na jednym polu

- **Gdzie:** zasady milczą.
- **Przyjęto:** dozwolone; promy się nie blokują. Dwa promy mogą zadokować przy tej samej placówce; obsługuje ją ten, który zadokuje pierwszy.

## Dokowanie

### P3. Prędkość 0 na początku tury — *wynik*

- **Gdzie:** Dokowanie („na początku tury, na końcu albo pomiędzy”).
- **Interpretacje:** (a) prom stojący na początku swojej tury (po ruchu orbitalnym) dokuje tam ponownie: obsługuje placówkę wylosowaną na jego polu od jego poprzedniej tury; (b) dokuje tylko zatrzymanie w trakcie tury.
- **Przyjęto:** (a), bo zasady wymieniają początek tury. Dokowanie trwające całą turę liczy się raz.
- **Skutek:** nowa placówka może zostać wylosowana na polu stojącego promu (powtórne losowanie dotyczy tylko pól z placówką); ten prom obsłuży ją na początku swojej następnej tury.
- **Kod:** `engine.ts` `playerTurn`.

### P4. Tankowanie na Ziemi: działanie krótkie czy długie — *wynik*

- **Gdzie:** Dokowanie (obsługa jest krótka, awaryjne tankowanie długie); Paliwo („Na stacji Ziemi tankuje się do pełna”).
- **Interpretacje:** (a) krótkie: każde dokowanie na Ziemi, także postój w przelocie, tankuje do pełna i zwraca kartę licencji; (b) długie: wymaga pełnej tury postoju.
- **Przyjęto:** (a). Przy postoju w przelocie prom tankuje przed drugą zmianą.
- **Dlaczego:** zasady wymieniają jako długie działanie tylko awaryjne tankowanie, a prom przy dokowaniu stawia się na polu stacji.
- **Kod:** `core.ts` `dock`.

### P7. Co jest zatrzymaniem przy awaryjnej dostawie

- **Gdzie:** Paliwo („prom, który zatrzyma się, mając mniej niż 4 jednostki paliwa”).
- **Przyjęto:** każda chwila dokowania na pierścieniu 2 albo 3 poza polem Ziemi: postój w przelocie, zatrzymanie na końcu, prędkość 0 na początku tury.
- **Kod:** `core.ts` `dock`.

### P8. Dokowanie przy placówce bez karty licencji — *wynik*

- **Gdzie:** Paliwo („nie dostaje wynagrodzenia z placówek”).
- **Interpretacje:** (a) żadnej obsługi: placówka zostaje; (b) placówka jest obsłużona, zdjęta i wylosowana od nowa, tylko bez zapłaty.
- **Przyjęto:** (a).
- **Dlaczego:** karta to licencja na obsługę placówek. Przy (b) kapitan bez karty mógłby sprzątać placówki, do których lecą inni.
- **Kod:** `core.ts` `dock`.

### P10. Awaryjne tankowanie

- **Gdzie:** Paliwo; Dokowanie („pełna tura postoju – prom ma prędkość 0 i w ogóle jej nie zmienia”).
- **Przyjęto:** prędkość 0 na początku tury i żadnej zmiany w jej trakcie, na pierścieniu 4–6; +1 na końcu tury, najwyżej do 18. Tura na polu placówki też się liczy (obsługa na początku jej nie przerywa). Na pierścieniach wewnętrznych nie ma awaryjnego tankowania: tam obowiązuje dostawa z Ziemi.
- **Kod:** `engine.ts` `playerTurn`.

## Stawki

### P9. Podbicie ponad górę tabeli

- **Gdzie:** Stawki (ponad 125 według HSN).
- **Przyjęto:** stawka zostaje na 1000.
- **Dlaczego:** to się nie zdarza. Stawki w każdym sektorze są podbijane dwa razy na okrążenie Ziemi, czyli 10 razy w grze na 30 rund (najwyżej do 160) i 16 razy w najdłuższej (48 rund, do 640).
- **Kod:** `fares.ts` `raise`, `engine.ts` `neutralTurn`.

## Interfejs silnika

### P13. Dwie decyzje na turę

- **Gdzie:** Tura gracza, punkt 2.
- **Przyjęto:** gracz wybiera pierwszą zmianę (a z nią ruch), a dopiero potem drugą, po tym, co ruch przyniósł, np. po wylosowaniu placówki po obsłudze w przelocie. Tak jak przy stole.
- **Kod:** `decisions.ts`, `engine.ts`.
