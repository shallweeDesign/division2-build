/**
 * 地圖頁 / The maps: D.C. (missions, strongholds, the Red Moon altars) and the
 * three New York maps (main and side missions, settlements and safe houses,
 * the Polar Light Polarizers),
 * on a real-world base map, with today's targeted loot on the missions it
 * drops in. One map at a time; the region is kept in the URL's hash.
 *
 * The base map and the district layers live in `map-base.ts`. The pins are
 * plain DOM markers — there are only a few dozen. Positions are the built-in
 * ones with the owner's corrections from the position editor laid on top
 * (D.C. places and the Polarizers, `data/map/overrides.ts`), fetched without
 * the Firebase SDK.
 *
 * Event spots (altars, Polarizers) are ticked per day — they respawn at the
 * 08:00 UTC reset — in the player's data under that day's date, so
 * yesterday's ticks simply stop applying. Which layers are shown is
 * remembered in localStorage.
 */
import { UI, lang, t } from '../i18n/index.ts';
import { lootZh, missionZh } from '../i18n/loot.ts';
import { lootTone, looseKey } from '../model/loot-vocab.ts';
import { loadLoot, localClock, nextReset, rotationDate } from '../model/loot.ts';
import type { LootSnapshot } from '../model/loot.ts';
import { ALTARS, DISTRICTS, MAP_BOUNDS, MAP_CENTER, RED_MOON, inRing } from '../data/map/places.ts';
import type { MapPlace, PlaceKind } from '../data/map/places.ts';
import { NY_REGIONS } from '../data/map/new-york.ts';
import { POLAR_LIGHT } from '../data/map/polar-light.ts';
import type { NyRegion, NyRegionId } from '../data/map/new-york.ts';
import { applyOverrides, emptyOverrides, loadMapOverrides } from '../data/map/overrides.ts';
import { DISTRICT_LAYERS, addAreaLayers, createMap, maplibregl, setAreaData } from './map-base.ts';
import { el } from './dom.ts';
import { openLightbox } from './lightbox.ts';
import type { LightboxItem } from './lightbox.ts';
import { onUserData, updateUserData, userData } from '../cloud/user-data.ts';
import { TICK_PREFIX, setTicks, ticksFor } from '../data/map/ticks.ts';

/**
 * 祭壇截圖 / The owner's screenshots of each altar, `NN-scene` and `NN-map`,
 * as URLs only: the images load when a popup opens, not with the page.
 */
const ALTAR_SHOTS = import.meta.glob('../assets/map/altars/*.webp', {
  eager: true, query: '?url', import: 'default',
}) as Record<string, string>;
type ShotKind = 'scene' | 'map' | 'entrance';
const SHOT_KINDS: ShotKind[] = ['scene', 'map', 'entrance'];
const altarShot = (n: number, kind: ShotKind) =>
  ALTAR_SHOTS[`../assets/map/altars/${String(n).padStart(2, '0')}-${kind}.webp`];

const fill = (s: string, vars: Record<string, string>) =>
  s.replace(/\{(\w+)\}/g, (_, k: string) => vars[k] ?? '');

/** 瀏覽器儲存 / localStorage that may be missing or throw (private mode). */
const store = {
  get<T>(key: string, fallback: T): T {
    try { const v = localStorage.getItem(key); return v ? JSON.parse(v) as T : fallback; } catch { return fallback; }
  },
  set(key: string, value: unknown) {
    try { localStorage.setItem(key, JSON.stringify(value)); } catch { /* not kept; fine */ }
  },
};

const LAYERS_KEY = 'd2b.map.layers';
const OLD_TICKS = (day: string) => `d2b.map.altars.${day}`;

type Layer = PlaceKind | 'district';
type Layers = Record<Layer, boolean>;
const layers: Layers = {
  district: true, mission: true, stronghold: true, altar: true, side: true, base: true, polarizer: true,
  ...store.get<Partial<Layers>>(LAYERS_KEY, {}),
};

