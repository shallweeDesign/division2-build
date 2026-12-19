/** 原型設計圖頁進入點 / Entry point for the Prototype schematics page. */
import './styles/main.scss';
import { lang, setLang, t } from './i18n/index.ts';
import type { Lang } from './i18n/index.ts';
import { el } from './ui/dom.ts';
import { renderSchematicsPanel } from './ui/schematics-panel.ts';
import { renderHeader } from './ui/site-header.ts';
import { onUserData } from './cloud/user-data.ts';
import { startCloud } from './cloud/sync.ts';

const app = document.getElementById('app')!;
const header = el('header', { class: 'app-header' });
const banner = el('p', { class: 'data-banner' });
const root = el('div', { class: 'bp sc' });
app.append(header, banner, root);

function renderAll() {
  renderHeader(header, 'schematics', [
    el('button', {
      class: 'ghost',
      onclick: () => { setLang(lang() === 'zh-tw' ? 'en' : 'zh-tw'); renderAll(); },
    }, [lang() === 'zh-tw' ? 'EN' : '中文']),
  ]);
  banner.replaceChildren(el('span', {}, [t('scBanner')]));
  renderSchematicsPanel(root);
}

setLang(lang() as Lang);
renderAll();

// The only thing here that another browser can change is the language.
onUserData((d, source) => {
  if (source === 'cloud' && d.lang && d.lang !== lang()) { setLang(d.lang, { persist: false }); renderAll(); }
});
startCloud();
