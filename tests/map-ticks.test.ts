/** 祭壇勾選 / One key per day; writing a day clears the others. */
import { describe, expect, it } from 'vitest';
import { setTicks, tickKey, ticksFor } from '../src/data/map/ticks.ts';

describe('altar ticks', () => {
  it('reads an absent day as nothing ticked', () => {
    expect(ticksFor({}, '2026-10-20')).toEqual([]);
  });

  it('writes a day sorted and unique, and drops earlier days only', () => {
    const c: Record<string, number[]> = { [tickKey('2026-10-19')]: [1, 2], 'broken-rain-beavers': [3] };
    setTicks(c, '2026-10-20', [5, 2, 5]);
    expect(c).toEqual({ [tickKey('2026-10-20')]: [2, 5], 'broken-rain-beavers': [3] });
  });
});

describe('ticks per event', () => {
  it('keeps each event under its own prefix', () => {
    const c: Record<string, number[]> = { [tickKey('2026-12-20')]: [4] };
    setTicks(c, '2026-12-20', [1, 3], 'polar-light:');
    expect(ticksFor(c, '2026-12-20')).toEqual([4]);
    expect(ticksFor(c, '2026-12-20', 'polar-light:')).toEqual([1, 3]);
    setTicks(c, '2026-12-21', [2], 'polar-light:');
    expect(c).toEqual({ [tickKey('2026-12-20')]: [4], [tickKey('2026-12-21', 'polar-light:')]: [2] });
  });
});
