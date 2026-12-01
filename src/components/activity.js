import { escape } from './shared.js';

/** Deterministic pattern matches the reference; switch to real data here later. */
export function heatmap(weeks, seed = 7) {
  let randomState = seed * 9301 + 49297;
  const random = () => ((randomState = (randomState * 9301 + 49297) % 233280) / 233280);
  const cells = [];
  for (let week = 0; week < weeks; week++) {
    for (let day = 0; day < 7; day++) {
      const season = .5 + .5 * Math.sin(week / 5);
      const value = random() * (.6 + season * .6) - (day === 0 || day === 6 ? .35 : 0);
      const level = value < .25 ? 0 : value < .5 ? 1 : value < .75 ? 2 : value < .95 ? 3 : 4;
      cells.push(`<rect x="${week * 14}" y="${day * 14}" width="11" height="11" rx="2" class="heat-cell level-${level}" fill-opacity="${level ? level / 4 : 1}"/>`);
    }
  }
  return `<svg viewBox="0 0 ${weeks * 14 - 3} 95" role="img" aria-label="Contribution activity over the last year">${cells.join('')}</svg>`;
}

export function Activity(site) {
  const data = site.activity;
  return `<section class="activity section-shell" aria-labelledby="activity-title"><div class="container section-inner"><div class="activity-card outlined" data-reveal>
    <div class="activity-heading"><div><p class="eyebrow">${escape(data.label)}</p><h3 id="activity-title">${escape(data.title)}</h3></div><span class="heatmap-legend mono">${escape(data.legend)}</span></div>
    <div class="heatmap heatmap-desktop">${heatmap(data.weeks.desktop, data.seed)}</div>
    <div class="heatmap heatmap-tablet">${heatmap(data.weeks.tablet, data.seed)}</div>
    <div class="heatmap heatmap-mobile">${heatmap(data.weeks.mobile, data.seed)}</div>
  </div></div></section>`;
}
