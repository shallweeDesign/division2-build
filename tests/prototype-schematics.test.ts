import { describe, expect, it } from 'vitest';
import { SCHEMATIC_CACHES, STAT_EN } from '../src/data/prototype-schematics.ts';
import { missionZh } from '../src/i18n/loot.ts';

describe('prototype schematics', () => {
  it('has as many schematics per cache as the chart counts, and its chance is 1 in that many', () => {
    const counts = Object.fromEntries(SCHEMATIC_CACHES.map((c) => [c.id, c.schematics.length]));
    expect(counts).toEqual({
      'starter-gear': 5, 'starter-weapon': 4, 'advanced-gear': 13, 'advanced-weapon': 13, 'experimental-a': 11, 'experimental-b': 11,
    });
    for (const c of SCHEMATIC_CACHES.filter((c) => c.chance !== '100%')) {
      expect(parseFloat(c.chance)).toBeCloseTo(100 / c.schematics.length, 1);
    }
  });

  it('names each schematic once, and every stat it uses', () => {
    const names = SCHEMATIC_CACHES.flatMap((c) => c.schematics.map((s) => s.name));
    expect(new Set(names).size).toBe(names.length);
    for (const st of SCHEMATIC_CACHES.flatMap((c) => c.schematics.flatMap((s) => s.stats))) {
      if (st.kind === 'value') expect(st.stat).toBeUndefined();
      else expect(STAT_EN[st.stat!], st.stat).toBeTruthy();
    }
  });

  it('gives the D.C. missions that drop schematics their Chinese names', () => {
    const missions = SCHEMATIC_CACHES.flatMap((c) => c.schematics.flatMap((s) => s.extra))
      .filter((x) => x.kind === 'completion' && x.legendary).map((x) => x.name);
    expect(missions).toHaveLength(9);
    for (const m of missions) expect(missionZh(m), m).toBeTruthy();
  });
});
