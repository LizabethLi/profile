import { escape, link } from './shared.js';
import { localePath, messages } from '../locales.js';

export function LanguageSwitcher(site, path = '/') {
  return `<div class="language-switch" role="group" aria-label="${messages(site.locale).language}">${[['en', 'EN', 'English'], ['zh', '中文', '中文']].map(([locale, label, name]) => `<a href="${link(localePath(path, locale))}" lang="${locale === 'zh' ? 'zh-CN' : 'en'}" hreflang="${locale === 'zh' ? 'zh-CN' : 'en'}" data-set-language="${locale}" aria-label="${escape(name)}"${site.locale === locale ? ' aria-current="true"' : ''}>${label}</a>`).join('')}</div>`;
}
