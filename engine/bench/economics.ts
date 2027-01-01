// The economics tweak, an experiment that was not kept: game length inversely proportional to the number of
// players (10, 7, 5, 4 Earth orbits for 2–5 players), and two further changes
// tested on top of it, outside the rules:
// - fewer outposts: 4 per player instead of 6, at setup 2 × 10, 1 × 13, 1 × 16;
// - faster raises: every sector once per 4 rounds instead of 6, 3 neighbouring
//   sectors at once under an independent marker instead of the Earth.
// For reference, v0.5: 5 orbits for every number of players.
//
// Agents: the Navigator, the smart Navigator (trips through up to 3 outposts,
// anticipating raises) at every seat, and a duel: 2 smart against the rest.
//
//   npm run economics -- 30 plain     # 30 games per setting, one agent
//   npm run economics -- 30 smart
//   npm run economics -- 30 duel      # games per setting and seating
//   npm run economics -- tables       # results/economics.md from the parts
//
// Each setting runs in its own process, as many at once as there are cores;
// --jobs N sets the number. Game i of every setting uses seed i. Writes
// results/economics-<agent>.json.

import { spawn } from 'node:child_process';
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { availableParallelism } from 'node:os';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

import { SMART_NAVIGATOR, navigator } from '../src/agents/navigator.ts';
import type { Agent } from '../src/decisions.ts';
import { runGame } from '../src/engine.ts';
import { setSpeedLimit } from '../src/flight.ts';
import { hexKey } from '../src/hex.ts';
import { createGame, type Variant } from '../src/state.ts';
import { RULES_07 } from './rules07.ts';

setSpeedLimit(2); // the rules of the time, up to version 0.6

const out = join(dirname(fileURLToPath(import.meta.url)), 'results');

/** The normalized length: orbits by the number of players. */
const NORMALIZED: Record<number, number> = { 2: 10, 3: 7, 4: 5, 5: 4 };

const VARIANTS: Record<string, { label: string; variant: Partial<Variant> }> = {
  v05: { label: 'v0.5: 5 orbits', variant: { orbits: 5 } },
  normalized: { label: 'normalized length', variant: {} }, // NORMALIZED, as in the variants below
  fewer: { label: '+ 4 outposts per player instead of 6', variant: { setupLevels: [0, 0, 1, 2] } },
  faster: { label: '+ faster raises', variant: { raiseSectors: 3, raiseBy: 'marker' } },
  both: { label: '+ both', variant: { setupLevels: [0, 0, 1, 2], raiseSectors: 3, raiseBy: 'marker' } },
};

const SMART = SMART_NAVIGATOR;
const AGENTS: Record<string, { label: string; seats: (players: number) => Agent[] }> = {
  plain: { label: 'Navigator', seats: (n) => Array.from({ length: n }, () => navigator()) },
  smart: { label: 'smart Navigator', seats: (n) => Array.from({ length: n }, () => navigator(SMART)) },
};

interface Row {
  variant: string;
  players: number;
  rounds: number;
  credits: { mean: number; p10: number; p90: number };
  creditsPerGame: number;
  services: number;
  meanFare: number;
  maxFare: number;
  earthReturns: number;
  playersWithDelivery: number;
  /** Outposts at the end that have waited 24 rounds or more, %. */
  waited24: number;
  /** Setup outposts never serviced, %. */
  setupLeft: number;
  /** The oldest outpost at the end, rounds (mean over games). */
  oldest: number;
}

const mean = (xs: number[]) => xs.reduce((a, b) => a + b, 0) / Math.max(1, xs.length);
const r1 = (x: number) => Math.round(x * 10) / 10;
const pct = (xs: number[], p: number) => [...xs].sort((a, b) => a - b)[Math.floor(p * xs.length)] ?? 0;

