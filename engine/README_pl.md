# S³: Solar Shuttle Service — silnik zasad

*[English version](README.md)*

Referencyjna implementacja [zasad](../rules_pl.md) S³: Solar Shuttle Service (v0.6, bez zdarzeń losowych) na planszy [Hayabusa](https://github.com/bsulkowski/hayabusa). Służy trzem celom:

1. **Weryfikacja zasad.** Zapisanie ich w kodzie wydobywa niejednoznaczności.
2. **Sprawdzenie modelu lotu** na [przykładowych trasach](https://github.com/bsulkowski/hayabusa/blob/main/docs/routes_pl.md) planszy.
3. **Punkty odniesienia.** Ile zarabia gra losowa, a ile prosty gracz planujący trasy, jak często wracają na Ziemię, jak często kończy im się paliwo?

## Stan

Silnik rozgrywa całe partie: przygotowanie, turę neutralną, loty, dokowanie, paliwo, wypłaty i koniec gry. Przykładowe trasy planszy są odtwarzane w testach. Punkty odniesienia dla gry losowej i Nawigatora są w [bench/](bench/README_pl.md).

Tam, gdzie zasady da się odczytać na więcej niż jeden sposób, interpretacja silnika jest zapisana w [rejestrze niejednoznaczności](AMBIGUITIES_pl.md).

| Moduł | Zawartość |
|---|---|
| `src/hex.ts` | Plansza: heksy we współrzędnych osiowych, pierścienie, tarcza zegara, narożniki Ziemi, numerowane pola pasa (sektor k12, pole k8). Przeniesione z `tools/board_svg.py` i `routes.py` planszy |
| `src/flight.ts` | Model lotu: ruch po orbicie, zmiany prędkości, zamknięty pierścień 1, zasada paliwa; wszystkie dozwolone tury z danej pozycji |
| `src/fares.ts` | Poziomy stawek: kolor pionka × pierścień, stawki z HSN, podbicia |
| `src/random.ts` | Liczby losowe z ziarnem; to samo ziarno daje zawsze tę samą partię |
| `src/state.ts` | Stan gry jako zwykłe dane; nowa gra przygotowana według zasad; warianty do porównań (tabela stawek, stawki startowe, bez podbić); wymuszanie wyników kości (do testów) |
| `src/core.ts` | Kości, losowanie placówek, dokowanie (stacja Ziemi, awaryjna dostawa, obsługa placówki) |
| `src/decisions.ts` | Interfejs decyzji między silnikiem a agentami |
| `src/events.ts` | Zdarzenia zgłaszane w trakcie partii |
| `src/engine.ts` | Pętla tur: tura neutralna, tury graczy, koniec gry |
| `src/agents/random.ts` | Agent losowy: jednostajnie spośród wszystkich dozwolonych opcji |
| `src/agents/navigator.ts` | Nawigator: planuje kilka rund naprzód i leci po najlepszą stawkę na rundę; z opcjami sprytniejszy: trasy przez kilka placówek, przewidywanie podbić, a czujny nie ściga się do placówek, do których ktoś inny dotrze wcześniej |
| `examples/` | [Przykładowa rozgrywka](../example_pl.md): wszystkie tury i losowania, zapis tura po turze i dane JSON do wizualizacji |

### Decyzje

Ilekroć zasady zostawiają graczowi wybór, silnik wystawia decyzję z listą wszystkich dozwolonych opcji, a agent odpowiada numerem wybranej. Tura ma dwie:

- `before`: pierwsza zmiana prędkości, która wyznacza też ruch,
- `after`: druga zmiana prędkości, po tym, co ruch przyniósł (placówka obsłużona przy postoju w przelocie, nowo wylosowana placówka).

Decyzja z jedną dozwoloną opcją nie jest zadawana: na przykład pusty zbiornik w pasie nie zostawia wyboru.

## Założenia

- **Bez zależności, bez DOM.** Zwykłe moduły TypeScript, działające w Node i w przeglądarce.
- **Paczką jest źródło TypeScript.** Node uruchamia je wprost z `--experimental-strip-types`, więc nie ma kroku budowania. Kod używa dlatego tylko składni dającej się wymazać (bez `enum`, `namespace` i parameter properties) i importuje z rozszerzeniem `.ts`.
- **Stan to zwykłe dane.** Stan, razem z generatorem liczb losowych, da się skopiować przez `structuredClone`.
- **Deterministycznie.** Cała losowość pochodzi z generatora z ziarnem. Wyniki kości można też wymusić, z czego korzystają testy.
- **Model lotu jest czysty.** Dozwolone tury zależą tylko od pozycji, prędkości i paliwa, więc są zapamiętywane; korzysta z tego wyszukiwanie Nawigatora.

## Użycie

Cała partia z agentem:

```ts
import { createGame, runGame, navigator } from 's3-engine';

const outcome = runGame(createGame({ players: 4, seed: 42 }), navigator());
// { rounds: 36, credits: [...], stats: [{ services, earned, earthReturns, deliveries, ... }, ...] }
```

Albo krok po kroku, np. z interfejsu użytkownika:

```ts
import { createGame, play } from 's3-engine';

const game = play(createGame({ seed: 42 }), { onEvent: (event) => console.log(event) });
let step = game.next();
while (!step.done) step = game.next(0); // step.value to decyzja; odpowiedzią jest numer opcji
```

Warianty poza zasadami, do porównań – tu podbicia o 1 kredyt, ze stawkami startowymi 10, 13, 16:

```ts
const fares = Array.from({ length: 55 }, (_, i) => 10 + i); // 10, 11, 12, …
createGame({ players: 4, variant: { fares, setupLevels: [0, 0, 3, 3, 6, 6] } });
createGame({ players: 4, variant: { raises: false } });
```

Dłuższe gry z zasad, na 48 i 60 rund:

```ts
createGame({ players: 4, variant: { orbits: 8 } }); // albo 10
```

Klocków można używać osobno:

```ts
import { beltHex, earthHex, turns, orbit, fare } from 's3-engine';

const belt = beltHex(11, 5)!;  // k12 = 11, k8 = 5
turns(orbit(belt), { q: 0, r: 0 }, 18).length; // dozwolone tury z postoju
earthHex(1);                   // Ziemia na godzinie 1: narożnik pierścienia 2
fare(4);                       // 25: żółta z czerwonym pierścieniem
```

## Rozwój

Wymaga Node.js 22.12 lub nowszego.

```sh
npm test
npm run example                 # zapis przykładowej rozgrywki w examples/
npm run baselines
npm run outposts
npm run waiting                 # także: -- 40 --agents, -- 40 --lengths
npm run speed                   # loty z limitem prędkości 2 i bez niego; także: -- flights
npm run density                 # mniej placówek na planszy: długość lotów
npm run fixed                   # stałe 12 placówek: jak długo czekają
npm run raises                  # 4 placówki na gracza i szybsze podbijanie stawek
npm run lengths                 # krótsza gra w tej konfiguracji: 24, 30 i 36 rund
npm run economics -- 25 plain   # także: smart, duel; potem: tables
```

Node zdejmuje typy, nie sprawdzając ich. Do sprawdzenia źródeł służy jednorazowy kompilator TypeScript (nie jest zależnością):

```sh
npx -p typescript@5.8 tsc --noEmit --strict --target es2022 --module nodenext \
  --allowImportingTsExtensions --verbatimModuleSyntax --erasableSyntaxOnly src/*.ts src/agents/*.ts
```

## Licencja

Kod w tym katalogu jest na [licencji MIT](LICENSE). Zasady gry i reszta repozytorium są na [CC BY 4.0](../LICENSE).
