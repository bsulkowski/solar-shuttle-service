// Fewer outposts on the board: does it make the flights between them longer
// and the choice of the next one less obvious? The rules have 6 outposts per
// player; here also 4 and 3, outside the rules, on the same seeds.
//
//   npm run density          # 16 games per setting, about 4 minutes
//   npm run density -- 8     # fewer games
//
// A leg is a flight from one serviced outpost to the next one without a visit
// to the Earth; its distance is counted in hexes in a straight line. Writes
// results/density.md and .json.

import { spawn } from 'node:child_process';
import { mkdirSync, writeFileSync } from 'node:fs';
import { availableParallelism } from 'node:os';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

import { AWARE_NAVIGATOR, SMART_NAVIGATOR, beltLegs, navigator, type NavigatorOptions } from '../src/agents/navigator.ts';
import { runGame } from '../src/engine.ts';
import { hexKey, length, type Hex } from '../src/hex.ts';
import { createGame } from '../src/state.ts';
import { RULES_07 } from './rules07.ts';

const out = join(dirname(fileURLToPath(import.meta.url)), 'results');
const CHUNK = 4;

/** Fare levels drawn by each player at setup; the mean fare stays about the same. */
const LEVELS: Record<number, number[]> = { 6: [0, 0, 1, 1, 2, 2], 4: [0, 1, 1, 2], 3: [0, 1, 2] };
const AGENTS: Record<string, { label: string; options: NavigatorOptions }> = {
  smart: { label: 'smart and aware', options: { ...SMART_NAVIGATOR, ...AWARE_NAVIGATOR } },
  saving: { label: 'smart and aware, fuel at 0.5', options: { ...SMART_NAVIGATOR, ...AWARE_NAVIGATOR, fuelPrice: 0.5 } },
  plain: { label: 'plain', options: {} },
};
const SETTINGS = [
  ...[2, 3, 4, 5].map((players) => ({ agent: 'smart', players })),
  { agent: 'saving', players: 4 },
  { agent: 'plain', players: 4 },
].flatMap((s) => [6, 4, 3].map((k) => ({ ...s, k })));

interface Leg { distance: number; rounds: number; fuel: number; nearest: boolean }
interface Game {
  legs: Leg[];
  /** After each service: how many outposts give at least 80% of the best fare per round from here. */
  good: number[];
  /** Services of an outpost drawn right under the standing shuttle; not among the legs. */
  under: number;
  /** Times an outpost a captain was heading for was serviced by another one. */
  lost: number;
  credits: number[];
  fares: number[];
  returns: number;
  deliveries: number;
  refuels: number;
}

const apart = (a: Hex, b: Hex) => length({ q: a.q - b.q, r: a.r - b.r });

