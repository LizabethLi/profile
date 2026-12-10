// Build-time exports from explicitly selected PUBLIC website fields only.
import { createHash } from 'node:crypto';
import { absoluteUrl, personId } from './seo.js';
import { localePath } from './locales.js';
import { followLinks } from './follow.js';
import { escape } from './components/shared.js';
import { lifeContent } from './life.js';

const canonical = value => Array.isArray(value) ? value.map(canonical) : value && typeof value === 'object'
  ? Object.fromEntries(Object.keys(value).sort().map(key => [key, canonical(value[key])])) : value;
export const fingerprint = value => createHash('sha256').update(JSON.stringify(canonical(value))).digest('hex');
const pick = (value, keys) => Object.fromEntries(keys.filter(key => value[key] !== undefined).map(key => [key, value[key]]));

export function publicRecords(site, posts) {
  const home = absoluteUrl(site, localePath('/', site.locale));
  const markdown = home + 'source.md';
  const make = (type, slug, data) => {
    const key = `${site.locale}:${type}:${slug}`;
    return { key, locale: site.locale, data: { id: key, type, ...data } };
  };
  return [
    make('profile', 'lizabeth-li', {
      title: site.profile.name, headline: site.profile.availability, summary: site.profile.intro,
      location: site.profile.shortAvailability, url: home, markdown_url: markdown,
      career_summary: site.resume.summary,
      experience: site.resume.work.map(item => pick(item, ['role', 'company', 'period', 'location', 'team', 'summary', 'highlights', 'stack'])),
      education: site.resume.education.map(item => pick(item, ['degree', 'institution', 'period', 'location', 'summary'])),
      skills: site.skills.groups.map(item => pick(item, ['name', 'items'])),
      community: site.resume.engagement,
      interests: lifeContent(site.locale).albums.map(album => ({ name: album.title, description: album.description })),
      contact: { email: site.profile.email, socials: site.socials.map(item => pick(item, ['label', 'href'])) },
    }),
    ...site.systems.items.map(item => make('work', item.id, {
      ...pick(item, ['title', 'context', 'status', 'summary', 'role', 'tags']),
      url: home + '#' + item.id + '-title', markdown_url: markdown,
      metrics: (item.metrics || []).map(metric => pick(metric, ['value', 'label'])),
      architecture: item.approach.map(point => pick(point, ['title', 'text'])),
      case_notes: item.caseNotes.map(note => pick(note, ['heading', 'paragraphs'])),
    })),
    ...site.projects.items.map(item => make('open-source', item.id, {
      title: item.name, ...pick(item, ['category', 'summary', 'detail', 'tags']),
      url: home + '#' + item.id + '-title', markdown_url: markdown,
      links: item.links.map(action => ({ label: action.label, url: action.path ? absoluteUrl(site, localePath(action.path, site.locale)) : action.href })),
    })),
    ...posts.map(post => make('article', post.slug, {
      title: post.title, summary: post.summary, tags: [...post.tags],
      url: absoluteUrl(site, post.href), markdown_url: absoluteUrl(site, post.href + 'source.md'),
      content_sha256: createHash('sha256').update(post.original).digest('hex'),
      ...(post.publishedAt ? { original_published_date: post.publishedAt } : {}),
      ...(post.sourceUrl ? { original_url: post.sourceUrl, original_publication: post.sourcePublication } : {}),
    })),
  ];
}

function validateLedger(ledger) {
  if (ledger.schema_version !== 1 || !ledger.records || !Number.isFinite(Date.parse(ledger.created_at))) throw new Error('Invalid content/updates.json ledger.');
  for (const entry of Object.values(ledger.records)) {
    if (!Number.isInteger(entry.revision) || entry.revision < 1 || !/^[a-f0-9]{64}$/.test(entry.hash)
      || !Number.isFinite(Date.parse(entry.observed_at)) || !entry.fields || !Array.isArray(entry.changed_fields)) throw new Error('Invalid subscription revision.');
  }
}

export function synchronizeUpdates(records, previous, timestamp) {
  if (!Number.isFinite(Date.parse(timestamp))) throw new Error('A valid observation timestamp is required.');
  if (previous) validateLedger(previous);
  const ledger = structuredClone(previous || { schema_version: 1, created_at: timestamp, records: {} });
  const active = new Set();
  const changed = [];
  for (const record of records) {
    if (active.has(record.key)) throw new Error(`Duplicate subscription resource: ${record.key}`);
    active.add(record.key);
    const hash = fingerprint(record.data);
    const old = ledger.records[record.key];
    if (old?.hash === hash && old.active) continue;
    if (old && Date.parse(timestamp) < Date.parse(old.observed_at)) throw new Error('Subscription revision time cannot move backwards.');
    const fields = Object.fromEntries(Object.entries(record.data).map(([key, value]) => [key, fingerprint(value)]));
    const changedFields = old ? [...new Set([...Object.keys(old.fields), ...Object.keys(fields)])].filter(key => old.fields[key] !== fields[key]).sort() : [];
    ledger.records[record.key] = {
      hash, fields, revision: (old?.revision || 0) + 1, active: true,
      first_seen_at: old?.first_seen_at || timestamp, observed_at: timestamp,
      change_type: !previous ? 'baseline' : old?.active ? 'updated' : 'added', changed_fields: changedFields,
    };
    changed.push(record.key);
  }
  // Retain only hashes/version counters for removed items, never old prose.
  for (const [key, entry] of Object.entries(ledger.records)) {
    if (entry.active && !active.has(key)) {
      entry.active = false;
      entry.revision += 1;
      entry.observed_at = timestamp;
      changed.push(key);
    }
  }
  return { ledger, changed };
}

