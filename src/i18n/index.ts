/** 介面文案 / UI strings, with the language persisted across visits. */
import { STAT_ZH } from './stats.ts';
import { ITEM_ZH, SET_ZH, SLOT_ZH } from './names.ts';
import { TALENT_TEXT_ZH, talentZh } from './talents.ts';
import { SKILL_ZH } from './skills.ts';
import { SPEC_NODE_ZH, specTextZh } from './spec.ts';
import { updateUserData, userData } from '../cloud/user-data.ts';

export type Lang = 'zh-tw' | 'en';

export const UI = {
  title: { 'zh-tw': '全境封鎖2 配裝工具', en: 'The Division 2 Build Planner' },
  gear: { 'zh-tw': '裝備', en: 'Gear' },
  stats: { 'zh-tw': '屬性總覽', en: 'Stats' },
  setBonuses: { 'zh-tw': '套裝加成', en: 'Set Bonuses' },
  warnings: { 'zh-tw': '提醒', en: 'Warnings' },
  cores: { 'zh-tw': '核心屬性', en: 'Cores' },
  empty: { 'zh-tw': '未裝備', en: 'Empty' },
  core: { 'zh-tw': '核心', en: 'Core' },
  mod: { 'zh-tw': '模組', en: 'Mod' },
  talent: { 'zh-tw': '天賦', en: 'Talent' },
  attribute: { 'zh-tw': '屬性', en: 'Attribute' },
  clear: { 'zh-tw': '清空配裝', en: 'Clear build' },
  noStats: { 'zh-tw': '尚未裝備任何部位', en: 'Nothing equipped yet' },
  noCores: { 'zh-tw': '尚未選擇核心屬性', en: 'No cores chosen yet' },
  recommended: { 'zh-tw': '推薦套裝', en: 'Recommended builds' },
  recommendedNote: {
    'zh-tw': '起手範本，不是最佳解。套用後再依你的裝備與玩法調整。',
    en: 'Starting points, not optimal builds — tune them to your gear and playstyle.',
  },
  apply: { 'zh-tw': '套用', en: 'Apply' },
  talents: { 'zh-tw': '天賦', en: 'Talents' },
  noTalents: { 'zh-tw': '尚未選擇天賦', en: 'No talents yet' },
  amplified: { 'zh-tw': '傷害增幅', en: 'damage amplified' },
  talentBoost: { 'zh-tw': '已計入天賦 ', en: 'Talent included: ' },
  talentCounted: { 'zh-tw': '已計入', en: 'counted' },
  talentNote: { 'zh-tw': '只有一直生效的天賦會計入（裝備天賦算進屬性總覽，武器天賦算進該武器的傷害，玻璃大砲的傷害增幅算進每把武器的傷害）；有觸發條件的（疊層、擊殺後、掩體中…）只列出說明。', en: 'Only always-on talents count (gear talents in the totals, weapon talents in that weapon\'s damage, Glass Cannon\'s amplification in every weapon\'s damage); ones with a condition (stacks, kills, cover…) are listed but not counted.' },
  noTalentText: { 'zh-tw': '資料源沒有這個天賦的說明', en: 'No wording for this talent in the dataset' },
  weapons: { 'zh-tw': '武器', en: 'Weapons' },
  damage: { 'zh-tw': '傷害', en: 'Damage' },
  specialization: { 'zh-tw': '專精', en: 'Specialization' },
  notCounted: { 'zh-tw': '（未計入數值）', en: '(not counted)' },
  specStandalone: { 'zh-tw': '獨立節點', en: 'Standalone nodes' },
  specEquipNote: {
    'zh-tw': '以下是專精配備（手榴彈、專精手槍、簽名武器彈藥），沒有可選的天賦層級。',
    en: 'Spec equipment — grenade, sidearm, signature ammo. No talent tiers to pick.',
  },
  spec: {
    demolitionist: { 'zh-tw': '爆破手', en: 'Demolitionist' },
    firewall:      { 'zh-tw': '防火牆', en: 'Firewall' },
    gunner:        { 'zh-tw': '機槍手', en: 'Gunner' },
    sharpshooter:  { 'zh-tw': '神射手', en: 'Sharpshooter' },
    survivalist:   { 'zh-tw': '生存者', en: 'Survivalist' },
    technician:    { 'zh-tw': '技術員', en: 'Technician' },
  },
  dpsOverview: { 'zh-tw': 'DPS 概覽', en: 'DPS overview' },
  damageNumbers: { 'zh-tw': '每發傷害', en: 'Damage numbers' },
  baseOnly: { 'zh-tw': '武器本身', en: 'Base' },
  withBuild: { 'zh-tw': '含配裝', en: 'With build' },
  burstDps: { 'zh-tw': '爆發 DPS', en: 'Burst DPS' },
  sustainedDps: { 'zh-tw': '持續 DPS', en: 'Sustained DPS' },
  dmgPerMag: { 'zh-tw': '每彈匣傷害', en: 'Damage / mag' },
  avgShot: { 'zh-tw': '平均每發', en: 'Average shot' },
  vsArmor: { 'zh-tw': '對裝甲', en: 'vs Armor' },
  vsHealth: { 'zh-tw': '對生命值', en: 'vs Health' },
  hitBody: { 'zh-tw': '身體', en: 'Body' },
  hitBodyCrit: { 'zh-tw': '身體 爆擊', en: 'Body crit' },
  hitHead: { 'zh-tw': '爆頭', en: 'Headshot' },
  hitHeadCrit: { 'zh-tw': '爆頭 爆擊', en: 'Headshot crit' },
  noWeapon: { 'zh-tw': '尚未裝備武器', en: 'No weapon equipped' },
  noBaseDamage: { 'zh-tw': '這把武器的基礎數值尚未登記', en: 'This weapon has no base figures recorded yet' },
  twdMissing: {
    'zh-tw': '未含「總武器傷害」——資料源沒有這個屬性，它只來自天賦，所以這些是天賦前的數字。',
    en: 'Total Weapon Damage is not included: no stat in the data set carries it, so these are pre-talent figures.',
  },
  headCritNote: {
    'zh-tw': '爆頭爆擊採「爆擊與爆頭同括號相加」的算法——來源對此有分歧，此為較保守的一種。',
    en: 'Headshot crit treats crit and headshot damage as sharing one bracket. Sources disagree; this is the conservative reading.',
  },
  baseDamage: { 'zh-tw': '基礎傷害', en: 'Base damage' },
  magazine: { 'zh-tw': '彈匣', en: 'Magazine' },
  reload: { 'zh-tw': '裝彈', en: 'Reload' },
  optics: { 'zh-tw': '瞄準鏡', en: 'Optics' },
  muzzle: { 'zh-tw': '槍口', en: 'Muzzle' },
  underbarrel: { 'zh-tw': '槍管下方', en: 'Underbarrel' },
  weaponKind: { 'zh-tw': '種類', en: 'Type' },
  model: { 'zh-tw': '型號', en: 'Model' },
  gearBrand: { 'zh-tw': '品牌', en: 'Brand' },
  weaponName: { 'zh-tw': '名稱', en: 'Name' },
  fixedTalent: { 'zh-tw': '固有天賦', en: 'Built-in talent' },
  weaponSlot: {
    primary:   { 'zh-tw': '主要武器', en: 'Primary' },
    secondary: { 'zh-tw': '次要武器', en: 'Secondary' },
    sidearm:   { 'zh-tw': '隨身武器', en: 'Sidearm' },
  },
  weaponType: {
    'Assault Rifle':  { 'zh-tw': '突擊步槍', en: 'Assault Rifle' },
    'LMG':            { 'zh-tw': '輕機槍',   en: 'LMG' },
    'Marksman Rifle': { 'zh-tw': '射手步槍', en: 'Marksman Rifle' },
    'Pistol':         { 'zh-tw': '手槍',     en: 'Pistol' },
    'Rifle':          { 'zh-tw': '步槍',     en: 'Rifle' },
    'Shotgun':        { 'zh-tw': '霰彈槍',   en: 'Shotgun' },
    'SMG':            { 'zh-tw': '衝鋒槍',   en: 'SMG' },
  },
  watch: { 'zh-tw': 'SHD 手錶', en: 'SHD Watch' },
  watchNote: {
    'zh-tw': '依遊戲內手錶畫面上顯示的加成填寫。留空或 0 表示未投入。',
    en: 'Enter the bonuses shown on your watch screen. Blank or 0 means nothing invested.',
  },
  watchClear: { 'zh-tw': '清空手錶', en: 'Clear watch' },
  nodeOffensive: { 'zh-tw': '攻擊', en: 'Offensive' },
  nodeDefensive: { 'zh-tw': '防禦', en: 'Defensive' },
  nodeHandling: { 'zh-tw': '操控', en: 'Handling' },
  nodeUtility: { 'zh-tw': '輔助', en: 'Utility' },
  hide: { 'zh-tw': '收起', en: 'Hide' },
  pieces: { 'zh-tw': '件', en: 'pc' },
  needMore: { 'zh-tw': '再 {n} 件解鎖 {p} 件加成', en: '{n} more for the {p}-piece bonus' },
  capped: { 'zh-tw': '已達上限', en: 'capped' },
  skills: { 'zh-tw': '技能', en: 'Skills' },
  skillSlot: { 'zh-tw': '技能 {n}', en: 'Skill {n}' },
  skillTier: { 'zh-tw': '技能階', en: 'Skill tier' },
  skillTierWasted: { 'zh-tw': '超出 {n} 階，多出的黃色核心沒有作用', en: '{n} over the cap — those yellow cores do nothing' },
  skillBonuses: { 'zh-tw': '技能加成', en: 'Skill bonuses' },
  skillOnly: { 'zh-tw': '僅限此技能', en: 'This skill only' },
  skillNoNumbers: {
    'zh-tw': '資料來源沒有技能的基礎數值（傷害、持續時間、冷卻），所以這裡只列出配裝提供的技能階與加成，不推算技能最終數值。',
    en: 'The data source has no base skill values (damage, duration, cooldown), so this lists the tier and bonuses your build provides rather than final skill numbers.',
  },
  dataBanner: {
    'zh-tw': '資料來源：div2hub/game-data (CC BY 4.0)。遊戲內容版權屬 Ubisoft 與 Massive Entertainment。非官方資料，請以遊戲內實際數值為準。',
    en: 'Data: div2hub/game-data (CC BY 4.0). Game content © Ubisoft and Massive Entertainment. Unofficial — verify against the game.',
  },
  navBuild: { 'zh-tw': '配裝', en: 'Build' },
  navLoot: { 'zh-tw': '每日戰利品', en: 'Daily loot' },
  navCollectibles: { 'zh-tw': '收集品', en: 'Collectibles' },
  navMap: { 'zh-tw': '地圖', en: 'Map' },
  navTalents: { 'zh-tw': '天賦', en: 'Talents' },
  navBlueprints: { 'zh-tw': '設計圖', en: 'Blueprints' },
  navEvents: { 'zh-tw': '活動', en: 'Events' },
  navExpertise: { 'zh-tw': '專精升級', en: 'Expertise' },
  navSchematics: { 'zh-tw': '原型設計圖', en: 'Schematics' },
  navBrands: { 'zh-tw': '品牌/套裝', en: 'Brands' },
  navGear: { 'zh-tw': '裝備', en: 'Gear' },
  xpBanner: {
    'zh-tw': '材料數量整理自玩家製作的表格，非官方資料。',
    en: 'Material counts are compiled from a player-made table, not official data.',
  },
  xpTitle: { 'zh-tw': '專精升級至原型所需材料', en: 'Expertise materials for Prototype upgrades' },
  xpIntro: {
    'zh-tw': '物品專精等級要升到 30 才能升級為原型。輸入要升級的武器、防具、技能數量和目前等級，算出還要農多少材料。',
    en: 'An item needs Expertise level 30 before it can become Prototype. Enter how many weapons, armor pieces and skills you are levelling, and from which level, to see what you still need to farm.',
  },
  xpCalc: { 'zh-tw': '材料計算', en: 'Calculator' },
  xpCount: { 'zh-tw': '數量', en: 'Items' },
  xpFrom: { 'zh-tw': '目前等級', en: 'From level' },
  xpTo: { 'zh-tw': '目標等級', en: 'To level' },
  xpNeed: { 'zh-tw': '總共需要', en: 'You need' },
  xpNothing: { 'zh-tw': '不需要任何材料。', en: 'Nothing to farm.' },
  xpTable: { 'zh-tw': '各等級材料表', en: 'level by level' },
  xpLevel: { 'zh-tw': '等級', en: 'Level' },
  xpPerLevel: { 'zh-tw': '升級需求', en: 'This level' },
  xpRunning: { 'zh-tw': '累積', en: 'Running total' },
  xpSkillBonus: { 'zh-tw': '技能專精加成', en: 'Skill expertise bonuses' },
  xpSkillBonusNote: { 'zh-tw': '技能每提升 1 個專精等級獲得的加成。', en: 'What each expertise level adds to a skill.' },
  bpBanner: {
    'zh-tw': '報復行動設計圖掉落整理自玩家製作的圖表，非官方資料。',
    en: 'Retaliation blueprint drops are compiled from a player-made chart, not official data.',
  },
  bpTitle: { 'zh-tw': '報復行動設計圖掉落', en: 'Retaliation blueprint drops' },
  bpIntro: {
    'zh-tw': '各派系殺戮小隊會掉落的奇特設計圖，以及完成整場報復行動可獲得的設計圖。',
    en: 'Exotic blueprints each faction’s kill squads drop, and those for completing a whole Retaliation.',
  },
  bpKillSquad: { 'zh-tw': '殺戮小隊設計圖', en: 'Kill squad blueprints' },
  bpCompletion: { 'zh-tw': '完成設計圖', en: 'Completion blueprints' },
  bpNone: { 'zh-tw': '無', en: 'None' },
  bpNew: { 'zh-tw': '全新', en: 'NEW' },
  bpSearch: { 'zh-tw': '搜尋物品，例如 帶鷹人 或 Eagle Bearer', en: 'Find an item, e.g. Eagle Bearer' },
  bpSource: { 'zh-tw': '來源：', en: 'Source: ' },
  bpPost: { 'zh-tw': '巴哈姆特 Y8S4 更新整理', en: 'Bahamut Y8S4 patch notes (Chinese)' },
  brTitle: { 'zh-tw': '品牌與套裝效果', en: 'Brand and gear set bonuses' },
  brIntro: {
    'zh-tw': '每個品牌 1–3 件、套裝 2–4 件的效果與名牌裝備。選標籤找出有該類效果的品牌，選多個標籤時須全部符合；點卡片看每件裝備的詳細屬性。',
    en: 'What each brand gives at 1–3 pieces and each gear set at 2–4, with their named items. Pick tags to find the sets that give those bonuses — with several picked, a set must have them all. Click a card for every piece in detail.',
  },
  brSearch: { 'zh-tw': '搜尋品牌、套裝或名牌，例如 戈蘭 或 Hunter-Killer', en: 'Find a brand, gear set or named item' },
  brAll: { 'zh-tw': '全部', en: 'All' },
  brKind: { 'zh-tw': '類型', en: 'Type' },
  brCore: { 'zh-tw': '核心', en: 'Core' },
  brTags: { 'zh-tw': '效果', en: 'Bonuses' },
  brClear: { 'zh-tw': '清除篩選', en: 'Clear filters' },
  brCount: { 'zh-tw': '{n} 個品牌／套裝', en: '{n} brands and sets' },
  brNamed: { 'zh-tw': '名牌', en: 'Named' },
  brNone: { 'zh-tw': '沒有符合所有條件的品牌或套裝。', en: 'No brand or gear set matches every filter.' },
  brMore: { 'zh-tw': '詳細', en: 'Details' },
  scBanner: {
    'zh-tw': '原型設計圖來源與數值整理自玩家製作的圖表（Y8S4 / TU31），非官方資料。設計圖名稱尚無中文來源，保留英文。',
    en: 'Prototype schematic sources and values are compiled from a player-made chart (Y8S4 / TU31), not official data.',
  },
  scTitle: { 'zh-tw': '原型屬性設計圖來源', en: 'Prototype attribute schematic sources' },
  scIntro: {
    'zh-tw': '在原型徵用商人（與暗區商人）購買設計圖補給箱，開出其中一張設計圖；部分設計圖也能從任務、掠奪戰或守護者取得。物品專精等級要達到設計圖的要求才能使用。',
    en: 'Buy schematic caches from the Prototype Requisition Vendor (and the Dark Zone vendors); each opens one schematic. Some also drop from missions, raids or Guardians. The item needs the expertise level the schematic asks for.',
  },
  scKindSchematic: { 'zh-tw': '設計圖屬性', en: 'Schematic attribute' },
  scKindSchematicNote: { 'zh-tw': '直接加在物品上的固定屬性。', en: 'added to the item as a fixed stat.' },
  scKindAttribute: { 'zh-tw': '可替換屬性', en: 'Replaceable attribute' },
  scKindAttributeNote: { 'zh-tw': '取代物品原有的一條屬性。', en: 'replaces one of the item’s attributes.' },
  scKindValue: { 'zh-tw': '可替換數值', en: 'Replaceable value' },
  scKindValueNote: { 'zh-tw': '相對數值替換：把一條屬性的數值提升到上限的這個比例。', en: 'Relative Value Replacement: raises one attribute to this share of its maximum.' },
  scValueShare: { 'zh-tw': '相對數值替換', en: 'Relative Value Replacement' },
  scCache: { 'zh-tw': '補給箱', en: 'Cache' },
  scPrice: { 'zh-tw': '價格', en: 'Price' },
  scChance: { 'zh-tw': '每張機率', en: 'Chance each' },
  scExpertise: { 'zh-tw': '需求專精等級', en: 'Expertise level' },
  scVendor: { 'zh-tw': '商人', en: 'Vendor' },
  scVendorProto: { 'zh-tw': '原型徵用商人', en: 'Prototype Requisition Vendor' },
  scVendorDz: { 'zh-tw': '原型徵用商人、暗區商人', en: 'Prototype Requisition Vendor, DZ vendors' },
  scCompletion: { 'zh-tw': '完成：', en: 'Completion: ' },
  scGuardian: { 'zh-tw': '守護者：', en: 'Guardian: ' },
  scLegendary: { 'zh-tw': '傳奇', en: 'Legendary' },
  scSearch: { 'zh-tw': '搜尋設計圖或屬性，例如 爆擊傷害 或 Jackpot', en: 'Find a schematic or stat, e.g. Critical Hit Damage' },
  evBanner: {
    'zh-tw': '活動時間整理自更新說明，實際開始時間以遊戲內為準。',
    en: 'Event dates are from the patch notes; check the game for exact start times.',
  },
  evTitle: { 'zh-tw': '賽季活動', en: 'Season events' },
  evLive: { 'zh-tw': '進行中', en: 'LIVE' },
  evSoon: { 'zh-tw': '即將開始', en: 'UPCOMING' },
  evEnded: { 'zh-tw': '已結束', en: 'ENDED' },
  talentsAll: { 'zh-tw': '全部', en: 'All' },
  talentsPicked: { 'zh-tw': '已選天賦（{n}）', en: 'Picked talents ({n})' },
  talentsClear: { 'zh-tw': '全部清除', en: 'Clear all' },
  talentsCollapse: { 'zh-tw': '收合', en: 'Collapse' },
  talentsExpand: { 'zh-tw': '展開', en: 'Expand' },
  talentsRemove: { 'zh-tw': '移除 {name}', en: 'Remove {name}' },
  talentsGearTab: { 'zh-tw': '裝備', en: 'Gear' },
  talentsSearch: { 'zh-tw': '搜尋天賦、裝備或內容', en: 'Search talents, items or wording' },
  talentsPickable: { 'zh-tw': '可選天賦', en: 'Selectable talents' },
  talentsPickableGear: { 'zh-tw': '可選天賦（胸甲、背包）', en: 'Selectable talents (chest, backpack)' },
  talentsAllWeapons: { 'zh-tw': '所有武器', en: 'All weapons' },
  talentsNamedWeapons: { 'zh-tw': '具名武器天賦', en: 'Named weapon talents' },
  talentsExoticWeapons: { 'zh-tw': '奇特武器天賦', en: 'Exotic weapon talents' },
  talentsGearSets: { 'zh-tw': '套裝天賦', en: 'Gear set talents' },
  talentsFourPiece: { 'zh-tw': '4 件', en: '4-piece' },
  talentsNamedGear: { 'zh-tw': '具名裝備天賦', en: 'Named gear talents' },
  talentsExoticGear: { 'zh-tw': '奇特裝備天賦', en: 'Exotic gear talents' },
  talentsTiers: { 'zh-tw': '{n} 階', en: '{n} tiers' },
  mapBanner: {
    'zh-tw': '底圖是真實街道。華府的位置是對照遊戲地圖目測放上去的；紐約三張地圖取自遊戲地圖資料，再對齊到真實街道。',
    en: "The base map is real streets. D.C. spots were placed by eye from the game's map; the three New York maps use the game map's own data, lined up with the real streets.",
  },
  mapRegion: { 'zh-tw': '地圖', en: 'Map' },
  mapRegion_dc: { 'zh-tw': '華盛頓', en: 'Washington, D.C.' },
  mapRegion_manhattan: { 'zh-tw': '紐約', en: 'New York' },
  mapRegion_brooklyn: { 'zh-tw': '布魯克林', en: 'Brooklyn' },
  'mapRegion_central-park': { 'zh-tw': '中央公園', en: 'Central Park' },
  mapOffMap: {
    'zh-tw': '在可自由探索的範圍外：這是遊戲地圖標示它的位置，任務本身在別的地方進行。',
    en: 'Outside the open area: this is where the game map marks it; the mission itself takes place elsewhere.',
  },
  mapNySource: {
    'zh-tw': '紐約三張地圖的任務位置與分區線取自遊戲地圖（資料來源 shd.gg），依街道名稱對齊真實街道，誤差約數公尺到二三十公尺。',
    en: "Mission spots and district lines on the New York maps are the game map's own (data from shd.gg), lined up with the real streets by their names — off by a few metres to a few tens.",
  },
  mapLayers: { 'zh-tw': '圖層', en: 'Layers' },
  mapLayer_district: { 'zh-tw': '分區線', en: 'Districts' },
  mapLayer_mission: { 'zh-tw': '主線任務', en: 'Main missions' },
  mapLayer_stronghold: { 'zh-tw': '據點', en: 'Strongholds' },
  mapLayer_altar: { 'zh-tw': '血月祭壇', en: 'Red Moon altars' },
  mapLayer_side: { 'zh-tw': '支線任務', en: 'Side missions' },
  mapLayer_base: { 'zh-tw': '聚落與安全屋', en: 'Settlements and safe houses' },
  mapLayer_polarizer: { 'zh-tw': '極光冷卻裝置', en: 'Polar Light Polarizers' },
  mapKind_mission: { 'zh-tw': '主線任務', en: 'Main mission' },
  mapKind_stronghold: { 'zh-tw': '據點', en: 'Stronghold' },
  mapKind_altar: { 'zh-tw': '血月祭壇', en: 'Red Moon altar' },
  mapKind_side: { 'zh-tw': '支線任務', en: 'Side mission' },
  mapKind_base: { 'zh-tw': '聚落／安全屋', en: 'Settlement / safe house' },
  mapKind_polarizer: { 'zh-tw': '極光冷卻裝置', en: 'Polarizer' },
  mapTodayLoot: { 'zh-tw': '今日目標戰利品：', en: 'Targeted loot today:' },
  mapBasedOn: { 'zh-tw': '原型：{b}', en: 'Modelled on {b}' },
  mapApprox: { 'zh-tw': '約略位置，可能差一兩個街區。', en: 'Approximate — may be a block or two out.' },
  mapApproxAll: {
    'zh-tw': '分區線和標示「約略位置」的點都是依遊戲地圖目測對照，只有和真實地標同名的地點（林肯紀念堂、國會大廈等）是精確的。發現位置不對歡迎回報。',
    en: 'District lines and spots marked approximate were placed by eye from the game map; only places named after real landmarks (Lincoln Memorial, the Capitol…) are exact.',
  },
  mapAltarsTitle: { 'zh-tw': '血月祭壇（今日）', en: 'Red Moon altars (today)' },
  mapAltarProgress: { 'zh-tw': '已射 {n} / {total}', en: '{n} / {total} shot' },
  mapAltarReset: { 'zh-tw': '每天 {t} 重置（你的時區）。登入後勾選會在不同瀏覽器同步。', en: 'Resets daily at {t} your time. Sign in to sync ticks across browsers.' },
  mapShotScene: { 'zh-tw': '現場畫面', en: 'In game' },
  mapShotMap: { 'zh-tw': '遊戲地圖位置', en: 'On the in-game map' },
  mapShotEntrance: { 'zh-tw': '入口位置', en: 'Where to get in' },
  lightboxPrev: { 'zh-tw': '上一張', en: 'Previous' },
  lightboxNext: { 'zh-tw': '下一張', en: 'Next' },
  mapAltarDone: { 'zh-tw': '今天已射', en: 'Shot today' },
  mapEventOff: { 'zh-tw': '血月活動期間 {a} ～ {b}，目前不在活動中。', en: 'The Red Moon event runs {a} to {b}; it is not on now.' },
  mapAltarSource: { 'zh-tw': '編號與區域依據', en: 'Numbers and districts from' },
  mapAltarVideo: { 'zh-tw': '灰帽特工影片', en: 'Gray Hat Agent video' },
  mapPolarTitle: { 'zh-tw': '極光冷卻裝置（今日）', en: 'Polar Light Polarizers (today)' },
  mapPolarProgress: { 'zh-tw': '已關閉 {n} / {total}', en: '{n} / {total} switched off' },
  mapPolarDone: { 'zh-tw': '今天已關閉', en: 'Switched off today' },
  mapPolarOff: { 'zh-tw': '極光活動期間 {a} ～ {b}，目前不在活動中。', en: 'The Polar Light event runs {a} to {b}; it is not on now.' },
  mapPolarSource: {
    'zh-tw': '編號、區域與座標依據（位置依遊戲座標換算，約略誤差數十公尺）',
    en: 'Numbers, districts and coordinates from (placed from in-game coordinates, a few tens of metres out)',
  },
  mapPolarVideo: { 'zh-tw': '中文影片攻略', en: 'Video guide (Chinese)' },
  mapLootTitle: { 'zh-tw': '今日目標戰利品', en: 'Targeted loot today' },
  mapLootNone: { 'zh-tw': '目前沒有資料。', en: 'Nothing listed right now.' },
  mapNotOnMap: { 'zh-tw': '不在地圖上', en: 'Not on the maps' },
  mapEditLink: { 'zh-tw': '編輯位置', en: 'Edit positions' },
  mapEditTitle: { 'zh-tw': '編輯地圖位置', en: 'Edit map positions' },
  mapEditBanner: {
    'zh-tw': '拖曳圖釘或分區線的轉角來修正位置，存檔後地圖頁會直接套用，不用重新部署。',
    en: 'Drag a pin or a district corner to correct it; once saved, the map page uses it straight away.',
  },
  mapEditHelp: {
    'zh-tw': '用地圖左上角的工具列切換：移動（拖轉角或圖釘，放到別的轉角附近會自動吸附）、增加（點分區線或「＋」加轉角）、刪除（點轉角）。共用的轉角會在所有分區一起變動。',
    en: 'Use the toolbar on the map: Move (drag corners or pins; a corner dropped near another snaps to it), Add (click a line or a "+"), Delete (click a corner). Shared corners change in every district.',
  },
  mapEditAddCorner: { 'zh-tw': '拖曳以新增轉角', en: 'Drag to add a corner' },
  mapEditRegionPolar: { 'zh-tw': '紐約（極光冷卻裝置）', en: 'New York (Polarizers)' },
  mapEditHelpPolar: {
    'zh-tw': '拖曳極光冷卻裝置的圖釘到正確位置，按「儲存到雲端」。分區線取自遊戲地圖資料，這裡不能改。',
    en: "Drag a Polarizer pin to where it really is, then save. The district lines are the game map's own and can't be edited here.",
  },
  mapEditDblDelete: { 'zh-tw': '雙擊刪除這個轉角', en: 'Double-click to delete this corner' },
  mapEditMinCorners: { 'zh-tw': '每個區域至少要保留 3 個轉角。', en: 'Each area needs at least 3 corners.' },
  mapToolMove: { 'zh-tw': '移動錨點', en: 'Move' },
  mapToolAdd: { 'zh-tw': '增加錨點', en: 'Add' },
  mapToolDelete: { 'zh-tw': '刪除錨點', en: 'Delete' },
  mapToolUndo: { 'zh-tw': '上一步', en: 'Undo' },
  mapToolRedo: { 'zh-tw': '下一步', en: 'Redo' },
  mapToolMerge: { 'zh-tw': '合併鄰近錨點', en: 'Merge nearby' },
  mapToolMergeHint: { 'zh-tw': '把相距 {m} 公尺內的轉角合成一個', en: 'Join corners within {m} m of each other' },
  mapEditMerged: { 'zh-tw': '合併了 {n} 個相距 {m} 公尺內的錨點，記得儲存。', en: 'Merged {n} corners within {m} m — remember to save.' },
  mapEditMergedNone: { 'zh-tw': '沒有相距 {m} 公尺內的錨點。', en: 'No corners within {m} m of each other.' },
  mapEditSnapped: { 'zh-tw': '已吸附到旁邊的錨點。', en: 'Snapped onto the nearby corner.' },
  mapEditArea: { 'zh-tw': '遊戲範圍外框', en: 'Game area outline' },
  mapEditUnsaved: { 'zh-tw': '未儲存的變更：{n}', en: 'Unsaved changes: {n}' },
  mapEditSave: { 'zh-tw': '儲存到雲端', en: 'Save to the cloud' },
  mapEditSaving: { 'zh-tw': '儲存中…', en: 'Saving…' },
  mapEditSaved: { 'zh-tw': '已儲存，地圖頁重新整理後就會看到。', en: 'Saved. The map page shows it on its next load.' },
  mapEditDiscard: { 'zh-tw': '放棄未儲存的變更', en: 'Discard unsaved changes' },
  mapEditOverrides: { 'zh-tw': '目前和預設位置不同的項目：{n}', en: 'Items moved from their defaults: {n}' },
  mapEditReset: { 'zh-tw': '全部恢復預設位置', en: 'Reset everything to the defaults' },
  mapEditResetConfirm: { 'zh-tw': '再按一次確認恢復並儲存', en: 'Press again to reset and save' },
  mapEditNeedSignIn: { 'zh-tw': '要儲存請先用 Google 登入（右上角）。', en: 'Sign in with Google (top right) to save.' },
  mapEditDenied: {
    'zh-tw': '沒有寫入權限：這個帳號還不是地圖管理者，請依下方說明設定 Firestore 規則。',
    en: 'Permission denied: this account is not the map owner yet — set up the Firestore rule below.',
  },
  mapEditOwner: { 'zh-tw': '管理者設定', en: 'Owner setup' },
  mapEditUid: { 'zh-tw': '目前登入 {email}，帳號 UID：', en: 'Signed in as {email}; account UID:' },
  mapEditRulesHelp: {
    'zh-tw': '把下面這段加進 Firebase 主控台 → Firestore → 規則（放在 users 那段旁邊）後按「發布」，這個帳號就能儲存。',
    en: 'Add this to Firebase console → Firestore → Rules (beside the users block) and Publish to let this account save.',
  },
  mapEditBack: { 'zh-tw': '← 回地圖', en: '← Back to the map' },
  signIn: { 'zh-tw': '以 Google 登入', en: 'Sign in with Google' },
  signOut: { 'zh-tw': '登出', en: 'Sign out' },
  syncing: { 'zh-tw': '同步中…', en: 'Syncing…' },
  synced: { 'zh-tw': '已同步到你的帳號', en: 'Synced to your account' },
  syncError: { 'zh-tw': '同步失敗', en: 'Sync failed' },
  savedTitle: { 'zh-tw': '我的配裝', en: 'My builds' },
  savedName: { 'zh-tw': '配裝名稱', en: 'Build name' },
  savedNamePlaceholder: { 'zh-tw': '配裝 {n}', en: 'Build {n}' },
  savedSaveNew: { 'zh-tw': '儲存為新配裝', en: 'Save as new' },
  savedOverwrite: { 'zh-tw': '更新「{n}」', en: 'Update “{n}”' },
  savedLoad: { 'zh-tw': '載入', en: 'Load' },
  savedDelete: { 'zh-tw': '刪除', en: 'Delete' },
  savedConfirmDelete: { 'zh-tw': '確定刪除？', en: 'Really delete?' },
  savedEmpty: { 'zh-tw': '還沒有儲存的配裝。', en: 'No saved builds yet.' },
  savedFull: { 'zh-tw': '最多儲存 {n} 套，請先刪除一些。', en: 'Up to {n} builds; delete some first.' },
  savedWhereLocal: { 'zh-tw': '配裝存在這個瀏覽器裡。', en: 'Builds are kept in this browser.' },
  savedWhereSignIn: {
    'zh-tw': '配裝存在這個瀏覽器裡；登入後可在其他瀏覽器使用。',
    en: 'Builds are kept in this browser; sign in to use them in other browsers too.',
  },
  savedWhereCloud: { 'zh-tw': '已同步到你的帳號，其他瀏覽器登入後也看得到。', en: 'Synced to your account — available in any browser you sign in to.' },
  collectBanner: {
    'zh-tw': '收集品位置整理自玩家攻略，非官方資料。',
    en: 'Collectible locations are compiled from player guides, not official data.',
  },
  collectProgress: { 'zh-tw': '已找到 {n} / {total}', en: '{n} / {total} found' },
  collectMark: { 'zh-tw': '{name} 已找到', en: 'Mark {name} as found' },
  collectTrophyBadge: { 'zh-tw': '飾品', en: 'TROPHY' },
  collectKeyBadge: { 'zh-tw': '鑰匙', en: 'KEY' },
  collectOverviewTab: { 'zh-tw': '總覽', en: 'Overview' },
  collectOverviewTitle: { 'zh-tw': '收集品總覽', en: 'All collections' },
  collectOverviewIntro: {
    'zh-tw': '突襲與掠奪戰的隱藏收集品、鑰匙與背包飾品。點進去看每個地點的說明，勾選後會記住進度。',
    en: 'Hidden collectibles, raid keys and backpack trophies by mission. Open one for every location; ticks are saved.',
  },
  collectCountItems: { 'zh-tw': '{n} 個收集品', en: 'Collectibles: {n}' },
  collectCountKeys: { 'zh-tw': '{n} 把鑰匙', en: 'Keys: {n}' },
  collectCountEcho: { 'zh-tw': '{n} 個 Echo', en: 'Echo: {n}' },
  collectCountTrophy: { 'zh-tw': '{n} 個背包飾品', en: 'Backpack trophies: {n}' },
  collectReset: { 'zh-tw': '清除進度', en: 'Reset' },
  collectRules: { 'zh-tw': '注意事項', en: 'Before you start' },
  collectEnglishNote: {
    'zh-tw': '',
    en: 'Directions on this page are written in Chinese. Each item links to the English guide with a video.',
  },
  collectNoShot: { 'zh-tw': '尚無截圖', en: 'No screenshot yet' },
  collectWatch: { 'zh-tw': '看攻略影片 ↗', en: 'Guide & video ↗' },
  lootTitle: { 'zh-tw': '今日目標戰利品', en: 'Targeted loot today' },
  lootMissions: { 'zh-tw': '任務與目標戰利品', en: 'Missions and target loot' },
  lootCaches: { 'zh-tw': '升級行動補給商補給箱', en: 'Escalation Requisition vendor caches' },
  lootSchematics: { 'zh-tw': '設計圖補給箱', en: 'Schematic caches' },
  lootTalentSchematics: { 'zh-tw': '天賦設計圖', en: 'Talent schematics' },
  lootAttributeSchematics: { 'zh-tw': '屬性設計圖', en: 'Attribute schematics' },
  lootMission: { 'zh-tw': '任務', en: 'Mission' },
  lootTarget: { 'zh-tw': '目標戰利品', en: 'Target loot' },
  lootDate: { 'zh-tw': '日期', en: 'Date' },
  lootRotation: { 'zh-tw': '輪替', en: 'Rotation' },
  lootChecked: { 'zh-tw': '最後檢查', en: 'Last checked' },
  lootNext: { 'zh-tw': '下次更新', en: 'Next update' },
  detailBonuses: { 'zh-tw': '套裝效果', en: 'Set bonuses' },
  detailPieces: { 'zh-tw': '{n} 件', en: '{n}pc' },
  detailItems: { 'zh-tw': '各部位裝備', en: 'Pieces by slot' },
  detailCore: { 'zh-tw': '核心', en: 'Core' },
  detailBrand: { 'zh-tw': '品牌', en: 'Brand' },
  detailGearset: { 'zh-tw': '套裝', en: 'Gear Set' },
  detailNamed: { 'zh-tw': '具名', en: 'Named' },
  detailRandom: { 'zh-tw': '隨機屬性', en: 'Random attribute' },
  detailTalentChoice: { 'zh-tw': '可選天賦', en: 'Talent slot' },
  detailMods: { 'zh-tw': '模組 ×{n}', en: '{n} mod slot(s)' },
  detailWeaponClass: { 'zh-tw': '武器類別', en: 'Weapon class' },
  detailWeaponCount: { 'zh-tw': '共 {n} 把', en: '{n} weapons' },
  detailTier: {
    exotic: { 'zh-tw': '奇特武器', en: 'Exotic' },
    named: { 'zh-tw': '具名武器', en: 'Named' },
    regular: { 'zh-tw': '一般武器', en: 'Regular' },
  },
  detailGearSlot: { 'zh-tw': '裝備部位', en: 'Gear slot' },
  detailPieceCount: { 'zh-tw': '共 {n} 件', en: '{n} pieces' },
  detailGearTier: {
    exotic: { 'zh-tw': '奇特裝備', en: 'Exotic' },
    named: { 'zh-tw': '具名裝備', en: 'Named' },
  },
  detailExoticTag: { 'zh-tw': '奇特', en: 'Exotic' },
  detailRpm: { 'zh-tw': '射速', en: 'RPM' },
  detailClose: { 'zh-tw': '關閉', en: 'Close' },
  detailLoading: { 'zh-tw': '讀取裝備資料中…', en: 'Loading gear data…' },
  detailMissing: {
    'zh-tw': '裝備資料庫裡找不到「{n}」。',
    en: 'No “{n}” in the gear dataset.',
  },
  detailFailed: { 'zh-tw': '裝備資料載入失敗，請重新整理頁面再試。', en: 'Couldn’t load the gear data. Reload the page and try again.' },
  detailOpen: { 'zh-tw': '查看 {n} 的套裝效果與各部位裝備', en: 'Show set bonuses and pieces for {n}' },
  lootUnknown: { 'zh-tw': '未辨識', en: 'Unrecognised' },
  lootUnknownHint: {
    'zh-tw': '來源用了一個這裡還不認得的詞，所以沒有詳細資料可以顯示。',
    en: 'The source used a word this page does not know yet, so there are no details to show.',
  },
  lootLoading: { 'zh-tw': '讀取今日資料中…', en: 'Loading today’s rotation…' },
  lootFailed: {
    'zh-tw': '無法取得今日資料，可能是來源暫時無法連線。可以直接到來源網站查看：',
    en: 'Couldn’t load today’s rotation — the source may be down. Check it directly:',
  },
  lootRetry: { 'zh-tw': '重試', en: 'Retry' },
  lootStale: {
    'zh-tw': '這份還是上一輪的資料。每日 {t}（本地時間）重置後，來源通常在幾分鐘內更新。',
    en: 'This is still the previous rotation. The source usually catches up a few minutes after the daily reset at {t} your time.',
  },
  lootNotOk: { 'zh-tw': '來源標示的狀態：{s}', en: 'Source status: {s}' },
  lootBanner: {
    'zh-tw': '每日戰利品資料來源：ProtoTrack（每天自動檢查）。非官方資料，請以遊戲內為準。',
    en: 'Daily loot data: ProtoTrack (checked automatically each day). Unofficial — verify in game.',
  },
  slot: {
    mask: { 'zh-tw': '面罩', en: 'Mask' },
    chest: { 'zh-tw': '胸甲', en: 'Chest' },
    backpack: { 'zh-tw': '背包', en: 'Backpack' },
    gloves: { 'zh-tw': '手套', en: 'Gloves' },
    holster: { 'zh-tw': '槍套', en: 'Holster' },
    knees: { 'zh-tw': '護膝', en: 'Kneepads' },
  },
  quality: {
    'high-end': { 'zh-tw': '高階', en: 'High End' },
    named: { 'zh-tw': '具名', en: 'Named' },
    gearset: { 'zh-tw': '套裝', en: 'Gear Set' },
    exotic: { 'zh-tw': '奇特', en: 'Exotic' },
  },
  category: {
    offensive: { 'zh-tw': '攻擊', en: 'Offensive' },
    defensive: { 'zh-tw': '防禦', en: 'Defensive' },
    skill: { 'zh-tw': '技能', en: 'Skill' },
  },
  focus: {
    dps: { 'zh-tw': '輸出', en: 'DPS' },
    tank: { 'zh-tw': '坦克', en: 'Tank' },
    skill: { 'zh-tw': '技能', en: 'Skill' },
    support: { 'zh-tw': '支援', en: 'Support' },
  },
} as const;

