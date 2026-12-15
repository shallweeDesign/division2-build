/**
 * 每日戰利品 / Today's targeted loot, as published by ProtoTrack.
 *
 * https://prototrack.gg/target-loot/target-loot.php keeps the rotation and
 * writes it to a small plain-text file, `target-loot-current.txt`. That file
 * has no CORS header, so a browser on our domain cannot read it; the
 * `loot-relay` workflow copies it verbatim to the `loot-data` branch, and the
 * page reads the copy from raw.githubusercontent.com, which allows any origin.
 * It is read live rather than baked in: it changes daily, and a copy in the
 * bundle would be stale by the next morning.
 *
 * Nothing here trusts the shape. The file belongs to someone else and can
 * change without notice, so `parseLoot` keeps what it recognises and returns
 * null when the core of it — the date and the mission list — is gone.
 */

/** What the page reads: the relay's copy. */
export const LOOT_URL = 'https://raw.githubusercontent.com/shallweeDesign/division2-build/loot-data/target-loot-current.txt';
/** The file the relay copies. */
export const LOOT_SOURCE_URL = 'https://prototrack.gg/target-loot/target-loot-current.txt';
export const LOOT_PAGE = 'https://prototrack.gg/target-loot/target-loot.php';

const TIMEOUT_MS = 8000;

export interface LootMission { mission: string; loot: string }
export interface VendorCache { type: string; item: string }

export interface LootSnapshot {
  /** The rotation's own date, `YYYY-MM-DD`. */
  date: string;
  rotation: string;
  missions: LootMission[];
  vendorCaches: VendorCache[];
  talentSchematics: string[];
  attributeSchematics: string[];
  /** `ok` when the source considers today's snapshot current. ProtoTrack's file has none. */
  status: string;
  lastChecked: string;
  note: string;
}

/** `Name: value` → `[Name, value]`, split at the first colon only ("Ortiz: Reficere"). */
function pair(line: string): [string, string] | null {
  const i = line.indexOf(':');
  return i > 0 ? [line.slice(0, i).trim(), line.slice(i + 1).trim()] : null;
}

/**
 * 驗證並整理 / Read the plain-text file: `Key: value` lines, and headings
 * (`Missions:`) followed by `- ` items. Keep the parts we recognise; null if
 * the core is missing.
 */
export function parseLoot(text: unknown): LootSnapshot | null {
  if (typeof text !== 'string') return null;
  const fields: Record<string, string> = {};
  const lists: Record<string, string[]> = {};
  let list: string[] | null = null;
  for (const raw of text.split(/\r?\n/)) {
    const line = raw.trim();
    if (!line) continue;
    if (line.startsWith('-')) { list?.push(line.slice(1).trim()); continue; }
    const kv = pair(line);
    // The title line, or anything else we do not know, ends the current list.
    if (!kv) { list = null; continue; }
    const key = kv[0].toLowerCase();
    if (kv[1]) { fields[key] = kv[1]; list = null; } else list = lists[key] = [];
  }

  const date = fields.date ?? '';
  if (!/^\d{4}-\d{2}-\d{2}$/.test(date)) return null;

  const pairs = (key: string) => (lists[key] ?? []).map(pair).filter((p): p is [string, string] => !!p && !!p[0] && !!p[1]);
  const missions = pairs('missions').map(([mission, loot]) => ({ mission, loot }));
  if (!missions.length) return null;

  return {
    date,
    rotation: fields.rotation ?? '',
    missions,
    vendorCaches: pairs('vendor caches').map(([type, item]) => ({ type, item })),
    talentSchematics: (lists['talent schematics'] ?? []).filter(Boolean),
    attributeSchematics: (lists['attribute schematics'] ?? []).filter(Boolean),
    status: '',
    lastChecked: fields['last updated'] ?? '',
    note: '',
  };
}

/**
 * 每日重置 / The game's daily reset, 08:00 UTC, which is when the targeted loot
 * rotates.
 *
 * Observed on the previous source (Raigulus) in 2026-10, and confirmed by
 * ProtoTrack's own "Next reset · 08:00 UTC". ProtoTrack's `Last updated` is
 * not UTC (09:01 for a file modified at 08:01 GMT), so it is shown as given
 * and never used for timing.
 */
export const DAILY_RESET_UTC_HOUR = 8;

const HOUR_MS = 3600 * 1000;

/** 輪替日 / The rotation `now` falls in, named by the UTC date it began on. */
export const rotationDate = (now = new Date()) =>
  new Date(now.getTime() - DAILY_RESET_UTC_HOUR * HOUR_MS).toISOString().slice(0, 10);

/**
 * 是否過期 / The snapshot predates the current rotation. Right after a reset
 * the source takes a few minutes to catch up, so this is briefly true then —
 * which is accurate: the list on screen is yesterday's until it does.
 */
export const isStale = (snap: LootSnapshot, now = new Date()) => snap.date < rotationDate(now);

/** 下次重置 / The next daily reset after `now`. */
export function nextReset(now = new Date()): Date {
  const d = new Date(Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), now.getUTCDate(), DAILY_RESET_UTC_HOUR));
  if (d.getTime() <= now.getTime()) d.setUTCDate(d.getUTCDate() + 1);
  return d;
}

/** 本地時鐘 / `HH:MM` on the reader's own clock. */
export const localClock = (d: Date) =>
  `${String(d.getHours()).padStart(2, '0')}:${String(d.getMinutes()).padStart(2, '0')}`;

/** 本地日期 / `YYYY-MM-DD` on the reader's own calendar. */
export const localDate = (d: Date) =>
  `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;

let cached: Promise<LootSnapshot | null> | null = null;

/**
 * 抓取 / Fetch once per page load and share the promise, so switching tabs
 * back and forth does not refetch. A failure is not cached: `retry` clears it.
 */
export function loadLoot(url = LOOT_URL): Promise<LootSnapshot | null> {
  if (cached) return cached;
  cached = (async () => {
    const abort = new AbortController();
    const timer = setTimeout(() => abort.abort(), TIMEOUT_MS);
    try {
      const res = await fetch(url, { signal: abort.signal, cache: 'no-store' });
      if (!res.ok) return null;
      return parseLoot(await res.text());
    } catch {
      return null;
    } finally {
      clearTimeout(timer);
    }
  })();
  void cached.then((snap) => { if (!snap) cached = null; });
  return cached;
}
