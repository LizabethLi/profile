import { escape, link } from './shared.js';
import { LanguageSwitcher } from './language-switcher.js';
import { localePath, messages } from '../locales.js';

export function Header(site, { home = true, path = '/' } = {}) {
  const t = messages(site.locale);
  const homePath = localePath('/', site.locale);
  return `<a class="skip-link" href="#main">${t.skip}</a>
  <header class="site-header" id="site-header">
    <nav class="container navigation" aria-label="${t.navigation}">
      <div class="nav-brand-row">
        <a class="brand" href="${home ? '#top' : homePath}" aria-label="${escape(site.profile.name)} ${t.home}"><span class="brand-prompt">~/</span><span>${escape(site.profile.handle)}</span></a>
        ${LanguageSwitcher(site, path)}
        <button class="menu-toggle" type="button" aria-label="${t.openMenu}" data-open-label="${t.openMenu}" data-close-label="${t.closeMenu}" aria-expanded="false" aria-controls="navigation-links navigation-actions"><span></span><span></span></button>
      </div>
      <div class="nav-links" id="navigation-links">${site.navigation.filter(item => item.id !== 'writing' || site.writing.items.length).filter(item => item.id !== 'projects' || site.projects.items.length).map(item => `<a href="${item.id === 'writing' && !home ? localePath('/writing/', site.locale) : `${home ? '' : homePath}#${escape(item.id)}`}"${!home && item.id === 'writing' ? ' aria-current="true"' : ''}>${escape(item.label)}</a>`).join('')}</div>
      <div class="nav-actions" id="navigation-actions"><span class="availability mono">${escape(site.profile.shortAvailability)}</span><a class="hire-button" href="${link(`mailto:${site.profile.email}`)}">${escape(site.ui.hireLabel)}</a></div>
    </nav>
  </header>`;
}
