// Building blocks of the turn loop: dice, drawing outposts, docking.

import type { GameEvent } from './events.ts';
import { fare } from './fares.ts';
import { beltHex, equals, ring, type Hex } from './hex.ts';
import { rollDie } from './random.ts';
import { DELIVERY, FULL_TANK, type GameState, type Outpost } from './state.ts';

export type Emit = (event: GameEvent) => void;

/** A die roll: a forced result if one is waiting, otherwise from the generator. */
export function roll(state: GameState, sides: number): number {
  const forced = state.forced.shift();
  if (forced !== undefined) {
    if (!Number.isInteger(forced) || forced < 1 || forced > sides) throw new RangeError(`forced ${forced} on a d${sides}`);
    return forced;
  }
  return rollDie(state.rng, sides);
}

export function outpostAt(state: GameState, h: Hex): Outpost | undefined {
  return state.outposts.find((o) => equals(o.hex, h));
}

/**
 * Draws a hex for a new outpost with the d12 and d8 and places it: a 4 in an
 * odd sector, or a hex that already has an outpost, means rolling both dice again.
 */
export function drawOutpost(state: GameState, level: number): Outpost {
  for (;;) {
    const sector = roll(state, 12);
    const d8 = roll(state, 8);
    const h = beltHex(sector, d8);
    if (!h || outpostAt(state, h)) continue;
    const o = { hex: h, level };
    state.outposts.push(o);
    return o;
  }
}

/**
 * A shuttle has speed 0 on hex `at`: it docks there. At the Earth it goes to
 * the station, refuels to full and gets the licence card back; on an inner ring
 * with less than 4 fuel it gets the emergency delivery; on an outpost it
 * services it, if it holds the licence card.
 */
export function dock(state: GameState, player: number, at: Hex, emit: Emit): void {
  const s = state.shuttles[player];
  if (equals(at, state.earth)) {
    // A short action, like servicing: a touch-and-go stop is enough (#P4).
    const returned = !s.licence;
    if (!s.atStation) s.stats.earthReturns++;
    s.atStation = true;
    s.fuel = FULL_TANK;
    s.licence = true;
    emit({ type: 'earth-dock', player, fuel: s.fuel, licenceReturned: returned });
    return;
  }
  const k = ring(at);
  if (k === 2 || k === 3) {
    // Any stop counts, a touch-and-go stop too (#P7).
    if (s.fuel < DELIVERY) {
      s.fuel = DELIVERY;
      s.licence = false;
      s.stats.deliveries++;
      emit({ type: 'delivery', player, fuel: s.fuel });
    }
    return;
  }
  const o = outpostAt(state, at);
  if (!o) return;
  if (!s.licence) {
    // No licence, no service: the outpost stays (#P8).
    s.stats.unlicensed++;
    emit({ type: 'unlicensed', player, hex: at });
    return;
  }
  const paid = fare(o.level);
  s.credits += paid;
  s.stats.services++;
  s.stats.earned += paid;
  state.outposts.splice(state.outposts.indexOf(o), 1);
  emit({ type: 'service', player, hex: at, level: o.level, fare: paid });
  const fresh = drawOutpost(state, 0);
  emit({ type: 'outpost', hex: fresh.hex, level: fresh.level });
}
