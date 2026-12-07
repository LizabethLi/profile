import { escape, link, icon } from './shared.js';
import { followLabels, followLinks, followPrompt } from '../follow.js';

export function FollowPanel(site) {
  const labels = followLabels(site.locale);
  const links = followLinks(site);
  const command = `<span class="prompt" aria-hidden="true">$</span><span class="follow-command" aria-hidden="true">cat follow.md</span><span class="follow-title">${escape(labels.title)}</span>`;
  return `<div class="terminal-follow">
    <button class="follow-copy" type="button" data-copy-follow data-copy-label="${escape(labels.title)}" data-copied-label="${escape(labels.copied)}" data-success="${escape(labels.success)}" data-fallback="${escape(labels.fallback)}" title="${escape(labels.copy)}" hidden>${command}${icon('copy', 'copy-icon')}${icon('check', 'check-icon')}</button>
    <a class="follow-copy" data-follow-guide href="${link(new URL(links.guide).pathname)}">${command}<span aria-hidden="true">↗</span></a>
    <textarea id="follow-instructions" aria-label="${escape(labels.instructions)}" readonly spellcheck="false" hidden>${escape(followPrompt(site))}</textarea>
    <p class="sr-only" id="follow-status" role="status" aria-live="polite"></p>
  </div>`;
}
