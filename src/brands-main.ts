/** 品牌／套裝頁進入點 / Entry point for the brands and gear sets page. */
import './styles/main.scss';
import { lang, setLang, t } from './i18n/index.ts';
import type { Lang } from './i18n/index.ts';
import { el } from './ui/dom.ts';
import { renderBrandsPanel } from './ui/brands-panel.ts';
import { renderHeader } from './ui/site-header.ts';
import { loadOverrides } from './i18n/overrides.ts';
import { onUserData } from './cloud/user-data.ts';
import { startCloud } from './cloud/sync.ts';

const app = document.getElementById('app')!;
const header = el('header', { class: 'app-header' });
const banner = el('p', { class: 'data-banner' });
const root = el('div', { class: 'br' });
app.append(header, banner, root);

function renderAll() {
  renderHeader(header, 'brands', [
    el('button', {
      class: 'ghost',
      onclick: () => { setLang(lang() === 'zh-tw' ? 'en' : 'zh-tw'); renderAll(); },
    }, [lang() === 'zh-tw' ? 'EN' : '中文']),
  ]);
  banner.replaceChildren(el('span', {}, [t('dataBanner')]));
  renderBrandsPanel(root);
}

setLang(lang() as Lang);
renderAll();

// The sheet's names arrive after first paint, as on the planner.
void loadOverrides().then((result) => { if (result) renderAll(); });

onUserData((d, source) => {
  if (source === 'cloud' && d.lang && d.lang !== lang()) { setLang(d.lang, { persist: false }); renderAll(); }
});
startCloud();
