import { describe, expect, it } from 'vitest';
import { sets } from '../src/data/generated/game-data.json';
import { BRAND_TAGS, setTags, tagOfStat } from '../src/model/brand-tags.ts';
import type { SetDef } from '../src/model/types.ts';

const all = sets as unknown as SetDef[];

describe('brand tags', () => {
  it('puts every stat a set bonus gives under exactly one tag', () => {
    const stats = BRAND_TAGS.flatMap((tag) => tag.stats);
    expect(new Set(stats).size).toBe(stats.length);
    for (const s of all) for (const tier of s.tiers) for (const e of tier.entries) {
      if (e.kind === 'stat') expect(tagOfStat(e.statId), `${s.name}: ${e.statId}`).not.toBeNull();
    }
  });

  it('finds hazard protection on the brands that give it', () => {
    const hazard = all.filter((s) => setTags(s).has('hazard')).map((s) => s.name);
    expect(hazard).toContain('5.11 Tactical');
    expect(hazard).toContain('Gila Guard');
  });
});
