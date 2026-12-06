/** 專精材料 / The expertise tables must reproduce the source's cumulative columns. */
import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { CATEGORIES, MAX_EXPERTISE, SKILL_BONUS, levelCost, rangeCost } from '../src/data/expertise.ts';

const cat = (id: string) => CATEGORIES.find((c) => c.id === id)!;
const SHARED_TOTAL = { recon: 204, shd: 90, exotic: 90 };

describe('expertise costs', () => {
  it('matches the source table totals for 0 → 30', () => {
    expect(rangeCost(cat('weapon'), 0, MAX_EXPERTISE))
      .toEqual({ steel: 770, titanium: 1300, receiver: 2200, ...SHARED_TOTAL });
    expect(rangeCost(cat('armor'), 0, MAX_EXPERTISE))
      .toEqual({ polycarbonate: 385, carbon: 670, fabric: 1100, ...SHARED_TOTAL });
    expect(rangeCost(cat('skill'), 0, MAX_EXPERTISE))
      .toEqual({ ceramics: 770, electronics: 1300, filament: 2200, ...SHARED_TOTAL });
  });

  it('matches spot rows of the source table', () => {
    expect(levelCost(cat('weapon'), 1)).toEqual({ steel: 122, titanium: 76, receiver: 130 });
    expect(levelCost(cat('armor'), 10)).toEqual({ carbon: 94, fabric: 155, recon: 3 });
    expect(levelCost(cat('skill'), 30)).toEqual({ recon: 17, shd: 9, exotic: 9 });
    // Cumulative at 12 and 20, read off the table.
    expect(rangeCost(cat('weapon'), 0, 12)).toMatchObject({ recon: 13 });
    expect(rangeCost(cat('weapon'), 0, 20)).toMatchObject({ recon: 70, shd: 20, exotic: 20 });
  });

  it('scales by item count and starts from the current level', () => {
    expect(rangeCost(cat('armor'), 0, 30, 6)).toMatchObject({ fabric: 6600, recon: 1224 });
    expect(rangeCost(cat('weapon'), 29, 30)).toEqual({ recon: 17, shd: 9, exotic: 9 });
    expect(rangeCost(cat('weapon'), 30, 30)).toEqual({});
  });

  it('keys skill bonuses by real skill variants', () => {
    const real = new Set(readFileSync(new URL('../data/skills/skills.csv', import.meta.url), 'utf8')
      .split('\n').slice(1).map((l) => l.split(',')[0]!.trim()).filter(Boolean));
    const keys = SKILL_BONUS.flatMap((g) => g.variants.map((v) => v.en));
    expect(keys.filter((k) => !real.has(k))).toEqual([]);
  });
});
