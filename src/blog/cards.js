import { escape, link } from '../components/shared.js';
import { messages, format, htmlLang } from '../locales.js';

export function PostDate(post) {
  return post.publishedAt
    ? `<time datetime="${escape(post.publishedAt)}">${escape(post.publishedAt.replaceAll('-', '.'))}</time>`
    : `<span class="undated">${messages(post.locale).undated}</span>`;
}

export function PostCard(post, { searchable = false, featured = false } = {}) {
  const t = messages(post.locale);
  return `<article class="writing-card outlined" lang="${htmlLang(post.locale)}"${searchable ? ` data-post-card data-search="${escape([post.title, post.originalTitle, post.summary, ...post.tags].join(' ').toLocaleLowerCase())}"` : ''}>
    <div class="writing-meta">${featured ? `<span class="featured-label">${t.featured}</span>${post.publishedAt ? `<span aria-hidden="true">·</span>${PostDate(post)}` : ''}` : PostDate(post)}<span aria-hidden="true">·</span><span>${format(t.minutes, { count: post.readingMinutes })}</span></div>
    <h3><a class="post-title-link" href="${link(post.href)}">${escape(post.title)}</a></h3>
    <p class="summary">${escape(post.summary)}</p>
    <ul class="skill-chips">${post.tags.map(tag => `<li class="chip mono">${escape(tag)}</li>`).join('')}</ul>
    <a class="writing-link" href="${link(post.href)}" aria-label="${t.readArticle}: ${escape(post.title)}">${t.readArticle}</a>
  </article>`;
}
