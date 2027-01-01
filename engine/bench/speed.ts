// How often do players fly faster than 2 without a speed limit? Up to version
// 0.6 the rules had a limit of 2; this comparison led to dropping it. The smart and aware Navigator at every seat,
// once with that limit and once without, on the same seeds. Without the limit a
// shuttle must still be able to stop in time: on the board, off the closed
// ring 1, with the fuel it has.
//
//   npm run speed            # 40 games per setting, about 12 minutes
//   npm run speed -- 20      # fewer games
//   npm run speed -- flights # only the single flights, whatever the players do
//
// The Navigator plays in several styles, as the answer depends on how a captain
// values fuel: always the fastest flight, or fuel at a price, and with a
// smaller or larger reserve for the way home. Writes results/speed.md and .json.

import { spawn } from 'node:child_process';
import { mkdirSync, writeFileSync } from 'node:fs';
import { availableParallelism } from 'node:os';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

import { AWARE_NAVIGATOR, SMART_NAVIGATOR, navigator, type NavigatorOptions } from '../src/agents/navigator.ts';
import { runGame } from '../src/engine.ts';
import { NO_SPEED_LIMIT, orbit, setSpeedLimit, turns } from '../src/flight.ts';
import { ZERO, add, alongRing, clock, crossed, earthHex, hexKey, length, ring, ringHexes, type Hex } from '../src/hex.ts';
import { createGame } from '../src/state.ts';
import { RULES_07 } from './rules07.ts';

const out = join(dirname(fileURLToPath(import.meta.url)), 'results');
/** The limit of the rules up to version 0.6. */
const MAX_SPEED = 2;
const FREE = NO_SPEED_LIMIT;
const CHUNK = 2;

const STYLES: Record<string, { label: string; options: NavigatorOptions }> = {
  fast4: { label: 'fastest, reserve 4', options: { reserve: 4 } },
  fast6: { label: 'fastest, reserve 6', options: { reserve: 6 } },
  fast8: { label: 'fastest, reserve 8', options: { reserve: 8 } },
  half4: { label: 'fuel at 0.5, reserve 4', options: { reserve: 4, fuelPrice: 0.5 } },
  half6: { label: 'fuel at 0.5, reserve 6', options: { reserve: 6, fuelPrice: 0.5 } },
  one4: { label: 'fuel at 1, reserve 4', options: { reserve: 4, fuelPrice: 1 } },
};
const SETTINGS = [
  ...Object.keys(STYLES).map((style) => ({ style, players: 4 })),
  ...[2, 3, 5].map((players) => ({ style: 'fast4', players })),
];

type Where = 'from the Earth' | 'to the Earth' | 'between outposts' | 'no docking';
/** Where a move goes: in the belt only, or touching the moving rings 2 and 3, along their motion, against it or neither. */
const ZONES = ['belt', 'along', 'against', 'radial'] as const;
type Zone = (typeof ZONES)[number];
function zone(begin: Hex, v: Hex): Zone {
  if ([begin, ...crossed(begin, v)].every((h) => ring(h) >= 4)) return 'belt';
  // The rings move counterclockwise: the hour decreases.
  const d = (((clock(add(begin, v)) - clock(begin)) % 12) + 12) % 12;
  return d === 0 || d === 6 ? 'radial' : d < 6 ? 'against' : 'along';
}

interface Game {
  credits: number[];
  returns: number;
  deliveries: number;
  /** Moves by speed, 0 for a stopover. */
  speeds: number[];
  /** Moves faster than the limit, per captain. */
  fast: number[];
  where: Partial<Record<Where, number>>;
  /** All moves and the fast ones by zone. */
  zones: Record<Zone, [number, number]>;
}

