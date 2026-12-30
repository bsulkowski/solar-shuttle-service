// The Hayabusa board: hexes in axial coordinates, rings around the Sun, the
// clock face, and the numbered fields of the asteroid belt. A port of the
// geometry in the board's tools (hayabusa/tools/board_svg.py and routes.py).
//
// Hexes are pointy-top. The Sun is (0, 0); ring k is the set of hexes at
// distance k from it. Ring 1 is Mercury and Venus (closed to ships), ring 2 the
// Earth, ring 3 Mars, rings 4–6 the asteroid belt.

export interface Hex {
  readonly q: number;
  readonly r: number;
}

export type Dir = 'E' | 'NE' | 'NW' | 'W' | 'SW' | 'SE';

export const DIRS: Readonly<Record<Dir, Hex>> = {
  E: { q: 1, r: 0 },
  NE: { q: 1, r: -1 },
  NW: { q: 0, r: -1 },
  W: { q: -1, r: 0 },
  SW: { q: -1, r: 1 },
  SE: { q: 0, r: 1 },
};

export const DIR_NAMES = Object.keys(DIRS) as Dir[];

/** The outermost ring of the board. */
export const RADIUS = 6;

export const ZERO: Hex = { q: 0, r: 0 };

export function hex(q: number, r: number): Hex {
  return { q, r };
}

export function add(a: Hex, b: Hex): Hex {
  return { q: a.q + b.q, r: a.r + b.r };
}

export function equals(a: Hex, b: Hex): boolean {
  return a.q === b.q && a.r === b.r;
}

/** Length of a vector in hexes; for a position, its ring. */
export function length(v: Hex): number {
  return Math.max(Math.abs(v.q), Math.abs(v.r), Math.abs(v.q + v.r));
}

export const ring = length;

/** A compact numeric key for hexes and vectors with coordinates in −8..8. */
export function hexKey(h: Hex): number {
  return (h.q + 8) * 17 + (h.r + 8);
}

/** Direction of a hex as an hour on a clock face, 12 at the top, in [0, 12). */
export function clock(h: Hex): number {
  const x = Math.sqrt(3) * (h.q + h.r / 2);
  const y = 1.5 * h.r;
  const hour = ((Math.atan2(x, -y) * 180) / Math.PI / 30) % 12;
  const rounded = Math.round(hour * 1e9) / 1e9;
  return rounded < 0 ? rounded + 12 : rounded === 12 ? 0 : rounded;
}

const ringCache = new Map<number, Hex[]>();

/** Hexes of ring k in the direction of orbital motion (counterclockwise: the hour decreases). */
export function ringHexes(k: number): readonly Hex[] {
  let hexes = ringCache.get(k);
  if (!hexes) {
    hexes = [];
    for (let q = -k; q <= k; q++) for (let r = -k; r <= k; r++) if (ring({ q, r }) === k) hexes.push({ q, r });
    hexes.sort((a, b) => clock(b) - clock(a));
    ringCache.set(k, hexes);
  }
  return hexes;
}

/** The hex n steps along its ring in the direction of orbital motion. */
export function alongRing(h: Hex, n: number): Hex {
  const hexes = ringHexes(ring(h));
  const i = hexes.findIndex((x) => equals(x, h));
  return hexes[(((i + n) % hexes.length) + hexes.length) % hexes.length];
}

/** The hex of ring k standing exactly at a full hour (1–12), or undefined. */
export function hexAtHour(k: number, hour: number): Hex | undefined {
  return ringHexes(k).find((h) => clock(h) === hour % 12);
}

/** The hour of a hex, 1–12, rounded to the nearest full hour. */
export function hourOf(h: Hex): number {
  return Math.round(clock(h)) % 12 || 12;
}

/** The Earth at an hour: a corner of ring 2, at odd hours only. */
export function earthHex(hour: number): Hex {
  const h = hexAtHour(2, ((hour % 12) + 12) % 12);
  if (!h || hour % 2 === 0) throw new RangeError(`the Earth stands at odd hours only, not ${hour}`);
  return h;
}

const betweenCache = new Map<number, Hex[]>();

