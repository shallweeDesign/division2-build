/**
 * 報復行動設計圖掉落 / Retaliation exotic blueprint drops by faction, Y8S4 Spearfall.
 *
 * Transcribed from the "報復行動設計圖掉落" chart (made by BK) that the user
 * screenshotted from the Bahamut patch-notes post on 2026-12-03. Items are
 * keyed by their English name so the Chinese comes from `ITEM_ZH`, the same
 * names the rest of the site uses (the chart's wording differs in a few
 * places, e.g. 投資者 for 投資人).
 *
 * `new` marks the chart's * (全新). Loaded for Bear is read from the chart's
 * 重裝出擊: it is the one new exotic piece the chart's Chinese can be, but no
 * in-game screenshot confirms that name yet.
 */
import type { Bilingual } from './collectibles/types.ts';

export interface BlueprintDrop { en: string; new?: boolean }

export interface Faction {
  id: string;
  name: Bilingual;
  /** Blueprints dropped by the faction's kill squads. */
  killSquad: BlueprintDrop[];
  /** Blueprints from finishing the whole Retaliation. */
  completion: BlueprintDrop[];
}

export const BLUEPRINT_SOURCE = {
  season: { zh: 'Y8S4 Spearfall', en: 'Y8S4 Spearfall' } as Bilingual,
  chart: '報復行動設計圖掉落 (Made by BK)',
  post: 'https://forum.gamer.com.tw/C.php?bsn=24460&snA=32909',
};

const d = (...names: string[]): BlueprintDrop[] =>
  names.map((n) => (n.endsWith('*') ? { en: n.slice(0, -1), new: true } : { en: n }));

export const FACTIONS: Faction[] = [
  {
    id: 'rikers',
    name: { zh: '賴克斯幫', en: 'Rikers' },
    killSquad: d('Bullet King', 'NinjaBike Messenger Backpack', 'Bloody Knuckles', 'Beacon', 'Iron Will*'),
    completion: [],
  },
  {
    id: 'true-sons',
    name: { zh: '真實之子', en: 'True Sons' },
    killSquad: d('Lady Death', 'Doctor Home', 'Catharsis', "St. Elmo's Engine", 'Dread Edict',
      'Busy Little Bee', 'Shocker Punch', 'Pakhan'),
    completion: d('Bluescreen', 'BTSU Datagloves', 'Tardigrade Armor System', 'Exodus Gloves',
      'Big Alejandro', 'Investor'),
  },
  {
    id: 'outcasts',
    name: { zh: '流亡者', en: 'Outcasts' },
    killSquad: d('Backfire', 'Pestilence', 'Sweet Dreams', 'Collector', 'Memento',
      "Acosta's Go-Bag", 'Acosta Kneepads', 'Shroud'),
    completion: d('Vile', 'Rugged Gauntlets', 'Waveform', 'Nimble Holster', 'Harrier Pride', 'Fafnir*'),
  },
  {
    id: 'hyenas',
    name: { zh: '鬣狗', en: 'Hyenas' },
    killSquad: d('Merciless', "Coyote's Mask", "Sawyer's Kneepads", 'Overlord', 'Strega',
      'Centurion Scabbard', 'Sacrum Imperium', 'Oxpecker'),
    completion: d('Chameleon', 'Mosquito', 'Mantis', 'Scorpio', 'Overdogs', 'Agitator'),
  },
  {
    id: 'black-tusk',
    name: { zh: '黑色獠牙', en: 'Black Tusk' },
    killSquad: d('Provocator', 'Tinkerer', "Birdie's Quick Fix Pack", 'Sheriff', 'Tempest',
      'Blacklisters', 'Vindicator', 'Capacitor', 'Whiplash', 'Underboss', 'Loaded for Bear*'),
    completion: d('Eagle Bearer', 'Ouroboros', 'Diamondback', 'The Bighorn', 'The Ravenous'),
  },
  {
    id: 'cleaners',
    name: { zh: '淨化者', en: 'Cleaners' },
    killSquad: d('Iron Lung', 'NinjaBike Messenger Kneepads', 'Imperial Dynasty', 'Bittersweet',
      'Caduceus', "Nurse's Kneepads"),
    completion: [],
  },
];
