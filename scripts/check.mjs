import assert from 'node:assert/strict';
import { readFile, access, readdir } from 'node:fs/promises';
import { resolve } from 'node:path';
import { runInNewContext } from 'node:vm';
import { site } from '../src/content.js';
import { zhSite } from '../src/content.zh.js';
import { renderPage } from '../src/page.js';
import { loadPosts, renderMarkdown, sortPosts, validPublicationDate, validSourceUrl } from '../src/blog/posts.js';
import { escape } from '../src/components/shared.js';
import { localePath } from '../src/locales.js';
import { basePath, sitePath, stripBasePath } from '../src/paths.js';
import { checkSeo } from './check-seo.mjs';
import { checkSubscriptions } from './check-subscriptions.mjs';
import { checkAnalytics } from './check-analytics.mjs';
import { checkLife } from './check-life.mjs';

const root = resolve(new URL('../dist', import.meta.url).pathname);
const english = await loadPosts('en');
const chinese = await loadPosts('zh');
assert.equal(english.length, chinese.length, 'Every published article has both languages');
assert.deepEqual(english.map(post => [post.slug, post.publishedAt]), chinese.map(post => [post.slug, post.publishedAt]), 'Dates and ordering agree across languages');
assert.deepEqual(english.map(post => [post.slug, post.sourceUrl]), chinese.map(post => [post.slug, post.sourceUrl]), 'Both languages link to the same original publication');
const suffixes = ['index.html', 'writing/index.html', ...english.map(post => `writing/${post.slug}/index.html`)];
const pages = ['', 'en/', 'zh/'].flatMap(prefix => suffixes.map(path => prefix + path));
const sitemap = await readFile(resolve(root, 'sitemap.xml'), 'utf8');
const sitemapUrls = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map(match => match[1]);
assert.equal(sitemapUrls.length, new Set(sitemapUrls).size, 'Sitemap has no duplicate URLs');
assert.deepEqual(new Set(sitemapUrls), new Set(['en/', 'zh/'].flatMap(prefix => suffixes.map(path => site.origin + sitePath('/' + prefix + path.replace(/index\.html$/, ''))))), 'Sitemap includes all localized canonical pages and no legacy aliases');
assert((await readFile(resolve(root, 'robots.txt'), 'utf8')).includes(`Sitemap: ${site.origin}${sitePath('/sitemap.xml')}`), 'Robots file advertises the production sitemap');
await access(resolve(root, '.nojekyll'));
async function checkLocalLinks(output, page) {
  for (const [, pathname] of output.matchAll(/(?:src|href)="(\/[^"#?]*)(?:\?[^"#]*)?"/g)) {
    assert(pathname.startsWith(basePath + '/'), `${page}: link stays under the deployment path: ${pathname}`);
    const target = resolve(root, `.${stripBasePath(pathname)}`);
    await access(pathname.endsWith('/') ? resolve(target, 'index.html') : target);
  }
}
await checkLocalLinks(await readFile(resolve(root, '404.html'), 'utf8'), '404.html');
for (const page of pages) {
  const output = await readFile(resolve(root, page), 'utf8');
  const ids = [...output.matchAll(/\bid="([^"]+)"/g)].map(match => match[1]);
  assert.equal(ids.length, new Set(ids).size, `${page}: HTML IDs must be unique`);
  assert.equal((output.match(/<h1[ >]/g) || []).length, 1, `${page}: one primary title`);
  for (const [, id] of output.matchAll(/href="#([^"]+)"/g)) assert(ids.includes(id), `${page}: anchor #${id} exists`);
  await checkLocalLinks(output, page);
  for (const [, pathname, id] of output.matchAll(/href="(\/[^"#?]*)#([^"?]+)"/g)) {
    assert(pathname.startsWith(basePath + '/'), `${page}: section link stays under the deployment path`);
    const destination = await readFile(resolve(root, `.${stripBasePath(pathname)}`, 'index.html'), 'utf8');
    assert(destination.includes(`id="${id}"`), `${page}: cross-page anchor exists`);
  }
  assert(!/<img[^>]+src="(?:https?:|data:)/.test(output), `${page}: local images only`);
  if (page.includes('writing/') && !page.endsWith('writing/index.html')) {
    const slug = page.split('/').at(-2);
    const post = (page.startsWith('zh/') ? chinese : english).find(item => item.slug === slug);
    const footer = output.match(/<footer class="article-source">([\s\S]*?)<\/footer>/)?.[1];
    assert(footer, `${page}: original publication footer exists`);
    assert(footer.includes(escape(post.sourcePublication)), `${page}: original publication is displayed`);
    if (post.sourceUrl) {
      assert(footer.includes(`class="article-source-link" href="${escape(post.sourceUrl)}" target="_blank" rel="noopener noreferrer"`), `${page}: original article URL opens safely`);
      assert(!footer.replace(/<[^>]+>/g, '').includes(escape(post.sourceUrl)), `${page}: original URL is hidden behind descriptive link text`);
      assert(footer.includes(page.startsWith('zh/') ? '阅读原文' : 'Read original article'), `${page}: localized original article link label`);
    } else assert(!footer.includes('class="article-source-link"'), `${page}: no invented original URL when one is missing`);
  }
  const locale = page.startsWith('zh/') ? 'zh' : 'en';
  const path = '/' + page.replace(/index\.html$/, '');
  for (const alternate of ['en', 'zh']) assert(output.includes(`href="${localePath(path, alternate)}" lang="${alternate === 'zh' ? 'zh-CN' : 'en'}"`), `${page}: switch retains corresponding page`);
  assert(output.includes(`rel="canonical" href="${site.origin + localePath(path, locale)}"`), `${page}: localized canonical`);
  assert(output.includes(`hreflang="zh-CN" href="${site.origin + localePath(path, 'zh')}"`));
  assert(output.includes(`<html lang="${locale === 'zh' ? 'zh-CN' : 'en'}"`));
  assert(output.includes(`data-base-path="${basePath}"`), `${page}: browser language routing knows the deployment path`);
  if (locale === 'en') {
    const prose = output.replace(/<script\b[^>]*>[\s\S]*?<\/script>/g, '').replace(/<style\b[^>]*>[\s\S]*?<\/style>/g, '').replace(/<code\b[^>]*>[\s\S]*?<\/code>/g, '').replace(/<a\b[^>]*data-set-language="zh"[^>]*>[\s\S]*?<\/a>/g, '').replace(/<[^>]+>/g, '');
    assert(!/[\u3400-\u9fff]/.test(prose), `${page}: English prose has no untranslated Chinese`);
  }
}
for (const file of await readdir(resolve(root, 'styles'))) {
  const css = await readFile(resolve(root, 'styles', file), 'utf8');
  for (const [, path] of css.matchAll(/url\(['"]?([^'"\)]+)['"]?\)/g)) {
    if (path.startsWith('/')) {
      assert(path.startsWith(basePath + '/'), `${file}: CSS asset stays under the deployment path`);
      await access(resolve(root, `.${stripBasePath(path)}`));
    } else await access(resolve(root, 'styles', path));
  }
}
for (const [base, posts] of [[site, english], [zhSite, chinese]]) {
  const html = await readFile(resolve(root, base.locale, 'index.html'), 'utf8');
  assert.equal((html.match(/class="experience-item"/g) || []).length, site.resume.work.length);
  assert.equal((html.match(/class="education-item"/g) || []).length, site.resume.education.length);
  const skills = html.match(/<dl class="resume-skill-list">([\s\S]*?)<\/dl>/)?.[1];
  assert(skills, 'Resume displays its skills directly');
  for (const group of base.skills.groups) {
    assert(skills.includes(escape(group.name)), 'Every skill category remains in the resume');
    for (const item of group.items) assert(skills.includes(escape(item)), `Resume retains skill: ${item}`);
  }
  assert.equal((html.match(/class="writing-card /g) || []).length, site.writing.featuredSlugs.length);
  const featured = [...html.matchAll(/<a class="post-title-link" href="([^"]+)"/g)].map(match => match[1]);
  assert.deepEqual(featured, site.writing.featuredSlugs.map(slug => sitePath(`/${base.locale}/writing/${slug}/`)), 'Selected highlights stay in their chosen order');
  const archive = await readFile(resolve(root, base.locale, 'writing/index.html'), 'utf8');
  assert.equal((archive.match(/data-post-card /g) || []).length, posts.length);
  let previousIndex = -1;
  for (const post of posts) {
    const index = archive.indexOf(`href="${post.href}"`);
    assert(index > previousIndex, 'Archive follows descending publication order');
    previousIndex = index;
    const downloadable = await readFile(resolve(root, `.${stripBasePath(post.href)}source.md`), 'utf8');
    assert.equal(downloadable, post.original, `${post.slug}: complete localized Markdown download`);
    const article = await readFile(resolve(root, `.${stripBasePath(post.href)}index.html`), 'utf8');
    assert(article.includes(post.html), `${post.slug}: complete body rendered`);
    assert.equal((article.match(/class="missing-image"/g) || []).length, post.missingImages.length);
    assert(post.headings.every(heading => heading.text.trim()), 'No empty entries in the contents');
    if (post.publishedAt) {
      assert(article.includes(`datetime="${post.publishedAt}"`));
      assert(article.includes(`"datePublished":"${post.publishedAt}"`));
    } else assert(!article.includes('datePublished'), 'No invented publication dates');
    assert(article.includes(`"inLanguage":"${base.lang}"`));
  }
}
const escaped = structuredClone(site);
escaped.profile.name = '<script>alert("name")</script>';
assert(!renderPage(escaped).includes('<script>alert("name")</script>'));
assert.deepEqual(sortPosts([{ slug: 'unknown', publishedAt: null }, { slug: 'older', publishedAt: '2025-12-30' }, { slug: 'latest', publishedAt: '2026-11-20' }]).map(post => post.slug), ['latest', 'older', 'unknown']);
assert(validPublicationDate('2024-02-29'));
for (const date of ['2026-02-29', '2026-2-9', '2026-11-31']) assert(!validPublicationDate(date));
for (const url of ['https://mp.weixin.qq.com/s/example', 'https://mp.weixin.qq.com/s?__biz=example&mid=123&idx=1#wechat_redirect', 'http://example.com/article']) assert(validSourceUrl(url));
for (const url of [null, '', '/writing/article/', '//example.com/article', 'javascript:alert(1)', 'data:text/html,example', 'https://', 'https://user:password@example.com/', 'https://example.com/\narticle']) assert(!validSourceUrl(url));
const unsafe = renderMarkdown('<script>alert(1)</script>\n\n[unsafe](javascript:alert)\n\n![unsafe](data:text/html,unsafe)').html;
assert(!unsafe.includes('<script>') && !unsafe.includes('href="javascript:') && !unsafe.includes('<img'));
const formatted = renderMarkdown('**这是一句中文。**后续文字\n\n| 列一 | 列二 |\n| --- | --- |\n| 内容 | 内容 |\n\n```sh\necho "$HOME"\n```').html;
assert(formatted.includes('<strong>这是一句中文。</strong>后续文字') && formatted.includes('<table>') && formatted.includes('echo &quot;$HOME&quot;'));

// Verify visitor-facing routing scenarios, including blocked browser storage.
const languageScript = await readFile(new URL('../src/language.js', import.meta.url), 'utf8');
function languageScenario({ path = '/', mount = '', preference = null, blocked = false, search = '', hash = '' } = {}) {
  let destination, listener, saved = preference;
  const localPath = mount && (path === mount || path.startsWith(mount + '/')) ? path.slice(mount.length) || '/' : path;
  const context = {
    location: { pathname: path, search, hash, replace: value => { destination = value; } },
    localStorage: { getItem: () => { if (blocked) throw Error('blocked'); return saved; }, setItem: (_, value) => { if (blocked) throw Error('blocked'); saved = value; } },
    document: { documentElement: { dataset: { basePath: mount, localeEntry: /^\/(en|zh)(\/|$)/.test(localPath) ? '' : 'true' } }, addEventListener: (_, fn) => { listener = fn; } },
  };
  runInNewContext(languageScript, context);
  return { destination, choose(locale) { const anchor = { dataset: { setLanguage: locale }, hash: '' }; listener({ target: { closest: () => anchor }, button: 0 }); return { saved, hash: anchor.hash }; } };
}
assert.equal(languageScenario().destination, '/en/');
assert.equal(languageScenario({ preference: 'zh' }).destination, '/zh/');
assert.equal(languageScenario({ preference: 'unknown' }).destination, '/en/');
assert.equal(languageScenario({ preference: 'zh', path: '/writing/openclaw-device-sync/', search: '?q=Agent', hash: '#section-2' }).destination, '/zh/writing/openclaw-device-sync/?q=Agent#section-2');
assert.equal(languageScenario({ path: '/en/writing/openclaw-device-sync/', preference: 'zh' }).destination, undefined, 'Explicit English URLs work even after a Chinese preference');
assert.equal(languageScenario({ path: '/zh/', preference: 'en' }).destination, undefined);
assert.equal(languageScenario({ blocked: true }).destination, '/en/');
assert.deepEqual(languageScenario({ path: '/en/', hash: '#resume' }).choose('zh'), { saved: 'zh', hash: '#resume' });
assert.equal(languageScenario({ path: '/zh/writing/openclaw-device-sync/' }).choose('en').saved, 'en');
assert.equal(languageScenario({ mount: '/profile', path: '/profile/' }).destination, '/profile/en/');
assert.equal(languageScenario({ mount: '/profile', path: '/profile', preference: 'zh' }).destination, '/profile/zh/');
assert.equal(languageScenario({ mount: '/profile', path: '/profile/', blocked: true }).destination, '/profile/en/');
assert.equal(languageScenario({ mount: '/profile', path: '/profile/writing/openclaw-device-sync/', preference: 'zh', search: '?q=Agent', hash: '#section-2' }).destination, '/profile/zh/writing/openclaw-device-sync/?q=Agent#section-2');
assert.equal(languageScenario({ mount: '/profile', path: '/profile/en/writing/openclaw-device-sync/', preference: 'zh' }).destination, undefined);
assert.equal(languageScenario({ mount: '/profile', path: '/profile/zh/', preference: 'en' }).destination, undefined);
assert.deepEqual(languageScenario({ mount: '/profile', path: '/profile/en/', hash: '#resume' }).choose('zh'), { saved: 'zh', hash: '#resume' });
assert.deepEqual(languageScenario({ mount: '/profile', path: '/profile/en/writing/openclaw-device-sync/', hash: '#section-2' }).choose('zh'), { saved: 'zh', hash: '' });
await checkSeo(root, [[site, english], [zhSite, chinese]]);
await checkSubscriptions(root, [[site, english], [zhSite, chinese]]);
await checkAnalytics(root, pages);
await checkLife(root);
console.log(`Passed: ${pages.length} pages; ${english.length} full bilingual articles; project-path routing, language preferences, canonical/hreflang, sitemap, dates, publication links, navigation, assets, downloads and safe Markdown.`);
