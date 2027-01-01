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
//
// With --agents (npm run waiting -- 40 --agents), the raises by the rules and
// four kinds of the Navigator instead, after 36, 48 and 60 rounds (the lengths
// of the game in the rules); results/waiting-agents.*.
//
// With --lengths, the smart and aware Navigator, taken as the model player, in
// games that end after 36, 48 and 60 rounds, the last rounds included, with the
// raises by the rules and with none; results/waiting-lengths.*.

import { spawn } from 'node:child_process';
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { availableParallelism } from 'node:os';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

import { AWARE_NAVIGATOR, SMART_NAVIGATOR, navigator, type NavigatorOptions } from '../src/agents/navigator.ts';
import { runGame } from '../src/engine.ts';
import { setSpeedLimit } from '../src/flight.ts';
import { hexKey } from '../src/hex.ts';
import { createGame, type Variant } from '../src/state.ts';
import { RULES_07 } from './rules07.ts';

setSpeedLimit(2); // the rules of the time, up to version 0.6

const out = join(dirname(fileURLToPath(import.meta.url)), 'results');
const ORBITS = 12;
const PLAYERS = [2, 3, 4, 5];
const BIN = 3;
const CHUNK = 5;

interface Setting {
  label: string;
  variant?: Partial<Variant>;
  options?: NavigatorOptions;
}

interface Study {
  file: string;
  title: string;
  /** What the settings differ in: the heading of their column. */
  by: string;
  snapshots: number[];
  /** Whether each snapshot is the end of a game of that length, not a moment of a longer one. */
  ends?: boolean;
  settings: Record<string, Setting>;
}

const RAISES: Study = {
  file: 'waiting',
  title: 'How long outposts wait in a longer game',
  by: 'Raises',
  snapshots: [30, 40, 50, 60],
  settings: {
    rules: { label: 'rules' },
    none: { label: 'no raises', variant: { raises: false } },
    faster: { label: 'faster raises', variant: { raiseSectors: 3, raiseBy: 'marker' } },
  },
};

const AGENTS: Study = {
  file: 'waiting-agents',
  title: 'How long outposts wait with different Navigators',
  by: 'Navigator',
  snapshots: [36, 48, 60],
  settings: {
    plain: { label: 'plain' },
    aware: { label: 'aware', options: AWARE_NAVIGATOR },
    smart: { label: 'smart', options: SMART_NAVIGATOR },
    both: { label: 'smart and aware', options: { ...SMART_NAVIGATOR, ...AWARE_NAVIGATOR } },
  },
};

const MODEL: NavigatorOptions = { ...SMART_NAVIGATOR, ...AWARE_NAVIGATOR };

const LENGTHS: Study = {
  file: 'waiting-lengths',
  title: 'How long outposts wait in games of different lengths',
  by: 'Raises',
  snapshots: [36, 48, 60],
  ends: true,
  settings: {
    rules: { label: 'rules', options: MODEL },
    none: { label: 'no raises', options: MODEL, variant: { raises: false } },
  },
};

interface Game {
  /** The ages of the standing outposts at each snapshot. */
  ages: number[][];
  /** How many times an outpost a player was heading for was serviced by another. */
  lost: number;
}

/** Plays one game of the given number of rounds; the ages at the given rounds, the last one included. */
function game({ variant, options }: Setting, players: number, seed: number, rounds: number, snapshots: number[]): Game {
  const state = createGame({ players, seed, variant: { ...RULES_07, ...variant, orbits: rounds / 6 } });
  const drawn = new Map(state.outposts.map((o) => [hexKey(o.hex), 0]));
  const targets: (number | null)[] = Array(players).fill(null);
  const ages: number[][] = [];
  let lost = 0;
  const snapshot = (round: number) => {
    if (snapshots.includes(round)) ages.push(state.outposts.map((o) => round - drawn.get(hexKey(o.hex))!));
  };
  runGame(state, navigator({ ...options, onTarget: (p, key) => (targets[p] = key) }), {
    onEvent: (e) => {
      // The next neutral turn shows the outposts as the round left them: it draws none.
      if (e.type === 'neutral-turn') snapshot(e.round - 1);
      if (e.type === 'game-end') snapshot(state.round);
      if (e.type === 'outpost') drawn.set(hexKey(e.hex), state.round);
      if (e.type === 'service') lost += targets.filter((key, p) => p !== e.player && key === hexKey(e.hex)).length;
    },
  });
  return { ages, lost };
}

