import { localePath, messages } from '../locales.js';
import { escape, link, sectionHeading } from './shared.js';
import { PostCard } from '../blog/cards.js';

function experiencePoint(value, labels = []) {
  const label = labels.find(label => value.startsWith(`${label}:`) || value.startsWith(`${label}：`));
  return label ? `<strong>${escape(label)}</strong>${escape(value.slice(label.length))}` : escape(value);
}

export function Resume(site) {
  const data = site.resume;
  const t = messages(site.locale);
  return `<section class="experience section-shell" id="resume" aria-labelledby="resume-title"><div class="container section-inner">
    ${sectionHeading(data, 'resume')}<p class="resume-summary">${escape(data.summary)}</p>
    <h3 class="resume-subheading" id="experience">${t.experience}</h3>
    <div class="experience-list">${data.work.map(item => `
      <article class="experience-item" data-reveal><div class="experience-meta mono"><p>${escape(item.period)}</p><p class="muted">${escape(item.location)}</p></div><div class="experience-details"><h3>${escape(item.role)} <span class="at">@</span> <span class="company">${escape(item.company)}</span></h3><p class="resume-team">${escape(item.team)}</p><ul class="resume-highlights">${[item.summary, ...item.highlights].map(text => `<li>${experiencePoint(text, item.highlightLabels)}</li>`).join('')}</ul><span class="tag accent-tag mono">${escape(item.stack.join(' · '))}</span></div></article>`).join('')}
    </div>
    <h3 class="resume-subheading" id="education">${t.education}</h3>
    <div class="experience-list">${data.education.map(item => `
      <article class="education-item" data-reveal><div class="experience-meta mono"><p>${escape(item.period)}</p><p class="muted">${escape(item.location)}</p></div><div class="experience-details"><h3>${escape(item.degree)}</h3><p class="education-institution">${escape(item.institution)}</p><p class="summary">${escape(item.summary)}</p></div></article>`).join('')}
    </div>
    <div class="resume-additional" aria-labelledby="engagement-title"><h3 class="resume-subheading" id="engagement-title">${t.beyondWork}</h3><p class="summary">${escape(data.engagement)}</p></div>
    ${Skills(site)}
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

function showcaseTags(tags) {
  return `<ul class="showcase-tags">${tags.map(tag => `<li>${escape(tag)}</li>`).join('')}</ul>`;
}

function systemCaseNotes(item, data) {
  if (!item.caseNotes?.length) return '';
  return `<details class="system-case-notes">
    <summary><span><span class="case-notes-closed-label">${escape(data.notesOpenLabel)}</span><span class="case-notes-open-label">${escape(data.notesCloseLabel)}</span><span class="sr-only"> — ${escape(item.title)}</span></span><span class="case-notes-icon" aria-hidden="true"></span></summary>
    <div class="case-notes-body">
      <div class="system-approach"><h4 class="system-approach-label mono">${escape(item.approachLabel || data.approachLabel)}</h4><ul class="system-approach-list">${item.approach.map(point => `<li><strong>${escape(point.title)}</strong><p>${escape(point.text)}</p></li>`).join('')}</ul></div>
      ${item.caseNotes.map(note => `<div class="case-note"><h4>${escape(note.heading)}</h4>${note.paragraphs.map(text => `<p>${escape(text)}</p>`).join('')}</div>`).join('')}</div>
  </details>`;
}

export function Systems(site) {
  const data = site.systems;
  if (!data?.items.length) return '';
  return `<section class="systems section-shell" id="systems" aria-labelledby="systems-title"><div class="container section-inner">
    ${sectionHeading(data, 'systems')}<p class="showcase-description">${escape(data.description)}</p>
    <div class="systems-grid">${data.items.map(item => `<article class="system-card outlined" data-reveal aria-labelledby="${escape(item.id)}-title">
      <div class="system-copy"><div class="system-context"><p class="mono muted">${escape(item.context)}</p>${item.status ? `<span class="system-status mono">${escape(item.status)}</span>` : ''}</div>
      <h3 id="${escape(item.id)}-title">${escape(item.title)}</h3><p class="summary">${escape(item.summary)}</p>
      ${item.role ? `<p class="system-role"><span>${escape(data.roleLabel)}</span>${escape(item.role)}</p>` : ''}
      ${item.metrics ? `<aside class="system-scale" aria-label="${escape(item.scaleLabel || data.scaleLabel)}"><dl>${item.metrics.map(metric => `<div><dt>${escape(metric.label)}</dt><dd>${escape(metric.value)}</dd></div>`).join('')}</dl></aside>` : ''}
      ${showcaseTags(item.tags)}</div>
      ${systemCaseNotes(item, data)}
    </article>`).join('')}</div>
  </div></section>`;
}

export function Projects(site) {
  const data = site.projects;
  if (!data.items.length) return '';
  return `<section class="projects section-shell" id="projects" aria-labelledby="projects-title"><div class="container section-inner">${sectionHeading(data, 'projects')}<p class="showcase-description">${escape(data.description)}</p><div class="projects-grid">${data.items.map((item, index) => `
    <article class="project-card outlined" data-reveal style="--delay:${index * 60}ms" aria-labelledby="${escape(item.id)}-title">
      <a class="project-image" href="${link(item.image)}" target="_blank" rel="noopener noreferrer" aria-label="${escape(`${data.viewImageLabel} — ${item.name}`)}"><img src="${link(item.image)}" alt="${escape(item.imageAlt)}" width="${Number(item.imageWidth)}" height="${Number(item.imageHeight)}" loading="lazy" decoding="async"></a>
      <div class="project-body"><p class="project-category mono">${escape(item.category)}</p><h3 id="${escape(item.id)}-title">${escape(item.name)}</h3><p class="summary">${escape(item.summary)}</p><p class="project-detail">${escape(item.detail)}</p>
      ${showcaseTags(item.tags)}<div class="project-links">${item.links.map((action, index) => `<a${index === 0 ? ' class="project-primary-link"' : ''} href="${link(action.path ? localePath(action.path, site.locale) : action.href)}"${action.path ? '' : ' target="_blank" rel="noopener noreferrer"'} aria-label="${escape(`${action.label} — ${item.name}`)}">${escape(action.label)}<span aria-hidden="true">${action.path ? '→' : '↗'}</span></a>`).join('')}</div></div>
    </article>`).join('')}</div></div></section>`;
}

export function Skills(site) {
  const data = site.skills;
  return `<div class="resume-additional" id="skills" aria-labelledby="skills-title"><h3 class="resume-subheading" id="skills-title">${escape(data.title)}</h3><dl class="resume-skill-list">${data.groups.map(group => `<div class="resume-skill-row"><dt>${escape(group.name)}</dt><dd>${group.items.map(escape).join(' · ')}</dd></div>`).join('')}</dl></div>`;
}
