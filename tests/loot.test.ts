/** 每日戰利品 / Parsing the ProtoTrack snapshot and naming what it lists. */
import { describe, expect, it } from 'vitest';
import { isStale, localClock, localDate, nextReset, parseLoot, rotationDate } from '../src/model/loot.ts';
import { cacheTypeZh, lootZh, missionZh } from '../src/i18n/loot.ts';
import { applyRows } from '../src/i18n/overrides.ts';

/** ProtoTrack's file as served on 2026-12-15 (rotation 2026-12-14). */
const SAMPLE = `Daily Escalation Target Loot
Date: 2026-12-14
Rotation: Weekly Escalation Rotation

Missions:
- Stranded Tanker: Measured Assembly
- ViewPoint Museum: Gila Guard
- Jefferson Trade Center: Hana-U Corporation
- Bank Headquarters: Badger Tuff
- DCD Headquarters: Urban Lookout

Vendor Caches:
- Weapons: Pistols
- Gear: Gloves

Talent Schematics:
- Shotgun Talent Schematic
- Body Armor Talent Schematic

Attribute Schematics:
- Advanced Gear Schematic
- Experimental Group A Schematic

Last updated: 2026-12-14 09:01
Source: ProtoTrack.gg
`;

describe('parseLoot', () => {
  it('reads the live shape', () => {
    const snap = parseLoot(SAMPLE)!;
    expect(snap.date).toBe('2026-12-14');
    expect(snap.rotation).toBe('Weekly Escalation Rotation');
    expect(snap.missions).toHaveLength(5);
    expect(snap.missions[0]).toEqual({ mission: 'Stranded Tanker', loot: 'Measured Assembly' });
    expect(snap.vendorCaches).toEqual([
      { type: 'Weapons', item: 'Pistols' },
      { type: 'Gear', item: 'Gloves' },
    ]);
    expect(snap.talentSchematics).toEqual(['Shotgun Talent Schematic', 'Body Armor Talent Schematic']);
    expect(snap.attributeSchematics).toEqual(['Advanced Gear Schematic', 'Experimental Group A Schematic']);
    expect(snap.lastChecked).toBe('2026-12-14 09:01');
    expect(snap.status).toBe('');
  });

  it('splits a mission row at its first colon only', () => {
    const snap = parseLoot(SAMPLE.replace('Gila Guard', 'Ortiz: Reficere'))!;
    expect(snap.missions[1]).toEqual({ mission: 'ViewPoint Museum', loot: 'Ortiz: Reficere' });
  });

  it('accepts Windows line endings', () => {
    expect(parseLoot(SAMPLE.replace(/\n/g, '\r\n'))!.missions).toHaveLength(5);
  });

  it('rejects a file whose core is missing', () => {
    expect(parseLoot(null)).toBeNull();
    expect(parseLoot('<!doctype html><title>502 Bad Gateway</title>')).toBeNull();
    expect(parseLoot(SAMPLE.replace('Date: 2026-12-14', 'Date: today'))).toBeNull();
    expect(parseLoot(SAMPLE.replace(/Missions:[\s\S]*?\n\n/, ''))).toBeNull();
  });

  it('drops malformed rows and tolerates missing extras', () => {
    const snap = parseLoot('Date: 2026-12-14\nMissions:\n- A: B\n- C\n- : D\n')!;
    expect(snap.missions).toEqual([{ mission: 'A', loot: 'B' }]);
    expect(snap.vendorCaches).toEqual([]);
    expect(snap.talentSchematics).toEqual([]);
    expect(snap.lastChecked).toBe('');
  });
});

