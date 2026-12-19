/**
 * 紐約地圖 / Lower Manhattan (Warlords of New York), Brooklyn (Battle for
 * Brooklyn) and the Upper West Side with Central Park (Echoes of Central Park).
 *
 * Positions and district borders are the game map's own, as published by
 * shd.gg's interactive maps (https://shd.gg/d2/map/new-york, /brooklyn,
 * /upper-west-side; read 2026-12-15), in that map's pixels. Each region's
 * `affine` turns those pixels into real longitude and latitude. It was fitted
 * by matching the street names shd.gg prints on the game map (108, 34 and 36
 * of them) against the same streets in OpenStreetMap, via OpenFreeMap's
 * vector tiles: the labels then sit a median 1 m, 4 m and 9 m off their real
 * street. The game draws Manhattan at very nearly 1 m a pixel; the Upper West
 * Side map is turned so the street grid runs straight up (the fit takes that
 * out), but these maps are shown north-up like D.C.
 *
 * Kept as pixels so more of shd.gg's points can be added as they are.
 */
import type { District, MapPlace, PlaceKind } from './places.ts';
import { inRing } from './places.ts';

export type NyRegionId = 'manhattan' | 'brooklyn' | 'central-park';

interface Affine { lng: [number, number, number]; lat: [number, number, number] }
type Raw = [PlaceKind, string, number, number];

interface RawRegion {
  id: NyRegionId;
  /** The game map's own pixels → [lng, lat]: a·x + b·y + c. */
  affine: Affine;
  places: Raw[];
  /** District outlines, flat `x, y, x, y, …` in the same pixels. */
  zones: { name: string; ring: number[] }[];
  /**
   * The districts' combined outline, same form. Neighbouring districts'
   * borders are drawn separately and overlap by a few pixels, so they cannot
   * each be cut out of the dark mask; this outline is cut out instead. Made
   * by filling the districts onto a 2-pixel grid, closing hairline gaps and
   * tracing the outer edge (simplified to within 3 pixels).
   */
  area: number[];
}

