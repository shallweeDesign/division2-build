/**
 * 品牌標籤 / The tags the brands page filters by: each one a handful of the
 * stats that brand and gear-set bonuses give, so "危防" finds every set with a
 * hazard-protection bonus at any piece count. A test keeps every bonus stat in
 * the dataset under some tag.
 */
import type { SetDef } from './types.ts';

export interface BrandTag {
  id: string;
  zh: string;
  en: string;
  stats: string[];
}

export const BRAND_TAGS: BrandTag[] = [
  {
    id: 'damage', zh: '傷害', en: 'Damage',
    stats: ['weapon-damage', 'assault-rifle-damage', 'lmg-damage', 'smg-damage', 'rifle-damage', 'marksman-rifle-damage',
      'shotgun-damage', 'pistol-damage', 'signature-weapon-damage', 'damage-to-armor', 'health-damage'],
  },
  { id: 'crit', zh: '爆擊／爆頭', en: 'Crit & headshot', stats: ['critical-hit-chance', 'critical-hit-damage', 'headshot-damage'] },
  {
    id: 'handling', zh: '武器操控', en: 'Handling',
    stats: ['weapon-handling', 'accuracy', 'stability', 'reload-speed', 'rate-of-fire', 'optimal-range'],
  },
  { id: 'ammo', zh: '彈藥', en: 'Ammo', stats: ['magazine-size', 'ammo-capacity'] },
  {
    id: 'armor', zh: '裝甲', en: 'Armor',
    stats: ['total-armor', 'armor-regeneration', 'armor-on-kill', 'health', 'health-on-kill'],
  },
  { id: 'hazard', zh: '危防', en: 'Hazard protection', stats: ['hazard-protection'] },
  {
    id: 'resist', zh: '抗性', en: 'Resistances',
    stats: ['explosive-resistance', 'pulse-resistance', 'disrupt-resistance', 'protection-from-elites'],
  },
  {
    id: 'skill', zh: '技能', en: 'Skills',
    stats: ['skill-damage', 'skill-haste', 'skill-duration', 'skill-health', 'skill-tier', 'skill-efficiency',
      'repair-skills', 'shield-health', 'explosive-damage'],
  },
  { id: 'status', zh: '狀態效果', en: 'Status effects', stats: ['status-effects', 'burn-damage', 'burn-duration'] },
  { id: 'threat', zh: '威脅度', en: 'Threat', stats: ['increased-threat'] },
];

const TAG_OF = new Map(BRAND_TAGS.flatMap((tag) => tag.stats.map((s) => [s, tag.id] as const)));

export const tagOfStat = (statId: string) => TAG_OF.get(statId) ?? null;

/** 套裝的標籤 / Every tag a set's bonuses touch, at any piece count. */
export function setTags(set: SetDef): Set<string> {
  const tags = new Set<string>();
  for (const tier of set.tiers) {
    for (const e of tier.entries) {
      const tag = e.kind === 'stat' ? tagOfStat(e.statId) : null;
      if (tag) tags.add(tag);
    }
  }
  return tags;
}
