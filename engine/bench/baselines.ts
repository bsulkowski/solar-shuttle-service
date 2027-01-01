// Baselines: random play and the Navigator at 2–5 players.
//
//   npm run baselines          # 100 games per setting
//   npm run baselines -- 20    # fewer games
//
// Game i of every setting uses seed i, so both agents face the same outposts
// at setup. The games follow v0.5: 5 Earth orbits (30 rounds) for every number
// of players, not the default length of the engine. Writes
// results/summary.json and results/tables.md.

import { mkdirSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

import { navigator } from '../src/agents/navigator.ts';
import { randomAgent } from '../src/agents/random.ts';
import type { Agent } from '../src/decisions.ts';
import { runGame } from '../src/engine.ts';
import { setSpeedLimit } from '../src/flight.ts';
import { FARES } from '../src/fares.ts';
import { createGame } from '../src/state.ts';
import { RULES_07 } from './rules07.ts';

const games = Number(process.argv[2] ?? 100);
setSpeedLimit(2); // the rules of the time, up to version 0.6

const out = join(dirname(fileURLToPath(import.meta.url)), 'results');

const AGENTS: Record<string, (seed: number) => Agent> = {
  random: (seed) => randomAgent(1_000_000 + seed),
  navigator: () => navigator(),
};

interface Setting {
  agent: string;
  players: number;
  games: number;
  msPerGame: number;
  credits: Stats;
  /** Best minus worst player in a game. */
  spread: Stats;
  /** Mean credits by seat; seat 0 is the first Master of the Spheres and plays last in round 1. */
  creditsBySeat: number[];
  services: Stats;
  meanFare: number;
  /** Share of services at each fare, in %. */
  fares: Record<number, number>;
  maxFare: number;
  earthReturns: Stats;
  /** % of players with at least one emergency delivery. */
  playersWithDelivery: number;
  deliveries: Stats;
  emergencyRefuels: Stats;
  unlicensed: Stats;
}

interface Stats {
  mean: number;
  p10: number;
  median: number;
  p90: number;
}

function stats(xs: number[]): Stats {
  const s = [...xs].sort((a, b) => a - b);
  const q = (p: number) => s[Math.min(s.length - 1, Math.floor(p * s.length))];
  return { mean: round1(s.reduce((a, b) => a + b, 0) / s.length), p10: q(0.1), median: q(0.5), p90: q(0.9) };
}

const round1 = (x: number) => Math.round(x * 10) / 10;

const results: Setting[] = [];
for (const [name, make] of Object.entries(AGENTS)) {
  for (let players = 2; players <= 5; players++) {
    const credits: number[] = [];
    const spread: number[] = [];
    const bySeat = Array<number>(players).fill(0);
    const per = { services: [] as number[], earthReturns: [] as number[], deliveries: [] as number[], emergencyRefuels: [] as number[], unlicensed: [] as number[] };
    const fareCounts = new Map<number, number>();
    let maxFare = 0;
    const start = performance.now();
    for (let i = 0; i < games; i++) {
      const agent = make(i);
      const o = runGame(createGame({ players, seed: i, variant: { ...RULES_07, orbits: 5 } }), agent, {
        onEvent: (e) => {
          if (e.type === 'service') {
            fareCounts.set(e.fare, (fareCounts.get(e.fare) ?? 0) + 1);
            maxFare = Math.max(maxFare, e.fare);
          }
        },
      });
      credits.push(...o.credits);
      spread.push(Math.max(...o.credits) - Math.min(...o.credits));
      o.credits.forEach((c, seat) => (bySeat[seat] += c / games));
      for (const st of o.stats) for (const k of Object.keys(per) as (keyof typeof per)[]) per[k].push(st[k]);
    }
    const ms = (performance.now() - start) / games;
    const totalServices = per.services.reduce((a, b) => a + b, 0);
    const fares: Record<number, number> = {};
    for (const f of FARES) if (fareCounts.has(f)) fares[f] = round1((100 * fareCounts.get(f)!) / totalServices);
    results.push({
      agent: name,
      players,
      games,
      msPerGame: Math.round(ms),
      credits: stats(credits),
      spread: stats(spread),
      creditsBySeat: bySeat.map(round1),
      services: stats(per.services),
      meanFare: round1(credits.reduce((a, b) => a + b, 0) / Math.max(1, totalServices)),
      fares,
      maxFare,
      earthReturns: stats(per.earthReturns),
      playersWithDelivery: round1((100 * per.deliveries.filter((d) => d > 0).length) / per.deliveries.length),
      deliveries: stats(per.deliveries),
      emergencyRefuels: stats(per.emergencyRefuels),
      unlicensed: stats(per.unlicensed),
    });
    console.log(`${name}, ${players} players: ${games} games, ${Math.round(ms)} ms per game`);
  }
}

mkdirSync(out, { recursive: true });
writeFileSync(join(out, 'summary.json'), JSON.stringify({ games, results }, null, 2) + '\n');

const fmt = (s: Stats) => `${s.mean} (${s.p10}–${s.p90})`;
const table = (title: string, note: string, cell: (r: Setting) => string) => {
  const lines = [`## ${title}`, '', note, '', '| Agent | 2 | 3 | 4 | 5 |', '|---|---|---|---|---|'];
  for (const name of Object.keys(AGENTS)) {
    lines.push(`| ${name} | ${[2, 3, 4, 5].map((p) => cell(results.find((r) => r.agent === name && r.players === p)!)).join(' | ')} |`);
  }
  return lines.join('\n');
};
const md = [
  `# Baseline results\n\nRules v0.5: 30 rounds for every number of players. ${games} games per setting. Mean per player, with the 10th–90th percentile in brackets. Columns: number of players.`,
  table('Credits', 'Solar Credits earned in the game.', (r) => fmt(r.credits)),
  table('Spread', 'Best minus worst player in the same game.', (r) => fmt(r.spread)),
  table('Credits by seat', 'Mean credits by seat; seat 0 is the first Master of the Spheres.', (r) => r.creditsBySeat.join(' / ')),
  table('Services', 'Outposts serviced.', (r) => fmt(r.services)),
  table('Mean fare', 'Credits per service.', (r) => String(r.meanFare)),
  table('Fares paid', 'Share of services at each fare, in %; the highest fare paid in brackets.', (r) =>
    Object.entries(r.fares).map(([f, p]) => `${f}: ${p}`).join(', ') + ` (${r.maxFare})`,
  ),
  table('Returns to the Earth', 'Dockings at the station after leaving it.', (r) => fmt(r.earthReturns)),
  table('Emergency deliveries', '% of players with at least one; mean per player in brackets.', (r) => `${r.playersWithDelivery}% (${r.deliveries.mean})`),
  table('Emergency refuelling', 'Full turns of stopover in the belt with less than a full tank.', (r) => fmt(r.emergencyRefuels)),
  table('Time', 'Milliseconds per game.', (r) => String(r.msPerGame)),
].join('\n\n') + '\n';
writeFileSync(join(out, 'tables.md'), md);
