import { localePath, messages } from './locales.js';
import { absoluteUrl } from './seo.js';
import { followLinks } from './follow.js';
import { lifeContent } from './life.js';

const text = value => String(value).replace(/[\\`*_[\]<>]/g, '\\$&');
const mdLink = (label, url) => `[${text(label)}](<${new URL(url).href}>)`;
const bullets = (values, labels = []) => values.map(value => {
  const label = labels.find(label => value.startsWith(`${label}:`) || value.startsWith(`${label}：`));
  return label ? `- **${text(label)}**${text(value.slice(label.length))}` : `- ${text(value)}`;
}).join('\n');

export function renderProfileMarkdown(site, posts) {
  const t = messages(site.locale);
  const home = absoluteUrl(site, localePath('/', site.locale));
  const section = id => home + '#' + id;
  const parts = [
    `# ${text(site.profile.name)}`,
    `> ${text(site.profile.availability)} · ${text(site.profile.shortAvailability)}`,
    mdLink(site.locale === 'zh' ? '网页版本' : 'HTML profile', home),
    text(site.profile.intro),
    `## ${text(site.resume.title)}`, text(site.resume.summary),
    `### ${text(t.experience)}`,
  ];
  for (const item of site.resume.work) parts.push(
    `#### ${text(item.role)} — ${text(item.company)}`,
    `${text(item.period)} · ${text(item.location)}`,
    text(item.team), bullets([item.summary, ...item.highlights], item.highlightLabels), text(item.stack.join(' · ')),
  );
  parts.push(`### ${text(t.education)}`);
  for (const item of site.resume.education) parts.push(
    `#### ${text(item.degree)} — ${text(item.institution)}`,
    `${text(item.period)} · ${text(item.location)}`, text(item.summary),
  );
  parts.push(`### ${text(t.beyondWork)}`, text(site.resume.engagement), `### ${text(site.skills.title)}`);
  for (const group of site.skills.groups) parts.push(`- **${text(group.name)}:** ${text(group.items.join(' · '))}`);
  parts.push(`## ${text(site.systems.title)}`, text(site.systems.description));
  for (const item of site.systems.items) {
    parts.push(`### ${mdLink(item.title, section(item.id + '-title'))}`, text(item.context));
    if (item.status) parts.push(text(item.status));
    parts.push(text(item.summary));
    if (item.role) parts.push(`**${text(site.systems.roleLabel)}:** ${text(item.role)}`);
    if (item.metrics) parts.push(`**${text(item.scaleLabel || site.systems.scaleLabel)}:** ${text(item.metrics.map(metric => `${metric.value} ${metric.label}`).join(' · '))}`);
    parts.push(text(item.tags.join(' · ')), `#### ${text(item.approachLabel || site.systems.approachLabel)}`);
    for (const point of item.approach) parts.push(`- **${text(point.title)}:** ${text(point.text)}`);
    for (const note of item.caseNotes || []) parts.push(`#### ${text(note.heading)}`, ...note.paragraphs.map(text));
  }
  parts.push(`## ${text(site.writing.title)}`, text(site.writing.description));
  const featured = site.writing.featuredSlugs?.length
    ? site.writing.featuredSlugs.map(slug => posts.find(post => post.slug === slug))
    : posts.slice(0, site.writing.homeLimit);
  for (const post of featured) parts.push(`- ${mdLink(post.title, absoluteUrl(site, post.href))}: ${text(post.summary)}`);
  parts.push(mdLink(t.viewAll, absoluteUrl(site, localePath('/writing/', site.locale))));
  parts.push(`## ${text(site.projects.title)}`, text(site.projects.description));
  for (const item of site.projects.items) {
    parts.push(`### ${mdLink(item.name, section(item.id + '-title'))}`, text(item.category), text(item.summary), text(item.detail), text(item.tags.join(' · ')));
    for (const action of item.links) parts.push(`- ${mdLink(action.label, action.path ? absoluteUrl(site, localePath(action.path, site.locale)) : action.href)}`);
  }
  const life = lifeContent(site.locale);
  parts.push(`## ${text(life.title)}`, text(life.description));
  for (const album of life.albums) parts.push(`- ${mdLink(album.title, section('life-album-' + album.id))}: ${text(album.description)}`);
  parts.push(`## ${text(site.contact.panelTitle)}`, mdLink(site.profile.email, `mailto:${site.profile.email}`));
  for (const social of site.socials) parts.push(`- ${mdLink(social.label, social.href)}`);
  parts.push(`${text(site.contact.wechat.label)}: ${text(site.contact.wechat.name)}`, mdLink(site.contact.wechat.qrLabel, absoluteUrl(site, site.contact.wechat.qrImage)));
  const follow = followLinks(site);
  parts.push(`## ${site.locale === 'zh' ? '订阅公开更新' : 'Follow public updates'}`,
    mdLink(site.locale === 'zh' ? 'Agent 订阅说明' : 'Agent subscription guide', follow.guide),
    mdLink('JSON Feed', follow.json), mdLink('RSS', follow.rss), mdLink('Profile JSON', follow.profile));
  return parts.join('\n\n') + '\n';
}

