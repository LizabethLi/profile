import { messages } from '../locales.js';
import { escape, link, icon } from './shared.js';

export function Footer(site) {
  return `<footer class="site-footer section-shell"><div class="container footer-inner"><p class="footer-credit mono">© ${escape(site.footer.year)} ${escape(site.profile.name)} · ${escape(site.footer.credit)}</p><div class="footer-links">${site.socials.filter(s => s.label !== 'X').map(social => `<a href="${link(social.href)}" target="_blank" rel="noopener noreferrer">${escape(social.label)}</a>`).join('')}<a href="${link(site.footer.templateLink)}" target="_blank" rel="noopener noreferrer">${escape(site.footer.templateLabel)}</a><button class="back-to-top" type="button" aria-label="${messages(site.locale).backTop}" title="${messages(site.locale).backTop}">${icon('up')}</button></div></div></footer>
  <div class="sr-only" role="status" aria-live="polite" id="copy-status"></div>
  ${site.ui.showOriginalFramerBadge ? `<a class="framer-badge" href="https://framer.com/" target="_blank" rel="noopener noreferrer" aria-label="Original template made in Framer"><svg viewBox="0 0 12 18" width="12" height="18" aria-hidden="true"><path d="M0 0h12v6H6L0 0Zm0 6h6l6 6H6v6l-6-6V6Z" fill="currentColor"/></svg><span>Made in Framer</span></a>` : ''}`.trimEnd();
}