function game(style: string, players: number, limit: number, seed: number): Game {
  setSpeedLimit(limit);
  const speeds: number[] = Array(FREE + 1).fill(0);
  const fast: number[] = Array(players).fill(0);
  const where: Game['where'] = {};
  const zones: Game['zones'] = { belt: [0, 0], along: [0, 0], against: [0, 0], radial: [0, 0] };
  // Fast moves since the last docking, counted when the shuttle docks again.
  const open: number[] = Array(players).fill(0);
  const last: ('earth' | 'outpost')[] = Array(players).fill('earth');
  const count = (w: Where, n: number) => { if (n) where[w] = (where[w] ?? 0) + n; };
  const outcome = runGame(createGame({ players, seed, variant: RULES_07 }), navigator({ ...SMART_NAVIGATOR, ...AWARE_NAVIGATOR, ...STYLES[style].options }), {
    onEvent: (e) => {
      if (e.type === 'flight') {
        const v = { q: e.to.q - e.begin.q, r: e.to.r - e.begin.r };
        const speed = length(v);
        speeds[speed]++;
        if (speed > 0) {
          const z = zones[zone(e.begin, v)];
          z[0]++;
          if (speed > MAX_SPEED) z[1]++;
        }
        if (speed > MAX_SPEED) { fast[e.player]++; open[e.player]++; }
      } else if (e.type === 'earth-dock' || e.type === 'service') {
        const at = e.type === 'service' ? 'outpost' : 'earth';
        count(at === 'earth' ? 'to the Earth' : last[e.player] === 'earth' ? 'from the Earth' : 'between outposts', open[e.player]);
        open[e.player] = 0;
        last[e.player] = at;
      }
    },
  });
  open.forEach((n) => count('no docking', n));
  const sum = (f: 'earthReturns' | 'deliveries') => outcome.stats.reduce((a, s) => a + s[f], 0) / players;
  return { credits: outcome.credits, returns: sum('earthReturns'), deliveries: sum('deliveries'), speeds, fast, where, zones };
}

/** From a standstill: the fewest rounds, and then the least fuel, to dock on every belt hex and on the Earth, with a full tank. */
function routes(from: Hex, earth: Hex, limit: number): Map<number | 'earth', [number, number]> {
  setSpeedLimit(limit);
  const best: ReturnType<typeof routes> = new Map();
  let layer: [Hex, Hex, number][] = [[from, ZERO, 0]];
  for (let k = 1; k <= 14; k++) {
    const next = new Map<number, [Hex, Hex, number]>();
    const station = hexKey(alongRing(earth, 2 * (k - 1)));
    for (const [at, v, used] of layer) {
      for (const t of turns(k === 1 ? at : orbit(at), v, 18 - used)) {
        const fuel = used + t.cost;
        if (length(t.v2) === 0) {
          const key = t.toKey === station ? 'earth' : t.toKey;
          const b = best.get(key);
          if (!b || (b[0] === k && fuel < b[1])) best.set(key, [k, fuel]);
        }
        const seen = next.get(t.endKey);
        if (!seen || fuel < seen[2]) next.set(t.endKey, [t.to, t.v2, fuel]);
      }
    }
    layer = [...next.values()];
  }
  return best;
}

/** What the limit costs on single flights, whatever the players do: groups of routes, [group, rounds and fuel with the limit, without it]. */
function geometry() {
  const belt = [4, 5, 6].flatMap((k) => [...ringHexes(k)]);
  const groups = new Map<string, [[number, number], [number, number]][]>();
  const put = (g: string, a: [number, number], b: [number, number]) => groups.set(g, [...(groups.get(g) ?? []), [a, b]]);
  const ahead = (from: Hex, to: Hex) => (((clock(from) - clock(to)) % 12) + 12) % 12;
  const side = (h: number) => (h < 0.75 || h > 11.25 ? 'same direction' : Math.abs(h - 6) < 0.75 ? 'opposite side' : h < 6 ? 'along the orbits' : 'against the orbits');
  const one = earthHex(1);
  for (const from of belt) {
    const [a, b] = [MAX_SPEED, FREE].map((l) => routes(from, one, l));
    for (const to of belt) {
      const d = length({ q: from.q - to.q, r: from.r - to.r });
      if (d) put(`Belt to belt, ${d <= 4 ? '1–4' : d <= 8 ? '5–8' : '9–12'} hexes apart`, a.get(hexKey(to))!, b.get(hexKey(to))!);
    }
    put(`To the Earth, ${side(ahead(from, one))}`, a.get('earth')!, b.get('earth')!);
  }
  const [a, b] = [MAX_SPEED, FREE].map((l) => routes(one, one, l));
  for (const to of belt) put(`From the Earth, ${side(ahead(one, to))}`, a.get(hexKey(to))!, b.get(hexKey(to))!);
  return [...groups].sort(([x], [y]) => x.localeCompare(y)).map(([group, all]) => {
    const avg = (f: (x: (typeof all)[number]) => number) => Math.round((10 * all.reduce((n, x) => n + f(x), 0)) / all.length) / 10;
    return { group, routes: all.length, faster: Math.round((100 * all.filter(([x, y]) => y[0] < x[0]).length) / all.length), rounds: [avg((x) => x[0][0]), avg((x) => x[1][0])], fuel: [avg((x) => x[0][1]), avg((x) => x[1][1])] };
  });
}

