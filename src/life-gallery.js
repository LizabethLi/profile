// Click-only progressive enhancement. Native details and image links remain
// usable without JavaScript or support for modal dialogs.
const root = document.querySelector('[data-life]');
if (root) {
  const dialog = root.querySelector('[data-life-dialog]');
  if (typeof dialog.showModal === 'function') {
    const summaries = [...root.querySelectorAll('[data-life-open]')];
    const scroller = dialog.querySelector('[data-life-scroll]');
    const viewer = dialog.querySelector('[data-life-viewer]');
    const close = dialog.querySelector('[data-life-close]');
    const back = dialog.querySelector('[data-life-back]');
    const image = dialog.querySelector('[data-life-image]');
    const video = dialog.querySelector('[data-life-video]');
    const original = dialog.querySelector('[data-life-original]');
    const imageError = dialog.querySelector('[data-life-image-error]');
    const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
    const positions = new WeakMap();
    let current = null, returnPhoto = null, previousStyles = null;
    let openingAnimation = null, viewingPhoto = false;

    function lockPage() {
      const html = document.documentElement, body = document.body;
      const scrollbar = window.innerWidth - html.clientWidth;
      previousStyles = { html: html.style.overflow, body: body.style.overflow, padding: body.style.paddingRight };
      if (scrollbar > 0) body.style.paddingRight = `${parseFloat(getComputedStyle(body).paddingRight) + scrollbar}px`;
      html.style.overflow = 'hidden';
      body.style.overflow = 'hidden';
    }

    function resetViewer() {
      viewingPhoto = false;
      viewer.hidden = true;
      image.hidden = true;
      image.removeAttribute('src');
      image.alt = '';
      video.pause();
      video.hidden = true;
      if (video.hasAttribute('src')) {
        video.removeAttribute('src');
        video.load();
      }
      video.removeAttribute('poster');
      video.removeAttribute('aria-label');
      imageError.hidden = true;
      original.removeAttribute('href');
      scroller.hidden = false;
    }

    function finishClose() {
      if (!current) return;
      const { summary, details, panel } = current;
      openingAnimation?.cancel();
      openingAnimation = null;
      resetViewer();
      details.append(panel);
      details.open = false;
      summary.setAttribute('aria-expanded', 'false');
      if (previousStyles) {
        document.documentElement.style.overflow = previousStyles.html;
        document.body.style.overflow = previousStyles.body;
        document.body.style.paddingRight = previousStyles.padding;
        previousStyles = null;
      }
      current = null;
      returnPhoto = null;
      summary.focus({ preventScroll: true });
    }

    function closeAlbum() {
      if (!dialog.open || !current) return;
      if (!viewingPhoto) positions.set(current.panel, scroller.scrollTop);
      dialog.close();
      finishClose();
    }

    for (const summary of summaries) {
      summary.setAttribute('aria-haspopup', 'dialog');
      summary.setAttribute('aria-controls', dialog.id);
      summary.setAttribute('aria-expanded', 'false');
      summary.addEventListener('click', event => {
        event.preventDefault();
        if (dialog.open) return;
        const details = summary.closest('details');
        const panel = details.querySelector('[data-life-panel]');
        const rect = summary.querySelector('.life-stack').getBoundingClientRect();
        details.open = false;
        current = { summary, details, panel };
        resetViewer();
        dialog.querySelector('[data-life-title]').textContent = summary.dataset.albumTitle;
        dialog.querySelector('[data-life-description]').textContent = summary.dataset.albumDescription;
        scroller.append(panel);
        lockPage();
        dialog.showModal();
        scroller.scrollTop = positions.get(panel) || 0;
        summary.setAttribute('aria-expanded', 'true');
        close.focus({ preventScroll: true });
        if (!motion.matches && dialog.animate) {
          const insets = [rect.top, window.innerWidth - rect.right, window.innerHeight - rect.bottom, rect.left].map(value => `${Math.max(0, value)}px`).join(' ');
          openingAnimation = dialog.animate([{ clipPath: `inset(${insets} round 14px)` }, { clipPath: 'inset(0px round 0px)' }], { duration: 380, easing: 'cubic-bezier(.2,.75,.2,1)' });
        }
      });
    }
    close.addEventListener('click', closeAlbum);
    dialog.addEventListener('cancel', event => { event.preventDefault(); closeAlbum(); });
    dialog.addEventListener('close', () => { if (!dialog.open) finishClose(); });
    scroller.addEventListener('scroll', () => {
      if (current && dialog.open && !viewingPhoto) positions.set(current.panel, scroller.scrollTop);
    }, { passive: true });
    scroller.addEventListener('click', event => {
      const photo = event.target.closest('[data-life-photo]');
      if (!photo || !current || !scroller.contains(photo) || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      positions.set(current.panel, scroller.scrollTop);
      returnPhoto = photo;
      resetViewer();
      viewingPhoto = true;
      imageError.hidden = true;
      const thumbnail = photo.querySelector('img');
      if (photo.dataset.mediaType === 'video') {
        video.poster = thumbnail.src;
        video.src = photo.href;
        video.setAttribute('aria-label', thumbnail.alt);
        video.hidden = false;
        original.textContent = `${original.dataset.videoLabel} ↗`;
      } else {
        image.hidden = false;
        image.alt = thumbnail.alt;
        image.src = photo.href;
        original.textContent = `${original.dataset.imageLabel} ↗`;
      }
      dialog.querySelector('[data-life-caption]').textContent = photo.dataset.caption;
      original.href = photo.href;
      scroller.hidden = true;
      viewer.hidden = false;
      back.focus({ preventScroll: true });
    });
    image.addEventListener('error', () => {
      if (!viewingPhoto || image.hidden) return;
      image.hidden = true;
      imageError.hidden = false;
    });
    video.addEventListener('error', () => {
      if (!viewingPhoto || video.hidden) return;
      video.pause();
      video.hidden = true;
      imageError.hidden = false;
    });
    back.addEventListener('click', () => {
      if (!current) return;
      resetViewer();
      scroller.scrollTop = positions.get(current.panel) || 0;
      returnPhoto?.focus({ preventScroll: true });
    });
    motion.addEventListener('change', event => { if (event.matches) openingAnimation?.cancel(); });
  }
}
