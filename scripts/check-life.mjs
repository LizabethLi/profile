import assert from 'node:assert/strict';
import { readFile, access } from 'node:fs/promises';
import { resolve } from 'node:path';
import { lifeContent, photoAlbums } from '../src/life.js';
import { Life } from '../src/components/life.js';
import { escape } from '../src/components/shared.js';
import { sitePath, stripBasePath } from '../src/paths.js';
import { checkLifeRuntime } from './check-life-runtime.mjs';

export async function checkLife(root) {
  for (const locale of ['en', 'zh']) {
    const data = lifeContent(locale);
    const html = await readFile(resolve(root, locale, 'index.html'), 'utf8');
    assert(html.indexOf('id="life"') > html.indexOf('id="projects"'), 'Personal albums follow open source');
    assert.equal((html.match(/class="life-album"/g) || []).length, 3);
    assert(html.includes(`src="${sitePath('/life-gallery.js')}"`));
    assert(html.includes(data.title));
    for (const album of data.albums) {
      assert(html.includes(`id="life-album-${album.id}"`));
      assert(html.includes(escape(album.title)));
      for (const photo of album.photos) {
        await access(resolve(root, '.' + stripBasePath(sitePath(photo.src))));
        assert(html.includes(`href="${sitePath(photo.src)}"`), 'Original photos work without client JavaScript');
        if (photo.type === 'video') {
          await access(resolve(root, '.' + stripBasePath(sitePath(photo.poster))));
          assert(html.includes(`src="${sitePath(photo.poster)}"`), 'Videos show a poster in the album');
          assert(!html.includes(`<img src="${sitePath(photo.src)}"`), 'Video files are never used as images');
        }
      }
    }
    const player = html.match(/<video\b[^>]*>/)?.[0];
    assert(player && /\bcontrols\b/.test(player) && /\bplaysinline\b/.test(player));
    assert(player.includes('preload="none"') && !/\bsrc=|\bautoplay\b/.test(player), 'Videos load only after opening, without autoplay');
    const archive = await readFile(resolve(root, locale, 'writing/index.html'), 'utf8');
    assert(!archive.includes('life-gallery.js'), 'Gallery behavior is only loaded on home pages');
    assert(!html.includes('data-openai') && !html.includes('widgetState'), 'Preview host APIs are not shipped');
  }

  // Exercise variable-size albums through the public manifest, without putting
  // duplicate photos or the prototype's placeholder slots in website output.
  const album = photoAlbums[0], saved = photoAlbums.map(item => item.photos);
  try {
    for (const item of photoAlbums) item.photos = [];
    album.photos = [saved[0][0], { ...saved[0][0], type: 'video', src: '/assets/test.mp4', poster: saved[0][0].src }];
    assert(Life({ locale: 'en' }).includes('1 photo · 1 video'), 'Photo and video counts remain distinct');
    assert(Life({ locale: 'zh' }).includes('1 张照片 · 1 段视频'));
    album.photos = Array.from({ length: 35 }, (_, i) => ({ ...saved[0][0], caption: { en: `Photo ${i}`, zh: `照片 ${i}` } }));
    assert.equal((Life({ locale: 'en' }).match(/data-life-photo /g) || []).length, 35, 'Every photo is rendered; no fixed number of rotating slots');
    album.photos = [{ ...saved[0][0], caption: { en: '<script>alert("caption")</script>', zh: '照片' } }];
    assert(!Life({ locale: 'en' }).includes('<script>alert('), 'Captions are escaped');
    album.photos = [];
    const empty = Life({ locale: 'en' });
    assert(!empty.includes('data-life-photo '), 'Empty albums do not invent photos');
    assert.equal((empty.match(/class="life-empty"/g) || []).length, 3);
  } finally { photoAlbums.forEach((item, i) => { item.photos = saved[i]; }); }
  const browser = await readFile(resolve(root, 'life-gallery.js'), 'utf8');
  assert(!/addEventListener\(['"](?:pointerenter|mouseenter|mouseover)['"]/.test(browser), 'Passing over an album cannot open it');
  checkLifeRuntime(browser);
  console.log('Passed: bilingual mixed-media albums, original links, click-only activation, video loading and playback cleanup.');
}
