// Attach the cat just beyond the native arrow's tail, without trailing or easing.
const companion = document.querySelector('.pointer-companion');
if (companion) {
  const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
  const pointer = window.matchMedia('(hover: hover) and (pointer: fine)');
  // Approximate tail position relative to a standard arrow's pointer hotspot.
  const cursorTail = { x: 12, y: 20 };
  let x = 0, y = 0;
  let frame = null, facesRight = false;
  let lastPointerX = null;

  function hide() {
    if (frame !== null) cancelAnimationFrame(frame);
    frame = null;
    lastPointerX = null;
    companion.classList.remove('is-visible', 'is-curious');
  }

  function paint() {
    companion.style.transform = `translate3d(${x.toFixed(2)}px,${y.toFixed(2)}px,0)`;
    companion.classList.add('is-visible');
    frame = null;
  }

  window.addEventListener('pointermove', event => {
    if (event.pointerType !== 'mouse' || motion.matches || !pointer.matches || document.hidden) {
      hide();
      return;
    }
    if (lastPointerX !== null && Math.abs(event.clientX - lastPointerX) > 1) {
      facesRight = event.clientX > lastPointerX;
      companion.classList.toggle('faces-right', facesRight);
    }
    lastPointerX = event.clientX;
    // Attach the leading ear to the very end of the arrow's stem. The cat's
    // entire body extends below it; anchoring the paws would put it above.
    x = event.clientX + cursorTail.x - (facesRight ? 10 : 4);
    y = event.clientY + cursorTail.y - 3;
    companion.classList.toggle('is-curious', Boolean(event.target.closest?.('a, button, summary, input, textarea, select, [role="button"]')));
    if (frame === null) frame = requestAnimationFrame(paint);
  }, { passive: true });

  document.documentElement.addEventListener('pointerleave', hide);
  document.addEventListener('visibilitychange', hide);
  document.addEventListener('keydown', event => { if (event.key === 'Tab' || event.key === 'Escape') hide(); });
  window.addEventListener('pointerdown', event => { if (event.pointerType !== 'mouse') hide(); }, { passive: true });
  window.addEventListener('blur', hide);
  window.addEventListener('resize', hide);
  motion.addEventListener('change', hide);
  pointer.addEventListener('change', hide);
}
