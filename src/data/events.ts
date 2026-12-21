/**
 * 賽季活動 / Season events, newest season first.
 *
 * Y8S4 is from the Bahamut patch-notes post (數值與資源加倍活動), screenshotted
 * by the user on 2026-12-03. Dates are calendar days as the post gives them;
 * it gives no start hour, so status is worked out by date alone. A new event
 * is one more entry here.
 *
 * Y8S4.1 (Polar Light and the multiplier events after it): English names and
 * wording from Ubisoft's patch notes (2026-12-16); Chinese from a Bahamut
 * forum translation of them (snA=32963, which the owner saved as a PDF on
 * 2026-12-21). It says it is a lightly edited machine translation — Ubisoft's zh-TW page is in English, so
 * there is no official Chinese yet.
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
  sources: { label: string; url: string }[];
  events: SeasonEvent[];
}

export const SEASONS: Season[] = [
  {
    name: { zh: 'Y8S4.1 極光活動', en: 'Y8S4.1 Polar Light' },
    sources: [
      { label: 'Ubisoft TU Y8S4.1', url: 'https://www.ubisoft.com/en-us/game/the-division/the-division-2/news-updates/3uzDeXIWYA8ppeSIcmr0md' },
      { label: '巴哈姆特 TU30.1 公告翻譯', url: 'https://forum.gamer.com.tw/C.php?bsn=24460&snA=32963' },
    ],
    events: [
      {
        id: 'optimization-surge',
        name: { zh: '最佳化資源加倍', en: 'Optimization Surge' },
        start: '2026-12-15', end: '2026-12-22',
        summary: {
          zh: '活動期間，所有來源的最佳化材料掉落量加倍。',
          en: 'Stock up on Optimization Materials with double drops from all sources during the event.',
        },
      },
      {
        id: 'polar-light',
        name: { zh: '極光活動', en: 'Polar Light' },
        start: '2026-12-17', end: '2027-01-07',
        summary: {
          zh: '冬季活動回到曼哈頓下城：德莉法與冰霜信徒在城市各處設置了 20 台極光冷卻裝置。活動期間《紐約軍閥》免費遊玩，需要 40 級角色才能參與。',
          en: 'The winter event returns to Lower Manhattan: Drífa and the Freeze Followers have set up 20 Polarizers around the city. Warlords of New York is free to play for the event; you need a level 40 character.',
        },
        bonuses: [
          { zh: '活動期間登入，Cold Weave 會直接寄到遊戲內信箱', en: 'Log in during the event and Cold Weave goes straight to your in-game mailbox' },
          { zh: '每台冷卻裝置每天可關閉一次，UTC 08:00（台灣 16:00）重置；點位見地圖頁', en: 'Each Polarizer can be switched off once a day; they reset at 08:00 UTC (see the map page)' },
          { zh: '擊敗冰霜信徒與活動首領（德莉法、約庫爾）取得極光鑰匙，到避風港活動商人開貯藏箱', en: 'Freeze Followers and the event bosses (Drífa, Jökull) drop Polar Keys for the event vendor\'s caches in the Haven' },
          { zh: '新具名射手步槍「暴風雪」（天賦：聽我指令）在裝備貯藏箱，有機會開出原型版本', en: 'New named marksman rifle Blizzard (talent: On My Mark) in the gear cache, with a chance at its prototype' },
          { zh: '12/24 起五項節日計畫，每天開放一項，是開始極光懸賞的另一種方式', en: 'From 12/24, five Holiday Projects, one a day, as another way to start the Polar Light Bounty chain' },
          { zh: '未使用的極光鑰匙在活動結束時失效', en: 'Unused Polar Keys expire when the event ends' },
        ],
      },
      {
        id: 'shd-xp-boost',
        name: { zh: 'SHD 經驗值加成', en: 'SHD XP Boost' },
        start: '2026-12-22', end: '2026-12-29',
        summary: {
          zh: '獲得 3 倍 SHD 經驗值，更快提升 SHD 手錶等級並解鎖屬性加成。',
          en: 'Earn 3x SHD XP to level up your SHD Watch and unlock stat bonuses faster.',
        },
      },
      {
        id: 'tech-overdrive',
        name: { zh: '科技超載', en: 'Tech Overdrive' },
        start: '2026-12-29', end: '2027-01-05',
        summary: { zh: '活動期間獲得以下技能加成：', en: 'Gain the following skill bonuses during the event.' },
        bonuses: [
          { zh: '+3 技能分階', en: '+3 Skill Tiers' },
          { zh: '+50% 技能傷害', en: '+50% Skill Damage' },
          { zh: '+50% 技能持續時間', en: '+50% Skill Duration' },
          { zh: '+25% 技能生命值', en: '+25% Skill Health' },
          { zh: '+25% 技能加速', en: '+25% Skill Haste' },
        ],
      },
      {
        id: 'prototype-surge',
        name: { zh: '原型資源加倍', en: 'Prototype Surge' },
        start: '2027-01-05', end: '2027-01-12',
        summary: {
          zh: '活動期間，所有來源取得的原型點數及原型核心加倍。',
          en: 'Earn double Prototype Credits and Prototype Cores from all sources during the event.',
        },
      },
      {
        id: 'expertise-surge',
        name: { zh: '精通資源加倍', en: 'Expertise Surge' },
        start: '2027-01-12', end: '2027-01-19',
        summary: {
          zh: '活動期間，所有來源取得的精通升級材料加倍。',
          en: 'Earn double the materials used for Expertise upgrades from all sources during the event.',
        },
      },
      {
        id: 'season-pass-xp-boost',
        name: { zh: '賽季通行證經驗值加成', en: 'Season Pass XP Boost' },
        start: '2027-01-19', end: '2027-01-26',
        summary: {
          zh: '獲得 3 倍賽季通行證經驗值，更快解鎖通行證獎勵。',
          en: 'Earn 3x Season Pass XP to unlock rewards on the Season Pass faster.',
        },
      },
      {
        id: 'vanguard-overdrive',
        name: { zh: '先鋒超載', en: 'Vanguard Overdrive' },
        start: '2027-01-26', end: '2027-02-02',
        summary: { zh: '活動期間獲得以下加成：', en: 'Gain the following bonuses during the event.' },
        bonuses: [
          { zh: '+50% 裝填速度', en: '+50% Reload Speed' },
          { zh: '+50% 武器切換速度', en: '+50% Swap Speed' },
          { zh: '+40% 危害防護', en: '+40% Hazard Protection' },
          { zh: '+20% 移動速度', en: '+20% Movement Speed' },
          { zh: '+15% 擊殺回復護甲', en: '+15% Armor on Kill' },
        ],
      },
    ],
  },
  {
    name: { zh: 'Y8S4 Spearfall', en: 'Y8S4 Spearfall' },
    sources: [{ label: '巴哈姆特 Y8S4 更新整理', url: 'https://forum.gamer.com.tw/C.php?bsn=24460&snA=32909' }],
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
