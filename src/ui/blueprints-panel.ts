/**
 * 報復行動設計圖頁 / Retaliation blueprints: one card per faction, kill-squad
 * drops and completion drops, with a filter to find which faction drops an
 * item. Names go through `ITEM_ZH` so they match the planner.
 */
import { lang, t } from '../i18n/index.ts';
import { ITEM_ZH } from '../i18n/names.ts';
import { BLUEPRINT_SOURCE, FACTIONS } from '../data/blueprints.ts';
import type { BlueprintDrop, Faction } from '../data/blueprints.ts';
import type { Bilingual } from '../data/collectibles/types.ts';
import { el } from './dom.ts';

const say = (b: Bilingual) => (lang() === 'zh-tw' ? b.zh : b.en);

let query = '';

const matches = (drop: BlueprintDrop) => {
  if (!query) return true;
  const q = query.toLowerCase();
  return drop.en.toLowerCase().includes(q) || (ITEM_ZH[drop.en] ?? '').includes(query);
};

function dropList(drops: BlueprintDrop[]) {
  return el('ul', { class: 'bp-list' }, drops.map((drop) => {
    const zh = ITEM_ZH[drop.en];
    const main = lang() === 'zh-tw' && zh ? zh : drop.en;
    return el('li', { class: `bp-item${matches(drop) ? '' : ' is-dim'}` }, [
      el('span', {}, [main]),
      main !== drop.en ? el('small', {}, [drop.en]) : null,
      drop.new ? el('span', { class: 'bp-new' }, [t('bpNew')]) : null,
    ]);
  }));
}

function factionCard(f: Faction) {
  const hit = query !== '' && [...f.killSquad, ...f.completion].some(matches);
  return el('section', { class: `bp-card${hit ? ' is-hit' : ''}` }, [
    el('h3', { class: 'bp-faction' }, [say(f.name)]),
    el('h4', { class: 'bp-group' }, [t('bpKillSquad')]),
    dropList(f.killSquad),
    el('h4', { class: 'bp-group' }, [t('bpCompletion')]),
    f.completion.length ? dropList(f.completion) : el('p', { class: 'bp-none' }, [t('bpNone')]),
  ]);
}

export function renderBlueprintsPanel(root: HTMLElement) {
  const grid = el('div', { class: 'bp-grid' }, FACTIONS.map(factionCard));
  const search = el('input', {
    class: 'bp-search', type: 'search', value: query, placeholder: t('bpSearch'), 'aria-label': t('bpSearch'),
    oninput: (e: Event) => {
      query = (e.target as HTMLInputElement).value.trim();
      grid.replaceChildren(...FACTIONS.map(factionCard));
    },
  });
  root.replaceChildren(
    el('h2', { class: 'loot-title' }, [`${t('bpTitle')} · ${say(BLUEPRINT_SOURCE.season)}`]),
    el('p', { class: 'loot-status' }, [t('bpIntro')]),
    search,
    grid,
    el('p', { class: 'bp-source' }, [
      `${t('bpSource')}${BLUEPRINT_SOURCE.chart} · `,
      el('a', { href: BLUEPRINT_SOURCE.post, target: '_blank', rel: 'noopener' }, [t('bpPost')]),
    ]),
  );
}