function play(study: Study, name: string, players: number, from: number, to: number): Game[] {
  const setting = study.settings[name];
  const games: Game[] = [];
  for (let i = from; i < to; i++) {
    if (!study.ends) games.push(game(setting, players, i, ORBITS * 6, study.snapshots));
    else {
      const parts = study.snapshots.map((n) => game(setting, players, i, n, [n]));
      games.push({ ages: parts.flatMap((g) => g.ages), lost: parts.reduce((sum, g) => sum + g.lost, 0) });
    }
  }
  return games;
}

interface Row {
  setting: string;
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
  /** Races lost in the whole game, per player. */
  lost: number;
}

const mean = (xs: number[]) => xs.reduce((a, b) => a + b, 0) / xs.length;
const r1 = (x: number) => Math.round(x * 10) / 10;

function summarize(study: Study, setting: string, players: number, games: Game[]): Row[] {
  return study.snapshots.map((round, k) => {
    const ages = games.flatMap((g) => g.ages[k]).sort((a, b) => a - b);
    const share = (n: number) => r1((100 * n) / ages.length);
    return {
      setting,
      players,
      round,
      bins: Array.from({ length: Math.floor(round / BIN) + 1 }, (_, b) => share(ages.filter((a) => Math.floor(a / BIN) === b).length)),
      mean: r1(mean(ages)),
      median: ages[Math.floor(ages.length / 2)],
      p90: ages[Math.floor(0.9 * ages.length)],
      max: ages[ages.length - 1],
      oldest: r1(mean(games.map((g) => Math.max(...g.ages[k])))),
      waited: Object.fromEntries([18, 24, 30, 36].map((n) => [n, share(ages.filter((a) => a >= n).length)])),
      lost: r1(mean(games.map((g) => g.lost / players))),
    };
  });
}