/** 地區 / Which map is shown: D.C., or one of the New York maps. */
type RegionId = 'dc' | NyRegionId;
const REGION_IDS: RegionId[] = ['dc', ...NY_REGIONS.map((r) => r.id)];
const REGION_KEY = 'd2b.map.region';
const fromHash = () => REGION_IDS.find((id) => `#${id}` === location.hash);
let region: RegionId = fromHash() ?? store.get<RegionId>(REGION_KEY, 'dc');
if (!REGION_IDS.includes(region)) region = 'dc';
const nyRegion = (id: RegionId): NyRegion | undefined => NY_REGIONS.find((r) => r.id === id);

let map: maplibregl.Map | null = null;
/** Built-in positions until the owner's corrections arrive. */
let current = applyOverrides(emptyOverrides());

type UiKey = keyof typeof UI;
type SpotKind = 'altar' | 'polarizer';

/**
 * 每日活動 / An event with spots to clear once a day: the map it is on, when
 * it runs, where its ticks are kept and the panel's wording.
 */
interface DailyEvent {
  kind: SpotKind;
  region: RegionId;
  start: string;
  end: string;
  places: () => MapPlace[];
  /** Tick key prefix in the player's data; never change once published. */
  prefix: string;
  text: { title: UiKey; progress: UiKey; done: UiKey; off: UiKey; source: UiKey };
  links: { label: string | UiKey; url: string }[];
}

const EVENTS: DailyEvent[] = [
  {
    kind: 'altar', region: 'dc', start: RED_MOON.start, end: RED_MOON.end,
    places: () => current.altars, prefix: TICK_PREFIX,
    text: { title: 'mapAltarsTitle', progress: 'mapAltarProgress', done: 'mapAltarDone', off: 'mapEventOff', source: 'mapAltarSource' },
    links: [{ label: 'Sportskeeda', url: RED_MOON.guide }, { label: 'mapAltarVideo', url: RED_MOON.video }],
  },
  {
    kind: 'polarizer', region: 'manhattan', start: POLAR_LIGHT.start, end: POLAR_LIGHT.end,
    places: () => current.polarizers, prefix: 'polar-light:',
    text: { title: 'mapPolarTitle', progress: 'mapPolarProgress', done: 'mapPolarDone', off: 'mapPolarOff', source: 'mapPolarSource' },
    links: [
      { label: 'cixgaming', url: POLAR_LIGHT.guide },
      { label: 'Item Level Gaming', url: POLAR_LIGHT.guide2 },
      { label: 'mapPolarVideo', url: POLAR_LIGHT.video },
    ],
  },
];
const isSpot = (kind: PlaceKind): kind is SpotKind => EVENTS.some((e) => e.kind === kind);
const eventOf = (kind: SpotKind) => EVENTS.find((e) => e.kind === kind)!;
const regionEvent = (id: RegionId = region) => EVENTS.find((e) => e.region === id);
const spotNo = (p: MapPlace) => Number(p.id.slice(p.id.lastIndexOf('-') + 1));
const eventOn = (ev: DailyEvent, day = rotationDate()) => day >= ev.start && day <= ev.end;
const linkLabel = (label: string) => (label in UI ? t(label as UiKey) : label);

/**
 * 今日勾選 / Today's ticks live in the player's data, so a signed-in player
 * sees them in every browser. Altar ticks from before that, kept in
 * localStorage, are folded in once.
 */
const today = () => rotationDate();
const readTicks = (ev: DailyEvent, day = today()) => new Set(ticksFor(userData().collectibles, day, ev.prefix));
const found = new Map<SpotKind, Set<number>>(EVENTS.map((ev) => [ev.kind, readTicks(ev)]));
const doneSet = (kind: SpotKind) => found.get(kind)!;
function saveTicks(ev: DailyEvent, next: Set<number>) {
  found.set(ev.kind, next);
  updateUserData((d) => setTicks(d.collectibles, today(), [...next], ev.prefix));
}
{
  const old = store.get<number[]>(OLD_TICKS(today()), []);
  if (old.length) {
    saveTicks(eventOf('altar'), new Set([...doneSet('altar'), ...old]));
    try { localStorage.removeItem(OLD_TICKS(today())); } catch { /* nothing */ }
  }
}
const markers = new Map<string, { place: MapPlace; marker: maplibregl.Marker; node: HTMLElement }>();
let loot: LootSnapshot | null = null;

