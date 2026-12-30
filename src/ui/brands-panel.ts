/**
 * 品牌／套裝頁 / Brands and gear sets: one card per set with its bonus at each
 * piece count and its named items. Tags (傷害, 危防…) narrow the list to sets
 * with every picked kind of bonus, and the matching lines are lit; a card
 * opens the loot page's popup with every piece in full.
 *
 * The filters live in the URL hash (`#kind=brand&core=armor&tags=hazard`), so
 * a filtered list can be shared or bookmarked.
 */
import { lang, t, tItem, tSet, tSlot, tStat, tTalent } from '../i18n/index.ts';
import { lootData } from '../data/loot-data.ts';
import { setDetail } from '../model/set-detail.ts';
import type { SetDetail } from '../model/set-detail.ts';
import { BRAND_TAGS, setTags, tagOfStat } from '../model/brand-tags.ts';
import type { Category, GearSlot, SetDef, Value } from '../model/types.ts';
import { openLootDetail, preloadLootData } from './loot-detail.ts';
import { el } from './dom.ts';

const zh = () => lang() === 'zh-tw';
const fill = (s: string, vars: Record<string, string>) => s.replace(/\{(\w+)\}/g, (_, k: string) => vars[k] ?? '');
const fmtValue = (v: Value) => `+${Math.round(v.n * 100) / 100}${v.percent ? '%' : ''}`;
const catClass = (c: Category | null) => (c ? `cat-${c}` : 'cat-none');

const statName = new Map(lootData.stats.map((s) => [s.id, s.name]));
const stat = (id: string) => tStat(id, statName.get(id) ?? id);

interface Entry {
  set: SetDef;
  detail: SetDetail;
  tags: Set<string>;
  named: { name: string; slot: GearSlot }[];
}

// "Improvised" is the pseudo-brand crafted gear belongs to, not a brand to farm.
const ENTRIES: Entry[] = lootData.sets.filter((s) => s.name !== 'Improvised').map((set) => {
  const detail = setDetail(lootData, set.name)!;
  return {
    set,
    detail,
    tags: setTags(set),
    named: detail.pieces.flatMap(({ slot, items }) => items.filter((p) => p.item.isNamed).map((p) => ({ name: p.item.name, slot }))),
  };
});

const CORES = [...new Set(ENTRIES.map((e) => e.set.defaultCoreStatId).filter((c): c is string => c !== null))];

type Kind = 'all' | 'brand' | 'gearset';
const state = { kind: 'all' as Kind, core: '', tags: new Set<string>(), query: '' };

function readHash() {
  const p = new URLSearchParams(location.hash.slice(1));
  const kind = p.get('kind');
  state.kind = kind === 'brand' || kind === 'gearset' ? kind : 'all';
  state.core = CORES.includes(p.get('core') ?? '') ? p.get('core')! : '';
  state.tags = new Set((p.get('tags') ?? '').split(',').filter((id) => BRAND_TAGS.some((tag) => tag.id === id)));
}

function writeHash() {
  const p = new URLSearchParams();
  if (state.kind !== 'all') p.set('kind', state.kind);
  if (state.core) p.set('core', state.core);
  if (state.tags.size) p.set('tags', [...state.tags].join(','));
  const hash = p.toString().replace(/%2C/g, ',');
  history.replaceState(null, '', hash ? `#${hash}` : location.pathname + location.search);
}

const searchWords = (e: Entry) => [
  e.set.name, tSet(e.set.name), ...e.named.flatMap((n) => [n.name, tItem(n.name, n.slot, e.set.name)]),
];

/** 篩選 / Every filter but the tags, which are counted against what is left. */
function passesBase(e: Entry) {
  if (state.kind !== 'all' && e.set.kind !== state.kind) return false;
  if (state.core && e.set.defaultCoreStatId !== state.core) return false;
  if (state.query) {
    const q = state.query.toLowerCase();
    if (!searchWords(e).some((w) => w.toLowerCase().includes(q))) return false;
  }
  return true;
}
const passes = (e: Entry) => passesBase(e) && [...state.tags].every((tag) => e.tags.has(tag));

