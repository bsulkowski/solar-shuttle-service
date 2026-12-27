// How long do outposts wait in a longer game? The Navigator at every seat, 6
// outposts per player, games of 12 Earth orbits (72 rounds), with the age of
// every standing outpost recorded after 30, 40, 50 and 60 rounds. The games go
// on after the last snapshot, so the Navigator's play in the last rounds (no
// fuel kept, no outpost in reach before the end) does not touch the result.
//
//   npm run waiting            # 40 games per setting, about 5 minutes
//   npm run waiting -- 20      # fewer games
//   npm run waiting -- charts  # results/waiting.md and .svg from the JSON
//
// Raises by the rules, and for comparison outside the rules none and faster
// ones (3 sectors per round under an independent marker). Game i of every
// setting uses seed i. Each setting runs in its own processes, --jobs N at once
// (by default 2 fewer than there are cores). Writes results/waiting.json too.

import { spawn } from 'node:child_process';
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { availableParallelism } from 'node:os';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

import { navigator } from '../src/agents/navigator.ts';
import { runGame } from '../src/engine.ts';
import { hexKey } from '../src/hex.ts';
import { createGame, type Variant } from '../src/state.ts';

const out = join(dirname(fileURLToPath(import.meta.url)), 'results');
const ORBITS = 12;
const SNAPSHOTS = [30, 40, 50, 60];
const PLAYERS = [2, 3, 4, 5];
const BIN = 3;
const CHUNK = 5;

const VARIANTS: Record<string, { label: string; variant: Partial<Variant> }> = {
  rules: { label: 'rules', variant: {} },
  none: { label: 'no raises', variant: { raises: false } },
  faster: { label: 'faster raises', variant: { raiseSectors: 3, raiseBy: 'marker' } },
};

/** For each game: the ages of the standing outposts at each snapshot. */
type Ages = number[][][];

function play(variant: Partial<Variant>, players: number, from: number, to: number): Ages {
  const games: Ages = [];
  for (let i = from; i < to; i++) {
    const state = createGame({ players, seed: i, variant: { ...variant, orbits: ORBITS } });
    const drawn = new Map(state.outposts.map((o) => [hexKey(o.hex), 0]));
    const ages: number[][] = [];
    // The next neutral turn shows the outposts as the round left them: it draws none.
    const snapshot = (round: number) => {
      if (SNAPSHOTS.includes(round)) ages.push(state.outposts.map((o) => round - drawn.get(hexKey(o.hex))!));
    };
    runGame(state, navigator(), {
      onEvent: (e) => {
        if (e.type === 'neutral-turn') snapshot(e.round - 1);
        if (e.type === 'outpost') drawn.set(hexKey(e.hex), state.round);
      },
    });
    games.push(ages);
  }
  return games;
}

interface Row {
  variant: string;
  players: number;
  round: number;
  /** Share of the outposts by rounds waited, bins of 3 rounds: 0–2, 3–5, …, in %. */
  bins: number[];
  mean: number;
  median: number;
  p90: number;
  /** The longest wait in any game. */
  max: number;
  /** The longest wait in a game, mean over games. */
  oldest: number;
  /** Share that has waited at least 18, 24, 30, 36 rounds, in %. */
  waited: Record<number, number>;
}

const mean = (xs: number[]) => xs.reduce((a, b) => a + b, 0) / xs.length;
const r1 = (x: number) => Math.round(x * 10) / 10;

function summarize(variant: string, players: number, games: Ages): Row[] {
  return SNAPSHOTS.map((round, k) => {
    const ages = games.flatMap((g) => g[k]).sort((a, b) => a - b);
    const share = (n: number) => r1((100 * n) / ages.length);
    return {
      variant,
      players,
      round,
      bins: Array.from({ length: Math.floor(round / BIN) + 1 }, (_, b) => share(ages.filter((a) => Math.floor(a / BIN) === b).length)),
      mean: r1(mean(ages)),
      median: ages[Math.floor(ages.length / 2)],
      p90: ages[Math.floor(0.9 * ages.length)],
      max: ages[ages.length - 1],
      oldest: r1(mean(games.map((g) => Math.max(...g[k])))),
      waited: Object.fromEntries([18, 24, 30, 36].map((n) => [n, share(ages.filter((a) => a >= n).length)])),
    };
  });
}