export function renderArchiveMarkdown(site, posts) {
  const t = messages(site.locale);
  const parts = [
    `# ${text(t.writing)} — ${text(site.profile.name)}`, text(t.archiveIntro), text(t.publication),
    mdLink(t.writing, absoluteUrl(site, localePath('/writing/', site.locale))),
  ];
  for (const post of posts) {
    parts.push(`## ${mdLink(post.title, absoluteUrl(site, post.href))}`,
      post.publishedAt || t.undated, text(post.tags.join(' · ')), text(post.summary),
      mdLink(t.download, absoluteUrl(site, post.href + 'source.md')));
    if (post.sourceUrl) parts.push(mdLink(t.readOriginal, post.sourceUrl));
  }
  return parts.join('\n\n') + '\n';
}

export function renderAgentIndex(englishSite, chineseSite, englishPosts, chinesePosts) {
  const parts = [
    `# ${text(englishSite.profile.name)}`,
    `> ${text(englishSite.description)}`,
    `Public portfolio and technical writing, available in English and Chinese. The links below cover ${absoluteUrl(englishSite, '/')}. Profile text is generated from the same public content as the HTML pages.`,
    'Article HTML pages identify original publication sources and confirmed dates. Undated articles have no confirmed publication date. English articles are translations of the Chinese originals.',
    '## Profile',
  ];
  for (const site of [englishSite, chineseSite]) {
    const home = absoluteUrl(site, localePath('/', site.locale));
    parts.push(`- ${mdLink(site.locale === 'en' ? 'English profile (Markdown)' : '中文履历（Markdown）', home + 'source.md')}: ${mdLink('HTML', home)}`);
  }
  parts.push('## Selected work');
  for (const item of englishSite.systems.items) parts.push(
    `- ${mdLink(item.title, absoluteUrl(englishSite, localePath('/', 'en')) + '#' + item.id + '-title')}: ${text(item.summary)}${item.status ? ` (${text(item.status)})` : ''}`,
  );
  parts.push('## Open-source projects');
  for (const item of englishSite.projects.items) parts.push(`- ${mdLink(item.name, absoluteUrl(englishSite, localePath('/', 'en')) + '#' + item.id + '-title')}: ${text(item.summary)}`);
  parts.push('## Writing');
  for (const site of [englishSite, chineseSite]) parts.push(`- ${mdLink(site.locale === 'en' ? 'English article index' : '中文文章目录', absoluteUrl(site, localePath('/writing/', site.locale)) + 'source.md')}`);
  for (const [site, posts] of [[englishSite, englishPosts], [chineseSite, chinesePosts]]) {
    parts.push(site.locale === 'en' ? '## Articles — English translations' : '## Articles — Chinese originals');
    for (const post of posts) parts.push(`- ${mdLink(post.title, absoluteUrl(site, post.href + 'source.md'))}: ${mdLink('HTML', absoluteUrl(site, post.href))}`);
  }
  parts.push('## Follow public updates',
    'Public static files accessed with HTTP GET; no account, API key, server-side search or push service. Scheduling and saved subscription state belong to the client. Choose one language, save the first feed fetch as a baseline, and check weekly for unseen item IDs.');
  for (const site of [englishSite, chineseSite]) {
    const endpoints = followLinks(site);
    parts.push(`- ${mdLink(site.locale === 'en' ? 'English profile JSON' : '中文资料 JSON', endpoints.profile)}: public career, work and article index.`,
      `- ${mdLink(site.locale === 'en' ? 'English JSON Feed' : '中文 JSON Feed', endpoints.json)}: latest revision per resource, with stable resource identifiers and change summaries.`,
      `- ${mdLink(site.locale === 'en' ? 'English RSS' : '中文 RSS', endpoints.rss)}`,
      `- ${mdLink(site.locale === 'en' ? 'Agent subscription guide' : 'Agent 订阅说明', endpoints.guide)}`);
  }
  return parts.join('\n\n') + '\n';
}