/** Plays the games of one setting with the given agents at the seats. */
function setting(variant: Partial<Variant>, players: number, games: number, seats: (n: number) => Agent[]) {
  const credits: number[] = [];
  const totals: number[] = [];
  const services: number[] = [];
  const returns: number[] = [];
  const delivered: boolean[] = [];
  const fares: number[] = [];
  const ages: number[] = [];
  const oldest: number[] = [];
  let setupLeft = 0;
  let rounds = 0;
  for (let i = 0; i < games; i++) {
    const state = createGame({ players, seed: i, variant });
    const drawn = new Map(state.outposts.map((o) => [hexKey(o.hex), 0]));
    const o = runGame(state, seats(players), {
      onEvent: (e) => {
        if (e.type === 'service') fares.push(e.fare);
        if (e.type === 'outpost') drawn.set(hexKey(e.hex), state.round);
      },
    });
    rounds = o.rounds;
    credits.push(...o.credits);
    totals.push(o.credits.reduce((a, b) => a + b, 0));
    for (const st of o.stats) {
      services.push(st.services);
      returns.push(st.earthReturns);
      delivered.push(st.deliveries > 0);
    }
    const a = state.outposts.map((x) => state.rounds - drawn.get(hexKey(x.hex))!);
    ages.push(...a);
    oldest.push(Math.max(...a));
    setupLeft += state.outposts.filter((x) => drawn.get(hexKey(x.hex)) === 0).length;
  }
  return {
    rounds,
    credits: { mean: r1(mean(credits)), p10: pct(credits, 0.1), p90: pct(credits, 0.9) },
    creditsPerGame: Math.round(mean(totals)),
    services: r1(mean(services)),
    meanFare: r1(mean(fares)),
    maxFare: Math.max(0, ...fares),
    earthReturns: r1(mean(returns)),
    playersWithDelivery: r1((100 * delivered.filter(Boolean).length) / delivered.length),
    waited24: r1((100 * ages.filter((x) => x >= 24).length) / ages.length),
    setupLeft: r1((100 * setupLeft) / (games * players * (variant.setupLevels?.length ?? 6))),
    oldest: r1(mean(oldest)),
  };
}

/** One setting: a row of measures, or for the duel the mean credits of both kinds. */
function run(agent: string, variantName: string, players: number, games: number): Record<string, unknown> {
  const variant = { ...RULES_07, orbits: NORMALIZED[players], ...VARIANTS[variantName].variant };
  if (agent !== 'duel') return { variant: variantName, players, ...setting(variant, players, games, AGENTS[agent].seats) };
  // Seats 0 and 1 smart, the rest plain, every seating rotated, so both kinds
  // sit everywhere; 2 players: 1 against 1.
  const smartCount = players === 2 ? 1 : 2;
  const result: Record<string, number[]> = { smart: [], plain: [] };
  for (let shift = 0; shift < players; shift++) {
    const isSmart = (seat: number) => (seat + shift) % players < smartCount;
    for (let i = 0; i < games; i++) {
      const o = runGame(createGame({ players, seed: i, variant }), Array.from({ length: players }, (_, s) => navigator(isSmart(s) ? SMART : {})));
      o.credits.forEach((c, s) => result[isSmart(s) ? 'smart' : 'plain'].push(c));
    }
  }
  return { variant: variantName, players, smart: r1(mean(result.smart)), plain: r1(mean(result.plain)) };
}

const args = process.argv.slice(2);
mkdirSync(out, { recursive: true });

