// Browser-only progressive enhancements. Content rendering has no JS dependency.
const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
const header = document.querySelector('.site-header');
const menu = document.querySelector('.menu-toggle');
const mobile = window.matchMedia('(max-width: 809.98px)');

function closeMenu({ restoreFocus = false } = {}) {
  header.classList.remove('is-open');
  menu.setAttribute('aria-expanded', 'false');
  menu.setAttribute('aria-label', menu.dataset.openLabel);
  if (restoreFocus) menu.focus();
}
menu.addEventListener('click', () => {
  const open = menu.getAttribute('aria-expanded') !== 'true';
  header.classList.toggle('is-open', open);
  menu.setAttribute('aria-expanded', String(open));
  menu.setAttribute('aria-label', open ? menu.dataset.closeLabel : menu.dataset.openLabel);
});
header.querySelectorAll('a').forEach(a => a.addEventListener('click', () => closeMenu()));
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && menu.getAttribute('aria-expanded') === 'true') closeMenu({ restoreFocus: true });
});
document.addEventListener('click', event => { if (!header.contains(event.target)) closeMenu(); });
mobile.addEventListener('change', () => closeMenu());

const copyTimers = new WeakMap();
document.querySelectorAll('[data-copy-email]').forEach(button => {
  button.addEventListener('click', async () => {
    const email = button.dataset.copyEmail;
    try {
      if (!navigator.clipboard?.writeText) throw new Error('Clipboard unavailable');
      await navigator.clipboard.writeText(email);
      button.classList.add('is-copied');
      button.querySelector('.copy-label').textContent = button.dataset.copiedLabel;
      document.querySelector('#copy-status').textContent = button.dataset.copyStatus.replace('{email}', email);
      clearTimeout(copyTimers.get(button));
      copyTimers.set(button, setTimeout(() => {
        button.classList.remove('is-copied');
        button.querySelector('.copy-label').textContent = button.dataset.copyLabel;
        document.querySelector('#copy-status').textContent = '';
      }, 1800));
    } catch {
      // Same fallback as the reference: open the user's email application.
      window.location.href = `mailto:${email}`;
    }
  });
});

document.querySelector('.back-to-top').addEventListener('click', () => {
  window.scrollTo({ top: 0, behavior: reduceMotion.matches ? 'instant' : 'smooth' });
});

// Keep the optional reference badge from covering the footer's back-to-top button.
const badge = document.querySelector('.framer-badge');
if (badge && 'IntersectionObserver' in window) {
  new IntersectionObserver(([entry]) => {
    badge.classList.toggle('is-near-footer', entry.isIntersecting);
  }).observe(document.querySelector('.footer-inner'));
}

if (!reduceMotion.matches && 'IntersectionObserver' in window) {
  document.documentElement.classList.add('motion-enabled');
  const reveals = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        reveals.unobserve(entry.target);
      }
    });
  }, { threshold: .12 });
  document.querySelectorAll('[data-reveal]').forEach(el => reveals.observe(el));

  const counters = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      counters.unobserve(entry.target);
      const el = entry.target;
      const original = el.dataset.count;
      const match = original.match(/^([^\d]*)([\d,]*\.?\d+)(.*)$/);
      if (!match) return;
      const [, prefix, number, suffix] = match;
      const target = Number(number.replaceAll(',', ''));
      const decimals = (number.split('.')[1] || '').length;
      const start = performance.now();
      const frame = now => {
        const progress = Math.min(1, (now - start) / 1600);
        el.textContent = progress === 1 ? original : prefix + (target * (1 - (1 - progress) ** 3)).toFixed(decimals) + suffix;
        if (progress < 1 && !reduceMotion.matches) requestAnimationFrame(frame);
        else el.textContent = original;
      };
      requestAnimationFrame(frame);
    });
  }, { threshold: .4 });
  document.querySelectorAll('[data-count]').forEach(el => counters.observe(el));

  const glow = document.querySelector('.pointer-glow');
  let frame = null;
  window.addEventListener('pointermove', event => {
    if (event.pointerType !== 'mouse' || reduceMotion.matches) return;
    cancelAnimationFrame(frame);
    frame = requestAnimationFrame(() => { glow.style.transform = `translate(${event.clientX - 260}px, ${event.clientY - 260}px)`; });
  }, { passive: true });
}

// The terminal is a presentation; it never executes the displayed commands.
async function animateTerminal() {
  if (reduceMotion.matches) return;
  const terminal = document.querySelector('[data-terminal]');
  if (!terminal) return;
  const commands = [...terminal.querySelectorAll('[data-command]')];
  const pause = ms => new Promise(resolve => setTimeout(resolve, ms));
  terminal.classList.add('is-typing');
  commands.forEach(el => { el.textContent = ''; });
  await pause(450);
  for (const command of commands) {
    const cursor = document.createElement('span');
    cursor.className = 'cursor';
    command.after(cursor);
    for (const character of command.dataset.command) {
      if (reduceMotion.matches) break;
      command.textContent += character;
      await pause(Number(terminal.dataset.speed) || 28);
    }
    command.textContent = command.dataset.command;
    cursor.remove();
    command.closest('.terminal-line').classList.add('is-complete');
    if (!reduceMotion.matches) await pause(260);
  }
  terminal.classList.remove('is-typing');
}
animateTerminal();

// A live preference change should immediately reveal all page content.
reduceMotion.addEventListener('change', event => {
  if (event.matches) document.documentElement.classList.remove('motion-enabled');
});
