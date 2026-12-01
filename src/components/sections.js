import { localePath, messages } from '../locales.js';
import { escape, link, sectionHeading, copyButton } from './shared.js';
import { PostCard } from '../blog/cards.js';

export function Resume(site) {
  const data = site.resume;
  const t = messages(site.locale);
  return `<section class="experience section-shell" id="resume" aria-labelledby="resume-title"><div class="container section-inner">
    ${sectionHeading(data, 'resume')}<p class="resume-summary">${escape(data.summary)}</p>
    <h3 class="resume-subheading" id="experience">${t.experience}</h3>
    <div class="experience-list">${data.work.map(item => `
      <article class="experience-item" data-reveal><div class="experience-meta mono"><p>${escape(item.period)}</p><p class="muted">${escape(item.location)}</p></div><div class="experience-details"><h3>${escape(item.role)} <span class="at">@</span> <span class="company">${escape(item.company)}</span></h3><p class="resume-team">${escape(item.team)}</p><p class="summary">${escape(item.summary)}</p><ul class="resume-highlights">${item.highlights.map(text => `<li>${escape(text)}</li>`).join('')}</ul><span class="tag accent-tag mono">${escape(item.stack.join(' · '))}</span></div></article>`).join('')}
    </div>
    <h3 class="resume-subheading" id="education">${t.education}</h3>
    <div class="experience-list">${data.education.map(item => `
      <article class="education-item" data-reveal><div class="experience-meta mono"><p>${escape(item.period)}</p><p class="muted">${escape(item.location)}</p></div><div class="experience-details"><h3>${escape(item.degree)}</h3><p class="education-institution">${escape(item.institution)}</p><p class="summary">${escape(item.summary)}</p></div></article>`).join('')}
    </div>
    <aside class="engagement-card outlined" data-reveal aria-labelledby="engagement-title"><h3 id="engagement-title">${t.beyondWork}</h3><p class="summary">${escape(data.engagement)}</p></aside>
  </div></section>`;
}

export function Writing(site) {
  const data = site.writing;
  if (!data.items.length) return '';
  const featured = data.featuredSlugs?.length ? data.featuredSlugs.map(slug => {
    const post = data.items.find(item => item.slug === slug);
    if (!post) throw new Error(`Featured post not found: ${slug}`);
    return post;
  }) : data.items.slice(0, data.homeLimit);
  return `<section class="writing writing-highlights section-shell" id="writing" aria-labelledby="writing-title"><div class="container section-inner"><div class="writing-heading-row"><header class="section-heading"><p class="eyebrow">${escape(data.label)}</p><h2 id="writing-title">${escape(data.title)}</h2><p class="writing-description">${escape(data.description)}</p></header><a class="all-writing-link" href="${localePath('/writing/', site.locale)}">${messages(site.locale).viewAll}<span class="writing-total mono">${data.items.length}</span></a></div><div class="writing-list">${featured.map(item => PostCard(item, { featured: true })).join('')}</div></div></section>`;
}

export function Projects(site) {
  const data = site.projects;
  return `<section class="projects section-shell" id="projects" aria-labelledby="projects-title"><div class="container section-inner">${sectionHeading(data, 'projects')}<div class="projects-grid">${data.items.map((item, index) => `
    <a class="project-card outlined" href="${link(item.href)}" target="_blank" rel="noopener noreferrer" data-reveal style="--delay:${index % 2 * 80}ms"><div class="project-image"><img src="${link(item.image)}" alt="${escape(item.imageAlt)}" width="1200" height="800" loading="lazy" decoding="async"></div><div class="project-body"><div class="project-title-row"><h3>${escape(item.name)}</h3><span class="mono muted">${escape(item.year)}</span></div><p class="summary">${escape(item.summary)}</p><div class="project-footer"><span class="tag outline-tag mono">${escape(item.stack.join(' · '))}</span><span class="tag accent-tag mono">${escape(item.highlight)}</span></div></div></a>`).join('')}</div></div></section>`;
}

export function Skills(site) {
  const data = site.skills;
  return `<section class="skills section-shell" id="skills" aria-labelledby="skills-title"><div class="container section-inner">${sectionHeading(data, 'skills')}<div class="skills-grid">${data.groups.map((group, index) => `<article class="skill-card outlined" data-reveal style="--delay:${index * 50}ms"><h3>${escape(group.name)}</h3><ul class="skill-chips">${group.items.map(item => `<li class="chip mono">${escape(item)}</li>`).join('')}</ul></article>`).join('')}</div></div></section>`;
}

export function Contact(site) {
  const wechat = site.contact.wechat;
  const wechatBlock = wechat ? `<div class="wechat-account">
    <div class="wechat-details"><p class="wechat-label">${escape(wechat.label)}</p><p class="wechat-name">${escape(wechat.name)}</p><p class="wechat-hint">${escape(wechat.hint)}</p></div>
    ${wechat.qrImage ? `<a class="wechat-qr" href="${link(wechat.qrImage)}" target="_blank" rel="noopener noreferrer" title="${escape(wechat.qrLabel)}" aria-label="${escape(wechat.qrAlt)} · ${messages(site.locale).openImage}"><img src="${link(wechat.qrImage)}" alt="${escape(wechat.qrAlt)}" width="430" height="430" loading="lazy" decoding="async"></a>` : ''}
  </div>` : '';
  return `<section class="contact section-shell" id="contact" aria-labelledby="contact-title"><div class="container section-inner"><div class="contact-card outlined" data-reveal><p class="eyebrow">${escape(site.contact.label)}</p><h2 id="contact-title">${escape(site.contact.title)}</h2><p class="contact-description">${escape(site.contact.description)}</p><div class="contact-channels"><div class="contact-actions">${copyButton(site, 'contact-copy')}${site.socials.map(social => `<a href="${link(social.href)}" target="_blank" rel="noopener noreferrer">${escape(social.label)}</a>`).join('')}</div>${wechatBlock}</div></div></div></section>`;
}
