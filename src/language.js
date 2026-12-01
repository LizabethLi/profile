// Canonical /en/ and /zh/ URLs always win over a saved preference.
// Legacy unprefixed URLs select the saved language, defaulting to English.
(() => {
  const key = 'kernel-language';
  const mount = document.documentElement.dataset.basePath || '';
  const path = mount && (location.pathname === mount || location.pathname.startsWith(mount + '/'))
    ? location.pathname.slice(mount.length) || '/' : location.pathname;
  const explicit = path.match(/^\/(en|zh)(?=\/|$)/)?.[1];
  if (!explicit) {
    let preferred = 'en';
    try { if (localStorage.getItem(key) === 'zh') preferred = 'zh'; } catch {}
    const base = path.endsWith('/') ? path : path + '/';
    if (document.documentElement.dataset.localeEntry === 'true') {
      location.replace(mount + '/' + preferred + base + location.search + location.hash);
    }
  }
  document.addEventListener('click', event => {
    const anchor = event.target.closest?.('a[data-set-language]');
    if (!anchor || event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    const locale = anchor.dataset.setLanguage;
    if (locale !== 'en' && locale !== 'zh') return;
    try { localStorage.setItem(key, locale); } catch {}
    // Section IDs are shared on the home page; article headings may differ.
    if (/^\/(?:en|zh)?\/?$/.test(path) && location.hash) anchor.hash = location.hash;
  });
})();
