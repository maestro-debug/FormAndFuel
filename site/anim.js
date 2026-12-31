'use strict';
(() => {
  const NS = 'http://www.w3.org/2000/svg';
  const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const el = (tag, attrs) => { const e = document.createElementNS(NS, tag); for (const k in attrs) e.setAttribute(k, attrs[k]); return e; };
  function build(box) {
    const frames = ANIMS[box.dataset.anim];
    if (!frames || box.firstChild) return;
    const svg = el('svg', {viewBox: '0 0 360 250', role: 'img', 'aria-label': `Simplified animation: ${box.dataset.name}`});
    const button = document.createElement('button');
    button.type = 'button';
    let pos = 0, playing = false, prev = 0;
    function draw() {
      const x = (pos < 1 ? pos : 2 - pos) * (frames.length - 1), i = Math.min(Math.floor(x), frames.length - 2), t = x - i;
      const a = frames[i], b = frames[i + 1], mix = (p, q) => p + (q - p) * t;
      const nodes = [];
      if (a.d) nodes.push(el('path', {class: 'floor', d: a.d}));
      a.l.forEach(([c, pts], n) => nodes.push(el('path', {class: c === 'far' ? 'limb far' : c === 'floor' ? 'floor' : c,
        d: 'M' + pts.map((p, j) => `${mix(p[0], b.l[n][1][j][0])},${mix(p[1], b.l[n][1][j][1])}`).join(' L')})));
      nodes.push(el('circle', {class: 'head', r: 12, cx: mix(a.h[0], b.h[0]), cy: mix(a.h[1], b.h[1])}));
      a.w.forEach((w, n) => nodes.push(el('circle', {class: 'joint', cx: mix(w[0], b.w[n][0]), cy: mix(w[1], b.w[n][1]), r: w[2]})));
      svg.replaceChildren(...nodes);
    }
    function tick(now) {
      if (!playing) return;
      if (prev) pos = (pos + Math.min(now - prev, 50) / 1600) % 2;
      prev = now; draw(); requestAnimationFrame(tick);
    }
    function set(on) {
      playing = on; prev = 0; button.textContent = on ? 'Pause animation' : 'Play animation';
      if (on) requestAnimationFrame(tick);
    }
    button.onclick = () => set(!playing);
    box.append(svg, button); draw(); set(false);
    if (!still && box.hasAttribute('data-autoplay')) set(true);
  }
  document.querySelectorAll('[data-anim]').forEach(box => {
    const entry = box.closest('details');
    if (!entry) return build(box);
    entry.addEventListener('toggle', () => entry.open && build(box));
    if (entry.open) build(box);
  });
})();