function card(e: Entry) {
  const { set, detail } = e;
  const local = tSet(set.name);
  const coreId = set.defaultCoreStatId;
  const open = () => openLootDetail(set.name);

  const tierRows = detail.tiers.map((tier) => el('li', { class: 'br-tier' }, [
    el('span', { class: 'br-pieces' }, [fill(t('detailPieces'), { n: String(tier.pieces) })]),
    el('div', { class: 'br-lines' }, tier.entries.map((x) => {
      if (x.kind === 'talent') return el('div', { class: 'br-line is-talent' }, [tTalent(x.name)]);
      const lit = state.tags.has(tagOfStat(x.statId) ?? '');
      return el('div', { class: `br-line ${catClass(x.category)}${lit ? ' is-lit' : ''}` }, [
        el('span', { class: 'br-value' }, [fmtValue(x.value)]), ' ', stat(x.statId),
      ]);
    })),
  ]));

  return el('article', { class: `br-card is-${set.kind} ${catClass(detail.coreCategory)}` }, [
    el('button', { class: 'br-head', type: 'button', onclick: open, onpointerenter: () => void preloadLootData() }, [
      el('span', { class: 'br-name' }, [
        el('strong', {}, [local]),
        zh() && local !== set.name ? el('small', {}, [set.name]) : null,
      ]),
      el('span', { class: 'br-more' }, [`${t('brMore')} ›`]),
    ]),
    el('div', { class: 'br-meta' }, [
      el('span', { class: `pill ${set.kind}` }, [set.kind === 'brand' ? t('detailBrand') : t('detailGearset')]),
      coreId ? el('span', { class: `d-chip ${catClass(detail.coreCategory)}` }, [`${t('brCore')}：${stat(coreId)}`]) : null,
    ]),
    el('ul', { class: 'br-tiers' }, tierRows),
    e.named.length
      ? el('div', { class: 'br-named' }, [
        el('span', { class: 'br-named-label' }, [t('brNamed')]),
        ...e.named.map((n) => el('span', { class: 'br-named-item' }, [
          tItem(n.name, n.slot, set.name), el('small', {}, [tSlot(n.slot)]),
        ])),
      ])
      : null,
  ]);
}

export function renderBrandsPanel(root: HTMLElement) {
  readHash();
  const filters = el('div', { class: 'br-filters' });
  const count = el('p', { class: 'br-count' });
  const grid = el('div', { class: 'br-grid' });

  const chip = (label: string, on: boolean, onclick: () => void, extra = '', n?: number) =>
    el('button', {
      type: 'button', class: `br-chip${on ? ' is-on' : ''}${n === 0 && !on ? ' is-empty' : ''} ${extra}`.trim(),
      'aria-pressed': on ? 'true' : 'false', onclick,
    }, [label, n !== undefined ? el('small', {}, [String(n)]) : null]);

  const row = (label: string, chips: (HTMLElement | null)[]) =>
    el('div', { class: 'br-filter-row' }, [el('span', { class: 'br-filter-label' }, [label]), el('div', { class: 'br-chips' }, chips)]);

  function update() {
    writeHash();
    const base = ENTRIES.filter(passesBase);
    const shown = base.filter(passes);
    const withTags = (extra: string) => base.filter((e) => [...state.tags, extra].every((tag) => e.tags.has(tag))).length;
    const kinds: [Kind, string][] = [['all', t('brAll')], ['brand', t('detailBrand')], ['gearset', t('detailGearset')]];

    filters.replaceChildren(
      row(t('brKind'), kinds.map(([k, label]) => chip(label, state.kind === k, () => { state.kind = k; update(); }))),
      row(t('brCore'), [
        chip(t('brAll'), !state.core, () => { state.core = ''; update(); }),
        ...CORES.map((c) => {
          const cat = ENTRIES.find((e) => e.set.defaultCoreStatId === c)!.detail.coreCategory;
          return chip(stat(c), state.core === c, () => { state.core = state.core === c ? '' : c; update(); }, catClass(cat));
        }),
      ]),
      row(t('brTags'), [
        ...BRAND_TAGS.map((tag) => chip(zh() ? tag.zh : tag.en, state.tags.has(tag.id), () => {
          if (state.tags.has(tag.id)) state.tags.delete(tag.id); else state.tags.add(tag.id);
          update();
        }, '', state.tags.has(tag.id) ? undefined : withTags(tag.id))),
        state.tags.size || state.core || state.kind !== 'all'
          ? el('button', { type: 'button', class: 'ghost br-clear', onclick: () => { state.kind = 'all'; state.core = ''; state.tags.clear(); update(); } }, [t('brClear')])
          : null,
      ]),
    );
    count.textContent = fill(t('brCount'), { n: String(shown.length) });
    grid.replaceChildren(...(shown.length ? shown.map(card) : [el('p', { class: 'loot-status' }, [t('brNone')])]));
  }

  const search = el('input', {
    class: 'bp-search', type: 'search', value: state.query, placeholder: t('brSearch'), 'aria-label': t('brSearch'),
    oninput: (ev: Event) => { state.query = (ev.target as HTMLInputElement).value.trim(); update(); },
  });

  root.replaceChildren(
    el('h2', { class: 'loot-title' }, [t('brTitle')]),
    el('p', { class: 'loot-status' }, [t('brIntro')]),
    search,
    filters,
    count,
    grid,
  );
  update();
}
