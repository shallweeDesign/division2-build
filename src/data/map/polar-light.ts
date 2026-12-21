/**
 * 極光活動・極光冷卻裝置 / Polar Light (2026-12-17 → 2027-01-07): 20 Polarizers
 * in Lower Manhattan to switch off, each worth one item from the event gear
 * cache, back every day at 08:00 UTC. Freeze Followers that turn up after one
 * drop the Polar Keys spent at Haven's event vendor.
 *
 * Numbering, districts and coordinates follow cixgaming's guide (2026-12-18),
 * whose coordinates are DJTICKLE's video's: the numbers shown at the top right
 * of the in-game map. Item Level Gaming's guide (2026-12-18) gives the same
 * spots within a few units — except #20, which it puts 100 m further west at
 * Exchange Place; cixgaming's is kept. The directions are our own wording,
 * drawn from both guides and Protoloot's tracker.
 *
 * 極光冷卻裝置 is the Bahamut translation of the patch notes' name (the
 * owner's pick, 2026-12-21); Ubisoft's zh-TW notes are in English, so there
 * is no official Chinese name yet.
 *
 * In-game coordinates run east and north at about a metre a unit, the same
 * scale as shd.gg's Manhattan map, so they become its pixels by a shift alone
 * (`GAME_TO_PX`). The shift was fitted on seven spots whose real street
 * corners are certain (the Municipal Building arch, Bayard & Mott, Catherine
 * & East Broadway…); they land a median 30 m from where they should. So every
 * pin is `approx`, and the directions say exactly where to look.
 */
import type { MapPlace } from './places.ts';
import { nyLngLat } from './new-york.ts';

export const POLAR_LIGHT = {
  start: '2026-12-17',
  end: '2027-01-07',
  guide: 'https://cixgaming.com/articles/division-2-polar-light-polarizers/',
  guide2: 'https://itemlevel.net/the-division-2-all-20-polarizer-locations/',
  video: 'https://www.youtube.com/watch?v=yYccyCFBva0',
};

/** In-game map coordinates → shd.gg Manhattan pixels: x + dx, dy − y. */
const GAME_TO_PX = { dx: 1290, dy: 1464 };

const polarizer = (n: number, district: string, x: number, y: number, zh: string, en: string): MapPlace => {
  const [lng, lat] = nyLngLat('manhattan', x + GAME_TO_PX.dx, GAME_TO_PX.dy - y);
  return { id: `polarizer-${n}`, kind: 'polarizer', en: `Polarizer #${n}`, zh: `極光冷卻裝置 #${n}`, district, lat, lng, precision: 'approx', where: { zh, en } };
};

