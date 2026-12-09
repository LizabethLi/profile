// Public GA4 Measurement ID. Local previews and language redirects never load GA.
(() => {
  const measurementId = 'G-4KV9RRD9TE';
  const { origin, pathname } = window.location;
  const locale = pathname.match(/^\/profile\/(en|zh)(?:\/|$)/)?.[1];
  if (origin !== 'https://lizabethli.github.io' || !locale
    || document.documentElement.dataset.localeEntry === 'true'
    || window[`ga-disable-${measurementId}`] || window.profileAnalyticsLoaded) return;
  window.profileAnalyticsLoaded = true;

  window.dataLayer = window.dataLayer || [];
  window.gtag = window.gtag || function () { window.dataLayer.push(arguments); };
  // Keep arbitrary query strings and fragments out of our page/referrer fields.
  let referrer = '';
  try {
    const url = new URL(document.referrer);
    if (['http:', 'https:'].includes(url.protocol)) referrer = url.origin + url.pathname;
  } catch {}
  window.gtag('js', new Date());
  window.gtag('config', measurementId, {
    send_page_view: true,
    page_location: origin + pathname,
    page_referrer: referrer,
    allow_google_signals: false,
    allow_ad_personalization_signals: false,
  });

  const tag = document.createElement('script');
  tag.async = true;
  tag.src = `https://www.googletagmanager.com/gtag/js?id=${measurementId}`;
  document.head.append(tag);

  function track(name) {
    try {
      window.gtag('event', name, { send_to: measurementId, content_language: locale });
    } catch {
      // Analytics must not interrupt copying instructions or following links.
    }
  }
  // Dispatched only after the clipboard write succeeds, never on a mere click.
  document.addEventListener('profile:follow-copied', () => track('agent_follow_copy'));
  document.addEventListener('click', event => {
    if (!event.defaultPrevented && event.target.closest?.('a[href^="mailto:"]')) {
      track('contact_email_click'); // No email address or link text in our payload.
    }
  });
})();
