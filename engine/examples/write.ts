// Writes the turn logs of the example game (English and Polish) and its data as
// JSON, for visualization: npm run example

import { writeFileSync } from 'node:fs';
import { FARES, beltField, clock, hourOf, length, ring, type GameEvent, type GameState, type Hex } from '../src/index.ts';
import { DIRS, type Dir } from '../src/hex.ts';
import { CAPTAINS, SETUP, replay } from './sample-game.ts';

const ARROWS: Record<Dir, string> = { E: '→', NE: '↗', NW: '↖', W: '←', SW: '↙', SE: '↘' };
const { setup, rounds } = replay();

type Lang = 'en' | 'pl';

/** `11/5` in the belt, `3@10.4` on the inner rings: ring 3 at 10.4 o'clock. */
function place(h: Hex, lang: Lang = 'en'): string {
  const f = beltField(h);
  if (f) return `${f.sector}/${f.d8}`;
  const hour = String(Number((clock(h) || 12).toFixed(1)));
  return `${ring(h)}@${lang === 'pl' ? hour.replace('.', ',') : hour}`;
}

/** A velocity as one arrow per hex of speed, or 0. */
function speed(v: Hex): string {
  const names = Object.keys(DIRS) as Dir[];
  let out = '';
  // One arrow for each hex: the first direction that brings the rest closer to 0.
  for (let left = v; length(left) > 0; ) {
    const d = names.find((n) => length({ q: left.q - DIRS[n].q, r: left.r - DIRS[n].r }) < length(left))!;
    left = { q: left.q - DIRS[d].q, r: left.r - DIRS[d].r };
    out += ARROWS[d];
  }
  return out || '0';
}

const TEXT = {
  en: {
    file: 'sample-game.md',
    head: `# The example game, turn by turn

*[Polish version](sample-game_pl.md)*

The full log of the [example game](../../example.md), written by \`npm run example\` – do not edit by hand.

- **Places:** in the belt as when drawing outposts, 11/5 is sector 11, hex 5; on the inner rings the ring and the hour, 3@10.4 is ring 3 at 10.4 o'clock.
- **Start** – where the shuttle is after the orbital movement. **Before**, **after** – the speed change before and after the move, 1 unit of fuel each. **Speed** – at the end of the turn, one arrow for each hex per round.
- **Fuel** and **credits** – at the end of the turn. A captain without the licence card is marked with ✗.
`,
    setup: 'Setup',
    setupHead: '| Captain | White (10) | Yellow (13) | Orange (16) |\n|---|---|---|---|',
    round: 'Round',
    earth: (h: number, c: number) => `The Earth at ${h} o'clock, the orbit counter at ${c}.`,
    raised: 'Raised',
    none: 'no outposts to raise',
    table: '| Captain | Start | Before | Move to | After | Speed | Fuel | Credits | What happens |\n|---|---|---|---|---|---|---|---|---|',
    final: 'Final result',
    finalHead: '| Captain | Credits | Outposts serviced | Dockings at the Earth | Emergency refuelling, rounds | Emergency deliveries |\n|---|---|---|---|---|---|',
    earthDock: (back: boolean) => `at the Earth's station, tanks full${back ? ', the licence card back' : ''}`,
    ride: 'at the station',
    service: (p: string, f: number) => `**services ${p} for ${f}**`,
    unlicensed: (p: string) => `docks at ${p} without the licence card: no service`,
    outpost: (p: string) => `new outpost at ${p}`,
    delivery: 'emergency delivery up to 4, the licence card handed in',
    refuel: 'emergency refuelling, +1',
  },
  pl: {
    file: 'sample-game_pl.md',
    head: `# Przykładowa rozgrywka tura po turze

*[English version](sample-game.md)*

Pełny zapis [przykładowej rozgrywki](../../example_pl.md), wygenerowany przez \`npm run example\` – nie edytować ręcznie.

- **Pola:** w pasie jak przy losowaniu placówek, 11/5 to sektor 11, pole 5; na wewnętrznych pierścieniach pierścień i godzina, 3@10,4 to pierścień 3 na godzinie 10,4.
- **Początek** – gdzie prom jest po ruchu po orbicie. **Przed**, **po** – zmiana prędkości przed ruchem i po ruchu, po 1 jednostce paliwa. **Prędkość** – na koniec tury, jedna strzałka na każde pole na rundę.
- **Paliwo** i **kredyty** – na koniec tury. Kapitan bez karty licencji jest oznaczony ✗.
`,
    setup: 'Przygotowanie',
    setupHead: '| Kapitan | Białe (10) | Żółte (13) | Pomarańczowe (16) |\n|---|---|---|---|',
    round: 'Runda',
    earth: (h: number, c: number) => `Ziemia na godzinie ${h}, licznik okrążeń: ${c}.`,
    raised: 'Podbite',
    none: 'brak placówek do podbicia',
    table: '| Kapitan | Początek | Przed | Ruch na | Po | Prędkość | Paliwo | Kredyty | Co się dzieje |\n|---|---|---|---|---|---|---|---|---|',
    final: 'Wynik końcowy',
    finalHead: '| Kapitan | Kredyty | Obsłużone placówki | Dokowania na Ziemi | Awaryjne tankowanie, rundy | Awaryjne dostawy |\n|---|---|---|---|---|---|',
    earthDock: (back: boolean) => `na stacji Ziemi, zbiorniki pełne${back ? ', karta licencji wraca' : ''}`,
    ride: 'na stacji',
    service: (p: string, f: number) => `**obsługa ${p} za ${f}**`,
    unlicensed: (p: string) => `dokuje przy ${p} bez karty licencji: bez obsługi`,
    outpost: (p: string) => `nowa placówka na ${p}`,
    delivery: 'awaryjna dostawa do 4, karta licencji oddana',
    refuel: 'awaryjne tankowanie, +1',
  },
};

