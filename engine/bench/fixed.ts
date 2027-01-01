// The same number of outposts on the board whatever the number of players: 12,
// outside the rules, against 6 per player in the rules. How long do outposts
// wait then? The smart and aware Navigator at every seat, games of 36 rounds,
// the same seeds.
//
//   npm run fixed          # 32 games per setting, about 3 minutes
//   npm run fixed -- 8     # fewer games
//   npm run raises         # the other study of this script, 24 games, about 4 minutes
//
// With --raises: 4 outposts per player with fares raised twice as often, in the
// sectors by the Earth and in the opposite ones too, against 4 with the raises
// of the rules and the 6 of the rules; results/raises.*, with a histogram of the
// standing outposts, drawn again from the JSON by: npm run raises -- charts
//
// Outposts standing at the end have waited for an unknown time, so the
// distribution of the time until the service is estimated by the method of
// Kaplan and Meier, which counts them as waiting at least that long. Writes
// results/fixed.md and .json.

import { spawn } from 'node:child_process';
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { availableParallelism } from 'node:os';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

import { AWARE_NAVIGATOR, SMART_NAVIGATOR, navigator } from '../src/agents/navigator.ts';
import { FARES } from '../src/fares.ts';
import { drawOutpost } from '../src/core.ts';
import { runGame } from '../src/engine.ts';
import { hexKey, length, type Hex } from '../src/hex.ts';
import { createGame } from '../src/state.ts';

const out = join(dirname(fileURLToPath(import.meta.url)), 'results');
const CHUNK = 4;
/** With 2 players both are 12. */
const RAISES = process.argv.includes('--raises');
const SETTINGS = RAISES
  ? [2, 3, 4, 5].flatMap((p) => [{ players: p, outposts: 6 * p, fast: false }, { players: p, outposts: 4 * p, fast: false }, { players: p, outposts: 4 * p, fast: true }])
  : [[2, 12], [3, 12], [4, 12], [5, 12], [3, 18], [4, 24], [5, 30]].map(([players, outposts]) => ({ players, outposts, fast: false }));

interface Game {
  /** Rounds from the drawing to the service, and the fare paid. */
  served: [number, number][];
  /** Rounds waited by the outposts standing at the end. */
  standing: number[];
  /** Distances between outposts serviced one after another, and the rounds they took. */
  legs: [number, number][];
  /** Flights to the nearest outpost, of those in legs. */
  nearest: number;
  /** The most outposts standing at once at the end of a round: by ring (none, red, purple, both), and above the marked levels. */
  rings: number[];
  /** The highest fare level reached. */
  top: number;
  credits: number[];
  returns: number;
  /** Times an outpost a captain was heading for was serviced by another one. */
  lost: number;
}

