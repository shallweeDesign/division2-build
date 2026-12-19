/**
 * 原型設計圖 / Prototype attribute schematics and where they come from, TU31.
 *
 * Transcribed from "The Division 2: Prototype Attribute Schematic Sources
 * [Y8S4/TU31 updated]" (compiled by dognuttzz from in-game values and the
 * official patch notes sheet), which the owner screenshotted from r/thedivision
 * on 2026-12-19. Sources the chart strikes through (Countdown and Retaliation
 * on Heroic, no longer dropping them) are left out.
 *
 * Schematic names stay English: there is no source for their Chinese names yet.
 * Stats are keyed by the dataset's stat ids so the Chinese comes from `STAT_ZH`.
 */
import type { Bilingual } from './collectibles/types.ts';

export const SCHEMATIC_SOURCE = {
  season: 'Y8S4 / TU31',
  chart: 'Prototype Attribute Schematic Sources (compiled by dognuttzz)',
  post: 'https://www.reddit.com/r/thedivision/',
};

/**
 * `schematic`: fixed on the item. `attribute`: replaces one of its attributes.
 * `value`: raises one of its values, by the share given (Relative Value Replacement).
 */
export type SlotKind = 'schematic' | 'attribute' | 'value';

export interface SlotStat {
  kind: SlotKind;
  /** Stat id; absent for a `value` slot. */
  stat?: string;
  pve: string;
  pvp: string;
}

export interface ExtraSource {
  kind: 'completion' | 'guardian';
  /** Mission or raid (English, the key `missionZh` uses), or the Guardian's name. */
  name: string;
  legendary?: boolean;
  chance: string;
}

export interface Schematic {
  name: string;
  /** What it fits, as the chart words it: `Any Weapon`, `Gearset (Mask)`, `Pistol`… */
  fits: string;
  icon: 'brandset' | 'gearset' | 'weapon' | 'any';
  stats: SlotStat[];
  extra: ExtraSource[];
}

export interface SchematicCache {
  id: string;
  name: Bilingual;
  /** The cache's name in the chart, after "Cache:". */
  cache: string;
  /** The chart's two price columns, in its order; null where it shows a dash. */
  price: [number, number | null];
  /** Chance per schematic when the cache is opened. */
  chance: string;
  expertise: number;
  dz: boolean;
  schematics: Schematic[];
}

/** 屬性英文名 / The chart's names for the stats it uses; Chinese comes from `STAT_ZH`. */
export const STAT_EN: Record<string, string> = {
  'accuracy': 'Accuracy',
  'armor': 'Armor',
  'armor-on-kill': 'Armor on Kill',
  'armor-regeneration': 'Armor Regen',
  'assault-rifle-damage': 'Assault Rifle Damage',
  'augment-efficiency': 'Augment Efficiency',
  'critical-hit-chance': 'Critical Hit Chance',
  'critical-hit-damage': 'Critical Hit Damage',
  'damage-to-armor': 'Damage to Armor',
  'dtoc': 'DMG to Target Out of Cover',
  'explosive-resistance': 'Explosive Resistance',
  'hazard-protection': 'Hazard Protection',
  'headshot-damage': 'Headshot Damage',
  'health': 'Health',
  'incoming-repairs': 'Incoming Repairs',
  'lmg-damage': 'LMG Damage',
  'magazine-size': 'Magazine Size',
  'marksman-rifle-damage': 'Marksman Rifle Damage',
  'optimal-range': 'Optimal Range',
  'pistol-damage': 'Pistol Damage',
  'protection-from-elites': 'Protection from Elites',
  'rate-of-fire': 'Rate of Fire',
  'reload-speed': 'Reload Speed',
  'repair-skills': 'Repair Skills',
  'rifle-damage': 'Rifle Damage',
  'shotgun-damage': 'Shotgun Damage',
  'skill-damage': 'Skill Damage',
  'skill-efficiency': 'Skill Efficiency',
  'skill-haste': 'Skill Haste',
  'smg-damage': 'SMG Damage',
  'stability': 'Stability',
  'status-effects': 'Status Effects',
  'swap-speed': 'Swap Speed',
  'weapon-handling': 'Weapon Handling',
};

