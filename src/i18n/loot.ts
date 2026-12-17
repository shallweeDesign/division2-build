/**
 * 每日戰利品譯名 / Names for the daily loot page.
 *
 * 任務名刻意留空，理由同 `skills.ts`：沒有可對照的來源確認官方譯名，寧可顯示英文。
 * 在 Google Sheet 以 `mission` 種類補上，鍵為來源的英文任務名（例如 `Camp White Oak`）。
 *
 * Mission names are deliberately empty for the same reason as `SKILL_ZH`: a
 * visibly English name beats a plausible wrong one. Fill them in from the
 * Google Sheet under kind `mission`, keyed by the source's English name.
 *
 * Loot words — targets and cache entries alike — are named from what
 * `resolveLoot` says they are, so a new wording for a known thing ("Body
 * Armor" for chest) gets its Chinese name with no table of its own.
 */
import { ITEM_ZH, SET_ZH, SLOT_ZH } from './names.ts';
import { looseKey, resolveLoot } from '../model/loot-vocab.ts';
import type { ModKind } from '../model/loot-vocab.ts';

export const MISSION_ZH: Record<string, string> = {
  // From the owner's screenshot of where Hard Wired pieces drop (2026-10-27).
  'Grand Washington Hotel': '華盛頓大飯店',
  'Jefferson Trade Center': '傑佛遜貿易中心',
  'Air & Space Museum': '航空及太空博物館',
  'Federal Emergency Bunker': '聯邦急難地下碉堡',
  'Lincoln Memorial': '林肯紀念堂',
  'Bank Headquarters': '銀行總部',
  // From a list the owner pasted (2026-10-27); where it words one of the six
  // above differently, the screenshot's wording stays.
  'ViewPoint Museum': '觀點博物館',
  'American History Museum': '美國歷史博物館',
  'Jefferson Plaza': '傑佛遜廣場',
  'Space Administration HQ': '航天局總部',
  'Potomac Event Center': '波托馬克活動中心',
  'DCD Headquarters': '疾管局總部',
  'Capitol Building': '國會大廈',
  'Manning National Zoo': '曼寧國家動物園',
  'The Pentagon': '五角大樓',
  'District Union Arena': '區域聯盟體育館',
  'Roosevelt Island': '羅斯福島',
  'Tidal Basin': '潮汐盆地',
  // New York, so the map lists it as not on the DC map (owner, 2026-12-15).
  'Stranded Tanker': '擱淺油輪',
  // Ubisoft's zh-TW news pages (2026-12-17): the White Oak intel file, and the
  // Echoes of Central Park launch post ("在紐約自然史博物館等著名地標完成任務").
  'Camp White Oak': '白橡木營地',
  'Natural History Museum of New York': '紐約自然史博物館',
  // Taiwanese players' Bahamut posts and guides naming them as they appear in
  // game (2026-12-17). Settlements drop the 聚落 they are written with.
  'Liberty Island': '自由島',
  'Wall Street': '華爾街',
  'The Tombs': '墳墓',
  'CERA Clinic': '災難應變署診所',
  'DUMBO Skate Park': '丹波滑板公園',
  'H5 Refinery': 'H5煉油廠',
  Haven: '避風港',
  'The Bridge': '大橋',
};

/** 補給箱類別 / Vendor cache categories, as the source words them. */
export const CACHE_TYPE_ZH: Record<string, string> = {
  Weapons: '武器',
  Gear: '裝備',
};

/** 武器類別 / By the dataset's `weaponType`, as in the planner. */
const WEAPON_TYPE_ZH: Record<string, string> = {
  'Assault Rifle': '突擊步槍',
  LMG: '輕機槍',
  'Marksman Rifle': '射手步槍',
  Pistol: '手槍',
  Rifle: '步槍',
  Shotgun: '霰彈槍',
  SMG: '衝鋒槍',
};

/** 模組類別 / As the game's zh-TW client names them (confirmed by the owner, 2026-10-14). */
const MOD_ZH: Record<ModKind, string> = {
  gear: '裝備模組',
  skill: '技能配件',
};

/** 依寬鬆鍵查表 / Look a name up by its loose key (see `looseKey`). */
function lookup(map: Record<string, string>, name: string): string | undefined {
  if (map[name]) return map[name];
  const key = looseKey(name);
  for (const [k, v] of Object.entries(map)) if (looseKey(k) === key) return v;
  return undefined;
}

/** 戰利品名 / The Chinese name for any loot word, target or cache entry. */
export function lootZh(word: string): string | undefined {
  const ref = resolveLoot(word);
  switch (ref.kind) {
    case 'set': return SET_ZH[ref.name] ?? ITEM_ZH[ref.name];
    case 'weapon': return WEAPON_TYPE_ZH[ref.weaponType];
    case 'slot': return SLOT_ZH[ref.slot];
    case 'mod': return MOD_ZH[ref.mod];
    default: return undefined;
  }
}

export const missionZh = (name: string) => lookup(MISSION_ZH, name);
export const cacheTypeZh = (name: string) => lookup(CACHE_TYPE_ZH, name);