/**
 * 語言 / Kept in the player's data (`cloud/user-data.ts`), so it follows them
 * to another browser once they sign in. Storage and the DOM are absent under
 * test; the data module guards the one and this guards the other.
 */
let current: Lang = userData().lang ?? 'zh-tw';

export const lang = () => current;

/**
 * Switch language. `persist: false` is for a change that came from the
 * player's account: saving it again would write straight back to the cloud.
 */
export function setLang(next: Lang, { persist = true } = {}) {
  current = next;
  if (persist && userData().lang !== next) updateUserData((d) => { d.lang = next; });
  if (typeof document !== 'undefined') {
    document.documentElement.lang = next === 'zh-tw' ? 'zh-Hant' : 'en';
  }
}

type Entry = Record<Lang, string>;
const pick = (e: Entry) => e[current];

/** 取得介面文字 / Look up a top-level UI string. */
export const t = (key: keyof typeof UI): string => {
  const entry = UI[key];
  return typeof (entry as Entry)['zh-tw'] === 'string' ? pick(entry as Entry) : String(key);
};

export const tSlot = (slot: keyof typeof UI.slot) => pick(UI.slot[slot]);
export const tWeaponSlot = (s: keyof typeof UI.weaponSlot) => pick(UI.weaponSlot[s]);
export const tSpec = (s: keyof typeof UI.spec) => pick(UI.spec[s]);
/** Weapon types come from the data set, so an unknown one falls back to itself. */
export const tWeaponType = (name: string) =>
  (name in UI.weaponType ? pick(UI.weaponType[name as keyof typeof UI.weaponType]) : name);
