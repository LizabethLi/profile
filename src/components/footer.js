import { escape } from './shared.js';

export function Footer(site) {
  return `<footer class="site-footer section-shell" id="site-footer"><div class="container footer-inner"><p class="footer-credit mono">© ${escape(site.footer.year)} ${escape(site.profile.name)}</p></div></footer>
  <div class="sr-only" role="status" aria-live="polite" id="copy-status"></div>`;
}