function describe(events: GameEvent[], before: GameState, player: number, lang: Lang): string {
  const t = TEXT[lang];
  const parts: string[] = [];
  for (const e of events) {
    if (e.type === 'earth-dock') parts.push(before.shuttles[player].atStation ? t.ride : t.earthDock(e.licenceReturned));
    if (e.type === 'service') parts.push(t.service(place(e.hex), e.fare));
    if (e.type === 'unlicensed') parts.push(t.unlicensed(place(e.hex)));
    if (e.type === 'outpost') parts.push(t.outpost(place(e.hex)));
    if (e.type === 'delivery') parts.push(t.delivery);
    if (e.type === 'emergency-refuel') parts.push(t.refuel);
  }
  return parts.join('; ');
}

function log(lang: Lang): string {
  const t = TEXT[lang];
  const out = [t.head, `## ${t.setup}\n`, t.setupHead];
  SETUP.forEach((line, p) => {
    const f = line.split(' ');
    out.push(`| ${CAPTAINS[p]} | ${f[0]}, ${f[1]} | ${f[2]}, ${f[3]} | ${f[4]}, ${f[5]} |`);
  });
  for (const r of rounds) {
    const s = r.neutral;
    const raised = r.events.flatMap((e) => (e.type === 'raise' ? [`${place(e.hex)} → ${FARES[e.level]}`] : []));
    out.push(`\n## ${t.round} ${s.round}\n`, `${t.earth(hourOf(s.earth), s.counter)} ${t.raised}: ${raised.join(', ') || t.none}.\n`, t.table);
    let before = s;
    for (const turn of r.turns) {
      const f = turn.events.find((e) => e.type === 'flight')!;
      const ship = turn.state.shuttles[turn.player];
      const arrow = (c: Dir | null) => (c ? ARROWS[c] : '–');
      out.push(
        `| ${CAPTAINS[turn.player]}${ship.licence ? '' : ' ✗'} | ${place(f.begin, lang)} | ${arrow(f.before)} | ${place(f.to, lang)} | ${arrow(f.after)} | ${speed(f.v)} | ${ship.fuel} | ${ship.credits} | ${describe(turn.events, before, turn.player, lang)} |`,
      );
      before = turn.state;
    }
  }
  const last = rounds.at(-1)!.turns.at(-1)!.state;
  out.push(`\n## ${t.final}\n`, t.finalHead);
  last.shuttles.forEach((s, p) => out.push(`| ${CAPTAINS[p]} | ${s.credits} | ${s.stats.services} | ${s.stats.earthReturns} | ${s.stats.emergencyRefuels} | ${s.stats.deliveries} |`));
  return out.join('\n') + '\n';
}

// --- data for visualization: axial coordinates and names of the hexes --------

const at = (h: Hex) => ({ q: h.q, r: h.r, name: place(h) });
const outposts = (s: GameState) => s.outposts.map((o) => ({ ...at(o.hex), level: o.level, fare: FARES[o.level] }));
const shuttle = (s: GameState, p: number) => {
  const x = s.shuttles[p];
  return { at: at(x.pos), v: x.v, fuel: x.fuel, credits: x.credits, licence: x.licence, atStation: x.atStation };
};
/** Whether a shuttle stands still at the start of its turn: nobody else changes its speed in the round. */
const stood = (s: GameState, p: number) => length(s.shuttles[p].v) === 0;
const data = {
  captains: CAPTAINS,
  setup: { earth: at(setup.earth), mars: at(setup.mars), outposts: outposts(setup) },
  rounds: rounds.map((r) => ({
    round: r.neutral.round,
    counter: r.neutral.counter,
    earth: at(r.neutral.earth),
    mars: at(r.neutral.mars),
    first: r.neutral.master,
    raised: r.events.flatMap((e) => (e.type === 'raise' ? [{ ...at(e.hex), fare: FARES[e.level] }] : [])),
    turns: r.turns.map((t) => {
      const f = t.events.find((e) => e.type === 'flight')!;
      // Docking happens at the start of the turn (standing still), between the two speed changes, or at the end.
      const still = stood(r.neutral, t.player);
      return {
        player: t.player,
        begin: at(f.begin),
        before: t.before,
        to: at(f.to),
        after: t.after,
        events: t.events.flatMap((e, i) => {
          if (e.type === 'turn' || e.type === 'flight') return [];
          return [{ ...e, ...('hex' in e ? { hex: at(e.hex) } : {}), when: i > t.events.indexOf(f) ? 'end' : still ? 'start' : 'between' }];
        }),
        shuttle: shuttle(t.state, t.player),
      };
    }),
    outposts: outposts(r.turns.at(-1)!.state),
  })),
};

const dir = new URL('./', import.meta.url);
for (const lang of ['en', 'pl'] as const) writeFileSync(new URL(TEXT[lang].file, dir), log(lang));
writeFileSync(new URL('sample-game.json', dir), JSON.stringify(data, null, 1) + '\n');
console.log(CAPTAINS.map((c, p) => `${c} ${rounds.at(-1)!.turns.at(-1)!.state.shuttles[p].credits}`).join(', '));
