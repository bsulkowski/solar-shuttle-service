// The rules as the engine plays them: setup, rounds, docking, fuel and payments.

import assert from 'node:assert/strict';
import { describe, it } from 'node:test';

import { AWARE_NAVIGATOR, SMART_NAVIGATOR, beltLegs, navigator, type NavigatorOptions } from '../src/agents/navigator.ts';
import { randomAgent } from '../src/agents/random.ts';
import { drawOutpost, outpostAt } from '../src/core.ts';
import { drive, playRound, raisedSectors, runGame } from '../src/engine.ts';
import { fare, pieceColour, ringColour } from '../src/fares.ts';
import { DIRS, ZERO, beltField, beltHex, earthHex, equals, hexKey, hourOf, length, ring, ringHexes, type Hex } from '../src/hex.ts';
import { FULL_TANK, LONGER_ORBITS, createGame, force, type GameState } from '../src/state.ts';
import { agent, recorder, script, stayer } from './helpers.ts';

/** A 2-player game with no outposts but the given ones. */
function bare(outposts: { hex: Hex; level: number }[] = []): GameState {
  const state = createGame({ players: 2, seed: 7 });
  state.outposts = outposts.map((o) => ({ ...o }));
  return state;
}

function rounds(state: GameState, agents: Parameters<typeof drive>[2], n: number, onEvent = recorder().onEvent) {
  for (let i = 0; i < n; i++) drive(playRound(state, onEvent), state, agents);
}

describe('setup', () => {
  it('places the planets at 1 o’clock and the shuttles at the station with full tanks', () => {
    const s = createGame({ players: 3, seed: 1 });
    assert.equal(hourOf(s.earth), 1);
    assert.equal(ring(s.mars), 3);
    assert.equal(hourOf(s.mars), 1);
    assert.equal(s.counter, 1);
    for (const sh of s.shuttles) {
      assert.ok(equals(sh.pos, s.earth) && sh.atStation && sh.licence);
      assert.deepEqual([sh.fuel, sh.credits, sh.v], [FULL_TANK, 0, ZERO]);
    }
  });

  it('draws 4 outposts per player, two white, one yellow, one orange, on distinct belt hexes', () => {
    for (let players = 2; players <= 5; players++) {
      const s = createGame({ players, seed: players });
      assert.equal(s.outposts.length, 4 * players);
      for (const level of [0, 1, 2]) assert.equal(s.outposts.filter((o) => o.level === level).length, (level ? 1 : 2) * players);
      assert.equal(new Set(s.outposts.map((o) => `${o.hex.q},${o.hex.r}`)).size, 4 * players);
      assert.ok(s.outposts.every((o) => beltField(o.hex)));
    }
  });

  it('rejects other numbers of players', () => {
    assert.throws(() => createGame({ players: 1 }));
    assert.throws(() => createGame({ players: 6 }));
    assert.throws(() => createGame({ players: 3, firstMaster: 3 }));
  });

  it('rolls again on a 4 in an odd sector and on a hex with an outpost', () => {
    const s = bare([{ hex: beltHex(12, 1)!, level: 0 }]);
    force(s, 1, 4, 12, 1, 3, 3);
    const o = drawOutpost(s, 0);
    assert.ok(equals(o.hex, beltHex(3, 3)!));
    assert.equal(s.forced.length, 0);
  });
});