function charts({ games, rows }: { games: number; rows: Row[] }) {
  const find = (v: string, p: number, r: number) => rows.find((x) => x.variant === v && x.players === p && x.round === r)!;
  const head = `| Players | Raises | ${SNAPSHOTS.join(' | ')} |\n|---|---|${SNAPSHOTS.map(() => '---').join('|')}|`;
  const table = (title: string, note: string, cell: (r: Row) => string) =>
    `## ${title}\n\n${note}\n\n${head}\n` +
    PLAYERS.flatMap((p) => Object.entries(VARIANTS).map(([v, { label }]) => `| ${p} | ${label} | ${SNAPSHOTS.map((r) => cell(find(v, p, r))).join(' | ')} |`)).join('\n');
  const bins = Math.max(...rows.map((r) => r.bins.length));
  const histogram = (p: number) =>
    `### ${p} players\n\n| Rounds waited | ${SNAPSHOTS.map((r) => `after ${r}`).join(' | ')} |\n|---|${SNAPSHOTS.map(() => '---').join('|')}|\n` +
    Array.from({ length: bins }, (_, b) => b)
      .filter((b) => SNAPSHOTS.some((r) => find('rules', p, r).bins[b] > 0))
      .map((b) => `| ${b * BIN}–${b * BIN + BIN - 1} | ${SNAPSHOTS.map((r) => find('rules', p, r).bins[b] ?? '').join(' | ')} |`)
      .join('\n');
  writeFileSync(
    join(out, 'waiting.md'),
    [
      `# How long outposts wait in a longer game\n\nThe Navigator at every seat, 6 outposts per player, ${games} games of ${ORBITS * 6} rounds per setting; the standing outposts after 30, 40, 50 and 60 rounds. An outpost cannot have waited longer than the game has lasted. Histogram: [waiting.svg](waiting.svg).`,
      table('Waiting 24 rounds or more', 'Share of the standing outposts, in %.', (r) => String(r.waited[24])),
      table('Waiting 30 rounds or more', 'Share of the standing outposts, in %.', (r) => String(r.waited[30])),
      table('Waiting 36 rounds or more', 'Share of the standing outposts, in %.', (r) => String(r.waited[36])),
      table('Mean / median / 90th percentile', 'Rounds waited.', (r) => `${r.mean} / ${r.median} / ${r.p90}`),
      table('The longest wait', 'In a game (mean over games) / in any game, rounds.', (r) => `${r.oldest} / ${r.max}`),
      '## Histogram, raises by the rules\n\nShare of the standing outposts by rounds waited, in %.',
      ...PLAYERS.map(histogram),
    ].join('\n\n') + '\n',
  );

  // Small multiples: a row per number of players, a column per snapshot.
  const [W, H, GX, GY, L, T] = [215, 120, 22, 44, 104, 92];
  const width = L + SNAPSHOTS.length * (W + GX);
  const height = T + PLAYERS.length * (H + GY) + 18;
  const top = 10 * Math.ceil(Math.max(...rows.filter((r) => r.variant === 'rules').flatMap((r) => r.bins)) / 10);
  const step = W / bins;
  const s: string[] = [];
  const text = (x: number, y: number, t: string, extra = '') => s.push(`<text x="${x.toFixed(1)}" y="${y.toFixed(1)}" ${extra}>${t}</text>`);
  text(16, 26, 'How long the standing outposts have waited', 'font-size="17" font-weight="600" fill="#0b0b0b"');
  text(16, 46, `% of outposts by rounds waited, bins of ${BIN} rounds. Navigator at every seat, raises by the rules, ${games} games.`);
  text(16, 62, 'Dashed line: the longest wait possible, an outpost standing since setup.');
  SNAPSHOTS.forEach((r, c) => text(L + c * (W + GX), T - 8, `after ${r} rounds`, 'font-weight="600" fill="#0b0b0b"'));
  PLAYERS.forEach((p, row) => {
    const y0 = T + row * (H + GY) + H;
    text(16, y0 - H / 2, `${p} players`, 'font-weight="600" fill="#0b0b0b"');
    SNAPSHOTS.forEach((r, c) => {
      const x0 = L + c * (W + GX);
      const data = find('rules', p, r);
      for (let g = 10; g <= top; g += 10) {
        const y = y0 - (g / top) * H;
        s.push(`<line x1="${x0}" x2="${x0 + W}" y1="${y}" y2="${y}" stroke="#e1e0d9"/>`);
        if (c === 0) text(x0 - 5, y + 4, String(g), 'text-anchor="end"');
      }
      data.bins.forEach((v, b) => {
        if (v > 0) s.push(`<rect x="${(x0 + b * step + 1).toFixed(1)}" y="${(y0 - (v / top) * H).toFixed(1)}" width="${(step - 2).toFixed(1)}" height="${((v / top) * H).toFixed(1)}" fill="#2a78d6"><title>${b * BIN}–${b * BIN + BIN - 1} rounds: ${v}%</title></rect>`);
      });
      const cap = x0 + ((r + 1) / BIN) * step;
      s.push(`<line x1="${cap.toFixed(1)}" x2="${cap.toFixed(1)}" y1="${y0 - H}" y2="${y0}" stroke="#898781" stroke-dasharray="3 3"/>`);
      s.push(`<line x1="${x0}" x2="${x0 + W}" y1="${y0}" y2="${y0}" stroke="#898781"/>`);
      for (let t = 0; t <= 60; t += 12) text(x0 + (t / BIN) * step, y0 + 15, String(t), 'text-anchor="middle"');
    });
  });
  writeFileSync(
    join(out, 'waiting.svg'),
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${width} ${height}" width="${width}" height="${height}" font-family="system-ui, sans-serif" font-size="12" fill="#52514e">\n<rect width="100%" height="100%" fill="#fcfcfb"/>\n${s.join('\n')}\n</svg>\n`,
  );
}

