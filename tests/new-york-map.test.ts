/** 紐約地圖 / The New York maps: shd.gg's game-map pixels, fitted onto real streets. */
import { describe, expect, it } from 'vitest';
import { NY_REGIONS } from '../src/data/map/new-york.ts';
import { metres } from '../src/data/map/merge.ts';
import { inRing } from '../src/data/map/places.ts';
import { missionZh } from '../src/i18n/loot.ts';

const region = (id: string) => NY_REGIONS.find((r) => r.id === id)!;
const place = (id: string, en: string) => region(id).places.find((p) => p.en === en)!;

describe('New York maps', () => {
  it('has each map\'s districts and main missions', () => {
    expect(region('manhattan').districts.map((d) => d.name).sort())
      .toEqual(['Battery Park', 'Civic Center', 'Financial District', 'Two Bridges']);
    expect(region('brooklyn').districts.map((d) => d.name).sort()).toEqual(['Brooklyn Heights', 'Dumbo']);
    expect(region('central-park').districts.map((d) => d.name).sort()).toEqual(['Central Park', 'Dakota District', 'Lincoln Square']);
    expect(NY_REGIONS.map((r) => r.places.filter((p) => p.kind === 'mission').length)).toEqual([5, 7, 7]);
  });

  // The fit is checked against places the game names after real buildings.
  // Game icons sit at an entrance or a corner, so a couple of hundred metres
  // from the building's own coordinates is expected; a broken fit is kilometres out.
  it('puts named real places near the real buildings', () => {
    const real: [string, string, [number, number]][] = [
      ['manhattan', 'Castle Clinton', [-74.01686, 40.70355]],
      ['manhattan', 'Doyers Street', [-73.99801, 40.71446]],
      ['manhattan', 'New York Federal Reserve', [-74.00863, 40.70834]],
      ['manhattan', 'City Hall', [-74.00594, 40.71274]],
      ['brooklyn', 'Clark Street', [-73.99308, 40.69747]],
      ['central-park', 'Lincoln Center', [-73.98350, 40.77250]],
      ['central-park', 'Natural History Museum of New York', [-73.97399, 40.78132]],
      ['central-park', 'One Columbus Circle', [-73.98270, 40.76820]],
    ];
    for (const [id, en, at] of real) {
      const p = place(id, en);
      expect(metres([p.lng, p.lat], at), en).toBeLessThan(300);
    }
  });

  it('keeps everything but Brooklyn\'s off-site missions and its settlement inside the open area', () => {
    const outside = NY_REGIONS.flatMap((r) => r.places.filter((p) => !inRing([p.lng, p.lat], r.area)).map((p) => p.en));
    expect(outside.sort()).toEqual(['Army Terminal', 'H5 Refinery', 'The Art Museum', 'The Bridge']);
  });

  it('finds today\'s New York loot missions on a map', () => {
    for (const name of ['Stranded Tanker', 'Pathway Park']) {
      expect(NY_REGIONS.some((r) => r.places.some((p) => p.kind === 'mission' && p.en === name)), name).toBe(true);
    }
    expect(missionZh('Stranded Tanker')).toBe('擱淺油輪');
  });
});