const args = process.argv.slice(2);
if (args[0] === 'flights') console.table(geometry().map((x) => ({ ...x, rounds: x.rounds.join(' → '), fuel: x.fuel.join(' → ') })));
else if (args[0] === 'part') {
  const [, style, players, limit, from, to] = args;
  const games: Game[] = [];
  for (let i = Number(from); i < Number(to); i++) games.push(game(style, Number(players), Number(limit), i));
  process.stdout.write(JSON.stringify(games));
} else {
  const n = Number(args.find((x) => /^\d+$/.test(x)) ?? 40);
  const tasks = SETTINGS.flatMap((s) => [MAX_SPEED, FREE].flatMap((limit) => Array.from({ length: Math.ceil(n / CHUNK) }, (_, c) => ({ ...s, limit, from: c * CHUNK, to: Math.min(n, (c + 1) * CHUNK) }))));
  const parts: Game[][] = new Array(tasks.length);
  let next = 0;
  const worker = async () => {
    while (next < tasks.length) {
      const i = next++;
      const t = tasks[i];
      const child = spawn(process.execPath, [...process.execArgv, fileURLToPath(import.meta.url), 'part', t.style, String(t.players), String(t.limit), String(t.from), String(t.to)], { stdio: ['ignore', 'pipe', 'inherit'] });
      let text = '';
      child.stdout.on('data', (d) => (text += d));
      if ((await new Promise<number>((done) => child.on('close', done))) !== 0) throw new Error(`${t.style}, ${t.players} players failed`);
      parts[i] = JSON.parse(text);
    }
  };
  await Promise.all(Array.from({ length: Math.max(1, availableParallelism() - 2) }, worker));

  const mean = (xs: number[]) => xs.reduce((a, b) => a + b, 0) / xs.length;
  const total = (xs: number[]) => xs.reduce((a, b) => a + b, 0);
  const r1 = (x: number) => Math.round(x * 10) / 10;
  const rows = SETTINGS.map(({ style, players }) => {
    const of = (limit: number) => parts.filter((_, i) => tasks[i].style === style && tasks[i].players === players && tasks[i].limit === limit).flat();
    const [held, free] = [of(MAX_SPEED), of(FREE)];
    const gain = free.map((g, i) => mean(g.credits) - mean(held[i].credits));
    const m = mean(gain);
    const speeds = free[0].speeds.map((_, s) => total(free.map((g) => g.speeds[s])));
    const moves = total(speeds.slice(1));
    const captains = free.flatMap((g) => g.fast);
    const places = ['from the Earth', 'between outposts', 'to the Earth', 'no docking'] as const;
    const fast = total(captains);
    return {
      style, players,
      creditsHeld: r1(mean(held.flatMap((g) => g.credits))),
      creditsFree: r1(mean(free.flatMap((g) => g.credits))),
      gain: r1(m),
      gainSE: r1(Math.sqrt(total(gain.map((x) => (x - m) ** 2)) / (gain.length - 1) / gain.length)),
      returns: [r1(mean(held.map((g) => g.returns))), r1(mean(free.map((g) => g.returns)))],
      deliveries: [Math.round(100 * mean(held.map((g) => g.deliveries))) / 100, Math.round(100 * mean(free.map((g) => g.deliveries))) / 100],
      /** Share of moves by speed 1, 2, 3, 4, 5, in %. */
      bySpeed: speeds.slice(1, 6).map((x) => r1((100 * x) / moves)),
      fastPerCaptain: Math.round((100 * fast) / captains.length) / 100,
      captainsWithFast: Math.round((100 * captains.filter((x) => x > 0).length) / captains.length),
      gamesWithFast: Math.round((100 * free.filter((g) => total(g.fast) > 0).length) / free.length),
      /** Share of all moves, and the share of fast ones among them, by zone, in %. */
      zones: Object.fromEntries(
        ZONES.map((z) => {
          const [all, quick] = [0, 1].map((k) => total(free.map((g) => g.zones[z][k])));
          return [z, { moves: r1((100 * all) / moves), fast: r1((100 * quick) / (all || 1)), ofFast: fast ? Math.round((100 * quick) / fast) : 0 }];
        }),
      ),
      where: Object.fromEntries(places.map((w) => [w, fast ? Math.round((100 * total(free.map((g) => g.where[w] ?? 0))) / fast) : 0])),
    };
  });
  const flights = geometry();
  mkdirSync(out, { recursive: true });
  writeFileSync(join(out, 'speed.json'), JSON.stringify({ games: n, rows, flights }, null, 2) + '\n');
  const name = (r: (typeof rows)[number]) => `| ${r.players} | ${STYLES[r.style].label} `;
  writeFileSync(join(out, 'speed.md'), [
    `# Flying without the speed limit\n\nThe smart and aware Navigator at every seat, 36 rounds, ${n} games per setting, the same seeds with the limit of 2 and without it. Per captain unless stated otherwise. Styles: the fastest flight to an outpost, or fuel weighed at a price in credits; the reserve is the fuel kept for the way home.`,
    `## How often\n\nMoves faster than 2 in the games without the limit; stopovers are not moves.\n\n| Players | Style | Speed 1 / 2 / 3 / 4 / 5, % of moves | Fast moves per game | Captains with any, % | Games with any, % |\n|---|---|---|---|---|---|\n` + rows.map((r) => `${name(r)}| ${r.bySpeed.join(' / ')} | ${r.fastPerCaptain} | ${r.captainsWithFast} | ${r.gamesWithFast} |`).join('\n'),
    `## Where\n\nShare of the fast moves by the leg they belong to, in %.\n\n| Players | Style | From the Earth | Between outposts | To the Earth | No docking after |\n|---|---|---|---|---|---|\n` + rows.map((r) => `${name(r)}| ${Object.values(r.where).join(' | ')} |`).join('\n'),
    `## With the motion of the rings and against it\n\nMoves without the limit, by where they go: in the belt only, or touching rings 2 and 3 along their motion, against it, or straight in or out. Each cell: share of all moves, % / fast ones among them, % / share of the fast moves, %.\n\n| Players | Style | Belt only | Along | Against | In or out |\n|---|---|---|---|---|---|\n` + rows.map((r) => `${name(r)}| ${ZONES.map((z) => `${r.zones[z].moves} / ${r.zones[z].fast} / ${r.zones[z].ofFast}`).join(' | ')} |`).join('\n'),
    `## Single flights\n\nWhatever the players do: the fastest flights from a standstill to docking with a full tank, with the limit → without it. The direction of a flight from or to the Earth is that of the target at the start, on the clock face.\n\n| Flights | Routes | Faster without the limit, % | Mean rounds | Mean fuel |\n|---|---|---|---|---|\n` + flights.map((x) => `| ${x.group} | ${x.routes} | ${x.faster} | ${x.rounds.join(' → ')} | ${x.fuel.join(' → ')} |`).join('\n'),
    `## What it changes\n\nWith the limit → without it; the gain with its standard error, over pairs of games on the same seed.\n\n| Players | Style | Credits | Gain | Returns to the Earth | Emergency deliveries |\n|---|---|---|---|---|---|\n` + rows.map((r) => `${name(r)}| ${r.creditsHeld} → ${r.creditsFree} | ${r.gain} ± ${r.gainSE} | ${r.returns.join(' → ')} | ${r.deliveries.join(' → ')} |`).join('\n'),
  ].join('\n\n') + '\n');
}
