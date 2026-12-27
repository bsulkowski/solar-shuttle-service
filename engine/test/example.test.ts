// The example game (example.md) is legal, and ends as the text says.

import assert from 'node:assert/strict';
import { test } from 'node:test';
import { replay } from '../examples/sample-game.ts';

test('the example game replays by the rules', () => {
  const { rounds } = replay();
  const last = rounds.at(-1)!.turns.at(-1)!.state;
  assert.equal(rounds.length, last.rounds);
  assert.deepEqual(last.shuttles.map((s) => s.credits), [243, 220, 285, 248]);
  assert.deepEqual(last.shuttles.map((s) => s.stats.services), [14, 14, 12, 12]);
  assert.deepEqual(last.shuttles.map((s) => s.stats.deliveries), [0, 0, 0, 1]);
});