export const tQuality = (q: keyof typeof UI.quality) => pick(UI.quality[q]);
export const tCategory = (c: keyof typeof UI.category) => pick(UI.category[c]);
export const tGearTier = (k: keyof typeof UI.detailGearTier) => pick(UI.detailGearTier[k]);
export const tDetailTier = (k: keyof typeof UI.detailTier) => pick(UI.detailTier[k]);
export const tFocus = (f: keyof typeof UI.focus) => pick(UI.focus[f]);

/**
 * 屬性名 / Stat name in the active language, looked up by stat id. English is
 * the source of truth, so `fallback` (the dataset's own name) is used when a
 * Chinese name is missing rather than showing a raw id.
 */
export const tStat = (statId: string, fallback: string) =>
  current === 'zh-tw' ? STAT_ZH[statId] ?? fallback : fallback;

/** 品牌／套裝名 / Set name in the active language, falling back to English. */
/** 武器名 / Weapon name; only exotics have a sourced Chinese name so far. */
export const tWeapon = (name: string) => (current === 'zh-tw' ? ITEM_ZH[name] ?? name : name);

/**
 * 技能名 / Skill name in the active language. A variant with no entry of its
 * own is left in English whole, rather than half-translated.
 */
export const tSkill = (name: string) => (current === 'zh-tw' ? SKILL_ZH[name] ?? name : name);

