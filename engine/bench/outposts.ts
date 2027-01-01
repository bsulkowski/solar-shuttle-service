// Outposts at the end of the game: do the fare raises make the players take
// care of every outpost? The Navigator at every seat, 2–5 players, with the
// raises of the rules and, for comparison outside the rules, with raises of
// 1 credit (10, 11, 12…, setup fares 10, 13, 16 kept) and with no raises.
// The games follow v0.5: 5 Earth orbits (30 rounds) for every number of
// players, not the default length of the engine.
//
//   npm run outposts          # 50 games per setting, about 9 minutes
//   npm run outposts -- 20    # fewer games
//
// Writes results/outposts.json and results/outposts.md.

import { mkdirSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

import { navigator } from '../src/agents/navigator.ts';
import { runGame } from '../src/engine.ts';
import { setSpeedLimit } from '../src/flight.ts';
import { hexKey } from '../src/hex.ts';
import { createGame, type Variant } from '../src/state.ts';
import { RULES_07 } from './rules07.ts';

const games = Number(process.argv[2] ?? 50);
setSpeedLimit(2); // the rules of the time, up to version 0.6

const out = join(dirname(fileURLToPath(import.meta.url)), 'results');

const VARIANTS: Record<string, { label: string; variant: Partial<Variant> }> = {
  rules: { label: 'rules (HSN)', variant: {} },
  plusOne: { label: '+1 credit', variant: { fares: Array.from({ length: 55 }, (_, i) => 10 + i), setupLevels: [0, 0, 3, 3, 6, 6] } },
  none: { label: 'none', variant: { raises: false } },
};

interface Setting {
  variant: string;
  players: number;
  /** Share of the outposts standing at the end, by fare, in %. */
  endFares: Record<number, number>;
  /** Share of the outposts at the end by rounds waited: 0–5, 6–11, 12–17, 18–23, 24–30, in %. */
  endAgeBuckets: number[];
  /** Share of the setup outposts still standing at the end, in %. */
  setupSurvivors: number;
  /** Age of the outposts at the end, in rounds: mean, 90th percentile, oldest (mean over games). */
  endAge: { mean: number; p90: number; oldest: number };
  /** Share of the outposts at the end that have waited at least 18 rounds (3 Earth orbits), in %. */
  waited18: number;
  /** Rounds an outpost waited for its service: mean and 90th percentile. */
  serviceAge: { mean: number; p90: number };
  creditsPerPlayer: number;
}

const mean = (xs: number[]) => xs.reduce((a, b) => a + b, 0) / Math.max(1, xs.length);
const p90 = (xs: number[]) => [...xs].sort((a, b) => a - b)[Math.floor(0.9 * xs.length)] ?? 0;
const r1 = (x: number) => Math.round(x * 10) / 10;

const results: Setting[] = [];
for (const [name, { variant }] of Object.entries(VARIANTS)) {
  for (let players = 2; players <= 5; players++) {
    const endFareCounts = new Map<number, number>();
    const endAges: number[] = [];
    const oldest: number[] = [];
    const serviceAges: number[] = [];
    let survivors = 0;
    let credits = 0;
    for (let i = 0; i < games; i++) {
      const state = createGame({ players, seed: i, variant: { ...RULES_07, orbits: 5, ...variant } });
      const drawn = new Map(state.outposts.map((o) => [hexKey(o.hex), 0]));
      const o = runGame(state, navigator(), {
        onEvent: (e) => {
          if (e.type === 'service') serviceAges.push(state.round - drawn.get(hexKey(e.hex))!);
          if (e.type === 'outpost') drawn.set(hexKey(e.hex), state.round);
        },
      });
      credits += o.credits.reduce((a, b) => a + b, 0) / players;
      const ages = state.outposts.map((x) => state.rounds - drawn.get(hexKey(x.hex))!);
      for (const x of state.outposts) {
        const f = state.variant.fares[x.level];
        endFareCounts.set(f, (endFareCounts.get(f) ?? 0) + 1);
      }
      endAges.push(...ages);
      oldest.push(Math.max(...ages));
      survivors += state.outposts.filter((x) => drawn.get(hexKey(x.hex)) === 0).length;
    }
    const total = games * 6 * players;
    const endFares: Record<number, number> = {};
    for (const [f, n] of [...endFareCounts].sort((a, b) => a[0] - b[0])) endFares[f] = r1((100 * n) / total);
    results.push({
      variant: name,
      players,
      endFares,
      endAgeBuckets: [0, 1, 2, 3, 4].map((b) => r1((100 * endAges.filter((a) => Math.min(4, Math.floor(a / 6)) === b).length) / total)),
      setupSurvivors: r1((100 * survivors) / total),
      endAge: { mean: r1(mean(endAges)), p90: p90(endAges), oldest: r1(mean(oldest)) },
      waited18: r1((100 * endAges.filter((a) => a >= 18).length) / total),
      serviceAge: { mean: r1(mean(serviceAges)), p90: p90(serviceAges) },
      creditsPerPlayer: r1(credits / games),
    });
    console.log(`${name}, ${players} players done`);
  }
}

mkdirSync(out, { recursive: true });
writeFileSync(join(out, 'outposts.json'), JSON.stringify({ games, results }, null, 2) + '\n');

const head = '| Raises | 2 | 3 | 4 | 5 |\n|---|---|---|---|---|';
const table = (title: string, note: string, cell: (r: Setting) => string) =>
  [`## ${title}`, note, head + "\n" + Object.entries(VARIANTS).map(([name, { label }]) =>
    `| ${label} | ${[2, 3, 4, 5].map((p) => cell(results.find((r) => r.variant === name && r.players === p)!)).join(' | ')} |`,
  ).join('\n')].join('\n\n');
const md = [
  `# Outposts at the end of the game\n\nRules v0.5: 30 rounds for every number of players. The Navigator at every seat, ${games} games per setting. Raises: by the rules (HSN table); for comparison outside the rules, by 1 credit (10, 11, 12…, setup fares 10, 13, 16 kept) or none. Columns: number of players.`,
  table('Fares at the end', 'Share of the outposts standing at the end of the game, by fare, in %.', (r) =>
    Object.entries(r.endFares).map(([f, p]) => `${f}: ${p}`).join(', ')),
  table('Waiting at the end', 'Share of the outposts standing at the end by rounds since drawn (0–5 / 6–11 / 12–17 / 18–23 / 24–30), in %. Each sector is raised once per 6 rounds.', (r) =>
    r.endAgeBuckets.join(' / ')),
  table('Setup outposts left', 'Share of the outposts drawn at setup still standing at the end, in %.', (r) => String(r.setupSurvivors)),
  table('Age at the end', 'Rounds since the outpost was drawn: mean, 90th percentile, the oldest in a game (mean over games).', (r) =>
    `${r.endAge.mean} / ${r.endAge.p90} / ${r.endAge.oldest}`),
  table('Waiting 18 rounds or more', 'Share of the outposts at the end that have stood for at least 3 Earth orbits, in %.', (r) => String(r.waited18)),
  table('Waiting for service', 'Rounds from drawing to service: mean / 90th percentile.', (r) => `${r.serviceAge.mean} / ${r.serviceAge.p90}`),
  table('Credits', 'Mean per player.', (r) => String(r.creditsPerPlayer)),
].join('\n\n') + '\n';
writeFileSync(join(out, 'outposts.md'), md);
