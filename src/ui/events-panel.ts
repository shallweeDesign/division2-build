/**
 * 活動頁 / Season events: each event's dates, whether it is on now, and what
 * it gives. Status is by calendar day in the viewer's time zone, since the
 * source gives dates without a start hour.
 */
import { lang, t } from '../i18n/index.ts';
import { SEASONS } from '../data/events.ts';
import type { SeasonEvent } from '../data/events.ts';
import type { Bilingual } from '../data/collectibles/types.ts';
import { el } from './dom.ts';

const say = (b: Bilingual) => (lang() === 'zh-tw' ? b.zh : b.en);

type Status = 'live' | 'soon' | 'ended';

function today() {
  const d = new Date();
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
}

export function statusOf(e: SeasonEvent, day: string): Status {
  if (day < e.start) return 'soon';
  if (day > e.end) return 'ended';
  return 'live';
}

/** `2026-12-01` → `12/1`. */
const md = (iso: string) => iso.slice(5).split('-').map(Number).join('/');

const STATUS_KEY = { live: 'evLive', soon: 'evSoon', ended: 'evEnded' } as const;

function eventCard(e: SeasonEvent, day: string) {
  const status = statusOf(e, day);
  return el('article', { class: `ev-card is-${status}` }, [
    el('header', { class: 'ev-head' }, [
      el('h3', {}, [say(e.name)]),
      el('span', { class: 'ev-status' }, [t(STATUS_KEY[status])]),
    ]),
    el('p', { class: 'ev-dates' }, [`${md(e.start)} – ${md(e.end)}`]),
    el('p', {}, [say(e.summary)]),
    e.bonuses ? el('ul', { class: 'ev-bonuses' }, e.bonuses.map((b) => el('li', {}, [say(b)]))) : null,
  ]);
}

export function renderEventsPanel(root: HTMLElement) {
  const day = today();
  root.replaceChildren(...SEASONS.flatMap((s) => [
    el('h2', { class: 'loot-title' }, [`${t('evTitle')} · ${say(s.name)}`]),
    el('div', { class: 'ev-list' }, s.events.map((e) => eventCard(e, day))),
    el('p', { class: 'bp-source' }, [
      t('bpSource'),
      ...s.sources.flatMap((src, i) => [
        i ? ' · ' : '',
        el('a', { href: src.url, target: '_blank', rel: 'noopener' }, [src.label]),
      ]),
    ]),
  ]));
}
