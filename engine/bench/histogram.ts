// The histogram of how long the standing outposts have waited, in the manner of
// waiting.ts: a row per number of players, a column per setting, on one scale.

import { writeFileSync } from 'node:fs';

export interface Column {
  title: string;
  /** Outposts standing, mean per game, by rounds waited: 0–2, 3–5, … */
  bars: (players: number) => number[];
  /** Rounds played: no outpost can have waited longer. */
  rounds: number;
}

/** The bars for outposts that have waited the given numbers of rounds in so many games. */
export function bars(ages: number[], games: number): number[] {
  return Array.from({ length: 13 }, (_, b) => Number((ages.filter((w) => Math.floor(w / 3) === b).length / games).toFixed(3)));
}

export function histogram(file: string, { title, games, columns, label }: { title: string; games: number; columns: Column[]; label: (players: number) => string }) {
  const PLAYERS = [2, 3, 4, 5];
  const [W, UNIT, GX, GY, L, T] = [215, 20, 22, 44, 104, 92];
  const width = L + columns.length * (W + GX);
  const tops = PLAYERS.map((p) => Math.ceil(Math.max(...columns.flatMap((c) => c.bars(p)))));
  const height = T + tops.reduce((sum, n) => sum + n * UNIT + GY, 0) + 18;
  const step = W / 13;
  const s: string[] = [];
  const text = (x: number, y: number, t: string, extra = '') => s.push(`<text x="${x.toFixed(1)}" y="${y.toFixed(1)}" ${extra}>${t}</text>`);
  text(16, 26, title, 'font-size="17" font-weight="600" fill="#0b0b0b"');
  text(16, 46, `Number of standing outposts, mean per game (${games} games). Each bar covers 3 rounds of waiting, from its left edge (0–2, 3–5, …).`);
  text(16, 62, 'Dashed line: the longest wait possible, an outpost standing since setup. Smart and aware Navigator at every seat.');
  columns.forEach((c, i) => text(L + i * (W + GX), T - 8, c.title, 'font-weight="600" fill="#0b0b0b"'));
  let y0 = T - GY;
  PLAYERS.forEach((p, row) => {
    const H = tops[row] * UNIT;
    y0 += GY + H;
    text(16, y0 - H / 2, `${p} players`, 'font-weight="600" fill="#0b0b0b"');
    text(16, y0 - H / 2 + 15, label(p));
    text(16, y0 - H / 2 + 30, 'outposts');
    columns.forEach((c, i) => {
      const x0 = L + i * (W + GX);
      for (let g = 1; g <= tops[row]; g++) {
        const y = y0 - g * UNIT;
        s.push(`<line x1="${x0}" x2="${x0 + W}" y1="${y}" y2="${y}" stroke="#e1e0d9"/>`);
        if (i === 0) text(x0 - 5, y + 4, String(g), 'text-anchor="end"');
      }
      const all = c.bars(p).reduce((a, b) => a + b, 0);
      c.bars(p).forEach((v, b) => {
        if (v > 0) s.push(`<rect x="${(x0 + b * step + 1).toFixed(1)}" y="${(y0 - v * UNIT).toFixed(1)}" width="${(step - 2).toFixed(1)}" height="${(v * UNIT).toFixed(1)}" fill="#2a78d6"><title>${b * 3}–${b * 3 + 2} rounds: ${v.toFixed(2)} outposts per game (${((100 * v) / all).toFixed(0)}%)</title></rect>`);
      });
      const cap = x0 + ((c.rounds + 1) / 3) * step;
      s.push(`<line x1="${cap.toFixed(1)}" x2="${cap.toFixed(1)}" y1="${y0 - H}" y2="${y0}" stroke="#898781" stroke-dasharray="3 3"/>`);
      s.push(`<line x1="${x0}" x2="${x0 + W}" y1="${y0}" y2="${y0}" stroke="#898781"/>`);
      for (let t = 0; t < 39; t += 12) text(x0 + (t / 3) * step, y0 + 15, String(t), 'text-anchor="middle"');
    });
  });
  writeFileSync(
    file,
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${width} ${height}" width="${width}" height="${height}" font-family="system-ui, sans-serif" font-size="12" fill="#52514e">\n<rect width="100%" height="100%" fill="#fcfcfb"/>\n${s.join('\n')}\n</svg>\n`,
  );
}