/**
 * Hexes other than the ends on the straight line of a move by v from (0, 0), both of a pair when it
 * runs along the edge between them; for speeds above 2, outside the rules.
 */
function between(v: Hex): Hex[] {
  const key = hexKey(v);
  let out = betweenCache.get(key);
  if (!out) {
    const n = length(v);
    out = [];
    // Points off any corner of the grid, so a hex touched only at a corner does not count.
    const samples = Array.from({ length: 40 * n }, (_, i) => (i + 0.4567) / (40 * n));
    for (let q = -n; q <= n; q++) {
      for (let r = -n; r <= n; r++) {
        const h = { q, r };
        if (equals(h, ZERO) || equals(h, v)) continue;
        const inside = samples.some((t) => {
          const [a, b] = [t * v.q - q, t * v.r - r];
          const c = -a - b;
          return Math.max(Math.abs(a - b), Math.abs(b - c), Math.abs(c - a)) <= 1 + 1e-9;
        });
        if (inside) out.push(h);
      }
    }
    betweenCache.set(key, out);
  }
  return out;
}

/** Hexes a move by v from p passes: the end, and for speed 2 the hex or pair of hexes between (more for higher speeds). */
export function crossed(p: Hex, v: Hex): Hex[] {
  const out = [add(p, v)];
  if (length(v) > 2) for (const h of between(v)) out.push(add(p, h));
  if (length(v) === 2) {
    for (const d of Object.values(DIRS)) if (length({ q: v.q - d.q, r: v.r - d.r }) === 1) out.push(add(p, d));
  }
  return out;
}

// --- the asteroid belt -------------------------------------------------------
// Sector numbers go around the clock face; d8 labels number the hexes within a
// sector. Even sectors have 8 hexes, odd ones 7 (no label 4). The layouts below
// are sectors 12 and 1; the others are these turned by 60° per pair.

const EVEN: Record<number, Hex> = {
  1: hex(1, -4), 2: hex(2, -4), 3: hex(2, -5), 4: hex(3, -5),
  5: hex(4, -5), 6: hex(4, -6), 7: hex(5, -6), 8: hex(6, -6),
};
const ODD: Record<number, Hex> = {
  1: hex(3, -4), 2: hex(4, -4), 3: hex(5, -5), 5: hex(5, -4),
  6: hex(6, -5), 7: hex(6, -4), 8: hex(6, -3),
};

/** Axial coordinates turned k times by 60° clockwise. */
function turn(h: Hex, k: number): Hex {
  let { q, r } = h;
  for (let i = 0; i < ((k % 6) + 6) % 6; i++) [q, r] = [-r, q + r];
  return { q, r };
}

export interface BeltField {
  /** 1–12, the d12 roll. */
  readonly sector: number;
  /** 1–8, the d8 roll. */
  readonly d8: number;
}

const BELT = new Map<number, BeltField>();
const BELT_HEX = new Map<string, Hex>();
for (let k = 0; k < 6; k++) {
  for (const [sector, layout] of [[2 * k || 12, EVEN], [2 * k + 1, ODD]] as const) {
    for (const [label, h] of Object.entries(layout)) {
      const t = turn(h, k);
      BELT.set(hexKey(t), { sector, d8: Number(label) });
      BELT_HEX.set(`${sector}/${label}`, t);
    }
  }
}
if (BELT.size !== 90) throw new Error('the belt must have 90 hexes');

/** The belt field of a hex, or undefined outside the belt. */
export function beltField(h: Hex): BeltField | undefined {
  return BELT.get(hexKey(h));
}

/** The hex of a belt field, or undefined (a 4 in an odd sector). */
export function beltHex(sector: number, d8: number): Hex | undefined {
  return BELT_HEX.get(`${sector}/${d8}`);
}

/** A readable name: `belt 11/5`, `ring 2, 1 h`. */
export function hexName(h: Hex): string {
  const f = beltField(h);
  if (f) return `belt ${f.sector}/${f.d8}`;
  return `ring ${ring(h)}, ${Number((clock(h) || 12).toFixed(1))} h`;
}
