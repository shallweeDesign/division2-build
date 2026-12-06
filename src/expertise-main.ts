/** 專精升級頁進入點 / Entry point for the expertise materials page. */
import './styles/main.scss';
import { lang, setLang, t } from './i18n/index.ts';
import type { Lang } from './i18n/index.ts';
import { el } from './ui/dom.ts';
import { renderExpertisePanel } from './ui/expertise-panel.ts';
import { renderHeader } from './ui/site-header.ts';
import { onUserData } from './cloud/user-data.ts';
import { startCloud } from './cloud/sync.ts';

const app = document.getElementById('app')!;
const header = el('header', { class: 'app-header' });
const banner = el('p', { class: 'data-banner' });
const root = el('div', { class: 'xp' });
app.append(header, banner, root);

function renderAll() {
  renderHeader(header, 'expertise', [
    el('button', {
      class: 'ghost',
      onclick: () => { setLang(lang() === 'zh-tw' ? 'en' : 'zh-tw'); renderAll(); },
    }, [lang() === 'zh-tw' ? 'EN' : '中文']),
  ]);
  banner.replaceChildren(el('span', {}, [t('xpBanner')]));
  renderExpertisePanel(root);
}

setLang(lang() as Lang);
renderAll();

// The only thing here that another browser can change is the language.
onUserData((d, source) => {
  if (source === 'cloud' && d.lang && d.lang !== lang()) { setLang(d.lang, { persist: false }); renderAll(); }
});
startCloud();