describe('rounds', () => {
  it('last 5 Earth orbits for every number of players', () => {
    for (const players of [2, 3, 4, 5]) assert.equal(runGame(createGame({ players, seed: 1 }), stayer).rounds, 30);
  });

  it('last 6 or 8 orbits in the longer games; the counter shows 7 or 9 at the end', () => {
    assert.deepEqual(LONGER_ORBITS, [6, 8]);
    for (const orbits of LONGER_ORBITS) {
      const s = createGame({ players: 2, seed: 1, variant: { orbits } });
      assert.equal(runGame(s, stayer).rounds, orbits * 6);
      assert.equal(s.counter, orbits + 1);
    }
  });

  it('raise an outpost that nobody services twice per orbit, in 30 rounds up to 160', () => {
    // The orange outposts from setup, 10, 12 and 16 levels up.
    for (const [orbits, top] of [[5, 160], [6, 250], [8, 640]]) {
      const s = createGame({ players: 5, seed: 1, variant: { orbits } });
      runGame(s, stayer);
      assert.equal(Math.max(...s.outposts.map((o) => fare(o.level))), top);
    }
    assert.deepEqual([fare(8), pieceColour(8), ringColour(8)], [64, 'orange', 'purple']);
    assert.deepEqual([fare(9), pieceColour(9), ringColour(9)], [80, 'white', 'red and purple']);
    assert.deepEqual([fare(11), pieceColour(11), ringColour(11), ringColour(12)], [125, 'orange', 'red and purple', null]);
  });

  it('of a game: the Earth orbits 5 times, the counter turns to 6, the token goes left', () => {
    const { events, onEvent } = recorder();
    const s = createGame({ players: 4, seed: 3, firstMaster: 1 });
    const out = runGame(s, stayer, { onEvent });
    assert.equal(out.rounds, 30);
    const neutral = events.flatMap((e) => (e.type === 'neutral-turn' ? [e] : []));
    assert.equal(neutral.length, 30);
    assert.deepEqual(neutral.slice(0, 7).map((e) => hourOf(e.earth)), [11, 9, 7, 5, 3, 1, 11]);
    assert.deepEqual(
      neutral.filter((e, i) => e.counter !== (neutral[i - 1]?.counter ?? 1)).map((e) => e.round),
      [6, 12, 18, 24, 30],
    );
    assert.equal(neutral.at(-1)!.counter, 6);
    assert.deepEqual(neutral.slice(0, 3).map((e) => [e.by, e.master]), [[1, 2], [2, 3], [3, 0]]);
    // The new holder plays first, the Master who did the neutral turn last.
    const firstRound = events.filter((e) => e.type === 'turn' && e.round === 1).map((e) => (e.type === 'turn' ? e.player : -1));
    assert.deepEqual(firstRound, [2, 3, 0, 1]);
  });

  it('raise the fares in sectors h and h+1, and the opposite ones, when the Earth is at h o’clock', () => {
    const s = bare(Array.from({ length: 12 }, (_, i) => ({ hex: beltHex(i + 1, 2)!, level: 0 })));
    const raised = (level: number) => s.outposts.flatMap((o, i) => (o.level === level ? [i + 1] : []));
    rounds(s, stayer, 1); // the Earth moves to 11 o'clock
    assert.deepEqual(raised(1), [5, 6, 11, 12]);
    rounds(s, stayer, 2); // 9 and 7 o'clock: every sector once in 3 rounds
    assert.equal(raised(1).length, 12);
    rounds(s, stayer, 3); // back at 1 o'clock
    assert.equal(raised(2).length, 12);
  });

  it('move a shuttle at the station together with the Earth', () => {
    const s = bare();
    rounds(s, stayer, 2);
    assert.ok(s.shuttles.every((sh) => sh.atStation && equals(sh.pos, s.earth)));
    assert.equal(hourOf(s.earth), 9);
  });
});

describe('flights and docking', () => {
  it('Earth → belt 11/5 services the outpost at the raised fare and draws a new one at 10', () => {
    const target = beltHex(11, 5)!;
    const s = bare([{ hex: target, level: 2 }]);
    s.earth = earthHex(3); // after the first neutral turn the Earth is at 1 o'clock
    s.shuttles.forEach((sh) => (sh.pos = s.earth));
    const { events, onEvent } = recorder();
    force(s, 6, 6); // the new outpost: belt 6/6
    rounds(s, script(0, [['NW', null], [null, null], [null, 'SE']]), 3, onEvent);
    const sh = s.shuttles[0];
    assert.ok(equals(sh.pos, target) && equals(sh.v, ZERO));
    assert.equal(sh.fuel, FULL_TANK - 2);
    // Sector 11 was raised once on the way (round 2, the Earth at 11 o'clock): orange → white with a red ring.
    assert.equal(sh.credits, fare(3));
    assert.equal(outpostAt(s, target), undefined);
    assert.deepEqual(s.outposts.map((o) => [o.hex, o.level]), [[beltHex(6, 6), 0]]);
    assert.ok(events.some((e) => e.type === 'service' && e.fare === 20));
  });

  it('services an outpost on a touch-and-go stop and flies on', () => {
    const at = beltHex(5, 5)!;
    const s = bare([{ hex: at, level: 1 }]);
    Object.assign(s.shuttles[1], { pos: at, v: DIRS.E, fuel: 10, atStation: false });
    force(s, 8, 8);
    rounds(s, script(1, [['W', 'E']]), 1);
    const sh = s.shuttles[1];
    // In round 1 the Earth at 11 o'clock also raises sectors 5 and 6, on the opposite side.
    assert.deepEqual([sh.credits, sh.fuel, sh.v, sh.stats.services], [fare(2), 8, DIRS.E, 1]);
  });

  it('pays nothing and leaves the outpost without the licence card', () => {
    const at = beltHex(5, 5)!;
    const s = bare([{ hex: at, level: 1 }]);
    Object.assign(s.shuttles[1], { pos: at, v: DIRS.E, fuel: 10, atStation: false, licence: false });
    const { events, onEvent } = recorder();
    rounds(s, script(1, [['W', null]]), 1, onEvent);
    assert.equal(s.shuttles[1].credits, 0);
    assert.ok(outpostAt(s, at));
    assert.ok(events.some((e) => e.type === 'unlicensed'));
  });

  it('refuels to full and returns the licence card on docking at the Earth', () => {
    const s = bare();
    s.earth = earthHex(5); // the Earth at 3 o'clock in round 1, as in the board's example route
    s.shuttles.forEach((sh) => (sh.pos = s.earth));
    Object.assign(s.shuttles[0], { pos: beltHex(11, 5)!, atStation: false, fuel: 5, licence: false });
    rounds(s, script(0, [['SE', null], [null, null], [null, 'NW']]), 3);
    const sh = s.shuttles[0];
    assert.ok(equals(sh.pos, s.earth) && sh.atStation && sh.licence);
    assert.equal(sh.fuel, FULL_TANK);
    assert.equal(sh.stats.earthReturns, 1);
  });
});

