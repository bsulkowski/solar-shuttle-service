// The same number of outposts on the board whatever the number of players: 12,
// outside the rules, against 6 per player in the rules. How long do outposts
// wait then? The smart and aware Navigator at every seat, games of 36 rounds,
// the same seeds.
//
//   npm run fixed          # 32 games per setting, about 3 minutes
//   npm run fixed -- 8     # fewer games
//
// Outposts standing at the end have waited for an unknown time, so the
// distribution of the time until the service is estimated by the method of
// Kaplan and Meier, which counts them as waiting at least that long. Writes
// results/fixed.md and .json.

import { spawn } from 'node:child_process';
import { mkdirSync, writeFileSync } from 'node:fs';
import { availableParallelism } from 'node:os';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

import { AWARE_NAVIGATOR, SMART_NAVIGATOR, navigator } from '../src/agents/navigator.ts';
import { drawOutpost } from '../src/core.ts';
import { runGame } from '../src/engine.ts';
import { hexKey, length, type Hex } from '../src/hex.ts';
import { createGame } from '../src/state.ts';

const out = join(dirname(fileURLToPath(import.meta.url)), 'results');
const CHUNK = 4;
/** With 2 players both are 12. */
const SETTINGS = [[2, 12], [3, 12], [4, 12], [5, 12], [3, 18], [4, 24], [5, 30]].map(([players, outposts]) => ({ players, outposts }));

interface Game {
  /** Rounds from the drawing to the service, and the fare paid. */
  served: [number, number][];
  /** Rounds waited by the outposts standing at the end. */
  standing: number[];
  /** Distances between outposts serviced one after another, and the rounds they took. */
  legs: [number, number][];
  credits: number[];
  returns: number;
  /** Times an outpost a captain was heading for was serviced by another one. */
  lost: number;
}

function game(players: number, outposts: number, seed: number): Game {
  const g: Game = { served: [], standing: [], legs: [], credits: [], returns: 0, lost: 0 };
  const state = createGame({ players, seed, variant: { setupLevels: [] } });
  // White, yellow and orange in equal numbers.
  for (let i = 0; i < outposts; i++) drawOutpost(state, i % 3);
  const drawn = new Map(state.outposts.map((o) => [hexKey(o.hex), 0]));
  const last: ([Hex, number] | null)[] = Array(players).fill(null);
  const target: (number | null)[] = Array(players).fill(null);
  const outcome = runGame(state, navigator({ ...SMART_NAVIGATOR, ...AWARE_NAVIGATOR, onTarget: (p, t) => { target[p] = t; } }), {
    onEvent: (e) => {
      if (e.type === 'earth-dock') last[e.player] = null;
      else if (e.type === 'outpost') drawn.set(hexKey(e.hex), state.round);
      else if (e.type === 'service') {
        const key = hexKey(e.hex);
        g.served.push([state.round - drawn.get(key)!, e.fare]);
        const from = last[e.player];
        const d = from ? length({ q: from[0].q - e.hex.q, r: from[0].r - e.hex.r }) : 0;
        if (from && d > 0) g.legs.push([d, state.round - from[1]]);
        last[e.player] = [e.hex, state.round];
        target.forEach((t, p) => { if (p !== e.player && t === key) { g.lost++; target[p] = null; } });
      }
    },
  });
  g.standing = state.outposts.map((o) => state.round - drawn.get(hexKey(o.hex))!);
  g.credits = outcome.credits;
  g.returns = outcome.stats.reduce((a, s) => a + s.earthReturns, 0);
  return g;
}

/** Share of the outposts that wait at least n rounds, n = 0–36. */
function survival(games: Game[]): number[] {
  const served = games.flatMap((g) => g.served.map(([w]) => w));
  const standing = games.flatMap((g) => g.standing);
  const s = [1];
  for (let t = 0; t < 36; t++) {
    const risk = [...served, ...standing].filter((w) => w >= t).length;
    s.push(risk ? s[t] * (1 - served.filter((w) => w === t).length / risk) : s[t]);
  }
  return s;
}