describe('dates and times', () => {
  // The rotation turns over at 08:00 UTC, not at UTC midnight and not at the
  // 07:00 the source's own text claims; see DAILY_RESET_UTC_HOUR.
  it('names the rotation by the 08:00 UTC reset it began at', () => {
    expect(rotationDate(new Date('2026-10-10T07:59:00Z'))).toBe('2026-10-09');
    expect(rotationDate(new Date('2026-10-10T08:00:00Z'))).toBe('2026-10-10');
  });

  it('does not flag the current rotation as stale between UTC midnight and the reset', () => {
    const snap = parseLoot(SAMPLE)!;                          // date 2026-12-14
    expect(isStale(snap, new Date('2026-12-15T03:00:00Z'))).toBe(false);
    expect(isStale(snap, new Date('2026-12-15T07:59:00Z'))).toBe(false);
    expect(isStale(snap, new Date('2026-12-15T08:03:00Z'))).toBe(true);
  });

  it('finds the next reset, rolling to tomorrow once today\'s has passed', () => {
    expect(nextReset(new Date('2026-10-11T07:00:00Z')).toISOString()).toBe('2026-10-11T08:00:00.000Z');
    expect(nextReset(new Date('2026-10-11T08:00:00Z')).toISOString()).toBe('2026-10-12T08:00:00.000Z');
    expect(nextReset(new Date('2026-10-11T23:30:00Z')).toISOString()).toBe('2026-10-12T08:00:00.000Z');
  });

  it('shows 08:00 UTC as 16:00 in Taipei', () => {
    const at = new Date('2026-10-11T08:00:00Z');
    const offsetMin = -at.getTimezoneOffset();
    const local = new Date(Date.UTC(2026, 9, 11, 8, 0) + offsetMin * 60000);
    const hhmm = `${String(local.getUTCHours()).padStart(2, '0')}:${String(local.getUTCMinutes()).padStart(2, '0')}`;
    expect(localClock(at)).toBe(hhmm);
    if (offsetMin === 480) expect(localClock(at)).toBe('16:00');
  });

  it('dates the next reset on the local calendar', () => {
    const at = new Date(2026, 9, 12, 16, 0);                  // local time
    expect(`${localDate(at)} ${localClock(at)}`).toBe('2026-10-12 16:00');
  });
});

describe('loot names', () => {
  it('finds every target in today\'s sample, despite the missing trailing dot', () => {
    for (const { loot } of parseLoot(SAMPLE)!.missions) expect(lootZh(loot), loot).toBeTruthy();
    expect(lootZh('Walker, Harris & Co')).toBe(lootZh('Walker, Harris & Co.'));
  });

  // Every value the source published between 2026-09 and 2026-10-12 (its
  // commit history): brands, gear sets, weapon classes and, from 10-12, a
  // gear slot as a target ("Body Armor").
  it('names every target and cache the source has published so far', () => {
    const targets = ['Airaldi Holdings', 'China Light Industries', 'Concentrated Company', 'Edelweiss GPz',
      'Electrique', 'Foundry Bulwark', 'Grupo Sombra S.A.', 'Hana-U Corporation', 'Hard Wired', 'Heartbreaker',
      'Legatus S.p.A.', 'Ongoing Directive', 'Ortiz: Reficere', 'Overlord Armaments', 'Petrov Defense Group',
      'Pistol', 'Providence Defense', 'Refactor', 'SMG', 'Tip of the Spear', 'Tipping Scales', 'True Patriot',
      'Walker, Harris & Co', '5.11 Tactical', 'Rifle', 'Body Armor'];
    for (const n of targets) expect(lootZh(n), n).toBeTruthy();
    expect(lootZh('Body Armor')).toBe('胸甲');
    const caches = ['Backpacks', 'Chest Pieces', 'Gloves', 'Holsters', 'Assault Rifles', 'MMRs', 'Rifles', 'Shotguns'];
    for (const n of caches) expect(lootZh(n), n).toBeTruthy();
  });

  it('names the vendor caches', () => {
    for (const { type, item } of parseLoot(SAMPLE)!.vendorCaches) {
      expect(cacheTypeZh(type)).toBeTruthy();
      expect(lootZh(item)).toBeTruthy();
    }
  });

  it('leaves missions in English until the sheet names them', () => {
    expect(missionZh('Camp White Oak')).toBeUndefined();
    applyRows([['kind', 'key', 'zh-tw'], ['mission', 'Camp White Oak', '測試譯名']]);
    expect(missionZh('Camp White Oak')).toBe('測試譯名');
  });
});