/** 本區地點 / The places on the map now shown. */
function regionPlaces(id: RegionId = region): MapPlace[] {
  const own = nyRegion(id)?.places ?? [...current.strongholds, ...current.missions];
  return [...own, ...EVENTS.filter((e) => e.region === id).flatMap((e) => e.places())];
}

/** 任務所在 / The map a mission is on, and its pin, across every map. */
function findMission(name: string): { region: RegionId; place: MapPlace } | undefined {
  for (const id of REGION_IDS) {
    const place = regionPlaces(id).find((p) => p.kind === 'mission' && looseKey(p.en) === looseKey(name));
    if (place) return { region: id, place };
  }
  return undefined;
}

/** Today's target at a mission, matched loosely ("Viewpoint" / "ViewPoint"). */
const lootAt = (p: MapPlace) =>
  loot?.missions.find((m) => looseKey(m.mission) === looseKey(p.en))?.loot;

const lootName = (word: string) => (lang() === 'zh-tw' ? lootZh(word) ?? word : word);
const placeName = (p: MapPlace) =>
  isSpot(p.kind) ? (lang() === 'zh-tw' ? p.zh! : p.en) : (lang() === 'zh-tw' ? missionZh(p.en) ?? p.en : p.en);
const regionName = (id: RegionId) => t(`mapRegion_${id}` as const);

/**
 * 外地任務 / A main mission the game map marks outside its playable area —
 * Battle for Brooklyn's three that take place elsewhere.
 */
function offSite(p: MapPlace) {
  const ny = nyRegion(region);
  return !!ny && p.kind === 'mission' && !inRing([p.lng, p.lat], ny.area);
}

function popupContent(p: MapPlace) {
  const target = p.kind === 'mission' ? lootAt(p) : undefined;
  const zh = lang() === 'zh-tw';
  return el('div', { class: 'map-pop' }, [
    el('span', { class: `map-pop-kind kind-${p.kind}` }, [t(`mapKind_${p.kind}` as const)]),
    el('strong', {}, [placeName(p)]),
    el('span', { class: 'map-pop-district' }, [p.district]),
    p.where ? el('p', {}, [zh ? p.where.zh : p.where.en]) : null,
    p.kind === 'altar' ? altarPhotos(spotNo(p)) : null,
    target ? el('p', { class: 'map-pop-loot' }, [t('mapTodayLoot'), ' ', el('b', { class: lootTone(target) }, [lootName(target)])]) : null,
    p.basedOn ? el('p', { class: 'map-pop-note' }, [fill(t('mapBasedOn'), { b: p.basedOn })]) : null,
    p.precision === 'approx' ? el('p', { class: 'map-pop-note' }, [t('mapApprox')]) : null,
    offSite(p) ? el('p', { class: 'map-pop-note' }, [t('mapOffMap')]) : null,
    isSpot(p.kind)
      ? el('label', { class: 'map-pop-check' }, [
        el('input', {
          type: 'checkbox', checked: doneSet(p.kind).has(spotNo(p)),
          onchange: () => { toggleSpot(p.kind as SpotKind, spotNo(p)); },
        }),
        t(eventOf(p.kind).text.done),
      ])
      : null,
  ]);
}

const shotLabel = (kind: ShotKind) => t(kind === 'scene' ? 'mapShotScene' : kind === 'map' ? 'mapShotMap' : 'mapShotEntrance');

