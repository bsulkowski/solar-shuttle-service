// The rules of versions 0.6 and 0.7, for the studies made with them: 6 outposts
// per player, raises only by the Earth, 36 rounds. Since version 0.8 the rules
// (and the defaults of the engine) differ; see RULES_VARIANT in src/state.ts.

import type { Variant } from '../src/state.ts';

export const RULES_07: Partial<Variant> = { setupLevels: [0, 0, 1, 1, 2, 2], raiseBy: 'earth', orbits: 6 };
