import { initStretch } from './stretch.js';
import { initIndex } from './skills.js';

const still = matchMedia('(prefers-reduced-motion: reduce)');

document.querySelectorAll('[data-stretch]').forEach(initStretch);
initIndex();

// ---- Tabs: the one for the section on screen stands taller ----
const tabs = [...document.querySelectorAll('[data-tab]')];
const setTab = (name) =>
  tabs.forEach((t) => (t.dataset.tab === name ? t.setAttribute('aria-current', 'true') : t.removeAttribute('aria-current')));
if (document.body.dataset.page) setTab(document.body.dataset.page);
else {
  const io = new IntersectionObserver(
    (entries) => entries.forEach((e) => e.isIntersecting && setTab(e.target.dataset.section)),
    { rootMargin: '-50% 0px -50% 0px' },
  );
  document.querySelectorAll('[data-section]').forEach((s) => io.observe(s));
}

// ---- Reveals ----
const seen = new IntersectionObserver(
  (entries) => entries.forEach((e) => {
    if (!e.isIntersecting) return;
    e.target.classList.add('is-in');
    seen.unobserve(e.target);
  }),
  { rootMargin: '0px 0px -12% 0px' },
);
document.querySelectorAll('.shot, .changes li, .alt, [data-reveal]').forEach((el) => seen.observe(el));

// ---- Phones drift a little against the scroll ----
const drifters = [...document.querySelectorAll('[data-drift]')];
if (drifters.length && !still.matches) {
  let queued = false;
  const move = () => {
    queued = false;
    drifters.forEach((el) => {
      const box = el.parentElement.getBoundingClientRect();
      if (box.bottom < 0 || box.top > innerHeight) return;
      const p = (innerHeight / 2 - (box.top + box.height / 2)) / (innerHeight / 2 + box.height / 2);
      el.style.translate = `0 ${(p * Number(el.dataset.drift)).toFixed(1)}px`;
    });
  };
  addEventListener('scroll', () => { if (!queued) { queued = true; requestAnimationFrame(move); } }, { passive: true });
  move();
}

// ---- Omraa: turn the whole project around ----
document.querySelectorAll('[data-flip]').forEach((el) => {
  const button = el.querySelector('[data-flip-button]');
  const swap = () => {
    const rtl = el.dir === 'ltr';
    el.dir = rtl ? 'rtl' : 'ltr';
    button.setAttribute('aria-checked', String(rtl));
    el.querySelectorAll('[data-en]').forEach((n) => { n.hidden = rtl; });
    el.querySelectorAll('[data-ar]').forEach((n) => { n.hidden = !rtl; });
  };
  button.addEventListener('click', () => {
    if (!document.startViewTransition || still.matches) return swap();
    document.documentElement.classList.add('is-flipping');
    document.startViewTransition(swap).finished.finally(() => document.documentElement.classList.remove('is-flipping'));
  });
});

// ---- A label that follows the mouse over project pictures ----
const follow = document.querySelector('.follow');
if (follow && matchMedia('(hover: hover) and (pointer: fine)').matches) {
  document.querySelectorAll('[data-follow]').forEach((el) => {
    el.addEventListener('pointermove', (e) => {
      follow.firstElementChild.textContent = el.dataset.follow;
      follow.style.transform = `translate(${e.clientX}px, ${e.clientY}px)`;
      follow.classList.add('is-on');
    });
    el.addEventListener('pointerleave', () => follow.classList.remove('is-on'));
  });
  addEventListener('scroll', () => follow.classList.remove('is-on'), { passive: true });
}

// ---- Stickers can be moved ----
document.querySelectorAll('[data-drag]').forEach((el) => {
  let x = 0;
  let y = 0;
  let start = null;
  el.addEventListener('pointerdown', (e) => {
    if (e.pointerType !== 'mouse') return;
    start = { x: e.clientX - x, y: e.clientY - y };
    el.setPointerCapture(e.pointerId);
    el.classList.add('is-held');
    e.preventDefault();
  });
  el.addEventListener('pointermove', (e) => {
    if (!start) return;
    x = e.clientX - start.x;
    y = e.clientY - start.y;
    el.style.setProperty('--dx', `${x}px`);
    el.style.setProperty('--dy', `${y}px`);
  });
  const drop = () => { start = null; el.classList.remove('is-held'); };
  el.addEventListener('pointerup', drop);
  el.addEventListener('pointercancel', drop);
});

// ---- Copy the email address ----
document.querySelectorAll('[data-copy]').forEach((b) => {
  const label = b.querySelector('[data-copy-label]');
  const text = label.textContent;
  label.setAttribute('aria-live', 'polite');
  b.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(b.dataset.copy);
      label.textContent = 'Copied';
    } catch {
      label.textContent = 'Select it above';
    }
    setTimeout(() => { label.textContent = text; }, 1800);
  });
});
