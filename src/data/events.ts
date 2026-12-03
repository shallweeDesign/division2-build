/**
 * 賽季活動 / Season events, newest season first.
 *
 * Y8S4 is from the Bahamut patch-notes post (數值與資源加倍活動), screenshotted
 * by the user on 2026-12-03. Dates are calendar days as the post gives them;
 * it gives no start hour, so status is worked out by date alone. A new event
 * is one more entry here.
 */
import type { Bilingual } from './collectibles/types.ts';

export interface SeasonEvent {
  id: string;
  name: Bilingual;
  /** Inclusive ISO dates. */
  start: string;
  end: string;
  summary: Bilingual;
  /** Bonuses while it runs, Chinese and English line for line. */
  bonuses?: Bilingual[];
}

export interface Season {
  name: Bilingual;
  source: { label: string; url: string };
  events: SeasonEvent[];
}

export const SEASONS: Season[] = [
  {
    name: { zh: 'Y8S4 Spearfall', en: 'Y8S4 Spearfall' },
    source: { label: '巴哈姆特 Y8S4 更新整理', url: 'https://forum.gamer.com.tw/C.php?bsn=24460&snA=32909' },
    events: [
      {
        id: 'double-mastery-xp',
        name: { zh: '雙倍精通經驗值', en: 'Double Mastery XP' },
        start: '2026-11-26', end: '2026-12-01',
        summary: {
          zh: '透過遊玩與捐贈獲得雙倍精通經驗值，幫助你讓更多物品達到精通等級 10，以便進行專精升級。',
          en: 'Double Mastery XP from playing and donating, to get more items to Mastery level 10 for their mastery upgrade.',
        },
      },
      {
        id: 'redline-overdrive',
        name: { zh: '紅線過載', en: 'Redline Overdrive' },
        start: '2026-12-01', end: '2026-12-08',
        summary: { zh: '活動期間會啟用下列加成，將戰鬥表現推至極限：', en: 'These bonuses are active for the whole event:' },
        bonuses: [
          { zh: '+50% 爆擊傷害', en: '+50% Critical Hit Damage' },
          { zh: '+25% 爆擊機率', en: '+25% Critical Hit Chance' },
          { zh: '+25% 爆擊機率上限', en: '+25% Critical Hit Chance cap' },
          { zh: '+25% 彈匣容量', en: '+25% Magazine Size' },
          { zh: '+25% 裝填速度', en: '+25% Reload Speed' },
        ],
      },
      {
        id: 'countdown-surge',
        name: { zh: '分秒必爭激增', en: 'Countdown Surge' },
        start: '2026-12-08', end: '2026-12-17',
        summary: {
          zh: '進入倒數計時，活動期間可取得 2 倍倒數計時徵用點數。',
          en: 'Double Countdown Requisition points while the event runs.',
        },
      },
    ],
  },
];
