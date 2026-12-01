import { locales, localePath, htmlLang } from './locales.js';
import { escape, link } from './components/shared.js';
import { Header } from './components/header.js';
import { Hero, Stats } from './components/hero.js';
import { Activity } from './components/activity.js';
import { Resume, Writing, Projects, Skills, Contact } from './components/sections.js';
import { Footer } from './components/footer.js';

export function renderPage(site, options = {}) {
  const content = `${Hero(site)}${Writing(site)}${site.stats.length ? Stats(site) : ''}${site.activity.enabled ? Activity(site) : ''}${Resume(site)}${site.projects.items.length ? Projects(site) : ''}${Skills(site)}${Contact(site)}`;
  return PageShell(site, content, options);
}

export function PageShell(site, content, {
  home = true, lang = site.lang, title = site.title, description = site.description,
  path = localePath('/', site.locale), type = 'website', publishedAt = null, structuredData = null, localeEntry = false,
} = {}) {
  return `<!doctype html>
<html lang="${escape(lang)}" data-locale="${site.locale}" data-base-path="${escape(site.basePath)}"${localeEntry ? ' data-locale-entry="true"' : ''}>
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width,initial-scale=1">
  <meta name="color-scheme" content="light dark">
  <meta name="theme-color" content="#f6f6f3" media="(prefers-color-scheme: light)">
  <meta name="theme-color" content="#0d0e12" media="(prefers-color-scheme: dark)">
  <title>${escape(title)}</title>
  <meta name="description" content="${escape(description)}">
  <meta property="og:title" content="${escape(title)}">
  <meta property="og:description" content="${escape(description)}">
  <meta property="og:type" content="${escape(type)}">
  ${publishedAt ? `<meta property="article:published_time" content="${escape(publishedAt)}">` : ''}
  <link rel="canonical" href="${link(site.origin + localePath(path, site.locale))}">
  ${locales.map(locale => `<link rel="alternate" hreflang="${htmlLang(locale)}" href="${link(site.origin + localePath(path, locale))}">`).join('\n  ')}
  <link rel="alternate" hreflang="x-default" href="${link(site.origin + localePath(path, 'en'))}">
  <script src="${link('/language.js')}"></script>
  ${structuredData ? `<script type="application/ld+json">${JSON.stringify(structuredData).replaceAll('<', '\\u003c')}</script>` : ''}
  <link rel="icon" href="${link('/favicon.svg')}" type="image/svg+xml">
  <link rel="preload" href="${link('/assets/space-grotesk-semibold.woff2')}" as="font" type="font/woff2" crossorigin>
  <link rel="preload" href="${link('/assets/inter-regular.woff2')}" as="font" type="font/woff2" crossorigin>
  <link rel="stylesheet" href="${link('/styles/tokens.css')}">
  <link rel="stylesheet" href="${link('/styles/site.css')}">
  <link rel="stylesheet" href="${link('/styles/blog.css')}">
  <script type="module" src="${link('/interactions.js')}"></script>
  <script type="module" src="${link('/blog.js')}"></script>
</head>
<body id="top">
  <div class="background" aria-hidden="true"><div class="background-grid"></div><div class="pointer-glow"></div></div>
  ${Header(site, { home, path })}
  <main id="main">${content}</main>
  ${Footer(site)}
</body>
</html>`;
}
