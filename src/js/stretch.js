// Lettering that lives in a real grid: columns and rows get their size in fr,
// and the ones nearest to the pointer take more of the space.
const still = matchMedia('(prefers-reduced-motion: reduce)');
const lerp = (a, b, t) => a + (b - a) * t;
const nums = (s) => s.trim().split(/\s+/).map(Number);

export function initStretch(root) {
  const rows = [...root.querySelectorAll('.row')].map((el) => {
    const rest = nums(el.dataset.rest);
    return { el, cells: [...el.children], rest, now: [...rest] };
  });
  const restRows = nums(root.dataset.restRows);
  const nowRows = [...restRows];
  const readout = root.hasAttribute('data-inspect') ? document.querySelector('[data-readout]') : null;
  const inspect = root.querySelector('.inspect');
  let pointer = null; // { x: 0..1, row }
  let visible = false;
  let frame = 0;
  let lastText = 0;

  const targetsFor = (row, r, t) => {
    const n = row.rest.length;
    let x;
    let power;
    if (pointer) {
      // The other rows answer in the opposite direction.
      const same = pointer.row === r;
      x = same ? pointer.x : 1 - pointer.x;
      power = same ? 1 : 0.4;
    } else if (still.matches) {
      return row.rest;
    } else {
      x = 0.5 + 0.55 * Math.sin(t / 2600 + r * 2.4);
      power = 0.32;
    }
    return row.rest.map((base, i) => {
      if (row.cells[i].classList.contains('cell--gap')) return base;
      const d = x * n - (i + 0.5);
      const pull = Math.exp(-(d * d) / 1.1);
      return base * (1 - 0.35 * power) + 2.3 * power * pull;
    });
  };

  const draw = (t) => {
    const ease = still.matches ? 1 : 0.11;
    rows.forEach((row, r) => {
      const target = targetsFor(row, r, t);
      row.now = row.now.map((v, i) => lerp(v, target[i], ease));
      row.el.style.gridTemplateColumns = row.now.map((v) => `minmax(0, ${v.toFixed(3)}fr)`).join(' ');
    });
    if (nowRows.length > 1) {
      restRows.forEach((base, r) => {
        const target = pointer ? (pointer.row === r ? base * 1.35 : base * 0.8) : base;
        nowRows[r] = lerp(nowRows[r], target, ease);
      });
      root.style.gridTemplateRows = nowRows.map((v) => `minmax(0, ${v.toFixed(3)}fr)`).join(' ');
    }
    if (inspect) drawInspector(t);
  };

  function drawInspector(t) {
    const w = root.clientWidth;
    const h = root.clientHeight;
    const r = pointer ? pointer.row : 0;
    const row = rows[r];
    const sum = row.now.reduce((a, b) => a + b, 0);
    const widest = row.now.indexOf(Math.max(...row.now));
    const left = (row.now.slice(0, widest).reduce((a, b) => a + b, 0) / sum) * w;
    const width = (row.now[widest] / sum) * w;
    const sumR = nowRows[0] + nowRows[1];
    const top = r ? (nowRows[0] / sumR) * h : 0;
    const height = (nowRows[r] / sumR) * h;
    inspect.style.transform = `translate(${left}px, ${top}px)`;
    inspect.style.width = `${width}px`;
    inspect.style.height = `${height}px`;
    row.cells.forEach((c, i) => c.classList.toggle('is-wide', i === widest && Boolean(pointer)));
    rows[1 - r].cells.forEach((c) => c.classList.remove('is-wide'));
    if (t - lastText > 80 || still.matches) {
      lastText = t;
      inspect.lastElementChild.textContent = `${Math.round(width)} × ${Math.round(height)}`;
      if (readout) readout.innerHTML = row.now.map((v) => `<i>${v.toFixed(2)}fr</i>`).join(' ');
    }
  }

  const loop = (t) => {
    draw(t);
    frame = visible ? requestAnimationFrame(loop) : 0;
  };
  const wake = () => {
    if (still.matches) draw(performance.now());
    else if (visible && !frame) frame = requestAnimationFrame(loop);
  };

  const aim = (e) => {
    const box = root.getBoundingClientRect();
    const y = (e.clientY - box.top) / box.height;
    const split = nowRows.length > 1 ? nowRows[0] / (nowRows[0] + nowRows[1]) : 1;
    pointer = { x: Math.min(1, Math.max(0, (e.clientX - box.left) / box.width)), row: y > split ? 1 : 0 };
    wake();
  };
  const release = () => { pointer = null; wake(); };

  root.addEventListener('pointermove', aim);
  root.addEventListener('pointerdown', aim);
  root.addEventListener('pointerleave', release);
  root.addEventListener('pointercancel', release);
  rows.forEach((row, r) =>
    row.cells.forEach((cell, i) => {
      cell.addEventListener('focus', () => {
        if (!cell.matches(':focus-visible')) return;
        pointer = { x: (i + 0.5) / row.cells.length, row: r };
        wake();
      });
      cell.addEventListener('blur', release);
    }),
  );

  new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    wake();
  }).observe(root);
  addEventListener('resize', wake);
  draw(0);
}