export function requireCurrentUpdates(records, ledger) {
  validateLedger(ledger);
  const keys = new Set(records.map(record => record.key));
  const stale = records.filter(record => !ledger.records[record.key]?.active || ledger.records[record.key].hash !== fingerprint(record.data)).map(record => record.key);
  for (const [key, entry] of Object.entries(ledger.records)) if (entry.active && !keys.has(key)) stale.push(key);
  if (stale.length) throw new Error(`Public content changed. Run npm run updates, then rebuild and commit content/updates.json with the content changes. Stale resources: ${stale.join(', ')}`);
}

function changeSummary(site, entry) {
  const zh = site.locale === 'zh';
  if (entry.change_type === 'baseline') return zh ? '已纳入订阅基线；不代表原始内容刚刚发表。' : 'Included in the subscription baseline; this does not mean the original content was just published.';
  if (entry.change_type === 'added') return zh ? '新增公开内容。' : 'New public content.';
  const labels = zh ? {
    title: '标题', headline: '职业定位', summary: '简介', location: '所在地', career_summary: '职业概览', experience: '工作经历',
    education: '教育经历', skills: '技能', community: '社区活动', interests: '个人兴趣', contact: '联系方式', role: '职责', metrics: '成果与规模',
    architecture: '架构说明', case_notes: '案例说明', content_sha256: '文章正文', tags: '主题', status: '项目状态',
    original_published_date: '原始发表日期', original_url: '原文链接', original_publication: '原始发布平台',
    context: '项目领域', detail: '详细介绍', url: '页面链接', markdown_url: '文本链接', category: '分类', links: '资源链接',
  } : { content_sha256: 'article text', metrics: 'impact and scale', role: 'role', case_notes: 'case notes' };
  const fields = entry.changed_fields.map(field => labels[field] || field.replaceAll('_', ' ')).join(zh ? '、' : ', ');
  return (zh ? '已更新：' : 'Updated: ') + fields + (zh ? '。' : '.');
}

export function subscriptionOutputs(site, records, ledger) {
  const entries = records.filter(record => record.locale === site.locale);
  const links = followLinks(site);
  const home = absoluteUrl(site, localePath('/', site.locale));
  const versioned = record => ({ ...record.data, version: pick(ledger.records[record.key], ['revision', 'observed_at', 'change_type', 'changed_fields']), content_fingerprint: ledger.records[record.key].hash });
  const observed = Object.entries(ledger.records).filter(([key]) => key.startsWith(site.locale + ':')).map(([, entry]) => entry.observed_at).sort().at(-1) || ledger.created_at;
  const profile = {
    schema_version: 1, id: personId(site), name: site.profile.name, language: site.lang,
    url: home, markdown_url: home + 'source.md', guide_url: links.guide,
    feeds: { json: links.json, rss: links.rss }, complete: true,
    updated_at: observed, content_fingerprint: fingerprint(entries.map(record => record.data)),
    profile: versioned(entries.find(record => record.data.type === 'profile')),
    selected_work: entries.filter(record => record.data.type === 'work').map(versioned),
    open_source: entries.filter(record => record.data.type === 'open-source').map(versioned),
    articles: entries.filter(record => record.data.type === 'article').map(versioned),
  };
  const title = site.locale === 'zh' ? `${site.profile.name} 的公开更新` : `${site.profile.name} — public updates`;
  const feed = {
    version: 'https://jsonfeed.org/version/1.1', title, home_page_url: home, feed_url: links.json,
    description: site.locale === 'zh' ? '文章、项目、开源作品与履历的最新公开版本。' : 'The latest public revisions of articles, selected work, open-source projects and career information.',
    language: site.lang, authors: [{ name: site.profile.name, url: home }],
    _profile: { guide_url: links.guide, profile_url: links.profile, suggested_poll_interval_hours: 168, delivery: 'poll', history: 'latest-revision-per-resource' },
    items: entries.map(record => {
      const entry = ledger.records[record.key];
      const summary = changeSummary(site, entry);
      return {
        id: `urn:liz:updates:${record.key}:${entry.revision}`, url: record.data.url, title: record.data.title,
        content_text: `${summary}\n\n${record.data.summary}`, summary,
        date_published: entry.observed_at, language: site.lang,
        tags: [record.data.type, ...(record.data.tags || [])],
        ...(record.data.original_url ? { external_url: record.data.original_url } : {}),
        _profile: { resource_id: record.key, revision: entry.revision, content_fingerprint: entry.hash,
          change_type: entry.change_type, changed_fields: entry.changed_fields, change_summary: summary,
          markdown_url: record.data.markdown_url,
          ...(record.data.original_published_date ? { original_published_date: record.data.original_published_date } : {}),
        },
      };
    }).sort((a, b) => b.date_published.localeCompare(a.date_published) || a.id.localeCompare(b.id)),
  };
  const rss = `<?xml version="1.0" encoding="UTF-8"?>\n<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom"><channel>
<title>${escape(title)}</title><link>${escape(home)}</link><description>${escape(feed.description)}</description><language>${site.lang}</language>
<atom:link href="${escape(links.rss)}" rel="self" type="application/rss+xml"/><lastBuildDate>${new Date(observed).toUTCString()}</lastBuildDate>
${feed.items.map(item => `<item><title>${escape(item.title)}</title><link>${escape(item.url)}</link><guid isPermaLink="false">${escape(item.id)}</guid><pubDate>${new Date(item.date_published).toUTCString()}</pubDate><description>${escape(item.content_text)}</description>${item.tags.map(tag => `<category>${escape(tag)}</category>`).join('')}</item>`).join('\n')}
</channel></rss>\n`;
  return { profile, feed, rss };
}
