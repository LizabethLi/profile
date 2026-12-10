import assert from 'node:assert/strict';
import { runInNewContext } from 'node:vm';

// Exercise the gallery's user flows without requiring a browser or network.
// This checks media lifecycle and focus/scroll restoration, not visual layout.
export function checkLifeRuntime(script) {
  function element() {
    const attrs = new Map(), listeners = new Map();
    const node = {
      hidden: false, style: {}, dataset: {}, scrollTop: 0, open: false,
      children: new Map(), paused: true, playCalls: 0,
      addEventListener(name, fn) { listeners.set(name, fn); },
      emit(name, event = {}) { listeners.get(name)?.(event); },
      setAttribute(name, value) { attrs.set(name, value); },
      removeAttribute(name) { attrs.delete(name); },
      hasAttribute(name) { return attrs.has(name); },
      querySelector(selector) { return this.children.get(selector); },
      append(child) { child.parent = this; },
      focus() { focused = this; },
      pause() { this.paused = true; },
      play() { this.paused = false; this.playCalls += 1; },
      load() {},
    };
    for (const key of ['src', 'href', 'poster']) Object.defineProperty(node, key, {
      get() { return attrs.get(key) || ''; }, set(value) { attrs.set(key, value); },
    });
    return node;
  }
  let focused;
  const root = element(), dialog = element(), summary = element(), details = element(), panel = element();
  const scroller = element(), viewer = element(), close = element(), back = element();
  const image = element(), video = element(), original = element(), error = element(), caption = element();
  root.children.set('[data-life-dialog]', dialog);
  root.querySelectorAll = () => [summary];
  dialog.id = 'life-dialog';
  dialog.showModal = () => { dialog.open = true; };
  dialog.close = () => { dialog.open = false; dialog.emit('close'); };
  for (const [name, child] of Object.entries({ scroll: scroller, viewer, close, back, image, video, original, 'image-error': error, caption, title: element(), description: element() })) dialog.children.set(`[data-life-${name}]`, child);
  original.dataset = { imageLabel: 'View original', videoLabel: 'Open video file' };
  summary.dataset = { albumTitle: 'My cat', albumDescription: 'Everyday life at home.' };
  summary.closest = () => details;
  summary.children.set('.life-stack', { getBoundingClientRect: () => ({ top: 10, right: 200, bottom: 200, left: 10 }) });
  details.children.set('[data-life-panel]', panel);
  details.append(panel);
  scroller.contains = target => target.parent === panel && panel.parent === scroller;
  const html = element(), body = element();
  html.clientWidth = 1200;
  runInNewContext(script, {
    document: { querySelector: () => root, documentElement: html, body },
    window: { innerWidth: 1200, innerHeight: 900, matchMedia: () => ({ matches: true, addEventListener() {} }) },
    getComputedStyle: () => ({ paddingRight: '0px' }),
  });
  const item = type => {
    const node = element();
    node.parent = panel;
    node.dataset = { mediaType: type, caption: `${type} caption` };
    node.href = `/assets/test.${type === 'video' ? 'mp4' : 'webp'}`;
    node.children.set('img', { alt: `${type} description`, src: '/assets/poster.webp' });
    node.closest = () => node;
    return node;
  };
  const clip = item('video'), photo = item('image');
  function click(node, options = {}) {
    let prevented = false;
    scroller.emit('click', { target: node, button: 0, preventDefault() { prevented = true; }, ...options });
    return prevented;
  }
  assert(!video.src, 'Page initialization does not fetch the clip');
  summary.emit('click', { preventDefault() {} });
  assert(dialog.open && !video.src, 'Opening an album still shows only the poster');
  assert.equal(click(clip, { metaKey: true }), false, 'Modified clicks retain the original-file link');
  assert(!video.src);
  scroller.scrollTop = 350;
  click(clip);
  assert.equal(video.src, clip.href);
  assert.equal(video.poster, '/assets/poster.webp');
  assert(!video.hidden && image.hidden && scroller.hidden);
  assert.equal(video.playCalls, 0, 'Opening a video never starts playback automatically');
  assert.equal(original.href, clip.href);
  assert.equal(original.textContent, 'Open video file ↗');
  video.play();
  back.emit('click');
  assert(video.paused && video.hidden && !video.src && !video.poster, 'Back stops and releases video playback');
  assert.equal(scroller.scrollTop, 350);
  assert.equal(focused, clip);
  click(photo);
  assert.equal(image.src, photo.href);
  assert(!image.hidden && video.hidden);
  assert.equal(original.textContent, 'View original ↗');
  back.emit('click');
  click(clip);
  video.emit('error');
  assert(!error.hidden && video.hidden && video.paused);
  assert.equal(original.href, clip.href, 'Failed playback retains a direct-file fallback');
  back.emit('click');
  click(clip);
  video.play();
  dialog.emit('cancel', { preventDefault() {} });
  assert(!dialog.open && video.paused && !video.src, 'Escape closes the album and stops sound');
  assert.equal(focused, summary);
  assert.equal(panel.parent, details);
  summary.emit('click', { preventDefault() {} });
  assert.equal(scroller.scrollTop, 350, 'Reopening restores the previous album scroll position');
  click(clip);
  video.play();
  close.emit('click');
  assert(!dialog.open && video.paused && !video.src, 'The close button also stops and releases playback');
}