const s = (stat: string, pve: string, pvp: string): SlotStat => ({ kind: 'schematic', stat, pve, pvp });
const a = (stat: string, pve: string, pvp: string): SlotStat => ({ kind: 'attribute', stat, pve, pvp });
const v = (pve: string): SlotStat => ({ kind: 'value', pve, pvp: '0.0%' });
const done = (name: string, legendary = false): ExtraSource => ({ kind: 'completion', name, legendary, chance: '100%' });
const guardian = (name: string): ExtraSource => ({ kind: 'guardian', name, chance: '30%' });

const item = (name: string, fits: string, stats: SlotStat[], extra: ExtraSource[] = []): Schematic => ({
  name, fits, stats, extra,
  icon: fits === 'Any' ? 'any' : fits.includes('Brandset') ? 'brandset' : fits.includes('Gearset') ? 'gearset' : 'weapon',
});

export const SCHEMATIC_CACHES: SchematicCache[] = [
  {
    id: 'starter-gear',
    name: { zh: '入門裝備設計圖', en: 'Starter Pack Gear' },
    cache: 'Starter Pack Gear Schematic',
    price: [7, null], chance: '100%', expertise: 0, dz: false,
    schematics: [
      item('Patch Job', 'Any Brandset', [a('repair-skills', '+15.0%', '+20.0%')]),
      item('Shelter', 'Any Brandset', [a('hazard-protection', '+7.5%', '+10.0%')]),
      item('Payout', 'Any Gearset', [a('critical-hit-damage', '+9.0%', '+12.0%')]),
      item('Boxcars', 'Any Gearset', [a('critical-hit-chance', '+4.5%', '+6.0%')]),
      item('Vouchsafe', 'Any Gearset', [a('hazard-protection', '+7.5%', '+10.0%')]),
    ],
  },
  {
    id: 'starter-weapon',
    name: { zh: '入門武器設計圖', en: 'Starter Pack Weapon' },
    cache: 'Starter Pack Weapon Schematic',
    price: [7, null], chance: '100%', expertise: 0, dz: false,
    schematics: [
      item('Spitfire', 'Any Weapon', [s('rate-of-fire', '+2.5%', '0.0%')]),
      item('Rocksteady', 'Any Weapon', [v('70.0%'), v('70.0%')]),
      item('Snipe Hunt', 'Any Weapon', [a('critical-hit-damage', '+8.0%', '+10.0%')]),
      item('Birder', 'Any Weapon', [a('critical-hit-chance', '+7.0%', '+9.5%')]),
    ],
  },
  {
    id: 'advanced-gear',
    name: { zh: '進階裝備設計圖', en: 'Advanced Gear' },
    cache: 'Advanced Gear Schematic',
    price: [20, 110], chance: '7.69%', expertise: 10, dz: true,
    schematics: [
      item('Jackpot', 'Any Brandset', [a('critical-hit-damage', '+13.5%', '+12.0%'), a('critical-hit-chance', '+6.8%', '+6.0%')]),
      item('Blast Shield', 'Any Brandset', [s('explosive-resistance', '+2.6%', '0.0%')]),
      item('Tribulation', 'Any Brandset', [s('status-effects', '+2.6%', '0.0%')]),
      item('Blackjack', 'Any Gearset', [s('critical-hit-damage', '+2.6%', '0.0%')]),
      item('Vigor', 'Any Gearset', [s('health', '+4,260', '0')]),
      item('Blue Collar', 'Any Gearset', [a('protection-from-elites', '+3.0%', '+2.5%'), v('80.0%')]),
      item('Margins', 'Any Gearset', [a('skill-efficiency', '+3.8%', '+2.0%'), v('80.0%')]),
      item('Deep Pockets', 'Gearset (Backpack)', [s('armor', '+38,250', '0'), a('magazine-size', '+6.0%', '+2.0%')], [done('Dark Hours')]),
      item('Last Bastion', 'Gearset (Body Armor)', [s('armor', '+38,250', '0'), a('incoming-repairs', '+9.4%', '+10.0%')], [done('Space Administration HQ', true)]),
      item('Steady Grip', 'Gearset (Gloves)', [s('armor', '+38,250', '0'), a('weapon-handling', '+9.0%', '+8.0%')], [done('Paradise Lost')]),
      item('Ready Response', 'Gearset (Holster)', [s('armor', '+38,250', '0'), a('swap-speed', '+6.8%', '+2.0%')], [done('Broken Rain')]),
      item('Tuner', 'Gearset (Kneepads)', [s('armor', '+38,250', '0'), a('augment-efficiency', '+12.0%', '+0.2%')], [done('ViewPoint Museum', true)]),
      item('Blight Ward', 'Gearset (Mask)', [s('armor', '+38,250', '0'), a('hazard-protection', '+11.3%', '+10.0%')], [done('Iron Horse')]),
    ],
  },
  {
    id: 'advanced-weapon',
    name: { zh: '進階武器設計圖', en: 'Advanced Weapon' },
    cache: 'Advanced Weapon Schematic',
    price: [20, 110], chance: '7.69%', expertise: 10, dz: true,
    schematics: [
      item('Reliant', 'Any Weapon', [a('critical-hit-damage', '+12.0%', '+10.0%'), v('80.0%')]),
      item('Tilt', 'Any Weapon', [a('critical-hit-chance', '+11.0%', '+9.5%'), v('80.0%')]),
      item('Rifleman', 'Any Weapon', [s('critical-hit-damage', '+7.0%', '0.0%')]),
      item('Buzzsaw', 'Any Weapon', [s('swap-speed', '+10.5%', '0.0%'), a('status-effects', '+27.0%', '+8.0%')]),
      item('Knightfall', 'Any Weapon', [s('damage-to-armor', '+4.0%', '0.0%'), v('80.0%')]),
      item('Exposure', 'Any Weapon', [s('dtoc', '+7.0%', '0.0%')]),
      item('Bountiful Assault', 'Assault Rifle', [s('assault-rifle-damage', '+10.5%', '0.0%'), a('magazine-size', '+14.0%', '+12.5%')], [done('Tidal Basin', true)]),
      item('Swift Suppression', 'Light Machinegun', [s('lmg-damage', '+10.5%', '0.0%'), a('reload-speed', '+13.5%', '+12.0%')], [done('Manning National Zoo', true)]),
      item('Steady Precision', 'Marksman Rifle', [s('marksman-rifle-damage', '+10.5%', '0.0%'), a('stability', '+13.5%', '+12.0%')], [done('Grand Washington Hotel', true)]),
      item('Vampire Draw', 'Pistol', [s('pistol-damage', '+10.5%', '0.0%'), a('armor-on-kill', '+21,302', '+18,935')], [done('Air & Space Museum', true)]),
      item('Prickly Sting', 'Rifle', [s('rifle-damage', '+10.5%', '0.0%'), a('headshot-damage', '+12.0%', '+10.0%')], [done('Capitol Building', true)]),
      item('Bountiful Breach', 'Shotgun', [s('shotgun-damage', '+10.5%', '0.0%'), a('magazine-size', '+14.0%', '+12.5%')], [done('Roosevelt Island', true)]),
      item('Violent Rush', 'Sub Machine Gun', [s('smg-damage', '+10.5%', '0.0%'), a('critical-hit-damage', '+12.0%', '+10.0%')], [done('District Union Arena', true)]),
    ],
  },
  {
    id: 'experimental-a',
    name: { zh: '實驗 A 組設計圖', en: 'Experimental Group A' },
    cache: 'Experimental Group A Schematic',
    price: [39, 225], chance: '9.09%', expertise: 30, dz: true,
    schematics: [
      item('Safeguard', 'Any Brandset', [s('hazard-protection', '+3.5%', '0.0%'), v('100.0%')]),
      item('Working Class', 'Any Brandset', [a('protection-from-elites', '+4.0%', '+2.5%'), a('hazard-protection', '+15.0%', '+10.0%')]),
      item('Optimizer', 'Any Brandset', [s('critical-hit-damage', '+3.5%', '0.0%'), s('augment-efficiency', '+6.0%', '0.0%')]),
      item('Backup', 'Any Gearset', [s('repair-skills', '+7.0%', '0.0%'), a('skill-efficiency', '+5.0%', '+2.0%'), v('100.0%')], [guardian('Rick')]),
      item('Braincase', 'Any Weapon', [s('headshot-damage', '+18.0%', '0.0%')]),
      item('Elegance', 'Any Weapon', [s('weapon-handling', '+8.0%', '0.0%'), s('magazine-size', '+11.0%', '0.0%')]),
      item('Castigation', 'Any Weapon', [s('damage-to-armor', '+5.0%', '0.0%'), a('dtoc', '+12.0%', '+10.0%'), v('100.0%')], [guardian('Hollow')]),
      item('Defiance', 'Any Weapon', [s('protection-from-elites', '+8.0%', '0.0%'), a('hazard-protection', '+36.0%', '+20.0%'), v('100.0%')], [guardian('Mire')]),
      item('Swift Assault', 'Assault Rifle', [s('swap-speed', '+14.0%', '0.0%'), s('skill-haste', '+9.0%', '0.0%')]),
      item('Healthy Suppression', 'Light Machinegun', [s('armor-regeneration', '+4,163', '0'), s('hazard-protection', '+9.0%', '0.0%')]),
      item('Hazmat Rush', 'Sub Machine Gun', [s('rate-of-fire', '+5.0%', '0.0%'), s('hazard-protection', '+9.0%', '0.0%')]),
    ],
  },
  {
    id: 'experimental-b',
    name: { zh: '實驗 B 組設計圖', en: 'Experimental Group B' },
    cache: 'Experimental Group B Schematic',
    price: [39, 225], chance: '9.09%', expertise: 30, dz: true,
    schematics: [
      item('Apogee', 'Any', [v('80.0%'), v('80.0%'), v('80.0%')], [guardian('Thorn')]),
      item('Mechanism', 'Any', [v('100.0%'), v('100.0%')], [guardian('Vulture')]),
      item('Harvester', 'Any Brandset', [s('armor-on-kill', '+5,680', '0'), a('incoming-repairs', '+12.5%', '+10.0%'), v('100.0%')], [guardian('Specter')]),
      item('Supercharge', 'Any Gearset', [s('skill-damage', '+3.5%', '0.0%')]),
      item('Nimble', 'Any Gearset', [a('weapon-handling', '+12.0%', '+8.0%'), a('headshot-damage', '+15.0%', '+10.0%')]),
      item('Cornucopia', 'Any Weapon', [s('rate-of-fire', '+5.0%', '0.0%'), a('magazine-size', '+11.0%', '+12.5%')]),
      item('Affliction', 'Any Weapon', [s('status-effects', '+9.0%', '0.0%'), s('skill-efficiency', '+9.0%', '0.0%')]),
      item('Furious Precision', 'Marksman Rifle', [s('accuracy', '+11.0%', '0.0%'), s('rate-of-fire', '+5.0%', '0.0%')]),
      item('Brave Draw', 'Pistol', [s('protection-from-elites', '+8.0%', '0.0%'), s('headshot-damage', '+9.0%', '0.0%')]),
      item('Precise Sting', 'Rifle', [s('accuracy', '+11.0%', '0.0%'), s('stability', '+11.0%', '0.0%')]),
      item('Reaching Breach', 'Shotgun', [s('reload-speed', '+11.0%', '0.0%'), s('optimal-range', '+28.0%', '0.0%')]),
    ],
  },
];
