import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { resolve } from 'node:path';
import { runInNewContext } from 'node:vm';

export async function checkAnalytics(root, pages) {
  const script = await readFile(resolve(root, 'analytics.js'), 'utf8');
  assert.equal(script, await readFile(new URL('../src/analytics.js', import.meta.url), 'utf8'));
  for (const page of pages) {
    const html = await readFile(resolve(root, page), 'utf8');
    const count = (html.match(/<script defer src="\/profile\/analytics\.js"><\/script>/g) || []).length;
    assert.equal(count, /^(en|zh)\//.test(page) ? 1 : 0, `${page}: only canonical pages load analytics`);
  }

  function scenario({ url = 'https://lizabethli.github.io/profile/en/', alias = false, disabled = false } = {}) {
    const tags = [], listeners = new Map();
    const context = {
      URL,
      window: { location: new URL(url), 'ga-disable-G-4KV9RRD9TE': disabled },
      document: {
        referrer: 'https://example.com/referral/?private=value#fragment',
        documentElement: { dataset: { localeEntry: alias ? 'true' : '' } },
        createElement: () => ({}),
        head: { append: tag => tags.push(tag) },
        addEventListener: (name, callback) => listeners.set(name, callback),
      },
    };
    const run = () => runInNewContext(script, context);
    run();
    return { context, tags, listeners, run, commands: () => Array.from(context.window.dataLayer || [], args => Array.from(args)) };
  }

  for (const url of [
    'http://localhost:3000/profile/zh/', 'http://127.0.0.1:3188/profile/en/',
    'file:///profile/en/index.html', 'https://preview.example.com/profile/en/',
    'https://lizabethli.github.io/profile/', 'https://lizabethli.github.io/profile/writing/example/',
    'https://lizabethli.github.io/another-project/en/',
  ]) {
    const s = scenario({ url });
    assert.equal(s.tags.length, 0, `${url}: no Google requests`);
    assert.equal(s.commands().length, 0, `${url}: no queued analytics events`);
  }
  for (const options of [{ alias: true }, { disabled: true }]) {
    assert.equal(scenario(options).tags.length, 0);
  }

  for (const locale of ['en', 'zh']) {
    const s = scenario({ url: `https://lizabethli.github.io/profile/${locale}/writing/example/?private=value#heading` });
    s.run();
    assert.equal(s.tags.length, 1, 'Repeated initialization does not double count');
    assert.equal(s.tags[0].async, true);
    assert.equal(s.tags[0].src, 'https://www.googletagmanager.com/gtag/js?id=G-4KV9RRD9TE');
    const configs = s.commands().filter(([command]) => command === 'config');
    assert.equal(configs.length, 1);
    assert.equal(configs[0][1], 'G-4KV9RRD9TE');
    assert.equal(configs[0][2].send_page_view, true, 'One automatic pageview per document');
    assert.equal(configs[0][2].page_location, `https://lizabethli.github.io/profile/${locale}/writing/example/`);
    assert.equal(configs[0][2].page_referrer, 'https://example.com/referral/');
    assert.equal(configs[0][2].allow_google_signals, false);
    assert.equal(configs[0][2].allow_ad_personalization_signals, false);
    assert.equal(s.commands().filter(([command]) => command === 'event').length, 0, 'No synthetic clicks or duplicate manual pageview');

    const click = s.listeners.get('click');
    click({ defaultPrevented: false, target: { closest: () => null } });
    click({ defaultPrevented: true, target: { closest: () => ({}) } });
    assert.equal(s.commands().filter(([command]) => command === 'event').length, 0);
    s.listeners.get('profile:follow-copied')();
    click({ defaultPrevented: false, target: { closest: () => ({ href: 'mailto:private@example.com' }) } });
    const events = s.commands().filter(([command]) => command === 'event');
    assert.deepEqual(events.map(([, name]) => name), ['agent_follow_copy', 'contact_email_click']);
    for (const event of events) {
      assert.equal(event[2].content_language, locale);
      assert.equal(event[2].send_to, 'G-4KV9RRD9TE');
      assert.deepEqual(Object.keys(event[2]).sort(), ['content_language', 'send_to']);
    }
    s.context.window.gtag = () => { throw Error('Analytics unavailable'); };
    assert.doesNotThrow(() => s.listeners.get('profile:follow-copied')(), 'Analytics errors do not break copy feedback');
  }
  console.log('Passed analytics: localized pages, production-only loading, no redirect double counts, copy/email events and failure isolation.');
}