function charts(study: Study, { games, rows }: { games: number; rows: Row[] }) {
  const SNAPSHOTS = study.snapshots;
  const [main] = Object.keys(study.settings);
  const find = (v: string, p: number, r: number) => rows.find((x) => x.setting === v && x.players === p && x.round === r)!;
  const head = `| Players | ${study.by} | ${SNAPSHOTS.join(' | ')} |\n|---|---|${SNAPSHOTS.map(() => '---').join('|')}|`;
  const table = (title: string, note: string, cell: (r: Row) => string) =>
    `## ${title}\n\n${note}\n\n${head}\n` +
    PLAYERS.flatMap((p) => Object.entries(study.settings).map(([v, { label }]) => `| ${p} | ${label} | ${SNAPSHOTS.map((r) => cell(find(v, p, r))).join(' | ')} |`)).join('\n');
  const races = () =>
    `## Races lost\n\nOutposts a player was heading for that another serviced first, per player in the whole game of ${ORBITS * 6} rounds.\n\n| ${study.by} | ${PLAYERS.map((p) => `${p} players`).join(' | ')} |\n|---|${PLAYERS.map(() => '---').join('|')}|\n` +
    Object.entries(study.settings).map(([v, { label }]) => `| ${label} | ${PLAYERS.map((p) => find(v, p, SNAPSHOTS[0]).lost).join(' | ')} |`).join('\n');
  // The columns of the histogram: the snapshots, or the settings after the first of them.
  const columns =
    study === AGENTS
      ? Object.entries(study.settings).map(([v, { label }]) => ({ title: label, row: (p: number) => find(v, p, SNAPSHOTS[0]) }))
      : SNAPSHOTS.map((r) => ({ title: study.ends ? `game of ${r} rounds` : `after ${r} rounds`, row: (p: number) => find(main, p, r) }));
  const bins = Math.max(...columns.map((c) => c.row(PLAYERS[0]).bins.length));
  const histogram = (p: number) =>
    `### ${p} players\n\n| Rounds waited | ${columns.map((c) => c.title).join(' | ')} |\n|---|${columns.map(() => '---').join('|')}|\n` +
    Array.from({ length: bins }, (_, b) => b)
      .filter((b) => columns.some((c) => c.row(p).bins[b] > 0))
      .map((b) => `| ${b * BIN}–${b * BIN + BIN - 1} | ${columns.map((c) => c.row(p).bins[b] ?? '').join(' | ')} |`)
      .join('\n');
  writeFileSync(
    join(out, `${study.file}.md`),
    [
      `# ${study.title}\n\nThe ${study.ends ? 'smart and aware ' : ''}Navigator at every seat, 6 outposts per player, ${games} games ${study.ends ? 'per setting and length; the standing outposts at the end of games of' : `of ${ORBITS * 6} rounds per setting; the standing outposts after`} ${SNAPSHOTS.slice(0, -1).join(', ')} and ${SNAPSHOTS.at(-1)} rounds. An outpost cannot have waited longer than the game has lasted. Histogram: [${study.file}.svg](${study.file}.svg).`,
      table('Waiting 24 rounds or more', 'Share of the standing outposts, in %.', (r) => String(r.waited[24])),
      table('Waiting 30 rounds or more', 'Share of the standing outposts, in %.', (r) => String(r.waited[30])),
      table('Waiting 36 rounds or more', 'Share of the standing outposts, in %.', (r) => String(r.waited[36])),
      table('Mean / median / 90th percentile', 'Rounds waited.', (r) => `${r.mean} / ${r.median} / ${r.p90}`),
      table('The oldest outpost', `Rounds waited: the oldest in a game, mean of the ${games} games / the oldest in all ${games} games.`, (r) => `${r.oldest} / ${r.max}`),
      ...(study === AGENTS ? [races()] : []),
      `## Histogram, ${study === AGENTS ? `after ${SNAPSHOTS[0]} rounds` : 'raises by the rules'}\n\nShare of the standing outposts by rounds waited, in %.`,
      ...PLAYERS.map(histogram),
    ].join('\n\n') + '\n',
  );

  // Small multiples: a row per number of players, a column per snapshot or setting.
  // The bars count outposts, mean per game, on one scale in the whole chart; the
  // rows are as tall as their numbers need.
  const [W, UNIT, GX, GY, L, T] = [215, 20, 22, 44, 104, 92];
  const width = L + columns.length * (W + GX);
  /** Outposts per game in a bar. */
  const count = (p: number, share: number) => (share / 100) * 6 * p;
  const tops = PLAYERS.map((p) => Math.ceil(Math.max(...columns.flatMap((c) => c.row(p).bins.map((v) => count(p, v))))));
  const height = T + tops.reduce((sum, n) => sum + n * UNIT + GY, 0) + 18;
  const step = W / bins;
  const s: string[] = [];
  const text = (x: number, y: number, t: string, extra = '') => s.push(`<text x="${x.toFixed(1)}" y="${y.toFixed(1)}" ${extra}>${t}</text>`);
  text(16, 26, study === AGENTS ? `How long the standing outposts have waited after ${SNAPSHOTS[0]} rounds` : study.ends ? 'How long the outposts standing at the end of the game have waited' : 'How long the standing outposts have waited', 'font-size="17" font-weight="600" fill="#0b0b0b"');
  text(16, 46, `Number of standing outposts, mean per game (${games} games). Each bar covers ${BIN} rounds of waiting, from its left edge (0–2, 3–5, …).`);
  text(16, 62, `Dashed line: the longest wait possible, an outpost standing since setup. ${study.ends ? 'Smart and aware ' : ''}Navigator at every seat, raises by the rules.`);
  columns.forEach((c, i) => text(L + i * (W + GX), T - 8, c.title, 'font-weight="600" fill="#0b0b0b"'));
  let y0 = T - GY;
  PLAYERS.forEach((p, row) => {
    const H = tops[row] * UNIT;
    y0 += GY + H;
    text(16, y0 - H / 2, `${p} players`, 'font-weight="600" fill="#0b0b0b"');
    text(16, y0 - H / 2 + 15, `${6 * p} outposts`);
    columns.forEach((c, i) => {
      const x0 = L + i * (W + GX);
      const data = c.row(p);
      for (let g = 1; g <= tops[row]; g++) {
        const y = y0 - g * UNIT;
        s.push(`<line x1="${x0}" x2="${x0 + W}" y1="${y}" y2="${y}" stroke="#e1e0d9"/>`);
        if (i === 0) text(x0 - 5, y + 4, String(g), 'text-anchor="end"');
      }
      data.bins.forEach((v, b) => {
        if (v > 0) s.push(`<rect x="${(x0 + b * step + 1).toFixed(1)}" y="${(y0 - count(p, v) * UNIT).toFixed(1)}" width="${(step - 2).toFixed(1)}" height="${(count(p, v) * UNIT).toFixed(1)}" fill="#2a78d6"><title>${b * BIN}–${b * BIN + BIN - 1} rounds: ${count(p, v).toFixed(2)} outposts per game (${v}%)</title></rect>`);
      });
      const cap = x0 + ((data.round + 1) / BIN) * step;
      s.push(`<line x1="${cap.toFixed(1)}" x2="${cap.toFixed(1)}" y1="${y0 - H}" y2="${y0}" stroke="#898781" stroke-dasharray="3 3"/>`);
      s.push(`<line x1="${x0}" x2="${x0 + W}" y1="${y0}" y2="${y0}" stroke="#898781"/>`);
      for (let t = 0; t < bins * BIN; t += 12) text(x0 + (t / BIN) * step, y0 + 15, String(t), 'text-anchor="middle"');
    });
  });
  writeFileSync(
    join(out, `${study.file}.svg`),
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${width} ${height}" width="${width}" height="${height}" font-family="system-ui, sans-serif" font-size="12" fill="#52514e">\n<rect width="100%" height="100%" fill="#fcfcfb"/>\n${s.join('\n')}\n</svg>\n`,
  );
}

