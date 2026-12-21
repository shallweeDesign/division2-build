import { describe, expect, it } from 'vitest';
import { SEASONS } from '../src/data/events.ts';
import { statusOf } from '../src/ui/events-panel.ts';

describe('season events', () => {
  const events = SEASONS.flatMap((s) => s.events);

  it('has unique ids and real date ranges', () => {
    expect(new Set(events.map((e) => e.id)).size).toBe(events.length);
    for (const e of events) {
      expect(e.start, e.id).toMatch(/^\d{4}-\d{2}-\d{2}$/);
      expect(e.end >= e.start, e.id).toBe(true);
      expect(e.bonuses?.every((b) => b.zh && b.en) ?? true, e.id).toBe(true);
    }
  });

  it('runs Polar Light 12/17 → 1/7, across the new year', () => {
    const polar = events.find((e) => e.id === 'polar-light')!;
    expect(statusOf(polar, '2026-12-21')).toBe('live');
    expect(statusOf(polar, '2027-01-07')).toBe('live');
    expect(statusOf(polar, '2027-01-08')).toBe('ended');
  });
});