describe('fuel', () => {
  it('a stop on an inner ring with less than 4 brings the emergency delivery, and the licence is handed in', () => {
    const s = bare();
    const from = ringHexes(3)[4];
    Object.assign(s.shuttles[1], { pos: from, v: DIRS.SE, fuel: 1, atStation: false });
    const { events, onEvent } = recorder();
    const brake = (['E', 'NE', 'NW', 'W', 'SW', 'SE'] as const).find((d) => equals(DIRS[d], { q: 0, r: -1 }))!;
    rounds(s, script(1, [[brake, null]]), 1, onEvent);
    const sh = s.shuttles[1];
    assert.deepEqual([sh.fuel, sh.licence, sh.stats.deliveries], [4, false, 1]);
    assert.ok(events.some((e) => e.type === 'delivery'));
  });

  it('a full turn of stopover in the belt gives 1 unit, up to 18', () => {
    const s = bare();
    Object.assign(s.shuttles[0], { pos: beltHex(2, 2)!, atStation: false, fuel: 16 });
    rounds(s, stayer, 4);
    assert.equal(s.shuttles[0].fuel, 18);
    assert.equal(s.shuttles[0].stats.emergencyRefuels, 2);
  });

  it('no emergency refuelling on the inner rings', () => {
    const s = bare();
    Object.assign(s.shuttles[0], { pos: ringHexes(3)[0], atStation: false, fuel: 6 });
    rounds(s, stayer, 3);
    assert.equal(s.shuttles[0].fuel, 6);
  });

  it('a decision with one option is not asked: an empty tank in the belt', () => {
    const s = bare();
    Object.assign(s.shuttles[0], { pos: beltHex(2, 2)!, atStation: false, fuel: 0 });
    const asked: number[] = [];
    rounds(s, agent((d, st) => (asked.push(d.player), stayer.decide(d, st))), 1);
    assert.ok(!asked.includes(0));
    assert.equal(s.shuttles[0].fuel, 1);
  });
});

describe('variants outside the rules', () => {
  it('raise by 1 credit with a table 10, 11, 12…, keeping the setup fares 10, 13, 16', () => {
    const fares = Array.from({ length: 55 }, (_, i) => 10 + i);
    const s = createGame({ players: 2, seed: 7, variant: { fares, setupLevels: [0, 0, 3, 3, 6, 6] } });
    assert.deepEqual([...new Set(s.outposts.map((o) => s.variant.fares[o.level]))].sort(), [10, 13, 16]);
    const at = beltHex(11, 2)!;
    s.outposts = [{ hex: at, level: 3 }];
    rounds(s, stayer, 1); // the Earth at 11 o'clock: sector 11 raised
    assert.equal(s.variant.fares[s.outposts[0].level], 14);
  });

  it('can switch the raises off, and leave the rules untouched by default', () => {
    const s = createGame({ players: 2, seed: 7, variant: { raises: false } });
    const before = s.outposts.map((o) => o.level);
    rounds(s, stayer, 6);
    assert.deepEqual(s.outposts.map((o) => o.level), before);
    const v = createGame().variant;
    assert.deepEqual(v.fares.slice(0, 12), [10, 13, 16, 20, 25, 32, 40, 50, 64, 80, 100, 125]);
    assert.deepEqual([v.setupLevels, v.raises, v.raiseSectors, v.raiseBy], [[0, 0, 1, 2], true, 2, 'both-sides']);
  });

  it('raise 3 sectors per round by a marker: every sector once per 4 rounds', () => {
    const s = createGame({ players: 2, seed: 7, variant: { raiseSectors: 3, raiseBy: 'marker' } });
    s.outposts = Array.from({ length: 12 }, (_, i) => ({ hex: beltHex(i + 1, 2)!, level: 0 }));
    rounds(s, stayer, 1);
    assert.deepEqual(s.outposts.map((o) => o.level), [0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 1, 1]);
    rounds(s, stayer, 3);
    assert.ok(s.outposts.every((o) => o.level === 1));
  });

  it('a marker over 2 sectors raises the same sectors as the Earth', () => {
    const a = createGame({ players: 3, seed: 9, variant: { raiseBy: 'earth' } });
    const b = createGame({ players: 3, seed: 9, variant: { raiseBy: 'marker' } });
    rounds(a, stayer, 13);
    rounds(b, stayer, 13);
    assert.deepEqual(a.outposts, b.outposts);
  });

  it('can set the number of orbits', () => {
    assert.equal(runGame(createGame({ players: 2, variant: { orbits: 7 } }), stayer).rounds, 42);
  });
});