const args = process.argv.slice(2);
const study = args.includes('--agents') ? AGENTS : args.includes('--lengths') ? LENGTHS : RAISES;
if (args[0] === 'part') {
  // A child process: some games of one setting, the ages as JSON on stdout.
  const [, v, players, from, to] = args;
  process.stdout.write(JSON.stringify(play(study, v, Number(players), Number(from), Number(to))));
} else {
  mkdirSync(out, { recursive: true });
  const file = join(out, `${study.file}.json`);
  if (args[0] !== 'charts') {
    const games = Number(args.find((x) => /^\d+$/.test(x)) ?? 40);
    const jobsAt = args.indexOf('--jobs');
    const jobs = jobsAt >= 0 ? Number(args[jobsAt + 1]) : Math.max(1, availableParallelism() - 2);
    const tasks = [...PLAYERS].reverse().flatMap((players) =>
      Object.keys(study.settings).flatMap((v) => Array.from({ length: Math.ceil(games / CHUNK) }, (_, c) => ({ v, players, from: c * CHUNK, to: Math.min(games, (c + 1) * CHUNK) }))),
    );
    const parts: Game[][] = new Array(tasks.length);
    let next = 0;
    const worker = async () => {
      while (next < tasks.length) {
        const i = next++;
        const { v, players, from, to } = tasks[i];
        const child = spawn(process.execPath, [...process.execArgv, fileURLToPath(import.meta.url), 'part', v, String(players), String(from), String(to), ...args.filter((x) => x === '--agents' || x === '--lengths')], { stdio: ['ignore', 'pipe', 'inherit'] });
        let text = '';
        child.stdout.on('data', (d) => (text += d));
        const code = await new Promise<number>((done) => child.on('close', done));
        if (code !== 0) throw new Error(`${v}, ${players} players failed`);
        parts[i] = JSON.parse(text);
      }
    };
    await Promise.all(Array.from({ length: jobs }, worker));
    const rows = Object.keys(study.settings).flatMap((v) => PLAYERS.flatMap((p) => summarize(study, v, p, parts.filter((_, i) => tasks[i].v === v && tasks[i].players === p).flat())));
    writeFileSync(file, JSON.stringify({ games, rows }, null, 2) + '\n');
  }
  charts(study, JSON.parse(readFileSync(file, 'utf8')));
}
