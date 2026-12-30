// Back-of-the-book index. The entries are in partials/tools.html; this adds the project filter.
const filters = ['Lucchi', 'Omraa', 'Novera', 'Creatives', 'Maharaja POS', 'DentScan'];

export function initIndex() {
  const list = document.querySelector('[data-index]');
  if (!list) return;
  const group = document.querySelector('[data-index-filter]');
  group.innerHTML = filters.map((f) => `<button type="button" aria-pressed="false">${f}</button>`).join('');
  const buttons = [...group.children];
  let pinned = null;

  const show = (name) => {
    list.classList.toggle('is-filtered', Boolean(name));
    [...list.children].forEach((row) => row.classList.toggle('is-on', Boolean(name) && row.dataset.where.split('|').includes(name)));
    list.querySelectorAll('[data-w]').forEach((s) => s.classList.toggle('is-on', s.dataset.w === name));
  };
  buttons.forEach((b) => {
    b.addEventListener('pointerenter', (e) => e.pointerType === 'mouse' && show(b.textContent));
    b.addEventListener('pointerleave', (e) => e.pointerType === 'mouse' && show(pinned));
    b.addEventListener('click', () => {
      pinned = pinned === b.textContent ? null : b.textContent;
      buttons.forEach((x) => x.setAttribute('aria-pressed', String(x.textContent === pinned)));
      show(pinned);
    });
  });
}
