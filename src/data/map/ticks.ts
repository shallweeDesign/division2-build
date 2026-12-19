/**
 * 活動勾選 / Which event spots (Red Moon altars, Polar Light Polarizers) were
 * done today, kept in the player's data (`cloud/user-data.ts`) so they follow
 * a signed-in player between browsers.
 *
 * Stored under the collectibles map as `<prefix><day>`, the day being the
 * 08:00 UTC rotation date: a new day is simply a new, empty key. Writing a day
 * drops that event's other days, so the document never piles them up.
 */
export const TICK_PREFIX = 'red-moon-altars:';
export const tickKey = (day: string, prefix = TICK_PREFIX) => `${prefix}${day}`;

export function ticksFor(collectibles: Record<string, number[]>, day: string, prefix = TICK_PREFIX): number[] {
  return collectibles[tickKey(day, prefix)] ?? [];
}

/** Set one day's ticks in place, removing that event's other days. */
export function setTicks(collectibles: Record<string, number[]>, day: string, ticks: number[], prefix = TICK_PREFIX) {
  for (const k of Object.keys(collectibles)) if (k.startsWith(prefix) && k !== tickKey(day, prefix)) delete collectibles[k];
  collectibles[tickKey(day, prefix)] = [...new Set(ticks)].sort((a, b) => a - b);
}