export const POLARIZERS: MapPlace[] = [
  polarizer(1, 'Battery Park', -406, -629,
    '彼得米紐伊特廣場（Peter Minuit Plaza）西側，兩台停著的公車後面一台的車尾。',
    'Peter Minuit Plaza, west side: on the back of the rear one of two parked buses.'),
  polarizer(2, 'Battery Park', -441, -393,
    'State Street 西側的磚牆上，聖誕市集右邊、地鐵站招牌正下方。',
    'State Street, west side: on the brick wall under the subway sign, right of the Christmas market.'),
  polarizer(3, 'Battery Park', -543, -226,
    'Battery Place 北側、West St 和 Washington St 之間，白廳大樓前的花台樹叢裡，靠著牆。',
    'Battery Place, north side between West and Washington Streets: in the planter bushes against the Whitehall Building.'),
  polarizer(4, 'Battery Park', -608, -123,
    'Little West Street 靠水岸，共享單車架旁結滿冰柱的灰色水泥柱上（地鐵路線圖看板背面）。',
    'Little West Street by the waterfront: on the icy grey pillar next to the bike-share rack, behind the subway map board.'),
  polarizer(5, 'Battery Park', -475, 8,
    'Joseph P. Ward Street，鷹架下的深綠色施工圍板後面，旁邊有垃圾箱和鐵絲網門。',
    'Joseph P. Ward Street: behind the dark green construction hoarding under the scaffolding, by a dumpster and a chain-link gate.'),
  polarizer(6, 'Civic Center', 492, 582,
    '曼哈頓市政大樓的大拱門裡，巨手雕像和地鐵入口旁。',
    'Inside the Manhattan Municipal Building arch, by the big hand statue and a subway entrance.'),
  polarizer(7, 'Civic Center', 697, 730,
    '最高法院東側（Worth Street），走下幾階水泥台階，垃圾箱旁的擋土牆上。在 The Tombs 南邊。',
    'East side of the Supreme Court on Worth Street: down a few steps, on the retaining wall beside a dumpster. Just south of The Tombs.'),
  polarizer(8, 'Civic Center', 958, 869,
    '中國城 Bayard Street（近 Mott St），塗鴉白色貨車後面、拉下鐵捲門的店門口。',
    'Chinatown, Bayard Street near Mott: in the shuttered shop doorway behind the graffitied white box truck.'),
  polarizer(9, 'Two Bridges', 478, 419,
    'Frankfort Street，布魯克林大橋引道下的石拱裡，住宅大樓左邊的牆上。',
    'Frankfort Street: in the stone arch under the Brooklyn Bridge approach, on the wall left of the apartment block.'),
  polarizer(10, 'Two Bridges', 824, 231,
    '布魯克林大橋東邊的國宅中庭，被餐車圍住的深色六角形木造小亭上。',
    'East of the Brooklyn Bridge, in the housing-block courtyard: on the dark wooden hexagonal kiosk ringed by food trucks.'),
  polarizer(11, 'Two Bridges', 998, 288,
    'Catherine Slip，有頂棚走道下的方形水泥柱上，旁邊是黑色舞台和水桶。在擱淺油輪西邊。',
    'Catherine Slip: on a square pillar under the covered walkway, by a black stage and water barrels. West of the Stranded Tanker.'),
  polarizer(12, 'Two Bridges', 1192, 427,
    'Knickerbocker Village 中庭北端（Monroe Street 那頭），水泥樓梯底下的紅磚牆上。',
    'Knickerbocker Village, north end of the courtyard off Monroe Street: on the brick wall at the foot of the stairs.'),
  polarizer(13, 'Two Bridges', 1283, 506,
    'Market Street 介於 Monroe 和 Madison 之間，大樓拱門裡、結冰鐵捲門旁的磚牆上，附近有發光的星星裝飾。',
    'Market Street between Monroe and Madison: in the building archway, on the brick wall by an icy shutter, near glowing star lights.'),
  polarizer(14, 'Two Bridges', 1198, 632,
    'Henry Street 北側公寓中庭，一樓窗戶和木柵門旁的紅磚牆上。在 D-Railed 控制點西邊。',
    'Henry Street, north side, in the apartment courtyard: on the brick wall by a ground-floor window and wooden gate. West of the D-Railed control point.'),
  polarizer(15, 'Two Bridges', 1022, 635,
    'Catherine Street 在 East Broadway 南邊一點，有遮棚的店面下，深色鐵捲門的柱子上。',
    'Catherine Street just south of East Broadway: under the shop awning, on the dark shutter pillar.'),
  polarizer(16, 'Financial District', 284, -271,
    'Pine Street，停著的廂型車後面。在 Food Bank 南邊。',
    'Pine Street: behind a parked van. South of the Food Bank.'),
  polarizer(17, 'Financial District', 278, -105,
    'Fletcher Street，American Bar & Grill 旁的鷹架下，附近有一台大卡車。在 Food Bank 北邊。',
    'Fletcher Street: under the scaffolding beside American Bar & Grill, near a big truck. North of the Food Bank.'),
  polarizer(18, 'Financial District', 144, 8,
    'Maiden Lane 的巷子裡，垃圾箱後面（Propaganda Broadcast 那條巷子）。',
    'Maiden Lane: behind the dumpster in the Propaganda Broadcast alley.'),
  polarizer(19, 'Financial District', -20, -39,
    'Pine Street，Empire Autumn Hotel 前倒塌的聖誕舞台旁，深色水泥柱上。在和 Battery Park 的交界。',
    'Pine Street: on the dark pillar at the Empire Autumn Hotel, facing the collapsed holiday stage. On the Battery Park border.'),
  polarizer(20, 'Financial District', -13, -216,
    '巨大胡桃鉗雕像旁的深色石造入口牆上。在 Celebration Hotel 控制點西北邊。',
    'On the dark stone entrance wall beside the giant nutcracker. North-west of the Celebration Hotel control point.'),
];
