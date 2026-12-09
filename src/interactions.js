// Browser-only progressive enhancements. Content rendering has no JS dependency.
import './pointer-companion.js';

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
document.querySelectorAll('[data-copy-follow]').forEach(button => {
  const field = document.querySelector('#follow-instructions');
  const status = document.querySelector('#follow-status');
  const label = button.querySelector('.follow-title');
  const guide = document.querySelector('[data-follow-guide]');
  if (!field || !status || !label || !guide) return;
  button.hidden = false;
  guide.hidden = true;
  button.addEventListener('click', async () => {
    clearTimeout(copyTimers.get(button));
    button.classList.remove('is-copied');
    label.textContent = button.dataset.copyLabel;
    status.textContent = '';
    try {
      if (!navigator.clipboard?.writeText) throw new Error('Clipboard unavailable');
      await navigator.clipboard.writeText(field.value);
      document.dispatchEvent(new Event('profile:follow-copied'));
      button.classList.add('is-copied');
      label.textContent = button.dataset.copiedLabel;
      status.textContent = button.dataset.success;
      copyTimers.set(button, setTimeout(() => {
        button.classList.remove('is-copied');
        label.textContent = button.dataset.copyLabel;
        status.textContent = '';
      }, 2500));
    } catch {
      window.prompt(button.dataset.fallback, field.value);
      status.textContent = button.dataset.fallback;
    }
  });
});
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

}

// A small, centered pointer light without position easing or a lingering trail.
const glow = document.querySelector('.pointer-glow');
const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)');
if (glow) {
  let frame = null;
  const hideGlow = () => {
    cancelAnimationFrame(frame);
    frame = null;
    glow.classList.remove('is-active');
  };
  window.addEventListener('pointermove', event => {
    if (event.pointerType !== 'mouse' || reduceMotion.matches || !finePointer.matches) {
      hideGlow();
      return;
    }
    cancelAnimationFrame(frame);
    frame = requestAnimationFrame(() => {
      glow.style.transform = `translate3d(${event.clientX}px,${event.clientY}px,0) translate(-50%,-50%)`;
      glow.classList.add('is-active');
      frame = null;
    });
  }, { passive: true });
  document.documentElement.addEventListener('pointerleave', hideGlow);
  window.addEventListener('blur', hideGlow);
  reduceMotion.addEventListener('change', hideGlow);
  finePointer.addEventListener('change', hideGlow);
}

// Commands are decorative. Contacts remain static HTML and become fully visible
// immediately on interaction, reduced motion, or any interrupted animation.
async function animateContactTerminal() {
  const terminal = document.querySelector('[data-contact-terminal]');
  if (!terminal || reduceMotion.matches) return;
  const entries = [...terminal.querySelectorAll('[data-terminal-group]')].map(group => ({
    group, command: group.querySelector('[data-terminal-command]'),
  })).filter(entry => entry.command);
  if (!entries.length) return;

  let stopped = false;
  const pause = ms => new Promise(resolve => setTimeout(resolve, ms));
  const onMotionChange = event => { if (event.matches) finish(); };
  function finish() {
    if (stopped) return;
    stopped = true;
    entries.forEach(({ group, command }) => {
      command.textContent = command.dataset.terminalCommand;
      command.classList.remove('is-typing');
      group.classList.remove('is-started', 'is-complete');
    });
    terminal.classList.remove('is-typing');
    terminal.removeEventListener('pointerdown', finish);
    terminal.removeEventListener('focusin', finish);
    reduceMotion.removeEventListener('change', onMotionChange);
  }
  terminal.addEventListener('pointerdown', finish, { once: true });
  terminal.addEventListener('focusin', finish, { once: true });
  reduceMotion.addEventListener('change', onMotionChange);

  try {
    terminal.classList.add('is-typing');
    entries.forEach(({ command }) => { command.textContent = ''; });
    await pause(100);
    for (const { group, command } of entries) {
      if (stopped) return;
      group.classList.add('is-started');
      command.classList.add('is-typing');
      for (const character of command.dataset.terminalCommand) {
        if (stopped) return;
        command.textContent += character;
        await pause(24);
      }
      if (stopped) return;
      command.classList.remove('is-typing');
      group.classList.add('is-complete');
      await pause(100);
    }
  } finally {
    finish();
  }
}
animateContactTerminal();

// A live preference change should immediately reveal all page content.
reduceMotion.addEventListener('change', event => {
  if (event.matches) document.documentElement.classList.remove('motion-enabled');
});