/** Every altar screenshot in order, for stepping through in the lightbox. */
function allShots(): (LightboxItem & { n: number; kind: ShotKind })[] {
  const zh = lang() === 'zh-tw';
  return ALTARS.flatMap((p) => SHOT_KINDS.flatMap((kind) => {
    const n = spotNo(p);
    const src = altarShot(n, kind);
    if (!src) return [];
    const where = p.where ? (zh ? p.where.zh : p.where.en) : '';
    return [{ n, kind, src, caption: `#${n} ${p.district} · ${shotLabel(kind)} — ${where}` }];
  }));
}

function altarPhotos(n: number) {
  const shots = SHOT_KINDS
    .map((kind) => ({ kind, url: altarShot(n, kind) }))
    .filter((x): x is { kind: ShotKind; url: string } => !!x.url);
  if (!shots.length) return null;
  return el('div', { class: `map-pop-shots n${shots.length}` }, shots.map(({ kind, url }) => el('button', {
    type: 'button', class: 'map-pop-shot', title: shotLabel(kind),
    onclick: () => {
      const all = allShots();
      openLightbox(all, all.findIndex((x) => x.n === n && x.kind === kind));
    },
  }, [el('img', { src: url, alt: `${shotLabel(kind)} #${n}`, loading: 'lazy', width: 118, height: 66 })])));
}

function pinNode(p: MapPlace) {
  const spot = isSpot(p.kind);
  const label = spot ? String(spotNo(p)) : '';
  const node = el('button', {
    class: `map-pin kind-${p.kind}${p.kind === 'mission' && lootAt(p) ? ' has-loot' : ''}${spot && doneSet(p.kind as SpotKind).has(spotNo(p)) ? ' done' : ''}`,
    type: 'button',
    'aria-label': placeName(p),
    title: placeName(p),
  }, [label]);
  return node;
}

const regionDistricts = () => nyRegion(region)?.districts ?? current.districts;
const regionArea = () => nyRegion(region)?.area ?? current.area;

function addDistricts() {
  if (!map) return;
  addAreaLayers(map, regionDistricts(), regionArea());
  showDistricts();
}

/** 換地區 / Show another map: its districts, its pins and its bounds. */
function showRegion(id: RegionId) {
  region = id;
  store.set(REGION_KEY, id);
  history.replaceState(null, '', id === 'dc' ? location.pathname + location.search : `#${id}`);
  if (!map) return;
  const ny = nyRegion(id);
  if (map.getSource('districts')) setAreaData(map, regionDistricts(), regionArea());
  map.setMaxBounds(null);
  if (ny) {
    const [[w, s], [e, n]] = ny.bounds;
    const padX = (e - w) * 0.6, padY = (n - s) * 0.6;
    map.fitBounds(ny.bounds, { padding: 30, animate: false, maxZoom: 15.5 });
    map.setMaxBounds([[w - padX, s - padY], [e + padX, n + padY]]);
  } else {
    map.jumpTo({ center: MAP_CENTER, zoom: 13.4 });
    map.setMaxBounds(MAP_BOUNDS);
  }
  placeMarkers();
}

function showDistricts() {
  if (!map?.getSource('districts')) return;
  for (const id of DISTRICT_LAYERS) map.setLayoutProperty(id, 'visibility', layers.district ? 'visible' : 'none');
}

function placeMarkers() {
  if (!map) return;
  for (const { marker } of markers.values()) marker.remove();
  markers.clear();
  for (const p of regionPlaces()) {
    if (!layers[p.kind] || (isSpot(p.kind) && !eventOn(eventOf(p.kind)))) continue;
    const node = pinNode(p);
    const popup = new maplibregl.Popup({ offset: 14, maxWidth: '260px' });
    popup.on('open', () => popup.setDOMContent(popupContent(p)));
    const marker = new maplibregl.Marker({ element: node }).setLngLat([p.lng, p.lat]).setPopup(popup).addTo(map);
    markers.set(p.id, { place: p, marker, node });
  }
}

function toggleSpot(kind: SpotKind, n: number) {
  const next = new Set(doneSet(kind));
  if (next.has(n)) next.delete(n); else next.add(n);
  saveTicks(eventOf(kind), next);
  markers.get(`${kind}-${n}`)?.node.classList.toggle('done', next.has(n));
  onChange();
}