describe('whole games', () => {
  it('random play keeps every rule invariant and is reproducible', () => {
    for (let players = 2; players <= 5; players++) {
      for (let seed = 0; seed < 25; seed++) {
        const s = createGame({ players, seed });
        let paid = 0;
        const out = runGame(s, randomAgent(1000 + seed), {
          onEvent: (e) => {
            if (e.type === 'service') paid += e.fare;
            for (const sh of s.shuttles) {
              assert.ok(sh.fuel >= length(sh.v) && sh.fuel <= FULL_TANK, 'fuel within 0–18 and at least the speed');
              assert.ok(ring(sh.pos) >= 2 && ring(sh.pos) <= 6);
            }
            if (e.type !== 'service') assert.equal(s.outposts.length, 4 * players); // the new one follows the service
          },
        });
        assert.equal(out.rounds, s.rounds);
        assert.equal(out.credits.reduce((a, b) => a + b, 0), paid);
        assert.deepEqual(runGame(createGame({ players, seed }), randomAgent(1000 + seed)), out);
      }
    }
  });

  it('the smart Navigator earns credits; belt legs take a hop of 1 hex in 1 round for 2 fuel', () => {
    const out = runGame(createGame({ players: 2, seed: 5, variant: { orbits: 2 } }), navigator(SMART_NAVIGATOR));
    assert.ok(out.credits.every((c) => c > 0));
    const from = beltHex(5, 5)!;
    const next = beltHex(5, 6)!;
    assert.equal(length({ q: next.q - from.q, r: next.r - from.r }), 1);
    const legs = beltLegs(from);
    assert.deepEqual(legs.get((next.q + 8) * 17 + next.r + 8), { rounds: 1, fuel: 2 });
    assert.ok(legs.size > 40);
  });

  it('the aware Navigator leaves an outpost to the one who arrives first', () => {
    const [rich, poor] = [beltHex(5, 5)!, beltHex(8, 5)!];
    const s = createGame({ players: 2, seed: 5 });
    s.outposts = [{ hex: rich, level: 8 }, { hex: poor, level: 0 }];
    // Both at rest in the belt, player 0 much closer to the rich outpost.
    Object.assign(s.shuttles[0], { pos: beltHex(5, 2)!, atStation: false });
    Object.assign(s.shuttles[1], { pos: beltHex(7, 5)!, atStation: false });
    const targets = (options: NavigatorOptions) => {
      const first: (number | null)[] = [];
      const game = structuredClone(s);
      rounds(game, navigator({ ...options, onTarget: (p, key) => (first[p] ??= key) }), 1);
      return first;
    };
    assert.deepEqual(targets({}), [hexKey(rich), hexKey(rich)]);
    assert.deepEqual(targets(AWARE_NAVIGATOR), [hexKey(rich), hexKey(poor)]);
  });

  it('the Navigator earns credits and comes home', () => {
    const out = runGame(createGame({ players: 2, seed: 5 }), navigator());
    assert.ok(out.credits.every((c) => c > 0));
    assert.ok(out.stats.every((st) => st.services > 0));
  });
});

describe('raised sectors', () => {
  it('cover every sector twice per orbit: by the Earth and on the opposite side', () => {
    const state = createGame();
    const rounds = [1, 2, 3, 4, 5, 6].map((n) => raisedSectors(state, n));
    for (const sectors of rounds) {
      assert.equal(new Set(sectors).size, 4);
      assert.deepEqual(sectors.slice(2), sectors.slice(0, 2).map((s) => ((s + 5) % 12) + 1));
    }
    for (let s = 1; s <= 12; s++) assert.equal(rounds.flat().filter((x) => x === s).length, 2);
  });

  it('in a variant, the rules up to 0.7, are only the two by the Earth', () => {
    const state = createGame({ variant: { raiseBy: 'earth' } });
    assert.deepEqual([1, 2, 6].map((n) => raisedSectors(state, n)), [[11, 12], [9, 10], [1, 2]]);
  });
});
