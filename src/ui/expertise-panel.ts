/**
 * 專精升級頁 / Expertise: what it takes to bring items to level 30, the level
 * Prototype upgrades need. A calculator (how many weapons, armor pieces and
 * skills, from which level) on top, the level-by-level tables and the skill
 * bonuses below. Inputs are remembered in this browser only.
 */
import { lang, t } from '../i18n/index.ts';
import { CATEGORIES, MATERIALS, MAX_EXPERTISE, SKILL_BONUS, levelCost, rangeCost } from '../data/expertise.ts';
import type { Category, CategoryId, Cost, MaterialId } from '../data/expertise.ts';
import type { Bilingual } from '../data/collectibles/types.ts';
import { el } from './dom.ts';

const say = (b: Bilingual) => (lang() === 'zh-tw' ? b.zh : b.en);
const num = (n: number) => n.toLocaleString('en-US');

interface Row { count: number; from: number; to: number }
type Plan = Record<CategoryId, Row>;

const KEY = 'd2-expertise-plan';
const DEFAULT: Plan = {
  weapon: { count: 1, from: 0, to: MAX_EXPERTISE },
  armor: { count: 6, from: 0, to: MAX_EXPERTISE },
  skill: { count: 0, from: 0, to: MAX_EXPERTISE },
};

function loadPlan(): Plan {
  try {
    const saved = JSON.parse(localStorage.getItem(KEY) ?? 'null') as Partial<Plan> | null;
    if (saved) return { ...DEFAULT, ...saved };
  } catch { /* private mode or bad JSON: use the default */ }
  return structuredClone(DEFAULT);
}

const plan = loadPlan();
const savePlan = () => { try { localStorage.setItem(KEY, JSON.stringify(plan)); } catch { /* ignore */ } };

const clamp = (v: number, lo: number, hi: number) => Math.min(hi, Math.max(lo, Number.isFinite(v) ? Math.round(v) : lo));

/** Materials in the order the game groups them: each category's three, then the shared three. */
const ORDER: MaterialId[] = [
  ...CATEGORIES.flatMap((c) => c.ramps.map((r) => r.id)), 'recon', 'shd', 'exotic',
];

function costList(cost: Cost) {
  const ids = ORDER.filter((id) => cost[id]);
  if (!ids.length) return el('p', { class: 'xp-none' }, [t('xpNothing')]);
  return el('ul', { class: 'xp-cost' }, ids.map((id) => el('li', { class: `xp-mat is-${id}` }, [
    el('span', {}, [say(MATERIALS[id])]),
    el('strong', {}, [num(cost[id]!)]),
  ])));
}

function numberInput(value: number, min: number, max: number, label: string, onChange: (v: number) => void) {
  return el('input', {
    type: 'number', inputmode: 'numeric', min, max, value, 'aria-label': label,
    onchange: (e: Event) => {
      const input = e.target as HTMLInputElement;
      const v = clamp(Number(input.value), min, max);
      input.value = String(v);
      onChange(v);
    },
  });
}

function calculator(onChange: () => void) {
  const total: Cost = {};
  for (const c of CATEGORIES) {
    const r = plan[c.id];
    for (const [id, n] of Object.entries(rangeCost(c, r.from, Math.max(r.from, r.to), r.count)) as [MaterialId, number][]) {
      total[id] = (total[id] ?? 0) + n;
    }
  }
  const set = (id: CategoryId, field: keyof Row) => (v: number) => { plan[id][field] = v; savePlan(); onChange(); };
  return el('section', { class: 'loot-card xp-calc' }, [
    el('h3', { class: 'col-heading' }, [t('xpCalc')]),
    el('div', { class: 'xp-rows' }, [
      el('div', { class: 'xp-row xp-row-head' }, [
        el('span', {}, ['']), el('span', {}, [t('xpCount')]), el('span', {}, [t('xpFrom')]), el('span', {}, [t('xpTo')]),
      ]),
      ...CATEGORIES.map((c) => el('div', { class: 'xp-row' }, [
        el('span', { class: 'xp-cat' }, [say(c.name)]),
        numberInput(plan[c.id].count, 0, 99, `${say(c.name)} ${t('xpCount')}`, set(c.id, 'count')),
        numberInput(plan[c.id].from, 0, MAX_EXPERTISE, `${say(c.name)} ${t('xpFrom')}`, set(c.id, 'from')),
        numberInput(plan[c.id].to, 0, MAX_EXPERTISE, `${say(c.name)} ${t('xpTo')}`, set(c.id, 'to')),
      ])),
    ]),
    el('h4', { class: 'bp-group' }, [t('xpNeed')]),
    costList(total),
  ]);
}

function levelTable(c: Category) {
  const ids = ORDER.filter((id) => c.ramps.some((r) => r.id === id) || ['recon', 'shd', 'exotic'].includes(id));
  const running: Cost = {};
  const rows = Array.from({ length: MAX_EXPERTISE }, (_, i) => {
    const lv = i + 1;
    const cost = levelCost(c, lv);
    for (const id of ids) running[id] = (running[id] ?? 0) + (cost[id] ?? 0);
    return el('tr', {}, [
      el('th', { scope: 'row' }, [String(lv)]),
      ...ids.map((id) => el('td', { class: `is-${id}` }, [cost[id] ? num(cost[id]!) : ''])),
      ...ids.map((id) => el('td', { class: `xp-sum is-${id}` }, [num(running[id] ?? 0)])),
    ]);
  });
  return el('details', { class: 'loot-card xp-table' }, [
    el('summary', {}, [`${say(c.name)} · ${t('xpTable')}`]),
    el('div', { class: 'xp-scroll' }, [
      el('table', {}, [
        el('thead', {}, [
          el('tr', {}, [
            el('th', { rowspan: 2 }, [t('xpLevel')]),
            el('th', { colspan: ids.length }, [t('xpPerLevel')]),
            el('th', { colspan: ids.length, class: 'xp-sum' }, [t('xpRunning')]),
          ]),
          el('tr', {}, [...ids, ...ids].map((id, i) =>
            el('th', { class: `is-${id}${i >= ids.length ? ' xp-sum' : ''}` }, [say(MATERIALS[id])]))),
        ]),
        el('tbody', {}, rows),
      ]),
    ]),
  ]);
}

function skillBonuses() {
  return el('details', { class: 'loot-card xp-table' }, [
    el('summary', {}, [t('xpSkillBonus')]),
    el('p', { class: 'loot-status' }, [t('xpSkillBonusNote')]),
    el('div', { class: 'xp-bonus' }, SKILL_BONUS.map((g) => el('section', {}, [
      el('h4', { class: 'bp-group' }, [say(g.skill)]),
      el('ul', { class: 'bp-list' }, g.variants.map((v) => el('li', { class: 'bp-item' }, [
        el('span', {}, [lang() === 'zh-tw' ? v.zh : v.en]),
        el('small', {}, [`${v.stat} ${v.per}`]),
      ]))),
    ]))),
  ]);
}

export function renderExpertisePanel(root: HTMLElement) {
  const render = () => root.replaceChildren(
    el('h2', { class: 'loot-title' }, [t('xpTitle')]),
    el('p', { class: 'loot-status' }, [t('xpIntro')]),
    calculator(render),
    ...CATEGORIES.map(levelTable),
    skillBonuses(),
  );
  render();
}
