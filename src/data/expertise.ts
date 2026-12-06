/**
 * 專精升級材料 / Expertise level 1→30 material costs, the level an item needs
 * before it can be upgraded to Prototype.
 *
 * Transcribed from a player-made table the user screenshotted on 2026-12-07
 * (`data/temp/`, not in the repo). Each base material climbs by a fixed step,
 * so it is stored as start + step over its levels; the three shared materials
 * are listed level by level. The table's own cumulative columns (770 / 1300 /
 * 2200 per weapon, 385 / 670 / 1100 per armor piece, 204 / 90 / 90 shared) are
 * pinned in tests/expertise.test.ts.
 *
 * Chinese names are the table's; 實戰 and 國土 are its short forms. English
 * names are the game's.
 */
import type { Bilingual } from './collectibles/types.ts';

export const MAX_EXPERTISE = 30;

export type MaterialId =
  | 'steel' | 'titanium' | 'receiver'
  | 'polycarbonate' | 'carbon' | 'fabric'
  | 'ceramics' | 'electronics' | 'filament'
  | 'recon' | 'shd' | 'exotic';

export const MATERIALS: Record<MaterialId, Bilingual> = {
  steel: { zh: '鋼鐵', en: 'Steel' },
  titanium: { zh: '鈦合金', en: 'Titanium' },
  receiver: { zh: '機匣零件', en: 'Receiver Components' },
  polycarbonate: { zh: '聚碳酸酯', en: 'Polycarbonate' },
  carbon: { zh: '碳纖維', en: 'Carbon Fiber' },
  fabric: { zh: '防禦性布料', en: 'Protective Fabric' },
  ceramics: { zh: '陶瓷碎片', en: 'Ceramics' },
  electronics: { zh: '電子元件', en: 'Electronics' },
  filament: { zh: '列印耗材', en: 'Printer Filament' },
  recon: { zh: '實戰', en: 'Field Recon Data' },
  shd: { zh: '國土', en: 'SHD Calibration' },
  exotic: { zh: '奇特零件', en: 'Exotic Components' },
};

/** A material bought at levels 1…`levels`, costing `start` then `+step` each level. */
interface Ramp { id: MaterialId; start: number; step: number; levels: number }

export type CategoryId = 'weapon' | 'armor' | 'skill';

export interface Category { id: CategoryId; name: Bilingual; ramps: Ramp[] }

export const CATEGORIES: Category[] = [
  {
    id: 'weapon', name: { zh: '武器', en: 'Weapon' },
    ramps: [
      { id: 'steel', start: 122, step: 16, levels: 5 },
      { id: 'titanium', start: 76, step: 12, levels: 10 },
      { id: 'receiver', start: 130, step: 20, levels: 10 },
    ],
  },
  {
    id: 'armor', name: { zh: '防具', en: 'Armor' },
    ramps: [
      { id: 'polycarbonate', start: 61, step: 8, levels: 5 },
      { id: 'carbon', start: 40, step: 6, levels: 10 },
      { id: 'fabric', start: 65, step: 10, levels: 10 },
    ],
  },
  {
    id: 'skill', name: { zh: '技能', en: 'Skill' },
    ramps: [
      { id: 'ceramics', start: 122, step: 16, levels: 5 },
      { id: 'electronics', start: 76, step: 12, levels: 10 },
      { id: 'filament', start: 130, step: 20, levels: 10 },
    ],
  },
];

/** Shared by all three categories, levels 8–30 ([recon, shd, exotic]). */
const SHARED: Record<number, [number, number, number]> = {
  8: [1, 0, 0], 9: [2, 0, 0], 10: [3, 0, 0], 11: [3, 0, 0], 12: [4, 0, 0],
  13: [5, 1, 1], 14: [5, 1, 1], 15: [6, 2, 2], 16: [7, 2, 2], 17: [7, 3, 3],
  18: [8, 3, 3], 19: [9, 4, 4], 20: [10, 4, 4], 21: [10, 5, 5], 22: [11, 5, 5],
  23: [12, 6, 6], 24: [12, 6, 6], 25: [13, 7, 7], 26: [14, 7, 7], 27: [14, 8, 8],
  28: [15, 8, 8], 29: [16, 9, 9], 30: [17, 9, 9],
};

export type Cost = Partial<Record<MaterialId, number>>;

/** What reaching `level` (from level − 1) costs. */
export function levelCost(cat: Category, level: number): Cost {
  const cost: Cost = {};
  for (const r of cat.ramps) {
    if (level <= r.levels) cost[r.id] = r.start + r.step * (level - 1);
  }
  const shared = SHARED[level];
  if (shared) {
    const [recon, shd, exotic] = shared;
    if (recon) cost.recon = recon;
    if (shd) cost.shd = shd;
    if (exotic) cost.exotic = exotic;
  }
  return cost;
}

/** Everything from level `from` up to `to`, times `count` items. */
export function rangeCost(cat: Category, from: number, to: number, count = 1): Cost {
  const total: Cost = {};
  for (let lv = from + 1; lv <= to; lv++) {
    for (const [id, n] of Object.entries(levelCost(cat, lv)) as [MaterialId, number][]) {
      total[id] = (total[id] ?? 0) + n * count;
    }
  }
  return total;
}

/**
 * 技能專精加成 / What each skill variant's expertise level raises, per level.
 * Keyed by the upstream variant name. Achilles Pulse is a Pulse, although the
 * screenshot's merged cells draw it at the top of the turret group.
 */
