import { messages } from '../locales.js';
import { sitePath } from '../paths.js';
export const escape = (value) => String(value).replace(/[&<>"']/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[char]);

export function link(value) {
  const url = String(value);
  if (!/^(https?:\/\/|mailto:|\/|#)/i.test(url) || url.startsWith('//')) throw new Error(`Unsupported URL: ${url}`);
  return escape(sitePath(url));
}

export function icon(name, className = '') {
  const paths = {
    copy: '<rect x="9" y="9" width="11" height="11" rx="2"/><path d="M5 15V5a2 2 0 0 1 2-2h8"/>',
    check: '<path d="M5 12l5 5L20 7"/>',
    up: '<path d="M12 19V5"/><path d="M5 12l7-7 7 7"/>',
  };
  return `<svg class="icon ${className}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${paths[name] || ''}</svg>`;
}

export function copyButton(site, variant = '', { iconOnly = false } = {}) {
  return `<button class="copy-button ${variant}" type="button" data-copy-email="${escape(site.profile.email)}" data-copy-label="${escape(site.ui.copyLabel)}" data-copied-label="${escape(site.ui.copiedLabel)}" data-copy-status="${escape(messages(site.locale).copyStatus)}" aria-label="${messages(site.locale).copy} ${escape(site.profile.email)}"${iconOnly ? ` title="${escape(site.ui.copyLabel)}"` : ''}>
    ${icon('copy', 'copy-icon')}${icon('check', 'check-icon')}
    <span class="copy-label${iconOnly ? ' sr-only' : ''}">${escape(site.ui.copyLabel)}</span>${iconOnly ? '' : `<span class="copy-address">${escape(site.profile.email)}</span>`}
  </button>`;
}

export function sectionHeading(data, id) {
  return `<header class="section-heading" data-reveal><p class="eyebrow">${escape(data.label)}</p><h2 id="${id}-title">${escape(data.title)}</h2></header>`;
}
