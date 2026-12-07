import { messages } from '../locales.js';
import { escape, link, copyButton } from './shared.js';
import { FollowPanel } from './follow.js';

export function Hero(site) {
  return `<section class="hero section-shell" aria-labelledby="hero-title">
    <div class="container hero-inner"><div class="hero-row">
      <div class="hero-text">
        <div class="identity" data-reveal>${site.profile.avatar ? `<img class="avatar" src="${link(site.profile.avatar)}" alt="${escape(site.profile.name)}" width="56" height="56" fetchpriority="high">` : `<span class="avatar initials-avatar" aria-hidden="true">${escape(site.profile.initials)}</span>`}<span class="status-pill mono">${escape(site.profile.availability)}</span></div>
        <h1 id="hero-title" data-reveal style="--delay:80ms">${escape(site.profile.name)}</h1>
        <p class="hero-intro" data-reveal style="--delay:160ms">${escape(site.profile.intro)}</p>
      </div>
      ${ContactPanel(site)}
    </div></div>
  </section>`;
}

function ContactPanel(site) {
  const data = site.contact;
  const wechat = data.wechat;
  return `<aside class="terminal contact-terminal" id="connect" aria-labelledby="connect-title" data-contact-terminal>
    <div class="terminal-bar" aria-hidden="true"><span class="window-dot red"></span><span class="window-dot yellow"></span><span class="window-dot green"></span><span class="terminal-title">~/liz/contact — zsh</span></div>
    <h2 class="sr-only" id="connect-title">${escape(data.panelTitle)}</h2>
    <div class="contact-terminal-body">
      <div class="terminal-group" data-terminal-group>
        <p class="terminal-command" aria-hidden="true"><span class="prompt">$</span> <span data-terminal-command="cat email.txt">cat email.txt</span></p>
        <div class="terminal-output"><span class="sr-only">${escape(data.emailLabel)}</span><div class="contact-terminal-email"><a href="${link(`mailto:${site.profile.email}`)}">${escape(site.profile.email)}</a>${copyButton(site, 'terminal-copy', { iconOnly: true })}</div></div>
      </div>
      <div class="terminal-group" data-terminal-group>
        <p class="terminal-command" aria-hidden="true"><span class="prompt">$</span> <span data-terminal-command="cat socials.txt">cat socials.txt</span></p>
        <div class="terminal-output contact-terminal-socials">${site.socials.map(social => `<a href="${link(social.href)}" target="_blank" rel="noopener noreferrer">${escape(social.label)} <span aria-hidden="true">↗</span></a>`).join('')}</div>
      </div>
      ${wechat ? `<div class="terminal-group" data-terminal-group><p class="terminal-command" aria-hidden="true"><span class="prompt">$</span> <span data-terminal-command="cat wechat.md">cat wechat.md</span></p><div class="terminal-output contact-terminal-wechat"><div class="wechat-details"><p class="wechat-label">${escape(wechat.label)}</p><p class="wechat-name">${escape(wechat.name)}</p><p class="wechat-hint">${escape(wechat.hint)}</p></div>${wechat.qrImage ? `<a class="wechat-qr" href="${link(wechat.qrImage)}" target="_blank" rel="noopener noreferrer" title="${escape(wechat.qrLabel)}" aria-label="${escape(wechat.qrAlt)} · ${messages(site.locale).openImage}"><img src="${link(wechat.qrImage)}" alt="${escape(wechat.qrAlt)}" width="430" height="430" decoding="async"></a>` : ''}</div></div>` : ''}
      ${FollowPanel(site)}
      <div class="terminal-ready" aria-hidden="true"><span class="prompt">$</span> <span class="terminal-caret"></span></div>
    </div>
  </aside>`;
}

export function Stats(site) {
  return `<section class="stats section-shell" aria-label="${messages(site.locale).careerNumbers}"><div class="container stats-grid">${site.stats.map((stat, index) => `<div class="stat-card outlined" data-reveal style="--delay:${index * 70}ms"><p class="stat-value" data-count="${escape(stat.value)}">${escape(stat.value)}</p><p class="stat-label">${escape(stat.label)}</p></div>`).join('')}</div></section>`;
}
