import { mkdir, cp, writeFile, readFile, rm } from 'node:fs/promises';
import { site } from '../src/content.js';
import { zhSite } from '../src/content.zh.js';
import { renderPage } from '../src/page.js';
import { loadPosts } from '../src/blog/posts.js';
import { renderArchive, renderArticle } from '../src/blog/pages.js';
import { escape, link } from '../src/components/shared.js';
import { sitePath, stripBasePath } from '../src/paths.js';
import { renderProfileMarkdown, renderArchiveMarkdown, renderAgentIndex } from '../src/agent-content.js';
import { publicRecords, requireCurrentUpdates, subscriptionOutputs } from '../src/subscriptions.js';
import { followGuide } from '../src/follow.js';

// Load both languages first so an incomplete translation cannot replace a build.
const [englishPosts, chinesePosts] = await Promise.all([loadPosts('en'), loadPosts('zh')]);
const records = [[site, englishPosts], [zhSite, chinesePosts]].flatMap(([base, posts]) => publicRecords(base, posts));
const updates = JSON.parse(await readFile(new URL('../content/updates.json', import.meta.url), 'utf8'));
requireCurrentUpdates(records, updates);
const dist = new URL('../dist/', import.meta.url);
await rm(dist, { recursive: true, force: true });
await mkdir(new URL('styles/', dist), { recursive: true });
await cp(new URL('../public/', import.meta.url), dist, { recursive: true });
await cp(new URL('../src/styles/', import.meta.url), new URL('styles/', dist), { recursive: true });
for (const name of ['interactions.js', 'pointer-companion.js', 'blog.js', 'language.js', 'analytics.js', 'life-gallery.js']) await cp(new URL(`../src/${name}`, import.meta.url), new URL(name, dist));
async function page(path, html, markdown) {
  const directory = new URL(stripBasePath(path).replace(/^\//, ''), dist);
  await mkdir(directory, { recursive: true });
  await writeFile(new URL('index.html', directory), html);
  if (markdown !== undefined) await writeFile(new URL('source.md', directory), markdown);
}
for (const [base, posts] of [[site, englishPosts], [zhSite, chinesePosts]]) {
  const content = { ...base, writing: { ...base.writing, items: posts } };
  await page(`/${base.locale}/`, renderPage(content), renderProfileMarkdown(content, posts));
  await page(`/${base.locale}/writing/`, renderArchive(content, posts), renderArchiveMarkdown(content, posts));
  const subscription = subscriptionOutputs(base, records, updates);
  for (const [name, value] of [['profile.json', JSON.stringify(subscription.profile, null, 2) + '\n'], ['feed.json', JSON.stringify(subscription.feed, null, 2) + '\n'], ['feed.xml', subscription.rss], ['follow.md', followGuide(base)]]) {
    await writeFile(new URL(`${base.locale}/${name}`, dist), value);
  }
  for (const post of posts) await page(post.href, renderArticle(content, post), post.original);
  // Keep old bookmarks usable. Without JavaScript these render complete English.
  if (base.locale === 'en') {
    const alias = { localeEntry: true };
    await page('/', renderPage(content, alias));
    await page('/writing/', renderArchive(content, posts, alias));
    for (const post of posts) await page(`/writing/${post.slug}/`, renderArticle(content, post, alias), post.original);
  }
}
await writeFile(new URL('llms.txt', dist), renderAgentIndex(site, zhSite, englishPosts, chinesePosts));
const canonicalUrls = [[site, englishPosts], [zhSite, chinesePosts]].flatMap(([base, posts]) =>
  [`/${base.locale}/`, `/${base.locale}/writing/`, ...posts.map(post => post.href)]
    .map(path => base.origin + sitePath(path)));
await writeFile(new URL('sitemap.xml', dist), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${canonicalUrls.map(url => `  <url><loc>${escape(url)}</loc></url>`).join('\n')}\n</urlset>\n`);
// This project file is only an effective robots policy when hosted at /robots.txt.
// At /profile/robots.txt it is informational; it cannot configure the host root.
await writeFile(new URL('robots.txt', dist), `# Crawlers read robots.txt at the host root, not a project subdirectory.\n${site.basePath ? `# At ${sitePath('/robots.txt')} this file does not configure the host-root policy.\n` : ''}User-agent: *\nAllow: /\n\nSitemap: ${site.origin}${sitePath('/sitemap.xml')}\n`);
await writeFile(new URL('.nojekyll', dist), '');
await writeFile(new URL('../content/import-report.json', import.meta.url), JSON.stringify({
  articleCount: chinesePosts.length,
  englishTranslationCount: englishPosts.length,
  missingPublicationDates: chinesePosts.filter(post => !post.publishedAt).map(({ slug, title }) => ({ slug, title })),
  missingImages: chinesePosts.filter(post => post.missingImages.length).map(({ slug, title, missingImages }) => ({ slug, title, images: missingImages })),
}, null, 2) + '\n');
await writeFile(new URL('404.html', dist), `<!doctype html><html lang="en"><meta charset="UTF-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Page not found — ${escape(site.profile.name)}</title><link rel="stylesheet" href="${link('/styles/tokens.css')}"><link rel="stylesheet" href="${link('/styles/site.css')}"><main class="container" style="padding:120px 24px"><p class="eyebrow">// 404</p><h1 style="margin:24px 0">Page not found.</h1><a class="hire-button" href="${link('/en/')}">Back to home</a> · <a href="${link('/zh/')}" lang="zh-CN">返回中文首页</a></main></html>`);
console.log(`Built English and Chinese portfolios, archives and ${chinesePosts.length} complete articles in each language, with legacy URL support.`);