if (process.argv[2] === 'part') {
  const [players, outposts, from, to] = process.argv.slice(3).map(Number);
  const games: Game[] = [];
  for (let seed = from; seed < to; seed++) games.push(game(players, outposts, seed));
  process.stdout.write(JSON.stringify(games));
} else {
  const count = Number(process.argv[2] ?? 32);
  const tasks = SETTINGS.flatMap((s, i) => Array.from({ length: Math.ceil(count / CHUNK) }, (_, c) => ({ ...s, i, from: c * CHUNK, to: Math.min(count, (c + 1) * CHUNK) })));
  tasks.sort((a, b) => b.players * b.outposts - a.players * a.outposts);
  const results: Game[][] = SETTINGS.map(() => []);
  let next = 0;
  const worker = async () => {
    while (next < tasks.length) {
      const t = tasks[next++];
      const args = ['part', t.players, t.outposts, t.from, t.to].map(String);
      const child = spawn(process.execPath, [...process.execArgv, fileURLToPath(import.meta.url), ...args], { stdio: ['ignore', 'pipe', 'inherit'] });
      let text = '';
      child.stdout.on('data', (d) => (text += d));
      if ((await new Promise<number>((done) => child.on('close', done))) !== 0) throw new Error(`${args.join(' ')} failed`);
      results[t.i].push(...JSON.parse(text));
    }
  };
  await Promise.all(Array.from({ length: Math.max(1, availableParallelism() - 2) }, worker));

  const mean = (xs: number[]) => xs.reduce((a, b) => a + b, 0) / Math.max(1, xs.length);
  const pct = (xs: boolean[]) => Math.round((100 * xs.filter(Boolean).length) / Math.max(1, xs.length));
  const r = (x: number, d = 1) => Number(x.toFixed(d));
  const BINS = [0, 3, 6, 9, 12, 18, 24, 30];
  const names = BINS.map((b, i) => (i === BINS.length - 1 ? `${b}+` : `${b}–${BINS[i + 1] - 1}`));
  const rows = SETTINGS.map((s, i) => {
    const games = results[i];
    const wait = survival(games);
    const standing = games.flatMap((g) => g.standing);
    const fares = games.flatMap((g) => g.served.map(([, f]) => f));
    const legs = games.flatMap((g) => g.legs);
    return {
      ...s,
      /** % of the outposts by rounds from the drawing to the service. */
      wait: BINS.map((b, k) => r(100 * (wait[b] - (k === BINS.length - 1 ? 0 : wait[BINS[k + 1]])))),
      median: wait.findIndex((x) => x <= 0.5) - 1,
      atLeast: wait.map((x) => r(100 * x)),
      /** % of the outposts standing at the end, by rounds waited. */
      standing: BINS.map((b, k) => pct(standing.map((w) => w >= b && w < (BINS[k + 1] ?? 99)))),
      oldest: r(mean(games.map((g) => Math.max(...g.standing, ...g.served.map(([w]) => w))))),
      fare: r(mean(fares)),
      fares: [[0, 12], [13, 19], [20, 31], [32, 999]].map(([a, b]) => pct(fares.map((f) => f >= a && f <= b))),
      credits: r(mean(games.flatMap((g) => g.credits)), 0),
      services: r(fares.length / games.length / s.players),
      returns: r(mean(games.map((g) => g.returns)) / s.players, 2),
      lost: r(mean(games.map((g) => g.lost)) / s.players, 2),
      distance: r(mean(legs.map(([d]) => d)), 2),
      short: pct(legs.map(([d]) => d === 1)),
      shortTime: Math.round((100 * legs.filter(([d]) => d === 1).reduce((a, [, t]) => a + t, 0)) / legs.reduce((a, [, t]) => a + t, 0)),
    };
  });
  const lines = [
    '# The same number of outposts for every number of players', '',
    `${count} games of 36 rounds per setting, the smart and aware Navigator, the same seeds. 12 outposts against 6 per player (12 for 2 players). Generated by \`npm run fixed\`.`, '',
    '## From the drawing to the service', '', '% of the outposts by rounds waited.', '',
    `| Players | Outposts | ${names.join(' | ')} | Median | The longest in a game, mean |`, `|---|---|${names.map(() => '---').join('|')}|---|---|`,
    ...rows.map((w) => `| ${w.players} | ${w.outposts} | ${w.wait.join(' | ')} | ${w.median} | ${w.oldest} |`), '',
    '## Standing at the end', '', '% of the outposts by rounds waited.', '',
    `| Players | Outposts | ${names.join(' | ')} |`, `|---|---|${names.map(() => '---').join('|')}|`,
    ...rows.map((w) => `| ${w.players} | ${w.outposts} | ${w.standing.join(' | ')} |`), '',
    '## The game', '', 'Credits, services, returns and lost outposts per captain.', '',
    '| Players | Outposts | Credits | Services | Mean fare | Fares 10 / 13–16 / 20–25 / 32+, % | Returns to the Earth | Lost to another | Distance, hexes | Flights of 1 hex, % | The same, % of the time |',
    '|---|---|---|---|---|---|---|---|---|---|---|',
    ...rows.map((w) => `| ${w.players} | ${w.outposts} | ${w.credits} | ${w.services} | ${w.fare} | ${w.fares.join(' / ')} | ${w.returns} | ${w.lost} | ${w.distance} | ${w.short} | ${w.shortTime} |`), '',
  ];
  mkdirSync(out, { recursive: true });
  writeFileSync(join(out, 'fixed.json'), JSON.stringify({ games: count, rows }, null, 1) + '\n');
  writeFileSync(join(out, 'fixed.md'), lines.join('\n'));
  console.log(lines.join('\n'));
}
