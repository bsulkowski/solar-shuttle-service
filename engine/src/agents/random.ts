// The random agent: uniform over the legal options at each decision. It draws
// from its own seeded stream, so the engine's dice do not depend on it, and a
// game is reproducible from the two seeds.

import type { Agent } from '../decisions.ts';
import { createRng, nextInt } from '../random.ts';

export function randomAgent(seed: number): Agent {
  const rng = createRng(seed);
  return { decide: (decision) => nextInt(rng, decision.options.length) };
}
