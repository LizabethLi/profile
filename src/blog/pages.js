import { escape, link } from '../components/shared.js';
import { PageShell } from '../page.js';
import { PostDate, PostCard } from './cards.js';
import { messages, format, localePath } from '../locales.js';

export function renderArchive(site, posts, options = {}) {
  const t = messages(site.locale);
  const datedCount = posts.filter(post => post.publishedAt).length;
  const content = `<section class="section-shell archive-shell"><div class="container">
    <header class="archive-header"><p class="eyebrow">${escape(site.writing.label)}</p><h1>${t.writing}<span class="accent-dot">.</span></h1><p class="archive-intro">${t.archiveIntro}</p><p class="archive-author">${t.publication}</p></header>
    <div class="archive-toolbar"><div class="archive-count"><span class="mono">${String(posts.length).padStart(2, '0')}</span><span>${t.articles} · ${datedCount ? t.newest : t.undated}</span></div><label class="blog-search" hidden data-search-control><span class="sr-only">${t.searchLabel}</span><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><circle cx="10.5" cy="10.5" r="6.5"/><path d="m16 16 4.5 4.5"/></svg><input type="search" id="blog-search" placeholder="${t.searchPlaceholder}" data-result-message="${t.searchResults}" autocomplete="off" aria-controls="all-posts"></label></div>
    ${datedCount && datedCount < posts.length ? `<p class="date-note">${t.undatedNote}</p>` : ''}
    <p class="sr-only" role="status" aria-live="polite" id="search-status"></p>
    <div class="writing-list archive-list" id="all-posts">${posts.map(post => PostCard(post, { searchable: true })).join('')}</div>
    <p class="search-empty" hidden>${t.searchEmpty}</p>
    <a class="archive-home" href="${localePath('/', site.locale)}">${t.backHome}</a>
  </div></section>`;
  return PageShell(site, content, {
    home: false, title: `${t.writing} — ${site.profile.name} (Liz)`,
    description: t.archiveDescription, path: localePath('/writing/', site.locale), ...options,
  });
}

export function renderArticle(site, post, options = {}) {
  const t = messages(site.locale);
  const archive = localePath('/writing/', site.locale);
  const otherLocale = site.locale === 'en' ? 'zh' : 'en';
  const mainHeadings = post.headings.filter(item => item.level === 2);
  const toc = mainHeadings.length > 1 ? `<details class="article-toc" open><summary>${t.contents} <span class="mono">${String(mainHeadings.length).padStart(2, '0')}</span></summary><nav aria-label="${t.contents}"><ol>${mainHeadings.map(item => `<li><a href="#${item.id}">${escape(item.text)}</a></li>`).join('')}</ol></nav></details>` : '';
  const source = post.sourcePublication ? `<footer class="article-source"><p class="eyebrow">${t.originalPublication}</p><p class="article-source-name">${escape(post.sourcePublication)}</p>${post.sourceUrl ? `<a class="article-source-link" href="${link(post.sourceUrl)}" target="_blank" rel="noopener noreferrer">${t.readOriginal} <span aria-hidden="true">↗</span></a>` : ''}</footer>` : '';
  const content = `<article class="section-shell article-shell"><div class="container">
    <header class="article-header"><a class="breadcrumb" href="${archive}">${t.allArticles}</a><ul class="article-tags skill-chips">${post.tags.map(tag => `<li class="chip mono">${escape(tag)}</li>`).join('')}</ul><h1>${escape(post.title)}</h1><div class="article-meta"><span class="article-author">${t.publication}</span><span aria-hidden="true">/</span>${PostDate(post)}<span aria-hidden="true">/</span><span>${format(t.minutes, { count: post.readingMinutes })}</span></div><p class="translation-note"><span>${t.translationNote}</span><a href="${localePath(post.href, otherLocale)}" data-set-language="${otherLocale}" hreflang="${otherLocale === 'zh' ? 'zh-CN' : 'en'}">${t.otherLanguage}</a></p></header>
    <div class="article-layout"><div class="article-content"><div class="prose">${post.html}${source}</div>
      <footer class="article-end"><div class="article-end-actions"><a class="hire-button" href="${archive}">${t.viewAll}</a><a href="${link(post.href + 'source.md')}" download="${escape(post.slug)}.${site.locale}.md">${t.download}</a></div></footer>
    </div><aside class="article-sidebar">${toc}<a class="sidebar-back" href="${archive}">${t.backArchive}</a></aside></div>
  </div></article>`;
  const structuredData = {
    '@context': 'https://schema.org', '@type': 'BlogPosting', headline: post.title,
    description: post.summary, inLanguage: site.lang, author: { '@type': 'Person', name: site.profile.name, alternateName: 'Liz' },
    mainEntityOfPage: site.origin + post.href, ...(post.publishedAt ? { datePublished: post.publishedAt } : {}),
    ...(site.locale === 'en' ? { translationOfWork: { '@type': 'BlogPosting', url: site.origin + localePath(post.href, 'zh'), inLanguage: 'zh-CN' } } : {}),
  };
  return PageShell(site, content, {
    home: false, title: `${post.title} — Liz`, description: post.summary,
    path: post.href, type: 'article', publishedAt: post.publishedAt, structuredData, ...options,
  });
}