const args = process.argv.slice(2);
if (args[0] === 'part') {
  // A child process: some games of one setting, the ages as JSON on stdout.
  const [, v, players, from, to] = args;
  process.stdout.write(JSON.stringify(play(VARIANTS[v].variant, Number(players), Number(from), Number(to))));
} else {
  mkdirSync(out, { recursive: true });
  const file = join(out, 'waiting.json');
  if (args[0] !== 'charts') {
    const games = Number(args[0] ?? 40);
    const jobsAt = args.indexOf('--jobs');
    const jobs = jobsAt >= 0 ? Number(args[jobsAt + 1]) : Math.max(1, availableParallelism() - 2);
    const tasks = [...PLAYERS].reverse().flatMap((players) =>
      Object.keys(VARIANTS).flatMap((v) => Array.from({ length: Math.ceil(games / CHUNK) }, (_, c) => ({ v, players, from: c * CHUNK, to: Math.min(games, (c + 1) * CHUNK) }))),
    );
    const parts: Ages[] = new Array(tasks.length);
    let next = 0;
    const worker = async () => {
      while (next < tasks.length) {
        const i = next++;
        const { v, players, from, to } = tasks[i];
        const child = spawn(process.execPath, [...process.execArgv, fileURLToPath(import.meta.url), 'part', v, String(players), String(from), String(to)], { stdio: ['ignore', 'pipe', 'inherit'] });
        let text = '';
        child.stdout.on('data', (d) => (text += d));
        const code = await new Promise<number>((done) => child.on('close', done));
        if (code !== 0) throw new Error(`${v}, ${players} players failed`);
        parts[i] = JSON.parse(text);
      }
    };
    await Promise.all(Array.from({ length: jobs }, worker));
    const rows = Object.keys(VARIANTS).flatMap((v) => PLAYERS.flatMap((p) => summarize(v, p, parts.filter((_, i) => tasks[i].v === v && tasks[i].players === p).flat())));
    writeFileSync(file, JSON.stringify({ games, rows }, null, 2) + '\n');
  }
  charts(JSON.parse(readFileSync(file, 'utf8')));
}