function game(players: number, outposts: number, fast: boolean, seed: number): Game {
  const g: Game = { served: [], standing: [], legs: [], nearest: 0, rings: [0, 0, 0, 0, 0], top: 0, credits: [], returns: 0, lost: 0 };
  const state = createGame({ players, seed, variant: { setupLevels: [], ...(fast ? { raiseBy: 'both-sides' as const } : {}) } });
  // White, yellow and orange in equal numbers.
  for (let i = 0; i < outposts; i++) drawOutpost(state, i % 3);
  const drawn = new Map(state.outposts.map((o) => [hexKey(o.hex), 0]));
  const apart = (a: Hex, b: Hex) => length({ q: a.q - b.q, r: a.r - b.r });
  /** For each player the nearest outpost to the last one serviced, as it was then. */
  const near: number[] = Array(players).fill(0);
  let server = -1;
  const last: ([Hex, number] | null)[] = Array(players).fill(null);
  const target: (number | null)[] = Array(players).fill(null);
  const outcome = runGame(state, navigator({ ...SMART_NAVIGATOR, ...AWARE_NAVIGATOR, onTarget: (p, t) => { target[p] = t; } }), {
    onEvent: (e) => {
      if (e.type === 'earth-dock') last[e.player] = null;
      else if (e.type === 'outpost') {
        drawn.set(hexKey(e.hex), state.round);
        const here = last[server]![0];
        near[server] = Math.min(...state.outposts.map((o) => apart(o.hex, here)).filter((d) => d > 0));
      } else if (e.type === 'neutral-turn') {
        const rings = [0, 0, 0, 0, 0];
        for (const o of state.outposts) { rings[Math.min(4, Math.floor(o.level / 3))]++; g.top = Math.max(g.top, o.level); }
        g.rings = g.rings.map((n, i) => Math.max(n, rings[i]));
      }
      else if (e.type === 'service') {
        const key = hexKey(e.hex);
        g.served.push([state.round - drawn.get(key)!, e.fare]);
        const from = last[e.player];
        const d = from ? length({ q: from[0].q - e.hex.q, r: from[0].r - e.hex.r }) : 0;
        if (from && d > 0) { g.legs.push([d, state.round - from[1]]); if (d === near[e.player]) g.nearest++; }
        server = e.player;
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

/**
 * The histogram of the standing outposts, in the manner of waiting.ts: a row per
 * number of players, a column per setting, the bars on one scale.
 */
function chart(games: number, rows: { players: number; outposts: number; fast: boolean; bars: number[] }[]) {
  const COLUMNS = [
    { title: '6 per player (the rules)', k: 6, fast: false },
    { title: '4 per player', k: 4, fast: false },
    { title: '4 per player, raises x2', k: 4, fast: true },
  ];
  const PLAYERS = [2, 3, 4, 5];
  const [W, UNIT, GX, GY, L, T] = [215, 20, 22, 44, 104, 92];
  const bars = (p: number, c: (typeof COLUMNS)[number]) => rows.find((w) => w.players === p && w.outposts === c.k * p && w.fast === c.fast)!.bars;
  const width = L + COLUMNS.length * (W + GX);
  const tops = PLAYERS.map((p) => Math.ceil(Math.max(...COLUMNS.flatMap((c) => bars(p, c)))));
  const height = T + tops.reduce((sum, n) => sum + n * UNIT + GY, 0) + 18;
  const step = W / 13;
  const s: string[] = [];
  const text = (x: number, y: number, t: string, extra = '') => s.push(`<text x="${x.toFixed(1)}" y="${y.toFixed(1)}" ${extra}>${t}</text>`);
  text(16, 26, 'How long the outposts standing after 36 rounds have waited', 'font-size="17" font-weight="600" fill="#0b0b0b"');
  text(16, 46, `Number of standing outposts, mean per game (${games} games). Each bar covers 3 rounds of waiting, from its left edge (0–2, 3–5, …).`);
  text(16, 62, 'Dashed line: the longest wait possible, an outpost standing since setup. Smart and aware Navigator at every seat.');
  COLUMNS.forEach((c, i) => text(L + i * (W + GX), T - 8, c.title, 'font-weight="600" fill="#0b0b0b"'));
  let y0 = T - GY;
  PLAYERS.forEach((p, row) => {
    const H = tops[row] * UNIT;
    y0 += GY + H;
    text(16, y0 - H / 2, `${p} players`, 'font-weight="600" fill="#0b0b0b"');
    text(16, y0 - H / 2 + 15, `${6 * p} / ${4 * p} / ${4 * p}`);
    text(16, y0 - H / 2 + 30, 'outposts');
    COLUMNS.forEach((c, i) => {
      const x0 = L + i * (W + GX);
      for (let g = 1; g <= tops[row]; g++) {
        const y = y0 - g * UNIT;
        s.push(`<line x1="${x0}" x2="${x0 + W}" y1="${y}" y2="${y}" stroke="#e1e0d9"/>`);
        if (i === 0) text(x0 - 5, y + 4, String(g), 'text-anchor="end"');
      }
      bars(p, c).forEach((v, b) => {
        if (v > 0) s.push(`<rect x="${(x0 + b * step + 1).toFixed(1)}" y="${(y0 - v * UNIT).toFixed(1)}" width="${(step - 2).toFixed(1)}" height="${(v * UNIT).toFixed(1)}" fill="#2a78d6"><title>${b * 3}–${b * 3 + 2} rounds: ${v.toFixed(2)} outposts per game (${((100 * v) / (c.k * p)).toFixed(0)}%)</title></rect>`);
      });
      const cap = x0 + (37 / 3) * step;
      s.push(`<line x1="${cap.toFixed(1)}" x2="${cap.toFixed(1)}" y1="${y0 - H}" y2="${y0}" stroke="#898781" stroke-dasharray="3 3"/>`);
      s.push(`<line x1="${x0}" x2="${x0 + W}" y1="${y0}" y2="${y0}" stroke="#898781"/>`);
      for (let t = 0; t < 39; t += 12) text(x0 + (t / 3) * step, y0 + 15, String(t), 'text-anchor="middle"');
    });
  });
  writeFileSync(
    join(out, 'raises.svg'),
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${width} ${height}" width="${width}" height="${height}" font-family="system-ui, sans-serif" font-size="12" fill="#52514e">\n<rect width="100%" height="100%" fill="#fcfcfb"/>\n${s.join('\n')}\n</svg>\n`,
  );
}

if (process.argv.includes('charts')) {
  const { games, rows } = JSON.parse(readFileSync(join(out, 'raises.json'), 'utf8'));
  chart(games, rows);
} else if (process.argv[2] === 'part') {
  const [players, outposts, fast, from, to] = process.argv.slice(3).map(Number);
  const games: Game[] = [];
  for (let seed = from; seed < to; seed++) games.push(game(players, outposts, fast === 1, seed));
  process.stdout.write(JSON.stringify(games));
} else {
  const count = Number(process.argv.slice(2).find((a) => /^\d+$/.test(a)) ?? (RAISES ? 24 : 32));
  const tasks = SETTINGS.flatMap((s, i) => Array.from({ length: Math.ceil(count / CHUNK) }, (_, c) => ({ ...s, i, from: c * CHUNK, to: Math.min(count, (c + 1) * CHUNK) })));
  tasks.sort((a, b) => b.players * b.outposts - a.players * a.outposts);
  const results: Game[][] = SETTINGS.map(() => []);
  let next = 0;
  const worker = async () => {
    while (next < tasks.length) {
      const t = tasks[next++];
      const args = ['part', t.players, t.outposts, Number(t.fast), t.from, t.to].map(String);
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
      /** Outposts standing at the end, mean per game, by rounds waited: 0–2, 3–5, … */
      bars: Array.from({ length: 13 }, (_, b) => r(standing.filter((w) => Math.floor(w / 3) === b).length / games.length, 3)),
      oldest: r(mean(games.map((g) => Math.max(...g.standing, ...g.served.map(([w]) => w))))),
      fare: r(mean(fares)),
      fares: [[0, 12], [13, 19], [20, 31], [32, 999]].map(([a, b]) => pct(fares.map((f) => f >= a && f <= b))),
      /** Share of the credits by fare. */
      earned: [[0, 12], [13, 19], [20, 31], [32, 999]].map(([a, b]) => Math.round((100 * fares.filter((f) => f >= a && f <= b).reduce((x, y) => x + y, 0)) / fares.reduce((x, y) => x + y, 0))),
      highest: Math.max(...fares),
      top: FARES[Math.max(...games.map((g) => g.top))],
      rings: [0, 1, 2, 3, 4].map((i) => Math.max(...games.map((g) => g.rings[i]))),
      /** Between the richest and the poorest captain. */
      gap: r(mean(games.map((g) => Math.max(...g.credits) - Math.min(...g.credits))), 0),
      nearest: Math.round((100 * games.reduce((a, g) => a + g.nearest, 0)) / legs.length),
      credits: r(mean(games.flatMap((g) => g.credits)), 0),
      services: r(fares.length / games.length / s.players),
      returns: r(mean(games.map((g) => g.returns)) / s.players, 2),
      lost: r(mean(games.map((g) => g.lost)) / s.players, 2),
      distance: r(mean(legs.map(([d]) => d)), 2),
      short: pct(legs.map(([d]) => d === 1)),
      shortTime: Math.round((100 * legs.filter(([d]) => d === 1).reduce((a, [, t]) => a + t, 0)) / legs.reduce((a, [, t]) => a + t, 0)),
    };
  });
  const file = RAISES ? 'raises' : 'fixed';
  const name = (w: { players: number; outposts: number; fast: boolean }) => `| ${w.players} | ${w.outposts}${w.fast ? ', raises x2' : ''}`;
  const lines = [
    RAISES ? '# 4 outposts per player, fares raised twice as often' : '# The same number of outposts for every number of players', '',
    `${count} games of 36 rounds per setting, the smart and aware Navigator, the same seeds. ${RAISES ? 'Raises x2: in the two sectors by the Earth and the two opposite ones, so that every outpost is raised twice per orbit. Generated by `npm run raises`.' : '12 outposts against 6 per player (12 for 2 players). Generated by `npm run fixed`.'}`, '',
    '## From the drawing to the service', '', '% of the outposts by rounds waited.', '',
    `| Players | Outposts | ${names.join(' | ')} | Median | The longest in a game, mean |`, `|---|---|${names.map(() => '---').join('|')}|---|---|`,
    ...rows.map((w) => `${name(w)} | ${w.wait.join(' | ')} | ${w.median} | ${w.oldest} |`), '',
    '## Standing at the end', '', '% of the outposts by rounds waited.', '',
    `| Players | Outposts | ${names.join(' | ')} |`, `|---|---|${names.map(() => '---').join('|')}|`,
    ...rows.map((w) => `${name(w)} | ${w.standing.join(' | ')} |`), '',
    '## The game', '', 'Credits, services, returns and lost outposts per captain.', '',
    '| Players | Outposts | Credits | Services | Mean fare | Fares 10 / 13–16 / 20–25 / 32+, % | Returns to the Earth | Lost to another | Distance, hexes | Flights of 1 hex, % | The same, % of the time | To the nearest, % | Richest less poorest | Highest fare paid / on the board |',
    '|---|---|---|---|---|---|---|---|---|---|---|---|---|---|',
    ...rows.map((w) => `${name(w)} | ${w.credits} | ${w.services} | ${w.fare} | ${w.fares.join(' / ')} | ${w.returns} | ${w.lost} | ${w.distance} | ${w.short} | ${w.shortTime} | ${w.nearest} | ${w.gap} | ${w.highest} / ${w.top} |`), '',
    '## Pieces', '', 'The most outposts at once in any game, by ring.', '',
    '| Players | Outposts | No ring | Red | Purple | Both | Above the marked levels | Credits by fare 10 / 13–16 / 20–25 / 32+, % |', '|---|---|---|---|---|---|---|---|',
    ...rows.map((w) => `${name(w)} | ${w.rings.join(' | ')} | ${w.earned.join(' / ')} |`), '',
  ];
  mkdirSync(out, { recursive: true });
  writeFileSync(join(out, `${file}.json`), JSON.stringify({ games: count, rows }, null, 1) + '\n');
  writeFileSync(join(out, `${file}.md`), lines.join('\n'));
  if (RAISES) chart(count, rows);
  console.log(lines.join('\n'));
}