/**
 * 技能變體全名 / A variant's full name. The sheet may give only the variant's
 * own word (精準), which reads as nothing once the select is closed, so the
 * parent skill is appended the way the game names them: 精準 + 智能掩護.
 */
export function tSkillVariant(name: string, parent: string) {
  const own = tSkill(name);
  if (current !== 'zh-tw' || own === name) return own;
  const parentZh = tSkill(parent);
  return parentZh === parent || own.includes(parentZh) ? own : `${own}${parentZh}`;
}

/**
 * 專精節點名 / A specialization node's name. `<Spec> Tactical Link` reads as
 * the spec's own name plus 戰術連結, so it is composed rather than listed.
 */
export function tSpecNode(name: string, spec: keyof typeof UI.spec) {
  if (current !== 'zh-tw') return name;
  if (name.endsWith(' Tactical Link')) return `${tSpec(spec)}戰術連結`;
  return SPEC_NODE_ZH[name] ?? ITEM_ZH[name] ?? name;
}

/** 專精天賦說明 / A spec talent's wording in the active language. */
export const tSpecText = (en: string) => (current === 'zh-tw' ? specTextZh(en) ?? en : en);

export const tSet = (name: string) => (current === 'zh-tw' ? SET_ZH[name] ?? name : name);

/**
 * 天賦名 / Talent name in the active language. Only a minority have a sourced
 * Chinese name, so the English one stands in rather than a guessed rendering.
 */
