/**
 * 天賦的固定加成 / Talents that are always on, as stat changes.
 *
 * Only talents with no condition at all are here — no trigger, timer, stack,
 * target or "while…". A conditional talent counted at full strength would
 * overstate every build that carries it, so those stay as wording only (the
 * owner's call, 2026-12-20). Each value is read off the talent's own wording
 * in the data set, which the test checks.
 *
 * Left out though unconditional:
 * - Glass Cannon: amplified damage is its own multiplier, not a stat.
 * - Escape Plan: movement speed has no stat to add to.
 * - Autentico: its bonuses are already in the weapon's base stats.
 * - Iron Grip: the data set says "+50% Weapon Handling", but the game's own
 *   wording is a hip-fire and blind-fire recoil penalty cut — a condition.
 *
 * So for now every entry is a weapon talent; gear talents go through the
 * same path (`addTalentEffects`) should one qualify.
 */
import type { Value } from '../model/types.ts';

export interface TalentEffect { statId: string; value: Value }

const p = (statId: string, n: number): TalentEffect => ({ statId, value: { n, percent: true } });

export const TALENT_EFFECTS: Record<string, TalentEffect[]> = {
  // "Receive +80% stability at the cost of -35% optimal range."
  'Near Sighted': [p('stability', 80), p('optimal-range', -35)],
  'Perfect Near Sighted': [p('stability', 100), p('optimal-range', -35)],
  // "Grants +18% weapon damage at the cost of -25% Stability and -25% Accuracy."
  'Unhinged': [p('weapon-damage', 18), p('stability', -25), p('accuracy', -25)],
  'Perfect Unhinged': [p('weapon-damage', 22), p('stability', -25), p('accuracy', -25)],
  // The named weapons' perfect versions of a weapon's own stat.
  'Perfect Allegro': [p('rate-of-fire', 12)],
  'Perfect Accurate': [p('accuracy', 30)],
  'Perfect Extra': [p('magazine-size', 30)],
  'Perfect Distance': [p('optimal-range', 25)],
  'Perfect Optimized': [p('weapon-handling', 20)],
};
