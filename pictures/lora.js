// Pictures for "LoRA: two thin matrices beside a frozen one". The sizes and the worked numbers are from chapter 4, section 3.
(function () {
  const { C, S, G, T, put, fly, fade, hide, pop, chip, tween, wait, picture } = PLAY.film, { LEFT, RIGHT, BOLD, RED, PALE, clear, show, box, wide, card, buttons, stay, arrow, range, pulse, line, sheet } = PLAY.film.post;
  const GREY = '#8d97ab', PA = '#f6d3bd', PB = '#a9d3c3';
  const text = (par, x, y, t, s, c, at) => show(T(par, x, y, t, s, c || C.ink, at || BOLD));
  // The frozen matrix with its adapter, not to scale: a tall matrix and a wide one.
  const frozen = (par, x, y, s, t) => { const g = sheet(par, x, y, s, GREY, Math.round(s / 22)); T(g, s / 2, s / 2 + 12, t || 'frozen', Math.min(44, s / 5), '#fff', BOLD); return g; };
  const dot = async (par, pts, c, ms) => { const d = G(par, ...pts[0]); S('circle', { r: 14, fill: c, stroke: C.dark, 'stroke-width': 2 }, d); for (const q of pts.slice(1)) await fly(d, q[0], q[1], ms || 500); d.remove(); };

  picture('lora-scale', (p, svg) => {
    const g = G(svg), s = 384;
    return {
      async frozen() { show(frozen(g, 90, 75, s, 'frozen')); T(g, 90 + s / 2, 60, '768', 32, C.mute, BOLD); T(g, 80, 275, '768', 32, C.mute, RIGHT); text(g, 90 + s / 2, 505, 'rank 8', 36, C.ink); },
      async first() { show(box(g, 500, 75, 4, s, C.orange, { rx: 0 })); text(g, 520, 330, '8 patterns,', 36, C.orange, LEFT); text(g, 520, 375, 'one in each column', 32, C.orange, LEFT); await wait(3700); show(box(g, 525, 75, s, 4, C.green, { rx: 0 })); text(g, 560, 130, '8 vectors,', 36, C.green, LEFT); text(g, 560, 175, 'one in each row', 32, C.green, LEFT); },
      async count() { text(g, 560, 225, '6,144 numbers', 36, C.green, LEFT); text(g, 520, 425, '6,144 numbers', 36, C.orange, LEFT); await wait(2200); text(g, 710, 500, 'an adapter: 2.1%', 46, C.ink); },
    };
  });

  // The layer: x on the left, the frozen matrix above, the adapter below, and the sum on the right.
  const layer = par => { const g = G(par), v = (x, y, n, c, t) => { const h = G(g, x, y - n * 9); range(n).forEach(i => box(h, 0, i * 18, 30, 16, c, { rx: 3 })); T(h, 15, n * 18 + 34, t, 28, C.mute, BOLD); return h; }; g.x = v(60, 260, 14, C.blue, 'input'); g.W = frozen(g, 330, 40, 190); g.A = box(g, 300, 310, 42, 190, C.orange, { rx: 4 }); g.B = box(g, 470, 384, 190, 42, C.green, { rx: 4 }); g.v = v; return g; };
  picture('lora-way', (p, svg) => {
    const g = layer(svg);
    return {
      async main() { arrow(g, 110, 200, 315, 135, C.dark); await dot(g, [[75, 260], [315, 135], [425, 135], [620, 135]], C.blue, 450); arrow(g, 530, 135, 690, 135, C.dark); show(g.v(720, 135, 9, '#bcd0ea', '')); },
      async side() { arrow(g, 110, 320, 285, 400, C.dark); await dot(g, [[75, 260], [285, 400]], C.orange, 700); pulse(G(g), 100).catch(() => {}); arrow(g, 350, 405, 385, 405, C.dark); show(g.v(395, 405, 8, PA, '')); await wait(900); text(g, 445, 515, '8 matches', 30, C.orange); },
      async add() { arrow(g, 435, 405, 462, 405, C.dark); await wait(500); arrow(g, 668, 405, 700, 405, C.dark); show(g.v(720, 405, 9, PB, '')); await wait(2100); text(g, 735, 285, '+', 60, C.ink); await wait(300); arrow(g, 770, 270, 830, 270, C.dark); show(g.v(850, 270, 9, C.blue, 'output')); },
    };
  });

  picture('lora-start', (p, svg) => {
    const g = G(svg), F = { zero: () => '#e9dfc6', rand: i => ['#d9682b', '#f6d3bd', '#e6b48f', '#b5501c'][(i * 7 + (i >> 2) * 3) % 4] };
    const thin = (x, y, n, m, f) => { const h = G(g, x, y); h.c = range(n * m).map(i => box(h, (i % m) * 26, Math.floor(i / m) * 26, 23, 23, f(i), { rx: 3 })); return h; }; let A, B;
    return {
      async ask() { show(frozen(g, 70, 80, 300)); A = thin(440, 80, 11, 3, () => PALE); B = thin(570, 80, 3, 12, () => PALE); show(A); show(B); T(g, 478, 420, '?', 70, C.orange, BOLD); T(g, 725, 230, '?', 70, C.orange, BOLD); },
      async zero() { [...g.children].filter(e => e.textContent === '?').forEach(e => e.remove()); A.c.forEach((b, i) => b.setAttribute('fill', F.rand(i))); text(g, 478, 410, 'random', 36, C.orange); await wait(1100); B.c.forEach(b => T(B, +b.getAttribute('x') + 11, +b.getAttribute('y') + 19, '0', 20, C.mute, BOLD)); text(g, 725, 210, 'all zeros', 36, C.green); await wait(1800); text(g, 725, 300, 'the change: zero', 42, C.ink); await wait(1700); text(g, 480, 490, 'exactly the pretrained model', 42, C.green); },
      async away() { await clear(svg); S('circle', { cx: 200, cy: 270, r: 120, fill: '#d6e8df' }, svg); T(svg, 200, 440, 'a model that already works', 32, C.green, LEFT).setAttribute('x', 60); const P = [[200, 270], [270, 235], [350, 255], [430, 215], [520, 240], [610, 200], [700, 215]]; S('circle', { cx: 200, cy: 270, r: 16, fill: C.green }, svg); for (const i of range(6)) { line(svg, `M${P[i].join(' ')} L${P[i + 1].join(' ')}`, C.orange, 8); S('circle', { cx: P[i + 1][0], cy: P[i + 1][1], r: 11, fill: C.orange }, svg); await wait(330); } text(svg, 700, 160, 'step by step', 36, C.orange); },
    };
  });

  // One number times another, and how far the product moves when the second is nudged.
  const row = (par, y, a, m) => { const g = G(par), n = (x, t, c) => { box(g, x, y, 130, 90, c, { stroke: '#cbbf9f', 'stroke-width': 2 }); return T(g, x + 65, y + 63, t, 48, C.ink, BOLD); }; n(70, a, PA); T(g, 235, y + 62, '×', 46, C.ink, BOLD); g.b = n(270, '0', PB); T(g, 435, y + 62, '=', 46, C.ink, BOLD); g.r = n(470, '0', C.paper); g.m = m; return g; };
  picture('lora-both-zero', (p, svg) => {
    const g = G(svg), nudge = async (h, y) => { h.b.textContent = '0.1'; arrow(h, 335, y - 45, 335, y - 8, C.orange); await wait(700); h.r.textContent = h.m; text(h, 630, y + 60, h.m === '0' ? 'no move' : 'moved by 0.3', 42, h.m === '0' ? RED : C.green, LEFT); };
    return {
      async product() { g.a = row(g, 100, '3', '0.3'); show(g.a); T(g, 135, 60, 'the first', 28, C.mute, BOLD); T(g, 335, 45, 'nudge it', 28, C.orange, BOLD); T(g, 535, 60, 'the product', 28, C.mute, BOLD); },
      async three() { await nudge(g.a, 100); await wait(3200); const b = row(g, 340, '0', '0'); await show(b); await nudge(b, 340); },
      async wait() { await clear(svg); for (const [i, c] of [PA, PB].entries()) { box(svg, 200 + i * 360, 130, 200, 170, c, { stroke: '#cbbf9f', 'stroke-width': 3 }); T(svg, 300 + i * 360, 250, '0', 100, C.ink, BOLD); } arrow(svg, 410, 180, 548, 180, C.mute); arrow(svg, 548, 250, 410, 250, C.mute); await wait(1500); text(svg, 480, 390, 'each is waiting for the other', 42, C.ink); await wait(1500); text(svg, 480, 460, 'nothing ever moves', 44, RED); },
      async noise() { await clear(svg); const h = G(svg); T(h, 60, 60, 'both random: noise in every adapted layer', 34, RED, LEFT); for (const i of range(6)) { const y = 100 + i * 66; box(h, 60, y, 300, 50, GREY); T(h, 210, y + 35, 'layer', 28, '#fff', BOLD); const L = line(h, 'M400 ' + (y + 25) + range(24).map(k => ` L${420 + k * 20} ${y + 25 + Math.sin(k * 2.7 + i * 5) * (10 + i * 2)}`).join(''), RED, 5); show(L); await wait(350); } },
    };
  });

  picture('lora-alpha', (p, svg) => {
    const g = G(svg), R = [8, 16, 64]; let B;
    return {
      async sum() { T(g, 60, 55, 'the push of the adapter', 32, C.mute, LEFT); B = []; for (const [i, r] of R.entries()) { const y = 90 + i * 120; T(g, 60, y + 52, 'rank ' + r, 36, C.ink, LEFT); const h = G(g, 230, y); h.p = range(r).map(k => box(h, k * 8.6, 0, 7, 74, C.orange, { rx: 2 })); show(h); h.t = T(g, 250 + r * 8.6, y + 52, (r / 10).toFixed(1), 42, C.orange, LEFT); show(h.t); B.push(h); h.y = y; await wait(i ? 900 : 2600); } },
      async hard() { text(g, 480, 490, 'as if the learning rate were 8 times higher', 38, RED); },
      async divide() { g.lastChild.remove(); for (const h of B) { h.t.remove(); const n = h.p.length; tween(900, k => h.p.forEach((b, i) => { const w = 7 + (68.8 / n - 1 - 7) * k; b.setAttribute('width', Math.max(w, .6)); b.setAttribute('x', i * (8.6 + (68.8 / n - 8.6) * k)); })).then(() => { h.p.forEach(b => b.setAttribute('rx', 0)); text(g, 325, h.y + 52, '0.1', 42, C.green, LEFT); }); } await wait(1700); text(g, 420, 262, 'more patterns, the same push', 32, C.green, LEFT); await wait(2700); text(g, 480, 490, 'one fixed number sets the strength', 38, C.ink); },
    };
  });

  picture('lora-role', (p, svg) => {
    const g = G(svg); let M, last; const N = [['query', 60, 125], ['key', 235, 125], ['value', 60, 285], ['output', 235, 285], ['widen', 560, 125], ['narrow', 560, 285]];
    const lit = async (L, t) => { if (last) { last.forEach(k => { M[k].a.forEach(b => b.remove()); }); g.say.remove(); } last = L; for (const k of L) { const m = M[k]; m.a = [box(m, m.w + 6, 0, 10, 110, C.orange, { rx: 3 }), box(m, 0, -16, m.w, 10, C.orange, { rx: 3 })]; m.a.forEach(b => show(b)); pulse(m, 350).catch(() => {}); } g.say = T(g, 480, 490, t, 36, C.orange, BOLD); await show(g.say); };
    return {
      async parts() { for (const [x, w, t, s] of [[40, 400, 'attention', 'organises'], [520, 400, 'feed-forward', 'processes']]) { const h = G(g); box(h, x, 40, w, 385, PALE, { opacity: .55 }); T(h, x + w / 2, 85, t + ': ' + s, 32, C.ink, BOLD); h.setAttribute('opacity', 1); await wait(1700); } M = N.map(([t, x, y], i) => { const w = i > 3 ? 320 : 145, h = G(g, x, y); h.w = w; box(h, 0, 0, w, 110, GREY); T(h, w / 2, 66, t, 30, '#fff', BOLD); show(h); return h; }); },
      async query() { await lit([0, 1], 'what a token searches for, and is found by'); },
      async value() { await lit([2, 3], 'what gets moved'); },
      async ffn() { await lit([4, 5], 'which patterns trigger, and what they write'); },
    };
  });

  picture('lora-teach', (p, svg) => {
    const g = G(svg);
    return {
      async adds() { const L = range(60).map(i => box(g, 80 + (i % 12) * 50, 70 + Math.floor(i / 12) * 60, 42, 52, C.blue, { rx: 5 })); await wait(1400); L.forEach((b, i) => { if (i % 3 === 0) { b.setAttribute('fill', C.gold); setTimeout(() => b.setAttribute('fill', C.blue), 700); } }); const a = G(g, 720, 70); range(5).forEach(i => box(a, 0, i * 60, 42, 52, C.orange, { rx: 5 })); show(a); text(g, 741, 420, 'added', 34, C.orange); T(g, 375, 420, 'learned in pretraining', 34, C.blue, BOLD); await wait(3200); await fly(a, 850, 70, 600); },
      async rewire() { await clear(svg); for (const [i, [t, v, f, c]] of [['a format, a tone, a habit', 'a few patterns', PB, C.green], ['a large body of new facts', 'a higher rank,', '#f0c2b8', RED]].entries()) { const y = 150 + i * 170; show(card(svg, 50, y - 45, [t], { size: 34, fill: f })); await wait(900); text(svg, 580, y + 5, v, 36, c, LEFT); if (i) text(svg, 580, y + 55, 'or every weight', 36, c, LEFT); await wait(2500); } },
      async same() { await clear(svg); const h = G(svg); ['conversations', 'mask', 'loss'].forEach((t, i) => chip(h, 175 + i * 305, 90, t, { size: 34, w: 270, fill: C.blue, ink: '#fff' })); T(h, 480, 175, 'the same', 34, C.mute, BOLD); await wait(3100); frozen(h, 300, 220, 230); box(h, 545, 220, 24, 230, C.orange); box(h, 580, 220, 230, 24, C.orange); arrow(h, 700, 340, 595, 275, C.orange); T(h, 710, 370, 'the update', 34, C.orange, BOLD); },
      async recap() { await clear(svg); T(svg, 250, 150, 'random', 38, C.orange, BOLD); box(svg, 215, 180, 70, 230, C.orange); T(svg, 410, 310, '×', 60, C.ink, BOLD); T(svg, 640, 150, 'zeros', 38, C.green, BOLD); box(svg, 480, 260, 320, 70, '#e9dfc6', { stroke: C.green, 'stroke-width': 4 }); T(svg, 640, 308, '0   0   0   0   0', 36, C.mute, BOLD); await wait(800); text(svg, 480, 490, 'the change at the start: zero', 42, C.ink); },
      async open() { await clear(svg); ['query', 'key', 'value', 'output', 'widen', 'narrow'].forEach((t, i) => { const h = G(svg, 90 + (i % 3) * 270, 80 + Math.floor(i / 3) * 190); box(h, 0, 0, 220, 130, GREY); T(h, 110, 78, t, 34, '#fff', BOLD); show(h); }); await wait(700); text(svg, 480, 480, 'which of them?', 46, C.orange); },
    };
  });

  // ---- the viewer chooses how the two numbers start, and takes steps ----
  picture('lora-yourself', (p, svg) => {
    const START = [[3, 0], [0, 0], [3, -1]], g = G(svg); let k = 0, a, b, n, d = G(svg), H; const F = v => v.toFixed(2).replace('-', '−');
    const B = buttons(p, ['One zero', 'Both zero', 'Both random', 'Take a step', 'Start again'], i => { if (i < 3) { k = i; reset(); } else if (i === 3) step(); else reset(); paint(); });
    const reset = () => { [a, b] = START[k]; n = 0; H = [a * b]; }, step = () => { const e = a * b - 1, da = -.03 * 2 * e * b, db = -.03 * 2 * e * a; a += da; b += db; n++; H.push(a * b); };
    T(g, 130, 60, 'the first', 28, C.mute, BOLD); T(g, 330, 60, 'the second', 28, C.mute, BOLD); T(g, 740, 60, 'the change, after each step', 28, C.mute, BOLD); S('path', { d: 'M560 330 H920 M560 90 V430', stroke: C.ink, 'stroke-width': 4, fill: 'none' }, g); S('path', { d: 'M560 260 H920', stroke: C.green, 'stroke-width': 4, 'stroke-dasharray': '12 9' }, g); T(g, 915, 245, 'what the task needs', 24, C.green, RIGHT);
    function paint() {
      d.remove(); d = G(svg); [[a, PA, 60, b], [b, PB, 260, a]].forEach(([v, c, x, o]) => { box(d, x, 90, 140, 100, c, { stroke: '#cbbf9f', 'stroke-width': 2 }); T(d, x + 70, 155, F(v), 42, C.ink, BOLD); const m = Math.abs(a * b - 1) < .01 ? 'arrived' : Math.abs(o) > .005 ? 'has a gradient' : 'no gradient'; T(d, x + 70, 230, m, 24, m === 'no gradient' ? RED : C.green, BOLD); });
      T(d, 230, 155, '×', 40, C.ink, BOLD); T(d, 230, 320, 'the change', 28, C.mute, BOLD); T(d, 230, 375, F(a * b), 52, C.orange, BOLD); T(d, 230, 430, 'step ' + n, 30, C.mute, BOLD); H.slice(-13).forEach((v, i) => S('circle', { cx: 575 + i * 27, cy: Math.min(440, 330 - v * 70), r: 9, fill: C.orange }, d)); B.on(k);
      p.caption.innerHTML = '<p>' + (k === 1 ? (n ? 'Nothing moves. Each is waiting for the other.' : 'The change is zero. Now take a step.') : k ? (n ? 'It learns, but the first steps undo the damage.' : 'The change is not zero, before anything has been learned.') : n ? 'The second moves first. Then the first gets a gradient too.' : 'The model starts exactly as pretraining left it.') + '</p>';
    }
    reset(); paint(); return { play: stay(p) };
  });
})();
