/**
 * 原型設計圖頁 / Prototype schematics: one card per cache, each schematic with
 * what it fits, its slot stats (PvE / PvP) and any drop besides the cache. A
 * filter finds a schematic by name or by stat.
 */
import { lang, t } from '../i18n/index.ts';
import { STAT_ZH } from '../i18n/stats.ts';
import { SLOT_ZH } from '../i18n/names.ts';
import { missionZh } from '../i18n/loot.ts';
import { SCHEMATIC_CACHES, SCHEMATIC_SOURCE, STAT_EN } from '../data/prototype-schematics.ts';
import type { ExtraSource, Schematic, SchematicCache, SlotStat } from '../data/prototype-schematics.ts';
import type { Bilingual } from '../data/collectibles/types.ts';
import { el } from './dom.ts';

const zh = () => lang() === 'zh-tw';
const say = (b: Bilingual) => (zh() ? b.zh : b.en);

const statName = (id: string) => (zh() ? STAT_ZH[id] : undefined) ?? STAT_EN[id] ?? id;

/** 適用 / The chart's "fits" wording, in Chinese. */
const FITS_ZH: Record<string, string> = {
  Any: '任何物品',
  'Any Brandset': '任何品牌裝備',
  'Any Gearset': '任何套裝裝備',
  'Any Weapon': '任何武器',
  'Assault Rifle': '突擊步槍',
  'Light Machinegun': '輕機槍',
  'Marksman Rifle': '射手步槍',
  Pistol: '手槍',
  Rifle: '步槍',
  Shotgun: '霰彈槍',
  'Sub Machine Gun': '衝鋒槍',
};
const SLOT_OF: Record<string, string> = {
  Backpack: 'backpack', 'Body Armor': 'chest', Gloves: 'gloves', Holster: 'holster', Kneepads: 'knees', Mask: 'mask',
};
function fits(en: string) {
  if (!zh()) return en;
  const slot = /^Gearset \((.+)\)$/.exec(en)?.[1];
  if (slot) return `套裝裝備（${SLOT_ZH[SLOT_OF[slot]!] ?? slot}）`;
  return FITS_ZH[en] ?? en;
}

/** 特殊來源名 / Raids and Guardians: the site's raid names, Guardians as named. */
const RAID_ZH: Record<string, string> = { 'Dark Hours': '黑暗時刻', 'Iron Horse': '鐵馬' };
const placeName = (name: string) => (zh() ? RAID_ZH[name] ?? missionZh(name) ?? name : name);

let query = '';

function matches(sc: Schematic) {
  if (!query) return true;
  const q = query.toLowerCase();
  const words = [sc.name, sc.fits, fits(sc.fits), ...sc.stats.flatMap((st) => (st.stat ? [STAT_EN[st.stat] ?? '', STAT_ZH[st.stat] ?? ''] : []))];
  return words.some((w) => w.toLowerCase().includes(q));
}

function statRow(st: SlotStat) {
  const label = st.kind === 'value' ? t('scValueShare') : statName(st.stat!);
  return el('li', { class: `sc-stat is-${st.kind}` }, [
    el('span', { class: 'sc-kind' }, [t(st.kind === 'schematic' ? 'scKindSchematic' : st.kind === 'attribute' ? 'scKindAttribute' : 'scKindValue')]),
    el('span', { class: 'sc-name' }, [label]),
    el('span', { class: 'sc-num' }, [st.pve]),
    el('span', { class: 'sc-num is-pvp' }, [st.pvp]),
  ]);
}

function extraLine(x: ExtraSource) {
  const what = x.kind === 'guardian'
    ? `${t('scGuardian')}${x.name}`
    : `${t('scCompletion')}${placeName(x.name)}${x.legendary ? ` (${t('scLegendary')})` : ''}`;
  return el('li', {}, [`${what} · ${x.chance}`]);
}

function schematicItem(sc: Schematic) {
  return el('li', { class: `sc-item${matches(sc) ? '' : ' is-dim'}` }, [
    el('div', { class: 'sc-head' }, [
      el('strong', {}, [sc.name]),
      el('span', { class: `sc-fits is-${sc.icon}` }, [fits(sc.fits)]),
    ]),
    el('ul', { class: 'sc-stats' }, sc.stats.map(statRow)),
    sc.extra.length ? el('ul', { class: 'sc-extra' }, sc.extra.map(extraLine)) : null,
  ]);
}

function cacheCard(c: SchematicCache) {
  const hit = query !== '' && c.schematics.some(matches);
  const price = `${c.price[0]} / ${c.price[1] ?? '—'}`;
  return el('section', { class: `bp-card sc-card is-${c.id}${hit ? ' is-hit' : ''}` }, [
    el('h3', { class: 'bp-faction' }, [say(c.name)]),
    el('dl', { class: 'sc-meta' }, [
      el('dt', {}, [t('scCache')]), el('dd', {}, [c.cache]),
      el('dt', {}, [t('scPrice')]), el('dd', {}, [price]),
      el('dt', {}, [t('scChance')]), el('dd', {}, [`${c.chance} × ${c.schematics.length}`]),
      el('dt', {}, [t('scExpertise')]), el('dd', {}, [String(c.expertise)]),
      el('dt', {}, [t('scVendor')]), el('dd', {}, [t(c.dz ? 'scVendorDz' : 'scVendorProto')]),
    ]),
    el('div', { class: 'sc-cols' }, [
      el('span', {}, ['']), el('span', {}, ['']), el('span', {}, ['PvE']), el('span', {}, ['PvP']),
    ]),
    el('ul', { class: 'sc-list' }, c.schematics.map(schematicItem)),
  ]);
}

export function renderSchematicsPanel(root: HTMLElement) {
  const grid = el('div', { class: 'sc-grid' }, SCHEMATIC_CACHES.map(cacheCard));
  const search = el('input', {
    class: 'bp-search', type: 'search', value: query, placeholder: t('scSearch'), 'aria-label': t('scSearch'),
    oninput: (e: Event) => {
      query = (e.target as HTMLInputElement).value.trim();
      grid.replaceChildren(...SCHEMATIC_CACHES.map(cacheCard));
    },
  });
  root.replaceChildren(
    el('h2', { class: 'loot-title' }, [`${t('scTitle')} · ${SCHEMATIC_SOURCE.season}`]),
    el('p', { class: 'loot-status' }, [t('scIntro')]),
    el('ul', { class: 'sc-legend' }, [
      el('li', { class: 'is-schematic' }, [el('strong', {}, [t('scKindSchematic')]), ` ${t('scKindSchematicNote')}`]),
      el('li', { class: 'is-attribute' }, [el('strong', {}, [t('scKindAttribute')]), ` ${t('scKindAttributeNote')}`]),
      el('li', { class: 'is-value' }, [el('strong', {}, [t('scKindValue')]), ` ${t('scKindValueNote')}`]),
    ]),
    search,
    grid,
    el('p', { class: 'bp-source' }, [
      `${t('bpSource')}${SCHEMATIC_SOURCE.chart} · `,
      el('a', { href: SCHEMATIC_SOURCE.post, target: '_blank', rel: 'noopener' }, ['r/thedivision']),
    ]),
  );
}