/** 活動卡 / The panel card for the map's event: progress, the list, sources. */
function eventCard(ev: DailyEvent, day: string) {
  const places = ev.places();
  const done = doneSet(ev.kind);
  return el('section', { class: 'map-card map-altars' }, [
    el('h2', { class: 'col-heading' }, [t(ev.text.title)]),
    eventOn(ev, day)
      ? el('div', {}, [
        el('p', { class: 'map-progress' }, [
          el('strong', {}, [fill(t(ev.text.progress), { n: String(done.size), total: String(places.length) })]),
          el('span', { class: 'collect-bar' }, [el('span', { class: 'collect-bar-fill', style: `width:${(done.size / places.length) * 100}%` })]),
        ]),
        el('p', { class: 'map-note' }, [fill(t('mapAltarReset'), { t: localClock(nextReset()) })]),
        el('ol', { class: 'map-altar-list' }, places.map((p) => el('li', { class: done.has(spotNo(p)) ? 'done' : '' }, [
          el('input', {
            type: 'checkbox', checked: done.has(spotNo(p)), 'aria-label': placeName(p),
            onchange: () => toggleSpot(ev.kind, spotNo(p)),
          }),
          el('button', { type: 'button', class: 'linkish', onclick: () => flyTo(p.id) }, [`#${spotNo(p)} ${p.district}`]),
        ]))),
        el('button', {
          class: 'ghost', type: 'button',
          onclick: () => { saveTicks(ev, new Set()); placeMarkers(); onChange(); },
        }, [t('collectReset')]),
      ])
      : el('p', { class: 'map-note' }, [fill(t(ev.text.off), { a: ev.start, b: ev.end })]),
    el('p', { class: 'map-note' }, [
      t(ev.text.source), ' ',
      ...ev.links.flatMap((l, i) => [
        i ? ' · ' : '',
        el('a', { href: l.url, target: '_blank', rel: 'noopener' }, [linkLabel(l.label)]),
      ]),
    ]),
  ]);
}

function flyTo(id: string) {
  const m = markers.get(id);
  if (!map || !m) return;
  map.flyTo({ center: [m.place.lng, m.place.lat], zoom: Math.max(map.getZoom(), 15) });
  if (!m.marker.getPopup()?.isOpen()) m.marker.togglePopup();
}

let onChange = () => {};
let stopTicks: (() => void) | null = null;

