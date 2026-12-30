// The board geometry and the flight model, checked against the example routes
// of the Hayabusa board (docs/routes.md, verified there by tools/routes.py).

import assert from 'node:assert/strict';
import { describe, it } from 'node:test';

import { CHANGES, MAX_SPEED, canStop, orbit, setSpeedLimit, turns, type Change } from '../src/flight.ts';
import { ZERO, beltField, beltHex, clock, crossed, earthHex, equals, hexName, hourOf, length, ring, ringHexes, type Hex } from '../src/hex.ts';

describe('board', () => {
  it('has rings of 6k hexes', () => {
    for (let k = 1; k <= 6; k++) assert.equal(ringHexes(k).length, 6 * k);
  });

  it('numbers the 90 belt hexes from d12 and d8, with no 4 in odd sectors', () => {
    let count = 0;
    for (let s = 1; s <= 12; s++) {
      for (let d = 1; d <= 8; d++) {
        const h = beltHex(s, d);
        if (s % 2 === 1 && d === 4) {
          assert.equal(h, undefined);
          continue;
        }
        assert.ok(h, `belt ${s}/${d}`);
        assert.deepEqual(beltField(h), { sector: s, d8: d });
        assert.equal(ring(h), d <= 2 ? 4 : d <= 5 ? 5 : 6);
        count++;
      }
    }
    assert.equal(count, 90);
  });

  it('places the sectors around the clock face', () => {
    for (let s = 1; s <= 12; s++) {
      // d8 result 2 is the hex with the sector number, exactly at the sector's hour
      assert.equal(clock(beltHex(s, 2)!), s % 12);
    }
  });

  it('puts the Earth on corners of ring 2 at odd hours', () => {
    for (const hour of [1, 3, 5, 7, 9, 11]) {
      const e = earthHex(hour);
      assert.equal(ring(e), 2);
      assert.equal(hourOf(e), hour);
    }
    assert.throws(() => earthHex(2));
  });

  it('moves the rings counterclockwise: the Earth 2 hexes (−2 h), Mars 1 hex', () => {
    assert.ok(equals(orbit(earthHex(1)), earthHex(11)));
    assert.ok(equals(orbit(earthHex(11)), earthHex(9)));
    const mars = ringHexes(3).find((h) => clock(h) === 1)!;
    assert.equal(ring(orbit(mars)), 3);
    const after = ringHexes(3).indexOf(ringHexes(3).find((h) => equals(h, orbit(mars)))!);
    assert.equal(after, ringHexes(3).indexOf(mars) + 1);
    assert.ok(clock(orbit(mars)) < 1);
    const belt = beltHex(11, 5)!;
    assert.ok(equals(orbit(belt), belt));
  });

  it('names hexes', () => {
    assert.equal(hexName(beltHex(11, 5)!), 'belt 11/5');
    assert.equal(hexName(earthHex(1)), 'ring 2, 1 h');
  });
});

/** Replays a route turn by turn; each turn must be among the legal ones. */
function replay(start: Hex | null, steps: [Change, Change][], earthHour?: number) {
  let pos = start;
  let v = ZERO;
  let fuel = 18;
  let used = 0;
  steps.forEach(([before, after], i) => {
    const begin = pos === null ? earthHex(earthHour!) : orbit(pos);
    const t = turns(begin, v, fuel).find((x) => x.before === before && x.after === after);
    assert.ok(t, `turn ${i + 1} (${before}, ${after}) from ${hexName(begin)} is legal`);
    pos = t.to;
    v = t.v2;
    fuel -= t.cost;
    used += t.cost;
  });
  assert.ok(equals(v, ZERO), 'docked at the end');
  return { pos: pos!, used, rounds: steps.length };
}

describe('example routes (Hayabusa docs/routes.md)', () => {
  const belt = beltHex(11, 5)!;
  const earthAt = (hour: number, rounds: number) => earthHex(hour - 2 * (rounds - 1));

  it('Earth (1 h) → belt 11/5: 3 rounds, fuel 2', () => {
    const r = replay(null, [['NW', null], [null, null], [null, 'SE']], 1);
    assert.deepEqual([hexName(r.pos), r.rounds, r.used], ['belt 11/5', 3, 2]);
  });

  it('Earth (1 h) → belt 11/6 at speed 2: fuel 4', () => {
    const r = replay(null, [['NW', null], ['NW', null], ['SE', 'SE']], 1);
    assert.deepEqual([hexName(r.pos), r.used], ['belt 11/6', 4]);
  });

  it('belt 11/5 → Earth (3 h at the start)', () => {
    const r = replay(belt, [['SE', null], [null, null], [null, 'NW']]);
    assert.ok(equals(r.pos, earthAt(3, r.rounds)));
    assert.equal(r.used, 2);
  });

  it('belt 11/5 → Earth (1 h at the start), chasing it', () => {
    const r = replay(belt, [['SW', null], ['E', null], [null, null], [null, 'NW']]);
    assert.ok(equals(r.pos, earthAt(1, r.rounds)));
    assert.equal(r.used, 3);
  });

  it('belt 11/5 → Earth (9 h at the start), meeting it', () => {
    const r = replay(belt, [['E', null], [null, null], ['SW', null], [null, null], [null, 'NW']]);
    assert.ok(equals(r.pos, earthAt(9, r.rounds)));
    assert.equal(r.used, 3);
  });

  it('within the belt: 11/5 → 9/2, 11/5 → 8/5 at speed 2, across to 5/2', () => {
    assert.equal(hexName(replay(belt, [['SW', null], [null, null], [null, null], [null, null], [null, 'NE']]).pos), 'belt 9/2');
    assert.equal(hexName(replay(belt, [['SW', null], ['SW', null], [null, null], ['NE', 'NE']]).pos), 'belt 8/5');
    assert.equal(
      hexName(replay(belt, [['SE', null], [null, null], [null, null], [null, null], [null, null], [null, 'NW']]).pos),
      'belt 5/2',
    );
  });
});

