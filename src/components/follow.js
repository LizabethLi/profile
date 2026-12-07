import { escape, link, icon } from './shared.js';
import { followLabels, followLinks, followPrompt } from '../follow.js';

export function FollowPanel(site) {
  const labels = followLabels(site.locale);
  const links = followLinks(site);
  const localLink = url => link(new URL(url).pathname);
  return `<details class="terminal-follow">
    <summary><span class="prompt" aria-hidden="true">$</span><span class="follow-command" aria-hidden="true">cat follow.md</span><span class="follow-title">${labels.title}</span><span class="follow-plus" aria-hidden="true">+</span></summary>
    <div class="follow-content"><p>${labels.hint}</p>
      <label class="sr-only" for="follow-instructions">${labels.instructions}</label>
      <textarea id="follow-instructions" class="follow-instructions" readonly spellcheck="false" rows="7">${escape(followPrompt(site))}</textarea>
      <button class="follow-copy" type="button" data-copy-follow data-copy-label="${labels.copy}" data-copied-label="${labels.copied}" data-success="${labels.success}" data-fallback="${labels.fallback}">${icon('copy')}<span>${labels.copy}</span></button>
      <nav class="follow-links" aria-label="${labels.links}"><a href="${localLink(links.profile)}">${labels.profile}</a><a href="${localLink(links.json)}">JSON Feed</a><a href="${localLink(links.rss)}">RSS</a><a href="${localLink(links.guide)}">${labels.guide}</a></nav>
      <p class="follow-status" id="follow-status" role="status" aria-live="polite"></p>
    </div>
  </details>`;
}
