import { lifeContent } from '../life.js';
import { escape, link, sectionHeading } from './shared.js';

function photoImage(photo, { cover = false } = {}) {
  if (!photo.src.startsWith('/assets/') || !Number.isInteger(photo.width) || !Number.isInteger(photo.height) || photo.width <= 0 || photo.height <= 0) throw new Error('Album photos need a local asset path and positive image dimensions.');
  const preview = photo.type === 'video' ? photo.poster : photo.src;
  if (!preview?.startsWith('/assets/')) throw new Error('Videos need a local poster image.');
  return `<img src="${link(preview)}" alt="${cover ? '' : escape(photo.alt)}" width="${photo.width}" height="${photo.height}" loading="lazy" decoding="async">`;
}

function albumCount(album, data) {
  const videos = album.photos.filter(photo => photo.type === 'video').length;
  const photos = album.photos.length - videos;
  return [photos && (photos === 1 ? data.photoCountOne : data.photoCount.replace('{count}', photos)), videos && (videos === 1 ? data.videoCountOne : data.videoCount.replace('{count}', videos))].filter(Boolean).join(' · ');
}

function mediaTile(photo, data) {
  const video = photo.type === 'video';
  return `<a class="life-photo" href="${link(photo.src)}" data-life-photo data-media-type="${video ? 'video' : 'image'}" data-caption="${escape(photo.caption)}" aria-label="${escape(`${video ? data.openVideo : data.original} — ${photo.caption}`)}"><span class="life-photo-frame">${photoImage(photo)}${video ? `<span class="life-video-badge" aria-hidden="true">▶ ${escape(data.video)}</span>` : ''}</span><span class="life-photo-caption">${escape(photo.caption)}</span></a>`;
}

export function Life(site) {
  const data = lifeContent(site.locale);
  return `<section class="life section-shell" id="life" aria-labelledby="life-title" data-life>
    <div class="container section-inner">
      ${sectionHeading(data, 'life')}<p class="summary life-intro">${escape(data.description)}</p>
      <div class="life-albums">${data.albums.map(album => `<details class="life-album" id="life-album-${album.id}">
        <summary class="life-cover-control" data-life-open data-album-title="${escape(album.title)}" data-album-description="${escape(album.description)}" aria-label="${escape(`${data.open} — ${album.title}`)}">
          <span class="life-stack" aria-hidden="true"><span class="life-cover">${album.photos.length ? photoImage(album.photos[0], { cover: true }) : `<span class="life-cover-placeholder mono">${escape(data.pending)}</span>`}</span></span>
          <span class="life-album-copy"><span class="life-album-title">${escape(album.title)}</span><span class="life-album-description">${escape(album.description)}</span></span>
        </summary>
        <div class="life-album-panel" data-life-panel>
          ${album.photos.length ? `<div class="life-photo-grid">${album.photos.map(photo => mediaTile(photo, data)).join('')}</div><p class="life-album-count mono">${escape(albumCount(album, data))}</p>` : `<div class="life-empty"><p>${escape(data.pending)}</p><p class="summary">${escape(data.empty)}</p></div>`}
        </div>
      </details>`).join('')}</div>
    </div>
    <dialog class="life-dialog" id="life-dialog" aria-labelledby="life-dialog-title" aria-describedby="life-dialog-description" data-life-dialog>
      <header class="life-dialog-header"><div><p class="eyebrow">${escape(data.label)}</p><h2 id="life-dialog-title" data-life-title>${escape(data.title)}</h2><p class="life-dialog-description" id="life-dialog-description" data-life-description></p></div><button class="life-control life-close" type="button" data-life-close autofocus>${escape(data.close)} <span aria-hidden="true">×</span></button></header>
      <div class="life-dialog-scroll" data-life-scroll></div>
      <div class="life-viewer" data-life-viewer hidden>
        <div class="life-viewer-actions"><button class="life-control" type="button" data-life-back>${escape(data.back)}</button><a class="life-original" data-life-original data-image-label="${escape(data.original)}" data-video-label="${escape(data.originalVideo)}" target="_blank" rel="noopener noreferrer">${escape(data.original)} ↗</a></div>
        <div class="life-viewer-frame"><img data-life-image alt="" hidden><video data-life-video controls playsinline preload="none" aria-describedby="life-viewer-caption" hidden></video><p class="summary" data-life-image-error role="status" hidden>${escape(data.imageError)}</p></div><p class="life-viewer-caption" id="life-viewer-caption" data-life-caption></p>
      </div>
    </dialog>
  </section>`;
}