describe('legal turns', () => {
  it('keep fuel at least equal to speed, speed at most 2, and stay off ring 1 and the board edge', () => {
    for (let k = 2; k <= 6; k++) {
      for (const begin of ringHexes(k)) {
        for (const fuel of [0, 1, 2, 3, 4]) {
          for (const t of turns(begin, ZERO, fuel)) {
            assert.ok(length(t.v1) <= 2 && length(t.v2) <= 2);
            assert.ok(fuel - t.cost >= length(t.v2));
            assert.ok(ring(t.to) >= 2 && ring(t.to) <= 6);
          }
        }
      }
    }
  });

  it('always include standing still when stopped, even with no fuel', () => {
    for (const begin of ringHexes(5)) {
      const ts = turns(begin, ZERO, 0);
      assert.equal(ts.length, 1);
      assert.deepEqual([ts[0].before, ts[0].after], [null, null]);
    }
  });

  it('never leave a shuttle unable to stop in its next turn', () => {
    // From every reachable state a turn exists, starting from a standstill anywhere.
    const seen = new Set<string>();
    const queue: [Hex, Hex, number][] = [];
    for (let k = 2; k <= 6; k++) for (const h of ringHexes(k)) queue.push([h, ZERO, 4]);
    while (queue.length) {
      const [begin, v, fuel] = queue.pop()!;
      const key = `${begin.q},${begin.r},${v.q},${v.r},${fuel}`;
      if (seen.has(key)) continue;
      seen.add(key);
      const ts = turns(begin, v, fuel);
      assert.ok(ts.length > 0, `no legal turn from ${hexName(begin)}`);
      assert.ok(canStop(begin, v, fuel));
      for (const t of ts) queue.push([orbit(t.to), t.v2, Math.max(fuel - t.cost, 2)]);
    }
    assert.ok(CHANGES.length === 7);
  });
});

describe('without the speed limit (an experiment outside the rules)', () => {
  const free = (run: () => void) => {
    setSpeedLimit(8);
    try {
      run();
    } finally {
      setSpeedLimit(MAX_SPEED);
    }
  };
  const board = [2, 3, 4, 5, 6].flatMap((k) => ringHexes(k));

  it('a fast move passes every hex on its line, and both along an edge', () => {
    const pass = (v: Hex) => crossed(ZERO, v).slice(1).map((h) => `${h.q},${h.r}`).sort();
    assert.deepEqual(pass({ q: 3, r: 0 }), ['1,0', '2,0']);
    assert.deepEqual(pass({ q: 2, r: 1 }), ['1,0', '1,1']);
    assert.deepEqual(pass({ q: 2, r: 2 }), ['0,1', '1,0', '1,1', '1,2', '2,1']);
  });

  it('being able to stop means the same at speeds up to 2', () => {
    const states = board.flatMap((h) => [...ringHexes(1), ...ringHexes(2)].flatMap((v) => [1, 2, 3, 4].map((fuel) => [h, v, fuel] as const)));
    const ruled = states.map((s) => canStop(...s));
    free(() => assert.deepEqual(states.map((s) => canStop(...s)), ruled));
  });

  it('no reachable state is a dead end, and the board allows speed 5 at most', () => {
    free(() => {
      const seen = new Set<string>();
      const queue: [Hex, Hex, number][] = board.map((h) => [h, ZERO, 18]);
      let top = 0;
      while (queue.length) {
        const [begin, v, fuel] = queue.pop()!;
        const key = `${begin.q},${begin.r},${v.q},${v.r},${fuel}`;
        if (seen.has(key)) continue;
        seen.add(key);
        const ts = turns(begin, v, fuel);
        assert.ok(ts.length > 0, `no legal turn from ${hexName(begin)}`);
        for (const t of ts) {
          assert.ok(crossed(begin, t.v1).every((h) => ring(h) >= 2 && ring(h) <= 6));
          top = Math.max(top, length(t.v1));
          queue.push([orbit(t.to), t.v2, fuel - t.cost]);
        }
      }
      assert.equal(top, 5);
    });
  });
});
