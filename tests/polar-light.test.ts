/** 極光冷卻裝置 / The 20 Polarizers: complete, in order, each inside its own district. */
import { describe, expect, it } from 'vitest';
import { POLARIZERS, POLAR_LIGHT } from '../src/data/map/polar-light.ts';
import { NY_REGIONS } from '../src/data/map/new-york.ts';
import { inRing } from '../src/data/map/places.ts';

const manhattan = NY_REGIONS.find((r) => r.id === 'manhattan')!;

describe('Polar Light Polarizers', () => {
  it('lists 20 in order, approximate, with directions in both languages', () => {
    expect(POLARIZERS.map((p) => p.id)).toEqual(Array.from({ length: 20 }, (_, i) => `polarizer-${i + 1}`));
    for (const p of POLARIZERS) {
      expect(p.precision, p.id).toBe('approx');
      expect(p.where?.zh, p.id).toBeTruthy();
      expect(p.where?.en, p.id).toBeTruthy();
    }
    expect(POLAR_LIGHT.start < POLAR_LIGHT.end).toBe(true);
  });

  it('has the guides\' count per district', () => {
    const count = (d: string) => POLARIZERS.filter((p) => p.district === d).length;
    expect([count('Battery Park'), count('Civic Center'), count('Two Bridges'), count('Financial District')]).toEqual([5, 3, 7, 5]);
  });

  // The coordinate shift is a fit; this is its independent check.
  it('puts every pin inside the district its guide names', () => {
    for (const p of POLARIZERS) {
      const d = manhattan.districts.find((x) => x.name === p.district)!;
      expect(inRing([p.lng, p.lat], d.ring), p.id).toBe(true);
    }
  });
});
