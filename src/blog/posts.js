import { createHash } from 'node:crypto';
import { messages, localePath, localizeTags } from '../locales.js';
import { readFile } from 'node:fs/promises';
import { Marked, Renderer } from '../vendor/marked.esm.js';
import { escape, link } from '../components/shared.js';

const contentRoot = new URL('../../content/', import.meta.url);
const plain = tokens => tokens.map(token => token.type === 'image' ? '' : token.tokens ? plain(token.tokens) : token.items ? plain(token.items) : (token.text || '')).join('');

export function validPublicationDate(value) {
  if (value === null) return true;
  return typeof value === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(value)
    && !Number.isNaN(Date.parse(value)) && new Date(value).toISOString().slice(0, 10) === value;
}

export function validSourceUrl(value) {
  if (typeof value !== 'string' || !/^https?:\/\//i.test(value) || /[\s\u0000-\u001f\u007f]/.test(value)) return false;
  try {
    const url = new URL(value);
    return Boolean(url.hostname) && !url.username && !url.password;
  } catch {
    return false;
  }
}

// Unknown publication dates stay explicit and sort after all dated posts.
// Never infer publication from a referenced year, file timestamp or import date.
export function sortPosts(posts) {
  return [...posts].sort((a, b) => (b.publishedAt || '').localeCompare(a.publishedAt || '')
    || a.slug.localeCompare(b.slug));
}

function formatExportedHeadings(body, headingLines = []) {
  const exactHeadings = new Set(headingLines);
  // The WeChat export stores some headings as ordinary paragraphs. Keep the
  // original Markdown untouched and recover only explicitly identified lines.
  let inFence = false;
  const lines = body.split('\n').map(line => {
    if (/^\s*(```|~~~)/.test(line)) inFence = !inFence;
    if (inFence) return line;
    if (exactHeadings.has(line.trim())) return `## ${line.trim()}`;
    if (/^\*\*(Reference|References)\*\*\s*$/.test(line)) return `## ${line.replaceAll('**', '').trim()}`;
    return line;
  });
  // A standalone 01 / 02 followed by a bold line is a numbered section heading.
  // This pass only changes block-level paragraphs outside fenced code.
  inFence = false;
  for (let i = 0; i < lines.length; i++) {
    if (/^\s*(```|~~~)/.test(lines[i])) inFence = !inFence;
    if (inFence || !/^\d{2}\s*$/.test(lines[i])) continue;
    let next = i + 1;
    while (next < lines.length && !lines[next].trim()) next++;
    const match = lines[next]?.match(/^\*\*(.+)\*\*\s*$/);
    if (!match) continue;
    lines[i] = `## ${lines[i].trim()} · ${match[1]}`;
    lines[next] = '';
  }
  return lines.join('\n');
}

function safeHref(href) {
  const value = String(href).trim();
  return /^(https?:\/\/|mailto:|\/(?!\/)|#)/i.test(value) ? value : null;
}

export function renderMarkdown(body, { assets = [], headingLines = [], locale = 'zh' } = {}) {
  const t = messages(locale);
  const headings = [];
  const missingImages = [];
  const renderer = {
    html({ text }) { return escape(text); },
    heading({ tokens, depth }) {
      const text = plain(tokens).trim();
      // Some exported articles contain empty heading markers as spacers.
      if (!text) return '';
      const id = `section-${headings.length + 1}`;
      const level = Math.max(2, depth);
      headings.push({ id, level, text });
      return `<h${level} id="${id}">${this.parser.parseInline(tokens)}</h${level}>\n`;
    },
    link({ href, title, tokens }) {
      const url = safeHref(href);
      const label = this.parser.parseInline(tokens);
      if (!url) return label;
      return `<a href="${link(url)}"${title ? ` title="${escape(title)}"` : ''}${/^https?:/i.test(url) ? ' target="_blank" rel="noopener noreferrer"' : ''}>${label}</a>`;
    },
    image({ href, title, text }) {
      const asset = assets.find(item => href.split(/[?#]/)[0] === item.remotePrefix);
      const url = asset?.localPath || (href.startsWith('/assets/') ? href : null);
      if (!url) {
        missingImages.push({ position: missingImages.length + 1, alt: text, source: href, reason: href.startsWith('data:image/svg+xml') ? 'transparent-export-placeholder' : 'image-not-available' });
        return `<span class="missing-image" role="img" aria-label="${t.missingImage}"><span>${t.missingImage}</span><small>${t.missingImageDetail}</small></span>`;
      }
      return `<img class="post-image" src="${link(url)}" alt="${escape((locale === 'en' ? asset?.altEn : asset?.alt) || text)}"${title ? ` title="${escape(title)}"` : ''} loading="lazy" decoding="async">`;
    },
    table(token) {
      return `<div class="table-scroll" tabindex="0" role="region" aria-label="${t.table}">${Renderer.prototype.table.call(this, token)}</div>`;
    },
  };
  const marked = new Marked({ gfm: true, breaks: false, renderer, extensions: [{
    name: 'cjkStrong', level: 'inline',
    start(source) { return source.indexOf('**'); },
    tokenizer(source) {
      // Chinese exports place punctuation before a closing ** and CJK text
      // directly after it, which CommonMark can otherwise leave as literal **.
      if (source.startsWith('***')) return;
      const match = /^\*\*(?=\S)([^\n]*?\S)\*\*/.exec(source);
      if (match) return { type: 'strong', raw: match[0], text: match[1], tokens: this.lexer.inlineTokens(match[1]) };
    },
  }] });
  const formatted = formatExportedHeadings(body, headingLines);
  const tokens = marked.lexer(formatted);
  const html = marked.parser(tokens);
  const paragraphs = tokens.filter(token => token.type === 'paragraph').map(token => plain(token.tokens || []))
    .map(text => text.replace(/\s+/g, ' ').trim())
    .filter(text => text.length > 25 && !/^(关于\s*Liz|喜欢就关注|备注：|About\s+Liz[:：]|Note:|If you (?:enjoy|enjoyed)|Follow along)/i.test(text));
  let excerpt = '';
  for (const paragraph of paragraphs) {
    excerpt += (excerpt ? ' ' : '') + paragraph;
    if (excerpt.length >= (locale === 'en' ? 240 : 125)) break;
  }
  if (excerpt.length > (locale === 'en' ? 320 : 155)) {
    const candidate = excerpt.slice(0, locale === 'en' ? 320 : 155);
    const boundary = locale === 'en' ? Math.max(candidate.lastIndexOf('. '), candidate.lastIndexOf('? '), candidate.lastIndexOf('! ')) : Math.max(candidate.lastIndexOf('。'), candidate.lastIndexOf('？'), candidate.lastIndexOf('！'));
    excerpt = boundary >= (locale === 'en' ? 150 : 65) ? candidate.slice(0, boundary + 1) : (locale === 'en' ? candidate.replace(/\s+\S*$/, '') : candidate.replace(/[，、：；\s]+$/, '')) + '…';
  }
  const readingText = plain(tokens);
  const chineseCharacters = (readingText.match(/[\u3400-\u9fff]/g) || []).length;
  const latinWords = (readingText.match(/[a-zA-Z0-9]+/g) || []).length;
  const readingMinutes = Math.max(1, Math.ceil(chineseCharacters / 400 + latinWords / 220));
  return { html, headings, missingImages, excerpt, readingMinutes };
}

export async function loadPosts(locale = 'en') {
  if (!['en', 'zh'].includes(locale)) throw new Error(`Unsupported locale: ${locale}`);
  const manifest = JSON.parse(await readFile(new URL('posts.json', contentRoot), 'utf8'));
  const assets = JSON.parse(await readFile(new URL('assets.json', contentRoot), 'utf8'));
  const slugs = new Set();
  const posts = await Promise.all(manifest.map(async entry => {
    if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(entry.slug) || slugs.has(entry.slug)) throw new Error(`Invalid or duplicate post slug: ${entry.slug}`);
    slugs.add(entry.slug);
    if (!validPublicationDate(entry.publishedAt)) throw new Error(`Invalid publication date for ${entry.slug}. Use YYYY-MM-DD or null.`);
    if (entry.sourceUrl != null && !validSourceUrl(entry.sourceUrl)) throw new Error(`Invalid original publication URL for ${entry.slug}. Use a complete http(s) URL or omit sourceUrl.`);
    if (entry.sourcePlatform != null && (typeof entry.sourcePlatform !== 'string' || !entry.sourcePlatform.trim())) throw new Error(`Invalid sourcePlatform for ${entry.slug}. Use wechat or a publication name.`);
    if (!/^posts\/[a-z0-9-]+\.md$/.test(entry.file)) throw new Error(`Invalid post path: ${entry.file}`);
    const chinese = await readFile(new URL(entry.file, contentRoot), 'utf8');
    const originalTitle = chinese.match(/^# (.+)\r?\n/)?.[1].trim();
    if (!originalTitle) throw new Error(`Missing article title: ${entry.file}`);
    const translation = entry.translations?.en;
    let original = chinese;
    if (locale === 'en') {
      if (!translation || !/^posts\/en\/[a-z0-9-]+\.md$/.test(translation.file)) throw new Error(`Add a complete English translation for ${entry.slug} in posts.json.`);
      if (translation.sourceSha256 !== createHash('sha256').update(chinese).digest('hex')) throw new Error(`Chinese source changed: review the English translation for ${entry.slug}, then update its sourceSha256.`);
      original = await readFile(new URL(translation.file, contentRoot), 'utf8');
    }
    const titleMatch = original.match(/^# (.+)\r?\n/);
    if (!titleMatch) throw new Error(`Missing ${locale} article title: ${entry.slug}`);
    const title = titleMatch[1].trim();
    const body = original.slice(titleMatch[0].length).trim();
    const rendered = renderMarkdown(body, { assets, locale, headingLines: locale === 'zh' ? entry.headingLines : translation?.headingLines });
    return {
      ...entry, ...rendered, locale, title, original, originalTitle,
      sourcePublication: entry.sourcePlatform === 'wechat' ? messages(locale).weChatPublication
        : entry.sourcePlatform || (entry.sourceUrl ? new URL(entry.sourceUrl).hostname : null),
      tags: localizeTags(entry.tags, locale),
      href: localePath(`/writing/${entry.slug}/`, locale), publication: messages(locale).publication,
      summary: (locale === 'en' ? translation.summary : entry.summary) || rendered.excerpt,
    };
  }));
  return sortPosts(posts);
}