function renderPanel(panel: HTMLElement) {
  const day = rotationDate();
  // A new reset since the ticks were loaded: start the day clean.
  for (const ev of EVENTS) found.set(ev.kind, readTicks(ev, day));
  const event = regionEvent();

  const toggle = (kind: Layer, count: number, disabled = false) => el('label', { class: `map-toggle kind-${kind}` }, [
    el('input', {
      type: 'checkbox', checked: layers[kind] && !disabled, disabled,
      onchange: (e: Event) => {
        layers[kind] = (e.target as HTMLInputElement).checked;
        store.set(LAYERS_KEY, layers);
        if (kind === 'district') showDistricts(); else placeMarkers();
      },
    }),
    el('span', { class: 'map-swatch' }),
    `${t(`mapLayer_${kind}` as const)} (${count})`,
  ]);

  const missionsToday = loot?.missions ?? [];
  const ny = nyRegion(region);
  const count = (kind: PlaceKind) => regionPlaces().filter((p) => p.kind === kind).length;
  const go = (id: RegionId) => { showRegion(id); renderPanel(panel); };

  panel.replaceChildren(...[
    el('section', { class: 'map-card' }, [
      el('h2', { class: 'col-heading' }, [t('mapRegion')]),
      el('div', { class: 'map-regions', role: 'group', 'aria-label': t('mapRegion') }, REGION_IDS.map((id) => el('button', {
        type: 'button', class: `map-region${id === region ? ' is-on' : ''}`, 'aria-pressed': String(id === region),
        onclick: () => { if (id !== region) go(id); },
      }, [regionName(id)]))),
    ]),
    el('section', { class: 'map-card' }, [
      el('h2', { class: 'col-heading' }, [t('mapLayers')]),
      ...(ny
        ? [toggle('district', ny.districts.length), toggle('mission', count('mission')), toggle('side', count('side')), toggle('base', count('base'))]
        : [
          toggle('district', DISTRICTS.length),
          toggle('mission', current.missions.length),
          toggle('stronghold', current.strongholds.length),
        ]),
      event ? toggle(event.kind, event.places().length, !eventOn(event, day)) : null,
    ]),
    event ? eventCard(event, day) : null,
    el('section', { class: 'map-card' }, [
      el('h2', { class: 'col-heading' }, [t('mapLootTitle')]),
      missionsToday.length
        ? el('ul', { class: 'map-loot-list' }, missionsToday.map((m) => {
          const at = findMission(m.mission);
          const label = lang() === 'zh-tw' ? missionZh(m.mission) ?? m.mission : m.mission;
          return el('li', {}, [
            at
              ? el('button', {
                type: 'button', class: 'linkish',
                onclick: () => { if (at.region !== region) go(at.region); flyTo(at.place.id); },
              }, [label, at.region !== region ? el('small', {}, [` · ${regionName(at.region)}`]) : ''])
              : el('span', { title: t('mapNotOnMap') }, [label, el('small', {}, [` · ${t('mapNotOnMap')}`])]),
            el('b', { class: lootTone(m.loot) }, [lootName(m.loot)]),
          ]);
        }))
        : el('p', { class: 'map-note' }, [t(loot ? 'mapLootNone' : 'detailLoading')]),
    ]),
    ...(ny
      ? [
        el('p', { class: 'map-note' }, [
          t('mapNySource'), ' ',
          el('a', { href: 'https://shd.gg/d2/map/new-york', target: '_blank', rel: 'noopener' }, ['shd.gg']),
        ]),
        // The Polarizers can be moved in the editor; the rest of New York is the game's own data.
        event ? el('p', { class: 'map-note' }, [el('a', { href: `${import.meta.env.BASE_URL}map-edit/#${region}` }, [t('mapEditLink')])]) : null,
      ]
      : [
        el('p', { class: 'map-note' }, [t('mapApproxAll')]),
        el('p', { class: 'map-note' }, [el('a', { href: `${import.meta.env.BASE_URL}map-edit/` }, [t('mapEditLink')])]),
      ]),
  ].filter((n): n is HTMLElement => n !== null));
}

export function renderMapPage(root: HTMLElement) {
  let panel = root.querySelector<HTMLElement>('.map-panel');
  if (!panel) {
    panel = el('aside', { class: 'map-panel' });
    const canvas = el('div', { class: 'map-canvas' });
    root.replaceChildren(canvas, panel);
    map = createMap(canvas);
    void loadMapOverrides().then((ov) => {
      current = applyOverrides(ov);
      if (map?.getSource('districts')) setAreaData(map, regionDistricts(), regionArea());
      placeMarkers();
    });
    if (region !== 'dc') showRegion(region);
    map.on('load', () => { addDistricts(); placeMarkers(); });
    void loadLoot().then((snap) => { loot = snap; placeMarkers(); renderPanel(panel!); });
  }
  const p = panel;
  onChange = () => renderPanel(p);
  if (!stopTicks) {
    // Ticks made in another browser (or merged in on sign-in) arrive here.
    stopTicks = onUserData(() => {
      let changed = false;
      for (const ev of EVENTS) {
        const now = readTicks(ev), had = doneSet(ev.kind);
        if (now.size === had.size && [...now].every((x) => had.has(x))) continue;
        found.set(ev.kind, now);
        changed = true;
      }
      if (!changed) return;
      for (const m of markers.values()) {
        if (isSpot(m.place.kind)) m.node.classList.toggle('done', doneSet(m.place.kind).has(spotNo(m.place)));
      }
      onChange();
    });
  }
  renderPanel(p);
  if (map?.loaded()) placeMarkers();
}