function game(agent: string, players: number, k: number, seed: number): Game {
  const g: Game = { legs: [], good: [], under: 0, lost: 0, credits: [], fares: [], returns: 0, deliveries: 0, refuels: 0 };
  const target: (number | null)[] = Array(players).fill(null);
  /** The last serviced outpost of each player, until a visit to the Earth. */
  const last: ({ hex: Hex; round: number; burnt: number; distances: Map<number, number> } | null)[] = Array(players).fill(null);
  const burnt: number[] = Array(players).fill(0);
  const fuel: number[] = Array(players).fill(18);
  let served = -1;
  const state = createGame({ players, seed, variant: { ...RULES_07, setupLevels: LEVELS[k] } });
  const outcome = runGame(state, navigator({ ...AGENTS[agent].options, onTarget: (p, t) => { target[p] = t; } }), {
    onEvent: (e) => {
      if (e.type === 'turn') fuel[e.player] = state.shuttles[e.player].fuel;
      else if (e.type === 'flight') {
        // Fuel gained at the Earth is of no matter: a visit there ends the leg.
        burnt[e.player] += Math.max(0, fuel[e.player] - e.fuel);
      } else if (e.type === 'earth-dock') last[e.player] = null;
      else if (e.type === 'service') {
        const key = hexKey(e.hex);
        g.fares.push(e.fare);
        target.forEach((t, p) => { if (p !== e.player && t === key) { g.lost++; target[p] = null; } });
        const from = last[e.player];
        // A touch-and-go stop docks before the flight of its turn, so its first burn counts to the next leg.
        if (from && key === hexKey(from.hex)) g.under++;
        else if (from) {
          g.legs.push({
            distance: apart(from.hex, e.hex),
            rounds: state.round - from.round,
            fuel: burnt[e.player] - from.burnt,
            nearest: from.distances.get(key) !== undefined && from.distances.get(key) === Math.min(...from.distances.values()),
          });
        }
        last[e.player] = { hex: e.hex, round: state.round, burnt: burnt[e.player], distances: new Map() };
        served = e.player;
      } else if (e.type === 'outpost' && served >= 0) {
        const here = last[served]!;
        const ways = beltLegs(here.hex);
        const rates: number[] = [];
        for (const o of state.outposts) {
          const key = hexKey(o.hex);
          if (key === hexKey(here.hex)) continue;
          here.distances.set(key, apart(here.hex, o.hex));
          const way = ways.get(key);
          if (way) rates.push(state.variant.fares[o.level] / way.rounds);
        }
        const best = Math.max(...rates);
        g.good.push(rates.filter((r) => r >= 0.8 * best).length);
        served = -1;
      }
    },
  });
  g.credits = outcome.credits;
  g.returns = outcome.stats.reduce((a, s) => a + s.earthReturns, 0);
  g.deliveries = outcome.stats.reduce((a, s) => a + s.deliveries, 0);
  g.refuels = outcome.stats.reduce((a, s) => a + s.emergencyRefuels, 0);
  return g;
}