const RAW: RawRegion[] = [
  {
    id: 'manhattan',
    affine: { lng: [1.182577512e-05, -1.194379706e-08, -74.02529075], lat: [3.10399173e-09, -9.01184432e-06, 40.72049987] },
    places: [
      ['mission', 'Liberty Island', 1043, 2025],
      ['mission', 'Pathway Park', 1359, 1099],
      ['mission', 'Stranded Tanker', 2452, 1153],
      ['mission', 'The Tombs', 2095, 600],
      ['mission', 'Wall Street', 1161, 1783],
      ['side', 'Brooklyn Bridge', 2012, 1197],
      ['side', 'Castle Clinton', 795, 1850],
      ['side', 'Chinese Supermarket', 2191, 1035],
      ['side', 'City Hall', 1464, 964],
      ['side', 'Contaminated Alley', 1663, 994],
      ['side', 'Courthouse Subway', 1886, 732],
      ['side', 'Doyers Street', 2299, 654],
      ['side', 'Hugh Carey Tunnel', 920, 1603],
      ['side', 'JTF Shelter', 2310, 1048],
      ['side', 'National Bond Bank', 1680, 1605],
      ['side', 'New York Federal Reserve', 1462, 1390],
      ['side', 'Pier 26', 1704, 1771],
      ['side', 'Police Headquarters', 1888, 871],
      ['side', 'Quarantined Skyscraper', 1345, 1321],
      ['side', 'Trinity Church', 1126, 1329],
      ['base', 'Haven', 1644, 1218],
      ['base', 'Animal Shelter', 1898, 725],
      ['base', 'Residential Building', 2180, 1025],
      ['base', 'The Food Bank', 1675, 1606],
      ['base', 'Trinity Church', 1139, 1332],
    ],
    zones: [
      { name: 'Battery Park', ring: [973, 2237, 978, 2148, 974, 1988, 970, 1964, 944, 1952, 950, 1784, 1038, 1786, 1026, 1702, 1026, 1656, 1062, 1586, 1204, 1378, 1286, 1445, 1362, 1509, 1406, 1442, 1452, 1386, 1448, 1380, 1497, 1323, 1506, 1305, 1564, 1238, 1580, 1216, 1552, 1198, 1576, 1162, 1590, 1142, 1566, 1126, 1550, 1115, 1540, 1109, 1510, 1085, 1495, 1071, 1438, 1020, 1402, 992, 1268, 908, 1180, 1112, 1148, 1180, 996, 1098, 956, 1178, 832, 1140, 800, 1246, 776, 1320, 758, 1356, 730, 1342, 688, 1420, 536, 1344, 494, 1408, 462, 1649, 527, 1910, 643, 2048, 776, 2179] },
      { name: 'Financial District', ring: [1452, 1386, 1406, 1442, 1362, 1509, 1204, 1377, 1147, 1462, 1062, 1586, 1026, 1656, 1026, 1702, 1038, 1786, 950, 1784, 944, 1952, 970, 1964, 974, 1989, 978, 2148, 973, 2237, 1136, 2270, 1530, 2080, 1748, 1916, 1778, 1954, 1958, 1806, 1980, 1698, 1828, 1470, 1860, 1450, 1842, 1420, 1788, 1372, 1778, 1356, 1770, 1360, 1758, 1340, 1766, 1336, 1736, 1288, 1762, 1272, 1749, 1267, 1692, 1305, 1678, 1288, 1668, 1298, 1648, 1280, 1656, 1270, 1600, 1231, 1584, 1252, 1564, 1238, 1506, 1305, 1497, 1323, 1448, 1380] },
      { name: 'Civic Center', ring: [1395, 988, 1402, 992, 1438, 1020, 1495, 1071, 1510, 1085, 1540, 1109, 1550, 1115, 1566, 1126, 1602, 1150, 1623, 1163, 1638, 1144, 1652, 1156, 1639, 1174, 1666, 1192, 1734, 1120, 1789, 1076, 1761, 1044, 1820, 968, 1899, 923, 1930, 962, 1940, 976, 2038, 970, 2038, 950, 2092, 950, 2116, 908, 2188, 880, 2212, 832, 2258, 814, 2284, 834, 2292, 830, 2314, 824, 2316, 800, 2348, 796, 2344, 764, 2372, 758, 2368, 738, 2627, 702, 2579, 589, 2575, 561, 2568, 533, 2580, 509, 2538, 489, 2516, 435, 2540, 368, 2495, 348, 2447, 448, 2301, 378, 2310, 359, 2262, 339, 2252, 359, 2105, 301, 2026, 441, 1967, 399, 1881, 534, 1815, 492, 1801, 514, 1779, 601, 1751, 645, 1785, 665, 1760, 704, 1741, 693, 1712, 748, 1600, 676, 1466, 890, 1443, 910] },
      { name: 'Two Bridges', ring: [2111, 1598, 2056, 1518, 2398, 1306, 2514, 1376, 2890, 1296, 2775, 1030, 2627, 702, 2368, 738, 2372, 758, 2344, 764, 2348, 796, 2316, 800, 2314, 824, 2292, 830, 2284, 834, 2258, 814, 2212, 832, 2188, 880, 2116, 908, 2092, 950, 2038, 950, 2038, 970, 1940, 976, 1930, 962, 1899, 923, 1820, 968, 1761, 1044, 1789, 1076, 1734, 1120, 1666, 1192, 1698, 1212, 1710, 1200, 1742, 1227, 1724, 1247, 1749, 1267, 1762, 1272, 1736, 1288, 1766, 1336, 1758, 1340, 1770, 1360, 1778, 1356, 1788, 1372, 1842, 1420, 1860, 1450, 1828, 1470, 1980, 1698] },
    ],
    area: [2104, 300, 2236, 354, 2254, 354, 2260, 340, 2266, 340, 2306, 356, 2310, 358, 2306, 366, 2308, 382, 2436, 444, 2450, 444, 2494, 348, 2540, 368, 2518, 426, 2520, 448, 2538, 490, 2580, 508, 2570, 528, 2580, 594, 2778, 1034, 2890, 1296, 2518, 1376, 2512, 1376, 2406, 1310, 2386, 1312, 2062, 1514, 2064, 1532, 2092, 1568, 2110, 1600, 1980, 1698, 1958, 1806, 1780, 1954, 1754, 1922, 1738, 1922, 1532, 2080, 1138, 2270, 1112, 2264, 972, 2238, 776, 2180, 638, 2044, 526, 1910, 462, 1654, 494, 1406, 538, 1344, 674, 1414, 692, 1414, 730, 1342, 744, 1350, 762, 1350, 776, 1322, 832, 1140, 940, 1174, 958, 1174, 998, 1098, 1136, 1174, 1152, 1174, 1268, 908, 1384, 982, 1400, 982, 1442, 910, 1470, 886, 1600, 676, 1694, 738, 1716, 742, 1740, 692, 1748, 698, 1764, 698, 1778, 678, 1778, 660, 1750, 644, 1780, 600, 1800, 514, 1814, 492, 1866, 526, 1886, 528, 1966, 398, 2014, 434, 2030, 434],
  },
  {
    id: 'brooklyn',
    affine: { lng: [1.126117692e-05, 4.61165115e-08, -74.00678064], lat: [-7.041386141e-09, -8.853006669e-06, 40.70758263] },
    places: [
      ['mission', 'Army Terminal', 1603, 1113],
      ['mission', 'Bridge Park Pier', 849, 911],
      ['mission', 'CERA Clinic', 1975, 703],
      ['mission', 'Clark Street', 1084, 1113],
      ['mission', 'DUMBO Skate Park', 1989, 440],
      ['mission', 'H5 Refinery', 2190, 664],
      ['mission', 'The Art Museum', 1988, 1008],
      ['side', 'Bridge Blockade', 1228, 724],
      ['side', 'Investigate The Lookout Safe House', 1033, 838],
      ['side', 'Rescue Dr. Kandel in Brooklyn', 1223, 286],
      ['base', 'The Bridge', 1456, 718],
      ['base', 'The Lookout', 1034, 836],
      ['base', 'The Retreat', 1752, 324],
    ],
    zones: [
      { name: 'Brooklyn Heights', ring: [641, 774, 555, 963, 867, 1065, 978, 1105, 947, 1193, 1091, 1182, 1099, 1162, 1182, 1192, 1191, 1174, 1339, 1220, 1376, 1218, 1373, 1015, 1458, 1015, 1460, 943, 1385, 942, 1403, 873, 1432, 779, 1433, 758, 1405, 728, 1346, 668, 1290, 609, 1245, 570, 1234, 546, 1145, 486, 1147, 468, 1099, 418, 1023, 498, 943, 443, 738, 703, 832, 756, 796, 841] },
      { name: 'Dumbo', ring: [1989, 814, 1995, 610, 2015, 611, 2017, 558, 1992, 557, 1994, 526, 2022, 528, 2023, 519, 2102, 523, 2106, 450, 2067, 448, 2068, 431, 2051, 430, 2054, 356, 1897, 350, 1898, 311, 1779, 305, 1768, 262, 1639, 253, 1587, 281, 1444, 275, 1402, 359, 1305, 358, 1305, 320, 1269, 319, 1268, 276, 1160, 275, 1158, 310, 1103, 335, 1061, 378, 1147, 468, 1145, 486, 1234, 546, 1245, 570, 1290, 609, 1346, 667, 1381, 658, 1396, 660, 1420, 663, 1495, 680, 1498, 666, 1521, 668, 1521, 676, 1586, 691, 1581, 794, 1669, 793, 1669, 805, 1737, 809, 1786, 803, 1781, 735, 1855, 760, 1871, 810] },
    ],
    area: [1638, 252, 1768, 262, 1780, 306, 1898, 310, 1898, 350, 2054, 356, 2052, 430, 2068, 430, 2068, 448, 2106, 450, 2102, 522, 2022, 520, 2022, 528, 1994, 526, 1992, 558, 2016, 558, 2016, 610, 1994, 610, 1990, 814, 1870, 810, 1856, 760, 1798, 740, 1782, 740, 1786, 804, 1702, 808, 1668, 806, 1668, 794, 1582, 794, 1586, 690, 1526, 678, 1520, 676, 1520, 668, 1498, 668, 1496, 680, 1490, 680, 1404, 660, 1354, 664, 1354, 678, 1432, 756, 1432, 782, 1400, 880, 1388, 926, 1388, 942, 1460, 942, 1458, 1014, 1374, 1014, 1376, 1218, 1336, 1220, 1208, 1178, 1188, 1178, 1180, 1192, 1134, 1176, 1112, 1166, 1098, 1166, 1092, 1182, 948, 1192, 974, 1120, 972, 1102, 770, 1032, 554, 964, 640, 774, 782, 836, 798, 836, 828, 768, 828, 754, 738, 702, 942, 442, 1012, 492, 1030, 492, 1042, 480, 1092, 426, 1092, 410, 1062, 376, 1102, 334, 1158, 310, 1160, 276, 1268, 276, 1268, 318, 1306, 320, 1306, 358, 1402, 358, 1442, 276, 1590, 280],
  },
  {
    id: 'central-park',
    affine: { lng: [1.11827827e-05, -6.135987178e-06, -73.98270648], lat: [-4.255468717e-06, -7.8152082e-06, 40.78723626] },
    places: [
      ['mission', 'Central Park', 1100, 970],
      ['mission', 'Lincoln Center', 815, 1401],
      ['mission', 'Matthew May College of Criminal Justice', 569, 1846],
      ['mission', 'Natural History Museum of New York', 822, 396],
      ['mission', 'One Columbus Circle', 932, 1777],
      ['mission', 'The Apthorp', 366, 316],
      ['mission', 'The Majestic', 832, 806],
      ['side', 'Central Park', 1108, 1842],
      ['side', 'Investigate The Safe House', 415, 1613],
      ['side', 'Investigate The Safe House', 602, 590],
      ['base', 'The Tower', 778, 1174],
      ['base', 'The Antiquarian Loft', 599, 588],
      ['base', 'The Dojo', 429, 1610],
    ],
    zones: [
      { name: 'Lincoln Square', ring: [293, 1931, 604, 1931, 604, 1845, 575, 1846, 575, 1781, 818, 1778, 818, 1817, 852, 1817, 853, 1917, 1173, 1917, 1173, 1855, 1225, 1854, 1224, 1820, 1191, 1820, 1192, 1810, 1182, 1791, 1170, 1779, 1158, 1772, 1129, 1768, 1113, 1197, 842, 1201, 810, 1202, 741, 1203, 710, 1144, 610, 1147, 610, 1150, 535, 1152, 534, 1078, 245, 1078, 245, 1219, 261, 1219, 261, 1311, 292, 1311, 293, 1457, 294, 1531, 344, 1530, 345, 1592, 303, 1592, 305, 1704, 293, 1704] },
      { name: 'Dakota District', ring: [325, 1078, 535, 1078, 535, 1151, 610, 1150, 610, 1147, 710, 1143, 809, 1143, 810, 1201, 841, 1200, 1113, 1197, 1103, 726, 860, 727, 859, 435, 1089, 434, 1085, 120, 795, 120, 797, 307, 550, 310, 550, 297, 517, 297, 518, 307, 490, 307, 490, 311, 427, 312, 426, 317, 396, 317, 396, 159, 196, 159, 198, 337, 274, 337, 275, 401, 332, 400, 332, 497, 309, 497, 309, 872, 324, 937, 396, 936, 397, 997, 325, 998] },
      { name: 'Central Park', ring: [1158, 1772, 1170, 1779, 1183, 1791, 1193, 1809, 1192, 1820, 1851, 1818, 1851, 1643, 1763, 1491, 1740, 1458, 1730, 1454, 1704, 1458, 1605, 1512, 1577, 1521, 1560, 1511, 1582, 1389, 1611, 1347, 1732, 1330, 1774, 1255, 1782, 1234, 1783, 1221, 1771, 1118, 1826, 980, 1832, 941, 1829, 903, 1815, 819, 1799, 770, 1747, 754, 1698, 751, 1673, 730, 1656, 691, 1552, 708, 1517, 684, 1448, 676, 1387, 702, 1339, 736, 1338, 775, 1346, 815, 1336, 830, 1299, 800, 1236, 823, 1157, 927, 1109, 929, 1109, 997, 1111, 1064, 1113, 1197, 1129, 1767] },
    ],
    area: [796, 120, 1086, 120, 1088, 434, 860, 434, 860, 726, 1104, 726, 1108, 928, 1156, 928, 1236, 822, 1296, 800, 1306, 804, 1324, 822, 1342, 822, 1344, 800, 1338, 780, 1338, 736, 1382, 704, 1446, 676, 1518, 684, 1548, 706, 1656, 692, 1672, 730, 1698, 752, 1750, 754, 1800, 770, 1816, 818, 1830, 902, 1832, 948, 1824, 988, 1772, 1112, 1784, 1220, 1782, 1236, 1732, 1330, 1612, 1346, 1606, 1352, 1580, 1394, 1562, 1512, 1570, 1518, 1602, 1514, 1702, 1458, 1732, 1454, 1744, 1462, 1852, 1642, 1852, 1818, 1444, 1820, 1224, 1820, 1224, 1854, 1174, 1854, 1174, 1916, 852, 1916, 852, 1816, 818, 1816, 818, 1778, 576, 1780, 576, 1846, 604, 1846, 604, 1930, 292, 1930, 292, 1704, 304, 1704, 304, 1592, 344, 1592, 344, 1530, 294, 1530, 292, 1310, 260, 1310, 260, 1218, 244, 1218, 244, 1078, 324, 1078, 324, 998, 396, 998, 396, 936, 324, 936, 308, 872, 308, 496, 332, 496, 332, 400, 274, 400, 274, 336, 198, 336, 196, 158, 396, 158, 396, 316, 490, 312, 490, 306, 516, 306, 516, 296, 550, 296, 550, 310, 796, 308],
  },
];

