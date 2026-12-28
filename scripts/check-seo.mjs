import assert from 'node:assert/strict';
import { access, readFile } from 'node:fs/promises';
import { resolve } from 'node:path';
import { stripBasePath } from '../src/paths.js';
import { localePath } from '../src/locales.js';
import { absoluteUrl, personId } from '../src/seo.js';
import { renderPage } from '../src/page.js';
import { escape } from '../src/components/shared.js';
import { renderMarkdown } from '../src/blog/posts.js';

const jsonData = html => {
  const scripts = [...html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)];
  assert.equal(scripts.length, 1, 'Each page has one parseable structured-data graph');
  return JSON.parse(scripts[0][1]);
};
const unescape = value => value.replace(/&amp;/g, '&').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"').replace(/&#39;/g, "'");

export async function checkSeo(root, localized) {
  const englishSite = localized[0][0];
  const index = await readFile(resolve(root, 'llms.txt'), 'utf8');
  assert(index.startsWith(`# ${englishSite.profile.name}\n`));
  const markdownOutputs = [index];
  let checked = 0;
  for (const [site, posts] of localized) {
    const homePath = localePath('/', site.locale);
    const cases = [
      [homePath, 'ProfilePage'],
      [localePath('/writing/', site.locale), 'CollectionPage'],
      ...posts.map(post => [post.href, 'BlogPosting', post]),
    ];
    for (const [path, type, post] of cases) {
      const url = absoluteUrl(site, path);
      const html = await readFile(resolve(root, '.' + stripBasePath(path), 'index.html'), 'utf8');
      const data = jsonData(html);
      assert.equal(data['@context'], 'https://schema.org');
      const entity = data['@graph'].find(node => node['@type'] === type);
      const author = data['@graph'].find(node => node['@type'] === 'Person');
      assert(entity && author);
      assert.equal(author['@id'], personId(englishSite), 'Both locales use one author identity');
      assert.equal(author.name, site.profile.name);
      assert.equal(author.url, absoluteUrl(site, localePath('/', 'en')));
      assert.equal(entity.url, url);
      assert.equal(entity.inLanguage, site.lang);
      assert(html.includes(`<meta property="og:url" content="${url}">`));
      assert(html.includes(`rel="alternate" type="text/markdown" href="${path}source.md"`));
      assert(html.includes(`rel="describedby" type="text/plain" href="${site.basePath}/llms.txt"`));
      assert(html.includes(`rel="author" href="${homePath}"`));
      for (const [key, prefix] of [['title', 'property="og:'], ['description', 'property="og:'], ['title', 'name="twitter:'], ['description', 'name="twitter:']]) {
        const match = html.match(new RegExp(`<meta ${prefix}${key}" content="([^"]+)">`));
        assert(match, `Non-empty share ${key}`);
        const reference = key === 'title' ? html.match(/<title>(.*?)<\/title>/)[1] : html.match(/<meta name="description" content="([^"]+)">/)[1];
        const custom = type === 'ProfilePage' && key === 'title' && site.shareTitle;
        assert.equal(match[1], custom ? escape(site.shareTitle) : reference, 'Share metadata matches configured text');
      }
      assert(!JSON.stringify(data).includes('dateModified'), 'Build time must not become an invented content update date');
      if (post) {
        assert.equal(entity.author['@id'], author['@id']);
        assert.equal(entity.mainEntityOfPage, url);
        assert.equal(entity.headline, post.title);
        assert.equal(entity.datePublished, post.publishedAt || undefined);
        assert.equal(entity.isBasedOn, post.sourceUrl || undefined);
        const translation = entity[site.locale === 'en' ? 'translationOfWork' : 'workTranslation'];
        assert.equal(translation.url, absoluteUrl(site, localePath(path, site.locale === 'en' ? 'zh' : 'en')));
        assert(index.includes(absoluteUrl(site, path + 'source.md')), 'Every localized article can be discovered from llms.txt');
      } else {
        const markdown = await readFile(resolve(root, '.' + stripBasePath(path), 'source.md'), 'utf8');
        markdownOutputs.push(markdown);
        assert(index.includes(url + 'source.md'));
        if (type === 'ProfilePage') {
          assert(html.includes(`<title>${escape(site.title)}</title>`));
          const imagePath = `/assets/profile-${site.locale}.png`;
          const png = await readFile(resolve(root, '.' + imagePath));
          assert.equal(png.subarray(0, 8).toString('hex'), '89504e470d0a1a0a', 'Profile cover is PNG');
          assert(png.length < 5_000_000, 'Profile cover fits LinkedIn image limit');
          assert.deepEqual([png.readUInt32BE(16), png.readUInt32BE(20)], [1200, 627]);
          assert(html.includes(`<meta property="og:image" content="${absoluteUrl(site, imagePath)}">`));
          assert(html.includes('<meta property="og:image:width" content="1200">'));
          assert(html.includes('<meta property="og:image:height" content="627">'));
          assert.match(html, /<meta property="og:image:alt" content="[^"]+">/);
          assert.equal(entity.mainEntity['@id'], author['@id']);
          assert.deepEqual(author.sameAs, site.socials.map(social => social.href));
          assert.deepEqual(entity.hasPart.map(item => item.name), site.systems.items.map(item => item.title));
          // Text export must retain every visible public sentence, including caveats and roles.
          const exported = unescape(renderMarkdown(markdown, { locale: site.locale }).html.replace(/<[^>]+>/g, '')).replace(/\s+/g, ' ');
          const visibleValues = [site.profile.intro, site.resume.summary, site.resume.engagement,
            ...site.resume.work.flatMap(item => [item.role, item.company, item.period, item.summary, ...item.highlights]),
            ...site.resume.education.flatMap(item => [item.degree, item.institution, item.period, item.summary]),
            ...site.skills.groups.flatMap(group => [group.name, ...group.items]),
            ...site.systems.items.flatMap(item => [item.title, item.summary, ...(item.role ? [item.role] : []), ...(item.status ? [item.status] : []),
              ...item.approach.flatMap(point => [point.title, point.text]), ...item.caseNotes.flatMap(note => [note.heading, ...note.paragraphs])]),
            ...site.projects.items.flatMap(item => [item.name, item.summary, item.detail])];
          for (const value of visibleValues) assert(exported.includes(value.replace(/\s+/g, ' ')), `Profile Markdown retains: ${value}`);
          for (const item of entity.hasPart) {
            const id = new URL(item.url).hash.slice(1);
            assert(html.includes(`id="${id}"`), 'Project citations use existing HTML anchors');
          }
        } else {
          assert.deepEqual(entity.mainEntity.itemListElement.map(item => item.url), posts.map(item => absoluteUrl(site, item.href)));
        }
      }
      checked++;
    }
  }
  // Validate all generated machine-navigation URLs, including fragment targets.
  for (const markdown of markdownOutputs) {
    for (const [, href] of markdown.matchAll(/\]\(<([^>]+)>\)/g)) {
      const url = new URL(href);
      if (url.origin !== englishSite.origin || !url.pathname.startsWith(englishSite.basePath + '/')) continue;
      const target = resolve(root, '.' + stripBasePath(url.pathname), ...(url.pathname.endsWith('/') ? ['index.html'] : []));
      await access(target);
      if (url.hash) assert((await readFile(target, 'utf8')).includes(`id="${url.hash.slice(1)}"`));
    }
    assert(!/\/Users\/|\/private\/|\.env\b/.test(markdown), 'Machine-readable exports contain public content, not local paths or environment files');
  }
  const hostile = structuredClone(englishSite);
  hostile.profile.name = '</script><script>alert("schema")</script>';
  const html = renderPage(hostile);
  assert(!html.includes(hostile.profile.name), 'Names cannot break out of a JSON-LD script');
  assert.equal(jsonData(html)['@graph'].find(node => node['@type'] === 'Person').name, hostile.profile.name);
  console.log(`Passed SEO: ${checked} canonical pages; shared identity, source provenance, translations, share metadata and agent text links.`);
}