if (process.argv[2] === 'part') {
  const [agent, players, k, from, to] = process.argv.slice(3);
  const games: Game[] = [];
  for (let seed = Number(from); seed < Number(to); seed++) games.push(game(agent, Number(players), Number(k), seed));
  process.stdout.write(JSON.stringify(games));
} else {
  const count = Number(process.argv[2] ?? 16);
  const tasks = SETTINGS.flatMap((s, i) => Array.from({ length: Math.ceil(count / CHUNK) }, (_, c) => ({ ...s, i, from: c * CHUNK, to: Math.min(count, (c + 1) * CHUNK) })));
  // The longest first, so that the processes finish together.
  tasks.sort((a, b) => b.players * b.k - a.players * a.k);
  const results: Game[][] = SETTINGS.map(() => []);
  let next = 0;
  const worker = async () => {
    while (next < tasks.length) {
      const t = tasks[next++];
      const args = ['part', t.agent, t.players, t.k, t.from, t.to].map(String);
      const child = spawn(process.execPath, [...process.execArgv, fileURLToPath(import.meta.url), ...args], { stdio: ['ignore', 'pipe', 'inherit'] });
      let text = '';
      child.stdout.on('data', (d) => (text += d));
      if ((await new Promise<number>((done) => child.on('close', done))) !== 0) throw new Error(`${args.join(' ')} failed`);
      results[t.i].push(...JSON.parse(text));
    }
  };
  await Promise.all(Array.from({ length: Math.max(1, availableParallelism() - 2) }, worker));

  const mean = (xs: number[]) => xs.reduce((a, b) => a + b, 0) / Math.max(1, xs.length);
  const share = (xs: boolean[]) => (100 * xs.filter(Boolean).length) / Math.max(1, xs.length);
  const r = (x: number, d = 1) => Number(x.toFixed(d));
  const rows = SETTINGS.map((s, i) => {
    const games = results[i];
    const legs = games.flatMap((g) => g.legs);
    const captains = games.length * s.players;
    // The spread of the mean distance between games.
    const byGame = games.map((g) => mean(g.legs.map((l) => l.distance)));
    const m = mean(byGame);
    return {
      ...s,
      outposts: s.k * s.players,
      legs: legs.length,
      distance: r(mean(legs.map((l) => l.distance)), 2),
      error: r(Math.sqrt(mean(byGame.map((x) => (x - m) ** 2)) / Math.max(1, games.length - 1)), 2),
      distances: [1, 2, 3, 4, 5].map((d) => r(share(legs.map((l) => (d === 5 ? l.distance >= 5 : l.distance === d))), 0)),
      // By distance, 1–12 hexes: the number of flights, and the rounds they took.
      histogram: Array.from({ length: 12 }, (_, d) => {
        const some = legs.filter((l) => l.distance === d + 1);
        return [some.length, some.reduce((a, l) => a + l.rounds, 0)];
      }),
      under: r((100 * games.reduce((a, g) => a + g.under, 0)) / Math.max(1, legs.length)),
      rounds: r(mean(legs.map((l) => l.rounds)), 2),
      fuel: r(mean(legs.map((l) => l.fuel)), 2),
      nearest: r(share(legs.map((l) => l.nearest)), 0),
      good: r(mean(games.flatMap((g) => g.good)), 2),
      single: r(share(games.flatMap((g) => g.good.map((n) => n === 1))), 0),
      lost: r(games.reduce((a, g) => a + g.lost, 0) / captains, 2),
      credits: r(mean(games.flatMap((g) => g.credits)), 0),
      services: r(games.reduce((a, g) => a + g.fares.length, 0) / captains),
      fare: r(mean(games.flatMap((g) => g.fares))),
      returns: r(games.reduce((a, g) => a + g.returns, 0) / captains, 2),
      deliveries: r(games.reduce((a, g) => a + g.deliveries, 0) / captains, 2),
      refuels: r(games.reduce((a, g) => a + g.refuels, 0) / captains),
    };
  });
  const lines = [
    '# Fewer outposts on the board', '',
    `${count} games of 36 rounds per setting, the same seeds. Generated by \`npm run density\`.`, '',
    '| Navigator | Players | Per player | Outposts | Distance, hexes | 1 / 2 / 3 / 4 / 5+ hexes, % | Rounds | Fuel | To the nearest, % | Good targets | Only one, % | Lost to another |',
    '|---|---|---|---|---|---|---|---|---|---|---|---|',
    ...rows.map((w) => `| ${AGENTS[w.agent].label} | ${w.players} | ${w.k} | ${w.outposts} | ${w.distance} ± ${w.error} | ${w.distances.join(' / ')} | ${w.rounds} | ${w.fuel} | ${w.nearest} | ${w.good} | ${w.single} | ${w.lost} |`),
    '', 'By distance, % of the flights and, after the slash, % of the time of all flights. The last column: rounds per captain and game spent on these flights, out of 36.', '',
    '| Navigator | Players | Per player | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9+ | Rounds |',
    '|---|---|---|---|---|---|---|---|---|---|---|---|---|',
    ...rows.map((w) => {
      const sum = (i: number, from = 0) => w.histogram.slice(from).reduce((a, h) => a + h[i], 0);
      const cell = (n: number, t: number) => `${r((100 * n) / sum(0), 0)} / ${r((100 * t) / sum(1), 0)}`;
      const cells = [...w.histogram.slice(0, 8).map((h) => cell(h[0], h[1])), cell(sum(0, 8), sum(1, 8))];
      return `| ${AGENTS[w.agent].label} | ${w.players} | ${w.k} | ${cells.join(' | ')} | ${r(sum(1) / (count * w.players))} |`;
    }),
    '', 'Per captain and game:', '',
    '| Navigator | Players | Per player | Credits | Services | Mean fare | Returns to the Earth | Emergency deliveries | Emergency refuelling, rounds |',
    '|---|---|---|---|---|---|---|---|---|',
    ...rows.map((w) => `| ${AGENTS[w.agent].label} | ${w.players} | ${w.k} | ${w.credits} | ${w.services} | ${w.fare} | ${w.returns} | ${w.deliveries} | ${w.refuels} |`), '',
  ];
  mkdirSync(out, { recursive: true });
  writeFileSync(join(out, 'density.json'), JSON.stringify({ games: count, rows }, null, 1) + '\n');
  writeFileSync(join(out, 'density.md'), lines.join('\n'));
  console.log(lines.join('\n'));
}