export const tTalent = (name: string) =>
  (current === 'zh-tw' ? talentZh(name) ?? name : name);

/** 天賦內容 / A talent's wording, in Chinese once the sheet supplies it. */
export const tTalentText = (name: string, en: string) =>
  (current === 'zh-tw' ? TALENT_TEXT_ZH[name] ?? en : en);

/**
 * 裝備名 / Item name in the active language.
 *
 * Generic pieces are named `{Set} {Slot}` upstream, so they compose from the
 * set and slot translations rather than needing 396 individual entries. Named
 * and exotic items fall back to English until `ITEM_ZH` covers them.
 */
export function tItem(name: string, slot: string, setName: string | null) {
  if (current !== 'zh-tw') return name;
  const explicit = ITEM_ZH[name];
  if (explicit) return explicit;
  if (setName && name === `${setName} ${SLOT_EN[slot] ?? ''}`) {
    const zhSet = SET_ZH[setName];
    const zhSlot = SLOT_ZH[slot];
    // Brands that keep a Latin name need a space before the Chinese slot word.
    if (zhSet && zhSlot) return /[A-Za-z0-9]$/.test(zhSet) ? `${zhSet} ${zhSlot}` : `${zhSet}${zhSlot}`;
  }
  return name;
}

/** English slot words as they appear inside upstream item names. */
const SLOT_EN: Record<string, string> = {
  mask: 'Mask', chest: 'Chest', backpack: 'Backpack',
  gloves: 'Gloves', holster: 'Holster', knees: 'Kneepads',
};
