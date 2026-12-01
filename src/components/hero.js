import { messages } from '../locales.js';
import { escape, link, copyButton } from './shared.js';

export function Hero(site) {
  return `<section class="hero section-shell" aria-labelledby="hero-title">
    <div class="container hero-inner"><div class="hero-row">
      <div class="hero-text">
        <div class="identity" data-reveal>${site.profile.avatar ? `<img class="avatar" src="${link(site.profile.avatar)}" alt="${escape(site.profile.name)}" width="56" height="56" fetchpriority="high">` : `<span class="avatar initials-avatar" aria-hidden="true">${escape(site.profile.initials)}</span>`}<span class="status-pill mono">${escape(site.profile.availability)}</span></div>
        <h1 id="hero-title" data-reveal style="--delay:80ms">${escape(site.profile.name)}</h1>
        <p class="hero-intro" data-reveal style="--delay:160ms">${escape(site.profile.intro)}</p>
        <div class="hero-actions" data-reveal style="--delay:240ms">${site.writing.items.length ? `<a class="hero-writing-link" href="#writing">${escape(site.writing.heroLinkLabel)}</a>` : ''}${copyButton(site)}</div>
      </div>
      <div class="terminal" data-reveal style="--delay:180ms" data-terminal data-speed="${Number(site.terminal.typingSpeed)}" role="img" aria-label="${messages(site.locale).terminal}: ${escape(site.terminal.lines.map(l => `${l.command}: ${l.output}`).join('. '))}">
        <div class="terminal-bar" aria-hidden="true"><span class="window-dot red"></span><span class="window-dot yellow"></span><span class="window-dot green"></span><span class="terminal-title">${escape(site.terminal.title)}</span></div>
        <div class="terminal-body" aria-hidden="true">
          ${site.terminal.lines.map(line => `<div class="terminal-line"><div class="terminal-command"><span class="prompt">$</span> <span data-command="${escape(line.command)}">${escape(line.command)}</span></div><p class="terminal-output">${escape(line.output)}</p></div>`).join('')}
          <div class="terminal-ready"><span class="prompt">$</span> <span class="cursor"></span></div>
        </div>
      </div>
    </div></div>
  </section>`;
}

export function Stats(site) {
  return `<section class="stats section-shell" aria-label="${messages(site.locale).careerNumbers}"><div class="container stats-grid">${site.stats.map((stat, index) => `<div class="stat-card outlined" data-reveal style="--delay:${index * 70}ms"><p class="stat-value" data-count="${escape(stat.value)}">${escape(stat.value)}</p><p class="stat-label">${escape(stat.label)}</p></div>`).join('')}</div></section>`;
}