export const SKILL_BONUS: { skill: Bilingual; variants: { en: string; zh: string; stat: string; per: string }[] }[] = [
  { skill: { zh: '黏彈', en: 'Sticky Bomb' }, variants: [
    { en: 'Explosive Sticky Bomb', zh: '炸藥', stat: '傷害', per: '+1%' },
    { en: 'Burn Sticky Bomb', zh: '燃燒', stat: '燃燒傷害', per: '+1%' },
    { en: 'EMP Sticky Bomb', zh: '電磁脈衝', stat: '爆炸範圍', per: '+1%' },
  ] },
  { skill: { zh: '陷阱', en: 'Trap' }, variants: [
    { en: 'Repair Trap', zh: '修復', stat: '修復', per: '+1%' },
    { en: 'Shrapnel Trap', zh: '破片', stat: '傷害', per: '+1%' },
    { en: 'Shock Trap', zh: '電擊陷阱', stat: '電擊持續時間', per: '+1%' },
  ] },
  { skill: { zh: '誘餌', en: 'Decoy' }, variants: [
    { en: 'Decoy', zh: '全息干擾裝置', stat: '威脅', per: '+1%' },
  ] },
  { skill: { zh: '脈衝', en: 'Pulse' }, variants: [
    { en: 'Scanner Pulse', zh: '掃描', stat: '持續時間', per: '+1%' },
    { en: 'Remote Pulse', zh: '遙控', stat: '範圍', per: '+1%' },
    { en: 'Jammer Pulse', zh: '干擾', stat: '範圍', per: '+1%' },
    { en: 'Banshee Pulse', zh: '女妖', stat: '混亂持續時間', per: '+1%' },
    { en: 'Achilles Pulse', zh: '阿基里斯', stat: '傷害', per: '+1%' },
  ] },
  { skill: { zh: '機槍塔', en: 'Turret' }, variants: [
    { en: 'Assault Turret', zh: '突擊', stat: '傷害', per: '+1%' },
    { en: 'Incinerator Turret', zh: '焚燒', stat: '傷害', per: '+1%' },
    { en: 'Sniper Turret', zh: '狙擊', stat: '傷害', per: '+1%' },
    { en: 'Artillery Turret', zh: '重砲', stat: '傷害', per: '+1%' },
  ] },
  { skill: { zh: '蜂窩', en: 'Hive' }, variants: [
    { en: 'Restorer Hive', zh: '恢復', stat: '持續時間', per: '+1 秒' },
    { en: 'Stinger Hive', zh: '刺針', stat: '傷害', per: '+1%' },
    { en: 'Reviver Hive', zh: '復甦', stat: '範圍', per: '+1%' },
    { en: 'Booster Hive', zh: '強心', stat: '興奮效能', per: '+1%' },
    { en: 'Artificer Hive', zh: '巧匠', stat: '科技效能', per: '+1%' },
  ] },
  { skill: { zh: '化學物質發射器', en: 'Chem Launcher' }, variants: [
    { en: 'Reinforcer Chem Launcher', zh: '增強劑', stat: '持續時間', per: '+1%' },
    { en: 'Firestarter Chem Launcher', zh: '火種', stat: '傷害', per: '+1%' },
    { en: 'Riot Foam Chem Launcher', zh: '鎮暴泡沫', stat: '誘捕生命值', per: '+1%' },
    { en: 'Oxidizer Chem Launcher', zh: '氧化劑', stat: '傷害', per: '+1%' },
  ] },
  { skill: { zh: '螢火蟲', en: 'Firefly' }, variants: [
    { en: 'Blinder Firefly', zh: '致盲', stat: '致盲持續時間', per: '+1%' },
    { en: 'Burster Firefly', zh: '瞬發', stat: '傷害', per: '+1%' },
    { en: 'Demolisher Firefly', zh: '破壞', stat: '傷害', per: '+1%' },
  ] },
  { skill: { zh: '追蹤地雷', en: 'Seeker Mine' }, variants: [
    { en: 'Explosive Seeker Mine', zh: '爆破', stat: '傷害', per: '+1%' },
    { en: 'Airburst Seeker Mine', zh: '空爆', stat: '傷害', per: '+1%' },
    { en: 'Cluster Seeker Mine', zh: '集束', stat: '傷害', per: '+1%' },
    { en: 'Mender Seeker Mine', zh: '修護', stat: '治療', per: '+1%' },
  ] },
  { skill: { zh: '無人機', en: 'Drone' }, variants: [
    { en: 'Striker Drone', zh: '前鋒', stat: '前鋒傷害', per: '+1%' },
    { en: 'Defender Drone', zh: '守衛', stat: '傷害減免', per: '+1%' },
    { en: 'Bombardier Drone', zh: '轟擊', stat: '爆炸傷害', per: '+1%' },
    { en: 'Fixer Drone', zh: '修補', stat: '持續時間', per: '+1%' },
    { en: 'Tactician Drone', zh: '策士', stat: '掃描範圍', per: '+1%' },
  ] },
  { skill: { zh: '護盾', en: 'Shield' }, variants: [
    { en: 'Bulwark Shield', zh: '堡壘', stat: '啟動回復', per: '+1%' },
    { en: 'Crusader Shield', zh: '十字軍', stat: '啟動回復', per: '+1%' },
    { en: 'Deflector Shield', zh: '偏移', stat: '啟動回復', per: '+1%' },
    { en: 'Striker Shield', zh: '突襲者', stat: '回復', per: '+1%' },
  ] },
];
