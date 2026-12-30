/**
 * 共用標題列 / The header both pages share: title, the page tabs, and actions.
 *
 * The pages are separate HTML files, so the tabs are plain links. They are
 * built from Vite's `BASE_URL` rather than relative paths, which keeps them
 * right under `/` in dev and `/lab/division2_builder/` once deployed.
 */
import { t } from '../i18n/index.ts';
import { el } from './dom.ts';
import { accountWidget } from './account.ts';

export type Page = 'build' | 'loot' | 'collectibles' | 'map' | 'talents' | 'blueprints' | 'events' | 'expertise' | 'schematics' | 'brands';

const HREF: Record<Page, string> = {
  build: import.meta.env.BASE_URL,
  loot: `${import.meta.env.BASE_URL}loot/`,
  collectibles: `${import.meta.env.BASE_URL}collectibles/`,
  map: `${import.meta.env.BASE_URL}map/`,
  talents: `${import.meta.env.BASE_URL}talents/`,
  blueprints: `${import.meta.env.BASE_URL}blueprints/`,
  events: `${import.meta.env.BASE_URL}events/`,
  expertise: `${import.meta.env.BASE_URL}expertise/`,
  schematics: `${import.meta.env.BASE_URL}schematics/`,
  brands: `${import.meta.env.BASE_URL}brands/`,
};

/**
 * 分頁分組 / Top-level tabs. A group holds several pages: its tab leads to
 * the first and stays lit on any of them, and a row of sub-tabs beneath the
 * header moves between them.
 */
const GROUPS: { label: Parameters<typeof t>[0]; pages: [Page, Parameters<typeof t>[0]][] }[] = [
  { label: 'navBuild', pages: [['build', 'navBuild']] },
  { label: 'navGear', pages: [['brands', 'navBrands'], ['talents', 'navTalents']] },
  { label: 'navLoot', pages: [['loot', 'navLoot']] },
  { label: 'navCollectibles', pages: [['collectibles', 'navCollectibles'], ['schematics', 'navSchematics'], ['blueprints', 'navBlueprints']] },
  { label: 'navExpertise', pages: [['expertise', 'navExpertise']] },
  { label: 'navEvents', pages: [['events', 'navEvents']] },
  { label: 'navMap', pages: [['map', 'navMap']] },
];

export function renderHeader(header: HTMLElement, page: Page, actions: (Node | null)[]) {
  const link = (cls: string, target: Page, label: string, active: boolean, current: boolean) => el('a', {
    class: `${cls}${active ? ' active' : ''}`,
    href: HREF[target],
    'aria-current': current ? 'page' : undefined,
  }, [label]);
  const group = GROUPS.find((g) => g.pages.some(([p]) => p === page));
  header.replaceChildren(
    el('h1', {}, [t('title')]),
    el('nav', { class: 'tabs' }, GROUPS.map((g) => {
      const here = g === group;
      return link('tab', g.pages[0]![0], t(g.label), here, here && g.pages.length === 1);
    })),
    el('div', { class: 'header-actions' }, [...actions, accountWidget()]),
  );

  // The sub-tabs sit just after the header, kept across re-renders.
  const next = header.nextElementSibling;
  if (next?.classList.contains('subtabs')) next.remove();
  if (group && group.pages.length > 1) {
    header.after(el('nav', { class: 'subtabs', 'aria-label': t(group.label) },
      group.pages.map(([p, label]) => link('subtab', p, t(label), p === page, p === page))));
  }
}