if (args[0] === 'one') {
  // A child process: one setting, the row as JSON on stdout.
  const [, agent, variantName, players, games] = args;
  process.stdout.write(JSON.stringify(run(agent, variantName, Number(players), Number(games))));
} else if (args[0] !== 'tables') {
  // Every setting in its own process, as many at once as there are cores (or --jobs N).
  const games = Number(args[0] ?? 30);
  const agent = args[1] ?? 'plain';
  const jobsAt = args.indexOf('--jobs');
  const jobs = jobsAt >= 0 ? Number(args[jobsAt + 1]) : availableParallelism();
  const tasks = Object.keys(VARIANTS)
    .filter((v) => agent !== 'duel' || v !== 'v05')
    .flatMap((v) => [2, 3, 4, 5].map((players) => ({ v, players })));
  const rows: Record<string, unknown>[] = new Array(tasks.length);
  let next = 0;
  const worker = async () => {
    while (next < tasks.length) {
      const i = next++;
      const { v, players } = tasks[i];
      const child = spawn(process.execPath, [...process.execArgv, fileURLToPath(import.meta.url), 'one', agent, v, String(players), String(games)], { stdio: ['ignore', 'pipe', 'inherit'] });
      let text = '';
      child.stdout.on('data', (d) => (text += d));
      const code = await new Promise<number>((done) => child.on('close', done));
      if (code !== 0) throw new Error(`${agent}, ${v}, ${players} players failed`);
      rows[i] = JSON.parse(text);
      console.log(`${agent}, ${v}, ${players} players done`);
    }
  };
  await Promise.all(Array.from({ length: Math.max(1, jobs) }, worker));
  writeFileSync(join(out, `economics-${agent}.json`), JSON.stringify({ games, rows }, null, 2) + '\n');
} else {
  const part = (name: string) => {
    const p = join(out, `economics-${name}.json`);
    return existsSync(p) ? (JSON.parse(readFileSync(p, 'utf8')) as { games: number; rows: Record<string, unknown>[] }) : undefined;
  };
  const head = '| Variant | 2 | 3 | 4 | 5 |\n|---|---|---|---|---|';
  const sections: string[] = [
    '# The economics tweak\n\nNormalized length: 10, 7, 5, 4 Earth orbits (60, 42, 30, 24 rounds) for 2, 3, 4, 5 players. The rows below it add changes outside the rules: 4 outposts per player instead of 6 (2 × 10, 1 × 13, 1 × 16); faster raises (3 neighbouring sectors per round under an independent marker, every sector once per 4 rounds); both. v0.5 (5 orbits for everyone) for reference. Columns: number of players.',
  ];
  for (const name of ['plain', 'smart']) {
    const p = part(name);
    if (!p) continue;
    const label = AGENTS[name].label;
    const table = (title: string, cell: (r: Row) => string) =>
      `### ${title}\n\n${head}\n` +
      Object.entries(VARIANTS)
        .map(([v, { label: vl }]) => `| ${vl} | ${[2, 3, 4, 5].map((n) => cell(p.rows.find((r) => r.variant === v && r.players === n) as unknown as Row)).join(' | ')} |`)
        .join('\n');
    sections.push(
      `## ${label} at every seat (${p.games} games per setting)`,
      table('Credits per player', (r) => `${r.credits.mean} (${r.credits.p10}–${r.credits.p90})`),
      table('Credits per game, all players', (r) => String(r.creditsPerGame)),
      table('Services per player', (r) => String(r.services)),
      table('Mean fare / highest fare paid', (r) => `${r.meanFare} / ${r.maxFare}`),
      table('Returns to the Earth per player', (r) => String(r.earthReturns)),
      table('Players with an emergency delivery, %', (r) => String(r.playersWithDelivery)),
      table('Outposts at the end waiting 24+ rounds, %', (r) => String(r.waited24)),
      table('Setup outposts never serviced, %', (r) => String(r.setupLeft)),
      table('The oldest outpost at the end, rounds', (r) => String(r.oldest)),
    );
  }
  const duel = part('duel');
  if (duel) {
    sections.push(
      `## Duel: smart Navigator against the Navigator (${duel.games} games per setting and seating)\n\nTwo smart Navigators, the rest plain (with 2 players: one each), every seating rotated. Mean credits per player: smart / plain.`,
      `${head}\n` +
        Object.entries(VARIANTS)
          .filter(([v]) => v !== 'v05')
          .map(([v, { label }]) => `| ${label} | ${[2, 3, 4, 5].map((n) => {
            const r = duel.rows.find((x) => x.variant === v && x.players === n) as { smart: number; plain: number };
            return `${r.smart} / ${r.plain}`;
          }).join(' | ')} |`)
          .join('\n'),
    );
  }
  writeFileSync(join(out, 'economics.md'), sections.join('\n\n') + '\n');
}