export interface NyRegion {
  id: NyRegionId;
  places: MapPlace[];
  districts: District[];
  /** The outline the dark mask is cut along. */
  area: [number, number][];
  /** [[west, south], [east, north]] around everything above. */
  bounds: [[number, number], [number, number]];
}

const round = (n: number) => Math.round(n * 1e6) / 1e6;

const project = (a: Affine, x: number, y: number): [number, number] => [
  round(a.lng[0] * x + a.lng[1] * y + a.lng[2]),
  round(a.lat[0] * x + a.lat[1] * y + a.lat[2]),
];

/** 像素 → 經緯度 / A point in a region's game-map pixels, as [lng, lat]. */
export function nyLngLat(id: NyRegionId, x: number, y: number): [number, number] {
  return project(RAW.find((r) => r.id === id)!.affine, x, y);
}

function build(r: RawRegion): NyRegion {
  const at = (x: number, y: number) => project(r.affine, x, y);
  const districts: District[] = r.zones.map((z) => {
    const ring = Array.from({ length: z.ring.length / 2 }, (_, i) => at(z.ring[2 * i]!, z.ring[2 * i + 1]!));
    return { name: z.name, ring: [...ring, ring[0]!] };
  });
  const area = Array.from({ length: r.area.length / 2 }, (_, i) => at(r.area[2 * i]!, r.area[2 * i + 1]!));
  const places = r.places.map(([kind, en, x, y]): MapPlace => {
    const [lng, lat] = at(x, y);
    const district = districts.find((d) => inRing([lng, lat], d.ring))?.name ?? '';
    return { id: `${r.id}-${kind}-${x}-${y}`, kind, en, district, lng, lat, precision: 'exact' };
  });
  const pts = districts.flatMap((d) => d.ring);
  const lngs = pts.map((p) => p[0]), lats = pts.map((p) => p[1]);
  return {
    id: r.id, places, districts, area: [...area, area[0]!],
    bounds: [[Math.min(...lngs), Math.min(...lats)], [Math.max(...lngs), Math.max(...lats)]],
  };
}

export const NY_REGIONS: NyRegion[] = RAW.map(build);
