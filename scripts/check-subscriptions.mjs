import assert from 'node:assert/strict';
import { readFile, access } from 'node:fs/promises';
import { resolve } from 'node:path';
import { publicRecords, fingerprint, synchronizeUpdates, requireCurrentUpdates, subscriptionOutputs } from '../src/subscriptions.js';
import { stripBasePath } from '../src/paths.js';
import { followLinks, followPrompt } from '../src/follow.js';

export async function checkSubscriptions(root, localized) {
  const ledger = JSON.parse(await readFile(new URL('../content/updates.json', import.meta.url), 'utf8'));
  const all = localized.flatMap(([site, posts]) => publicRecords(site, posts));
  requireCurrentUpdates(all, ledger);
  const exported = [];
  for (const [site, posts] of localized) {
    const expected = subscriptionOutputs(site, all, ledger);
    const profile = JSON.parse(await readFile(resolve(root, site.locale, 'profile.json'), 'utf8'));
    const feed = JSON.parse(await readFile(resolve(root, site.locale, 'feed.json'), 'utf8'));
    const rss = await readFile(resolve(root, site.locale, 'feed.xml'), 'utf8');
    assert.deepEqual(profile, expected.profile);
    assert.deepEqual(feed, expected.feed);
    assert.equal(rss, expected.rss);
    assert.equal(profile.articles.length, posts.length);
    assert.equal(profile.profile.experience.length, site.resume.work.length);
    assert.equal(new Set(feed.items.map(item => item.id)).size, feed.items.length);
    assert.equal(new Set(feed.items.map(item => item._profile.resource_id)).size, feed.items.length);
    assert.equal(profile.language, site.lang);
    assert.equal(profile.complete, true);
    assert.equal(feed.version, 'https://jsonfeed.org/version/1.1');
    assert.equal(feed.feed_url, followLinks(site).json);
    for (const item of feed.items) {
      assert(item.id && item.content_text && item.url && item.title);
      assert(Number.isFinite(Date.parse(item.date_published)));
      assert.equal(item.date_published, ledger.records[item._profile.resource_id].observed_at);
      const target = new URL(item.url);
      const html = await readFile(resolve(root, '.' + stripBasePath(target.pathname), 'index.html'), 'utf8');
      if (target.hash) assert(html.includes(`id="${target.hash.slice(1)}"`));
      await access(resolve(root, '.' + stripBasePath(new URL(item._profile.markdown_url).pathname)));
    }
    for (const post of posts) {
      const article = profile.articles.find(item => item.id.endsWith(':' + post.slug));
      assert.equal(article.original_published_date, post.publishedAt || undefined);
      assert.equal(article.original_url, post.sourceUrl || undefined);
      const item = feed.items.find(entry => entry._profile.resource_id === article.id);
      assert.equal(item._profile.original_published_date, post.publishedAt || undefined);
    }
    const home = await readFile(resolve(root, site.locale, 'index.html'), 'utf8');
    assert(home.includes('type="application/feed+json"'));
    assert(home.includes('type="application/rss+xml"'));
    assert(home.includes('class="terminal-follow"'));
    assert(home.includes('readonly spellcheck="false"'));
    const guide = await readFile(resolve(root, site.locale, 'follow.md'), 'utf8');
    assert(guide.includes(followPrompt(site)));
    for (const url of Object.values(followLinks(site))) {
      const pathname = new URL(url).pathname;
      await access(resolve(root, '.' + stripBasePath(pathname)));
      assert(home.includes(`href="${pathname}"`), 'Visible feed links work on the local preview as well as GitHub Pages');
    }
    exported.push(JSON.stringify(profile), JSON.stringify(feed), rss, guide);
  }
  assert(!exported.join('\n').match(/\/Users\/|\/private\/|PROJECT-SHOWCASE-DRAFT|sourceFile|publicationDateSource|\.env\b/), 'Exports exclude source provenance paths and private working material');

  // Exercise subscriber-visible behavior across content revisions, not build time.
  const [site, posts] = localized[0];
  const t1 = '2026-12-01T00:00:00.000Z', t2 = '2026-12-02T00:00:00.000Z', t3 = '2026-12-03T00:00:00.000Z';
  const records = publicRecords(site, posts);
  const baseline = synchronizeUpdates(records, null, t1).ledger;
  assert.deepEqual(synchronizeUpdates(records, baseline, t2), { ledger: baseline, changed: [] });
  assert.equal(JSON.stringify(subscriptionOutputs(site, records, baseline)), JSON.stringify(subscriptionOutputs(site, records, synchronizeUpdates(records, baseline, t3).ledger)), 'Unchanged builds produce byte-identical feed data and dates');
  const presentationOnly = structuredClone(site);
  presentationOnly.footer.year = '2099';
  assert.deepEqual(publicRecords(presentationOnly, posts), records, 'Presentation-only edits do not produce content updates');
  const changed = structuredClone(records);
  const work = changed.find(record => record.data.type === 'work');
  work.data.role = 'Updated role for regression testing';
  assert.throws(() => requireCurrentUpdates(changed, baseline), /npm run updates/);
  const next = synchronizeUpdates(changed, baseline, t2);
  assert.deepEqual(next.changed, [work.key]);
  assert.deepEqual(next.ledger.records[work.key].changed_fields, ['role']);
  assert.equal(next.ledger.records[work.key].revision, 2);
  assert.equal(next.ledger.records[work.key].first_seen_at, t1);
  const oldIds = new Set(subscriptionOutputs(site, records, baseline).feed.items.map(item => item.id));
  const fresh = subscriptionOutputs(site, changed, next.ledger).feed.items.filter(item => !oldIds.has(item.id));
  assert.equal(fresh.length, 1, 'A single content edit produces exactly one unseen notice');
  assert.equal(fresh[0]._profile.resource_id, work.key);
  assert.match(fresh[0]._profile.change_summary, /role/);
  const reverted = synchronizeUpdates(records, next.ledger, t3);
  assert.equal(reverted.ledger.records[work.key].revision, 3, 'Reverting content still creates a new notification ID');
  const removed = records.filter(record => record.key !== work.key);
  const removal = synchronizeUpdates(removed, baseline, t2);
  assert.equal(removal.ledger.records[work.key].active, false);
  assert.equal(subscriptionOutputs(site, removed, removal.ledger).profile.updated_at, t2);
  assert.equal(synchronizeUpdates(records, removal.ledger, t3).ledger.records[work.key].revision, 3);
  assert.throws(() => synchronizeUpdates(records, next.ledger, t1), /backwards/);
  const unrecorded = structuredClone(records);
  unrecorded.find(record => record.data.type === 'article').data.content_sha256 = fingerprint('edited article text');
  assert.equal(synchronizeUpdates(unrecorded, baseline, t2).changed.length, 1, 'Article body changes are detected independently of the excerpt');
  const poisonedPosts = posts.map(post => ({ ...post, sourceFile: '/private/DO-NOT-EXPORT', unpublishedResearch: 'PRIVATE TEST SENTINEL' }));
  assert.deepEqual(publicRecords(site, poisonedPosts), records, 'Only selected public article fields are exported');
  const undated = publicRecords(site, [{ ...posts[0], publishedAt: null }]).find(record => record.data.type === 'article');
  assert(!('original_published_date' in undated.data), 'Unknown publication dates remain absent');
  console.log(`Passed subscriptions: ${all.length} bilingual resources; stable revisions, change detection, original dates, feed discovery and public-only exports.`);
}
