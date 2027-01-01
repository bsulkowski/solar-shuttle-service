// The example game (example.md) is legal, and ends as the text says.

import assert from 'node:assert/strict';
import { test } from 'node:test';
import { replay } from '../examples/sample-game.ts';

test('the example game replays by the rules', () => {
  const { rounds } = replay();
  const last = rounds.at(-1)!.turns.at(-1)!.state;
  assert.equal(rounds.length, last.rounds);
  assert.deepEqual(last.shuttles.map((s) => s.credits), [354, 183, 198, 237]);
  assert.deepEqual(last.shuttles.map((s) => s.stats.services), [12, 8, 7, 7]);
  assert.deepEqual(last.shuttles.map((s) => s.stats.deliveries), [0, 0, 1, 0]);
});
