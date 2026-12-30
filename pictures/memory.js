// Pictures for "What does a training step hold in memory?". The numbers are from chapter 3, section 3, "What the step costs in memory".
(function () {
  const { C, S, G, T, fly, fade, hide, pop, chip, tween, wait, picture } = PLAY.film, { el } = PLAY, { pulse, BOLD } = PLAY.film.net, { line, range } = PLAY.film.attention;
  const all = l => Promise.all(l), LEFT = Object.assign({}, BOLD, { 'text-anchor': 'start' }), RED = '#b3372a';
  const clear = async svg => { const l = [...svg.children]; l.forEach(e => fade(e, 0, 250).catch(() => {})); await wait(270); l.forEach(e => e.remove()); };
  const show = (e, ms) => fade(hide(e), 1, ms || 350), box = (par, x, y, w, h, f, at) => S('rect', Object.assign({ x, y, width: w, height: h, rx: 9, fill: f }, at), par);
  const widen = (b, w, ms) => { const a = +b.getAttribute('width'); return tween(ms || 700, k => b.setAttribute('width', a + (w - a) * k)); };
  const PART = [['training state', C.dark], ['scores', C.orange], ['activations', C.gold]];

  picture('four-numbers', (p, svg) => {
    const N = [['the weight', C.dark], ['average of the direction', C.blue], ['average of the size', C.purple], ['the gradient', C.orange]], g = N.map(([t, c], i) => { const h = G(svg, 0, 70 + i * 92); box(h, 90, -34, 130, 68, 'none', { stroke: C.pale, 'stroke-width': 4 }); return h; }), fill = async i => { const b = box(g[i], 90, -34, 130, 68, N[i][1]); await show(b, 300); T(g[i], 250, 11, N[i][0], 32, N[i][1], LEFT); };
    T(svg, 480, 480, 'for one weight', 30, C.mute, BOLD);
    return {
      weight: () => fill(0), async averages() { await fill(1); await wait(350); await fill(2); }, gradient: () => fill(3), async bytes() { for (const h of g) { T(h, 155, 11, '4 bytes', 28, '#fff', BOLD); await wait(230); } await wait(900); await show(T(svg, 790, 240, '16', 110, C.ink, BOLD)); T(svg, 790, 290, 'bytes', 32, C.ink, BOLD); },
      async total() { await clear(svg); T(svg, 480, 60, '124 million weights', 32, C.mute, BOLD); for (const [y, t, v, w, c] of [[170, 'training', '2.0 GB', 560, C.dark], [350, 'running', '0.25 GB', 70, C.green]]) { T(svg, 60, y + 12, t, 34, c, LEFT); const b = box(svg, 230, y - 40, 1, 80, c); await widen(b, w, 800); T(svg, 230 + w + 20, y + 13, v, 38, c, LEFT); await wait(1100); } },
    };
  });

  picture('score-sheet', (p, svg) => {
    const g = G(svg), cells = range(8 * 30).map(k => box(g, 170 + (k % 30) * 24, 90 + Math.floor(k / 30) * 42, 20, 36, C.pale, { rx: 4 })); T(g, 520, 60, 'the vocabulary: 50,257 entries', 28, C.ink, BOLD); T(g, 85, 262, 'positions', 27, C.ink, Object.assign({ transform: 'rotate(-90 120 255)' }, BOLD));
    return {
      async sheet() { for (const r of range(8)) { for (const c of range(30)) cells[r * 30 + c].setAttribute('fill', ['#f0b48f', '#e58f5c', '#d9682b'][(r * 5 + c * 7) % 3]); await wait(200); } }, async size() { await show(T(g, 520, 485, '1,024 × 50,257 scores: 206 MB', 34, C.orange, BOLD)); },
      async why() { await clear(svg); T(svg, 480, 55, 'numbers at each position', 30, C.mute, BOLD); for (const [y, t, w, c] of [[150, '768', 9, C.blue], [280, '3,072', 36, C.purple], [410, '50,257', 590, C.orange]]) { T(svg, 230, y + 13, t, 38, c, Object.assign({}, BOLD, { 'text-anchor': 'end' })); const b = box(svg, 260, y - 35, 1, 70, c, { rx: 4 }); await widen(b, w, 700); await wait(250); } },
    };
  });

  const tower = (par, x, n, w, h, y) => range(n).map(i => { const g = G(par, x, y - i * (h + 5)); box(g, 0, 0, w, h, C.dark, { rx: 6 }); return g; });
  picture('kept-blocks', (p, svg) => {
    const g = G(svg), B = tower(g, 120, 12, 190, 31, 440), keep = []; T(g, 215, 505, '12 blocks', 28, C.ink, BOLD); const dot = S('circle', { cx: 215, r: 13, fill: C.green, cy: 480 }, g); hide(dot);
    return {
      async keep() { dot.op = 1; dot.setAttribute('opacity', 1); for (const [i] of B.entries()) { const y = 455 - i * 36; await tween(170, k => dot.setAttribute('cy', y + 36 - 36 * k)); const b = box(g, 330, y - 15, 1, 31, C.gold, { rx: 6 }); keep.push(b); widen(b, 200, 260).catch(() => {}); } fade(dot, 0, 300).catch(() => {}); T(g, 430, 505, 'kept', 28, '#8a6500', BOLD); },
      async block() { T(g, 560, 463, '14 MB', 32, '#8a6500', LEFT); await wait(3000); S('path', { d: 'M550 424 h22 V48 h-22', fill: 'none', stroke: C.mute, 'stroke-width': 5 }, g); await show(T(g, 600, 255, '170 MB', 52, '#8a6500', LEFT)); T(g, 600, 300, 'for one sequence', 27, C.mute, LEFT); },
      async running() { await clear(svg); const h = G(svg); tower(h, 220, 12, 190, 31, 440); T(h, 480, 505, 'only running', 30, C.green, BOLD); const b = box(h, 440, 440, 200, 31, C.gold, { rx: 6 }); T(h, 690, 250, 'one copy', 36, '#8a6500', LEFT); for (const i of range(12)) { b.setAttribute('y', 440 - i * 36); await wait(300); } },
    };
  });

  const GB = 58, stack = (par, y, v, X) => { let x = X || 60; return v.map((n, i) => { const b = box(par, x, y, Math.max(1, n * GB - 3), 84, PART[i][1], { rx: 5 }); b.x0 = x; x += n * GB; return b; }); };
  picture('grow-the-batch', (p, svg) => {
    const g = G(svg); PART.forEach(([t, c], i) => { box(g, 60 + i * 270, 455, 34, 34, c, { rx: 6 }); T(g, 105 + i * 270, 482, t, 28, C.ink, LEFT); }); T(g, 60, 70, 'one sequence', 32, C.ink, LEFT); let sum;
    return {
      async one() { const b = stack(g, 95, [2.0, 0.2, 0.17]); b.forEach(hide); for (const e of b) await fade(e, 1, 350); T(g, 220, 150, '2.4 GB', 40, C.ink, LEFT); },
      async many() { T(g, 60, 260, 'a batch of 32', 32, C.ink, LEFT); const v = [2.0, 0.2, 0.17], z = [2.0, 6.6, 5.4], b = stack(g, 285, v); await wait(500); await tween(2600, k => { let x = 60; b.forEach((e, i) => { const n = v[i] + (z[i] - v[i]) * k; e.setAttribute('x', x); e.setAttribute('width', n * GB - 3); x += n * GB; }); }); [[2.0, 1], [6.6, 5.3], [5.4, 11.3]].forEach(([n, at], i) => T(g, 60 + at * GB, 338, n.toFixed(1), 34, i === 2 ? C.ink : '#fff', BOLD)); }, async sum() { sum = T(g, 860, 260, '14 GB', 46, C.ink, BOLD); },
    };
  });

  picture('recompute', (p, svg) => {
    const g = G(svg), Y = i => 440 - i * 68, B = range(6).map(i => { const h = G(g, 120, Y(i)); box(h, 0, 0, 220, 56, C.dark, { rx: 8 }); T(h, 110, 38, 'block ' + (i + 1), 27, '#fff', BOLD); h.in = box(h, 240, 6, 34, 44, C.green, { rx: 6 }); h.act = box(h, 286, 6, 240, 44, C.gold, { rx: 6 }); return h; }); T(g, 377, 60, 'input', 25, C.green, BOLD); T(g, 526, 60, 'inside', 25, '#8a6500', BOLD);
    return {
      async inputs() { for (const b of B) { fade(b.act, 0, 400).catch(() => {}); await wait(260); } T(g, 690, 250, 'only the inputs', 30, C.green, LEFT); T(g, 690, 290, 'are kept', 30, C.green, LEFT); }, async again() { for (const b of [...B].reverse()) { await fade(b.act, 1, 260); const d = S('path', { d: 'M560 40 v-24 m-9 10 l9 -10 l9 10', fill: 'none', stroke: C.orange, 'stroke-width': 6 }, b); await wait(430); d.remove(); await fade(b.act, 0, 200); } },
      async price() { await clear(svg); for (const [y, t, n] of [[150, 'a step', 3], [330, 'with checkpointing', 4]]) { T(svg, 60, y - 62, t, 32, C.ink, LEFT); for (const i of range(n)) { box(svg, 60 + i * 205, y - 40, 197, 80, i === 3 ? RED : i ? C.orange : C.green); T(svg, 158 + i * 205, y + 11, ['forward', 'backward', 'backward', 'again'][i], 28, '#fff', BOLD); await wait(230); } } T(svg, 480, 480, 'one third more compute', 36, RED, BOLD); },
    };
  });

  picture('micro-batches', (p, svg) => {
    const g = G(svg), seqs = range(64).map(i => box(g, 60 + (i % 8) * 34, 90 + Math.floor(i / 8) * 40, 28, 34, C.blue, { rx: 5 })), t = T(g, 193, 455, 'a batch of 64', 30, C.blue, BOLD), base = 410; let h = 0;
    return {
      async parts() { t.textContent = '8 micro-batches of 8'; t.setAttribute('y', 485); await all(seqs.map((b, i) => { const r = Math.floor(i / 8), y = 90 + r * 40; b.setAttribute('fill', [C.blue, C.purple][r % 2]); return tween(500, k => b.setAttribute('y', y - 25 + (r * 7 - 0) * k)); })); },
      async add() { line(g, 'M560 ' + base + ' H780', C.ink, 5); T(g, 670, 455, 'the gradient', 30, C.ink, BOLD); for (const r of range(8)) { all(range(8).map(c => fade(seqs[r * 8 + c], 0.25, 250))).catch(() => {}); const c = [C.blue, C.purple][r % 2], b = box(g, 590, base - h - 34, 160, 32, c, { rx: 5 }); h += 36; const f = G(g, 0, 0); f.appendChild(b); put0(f, -230); await fly(f, 0, 0, 330); await wait(130); } },
      async update() { const a = line(g, 'M670 95 V50 m-14 16 l14 -16 l14 16', C.green, 7); await show(a); T(g, 698, 60, 'one optimiser step', 25, C.green, LEFT); },
      async recap() { await clear(svg); T(svg, 480, 60, 'running', 32, C.green, BOLD); box(svg, 415, 85, 130, 70, C.green); T(svg, 480, 131, 'weights', 27, '#fff', BOLD); T(svg, 480, 250, 'training', 32, C.ink, BOLD); let x = 60; for (const [n, w, c] of [['weights', 130, C.green], ['gradient', 130, C.orange], ['two averages', 230, C.purple], ['activations', 330, C.gold]]) { await show(box(svg, x, 275, w, 90, c)); T(svg, x + w / 2, 330, n, 27, c === C.gold ? C.ink : '#fff', BOLD); x += w + 8; await wait(700); } },
      async next() { await clear(svg); chip(svg, 480, 140, 'overfitting', { size: 46, w: 380, fill: RED, ink: '#fff' }); chip(svg, 270, 330, 'weight decay', { size: 36, w: 300, fill: C.green, ink: '#fff' }); chip(svg, 690, 330, '?', { size: 40, w: 300, fill: C.pale }); },
    };
    function put0(f, x) { PLAY.film.put(f, x, 0); }
  });

  // ---- the viewer sets the batch, the model and checkpointing; every size is computed ----
  const M = { 'GPT-2 small': { N: 124e6, L: 12, d: 768, f: 3072, wide: 2, V: 50257, n: 1024 }, 'Qwen3-4B': { N: 4.02e9, L: 36, d: 2560, f: 9728, wide: 3, V: 151936, n: 8192 } };
  picture('memory-yourself', (p, svg) => {
    const g = G(svg), bx = p.frame.appendChild(el('div', 'play', '<label>Batch: <b></b> <input type="range" min="0" max="7" step="1" value="0"></label> <button>Activation checkpointing</button> <button>Qwen3-4B</button>')), I = bx.querySelector('input'), B = [...bx.querySelectorAll('button')], say = t => { p.caption.innerHTML = '<p>' + t + '</p>'; }; let ck = false, big = false;
    bx.style.cssText = 'left:3%;right:3%;top:86%;font:18px system-ui,sans-serif'; I.style.cssText = 'vertical-align:middle;width:210px;min-height:28px'; I.setAttribute('aria-label', 'Sequences in the batch'); B.forEach(b => { b.style.cssText = 'font:600 16px system-ui,sans-serif;min-height:42px;margin-left:8px'; }); I.oninput = () => draw(); B[0].onclick = () => { B[0].blur(); ck = !ck; draw(); }; B[1].onclick = () => { B[1].blur(); big = !big; draw(); };
    const size = v => (v >= 9.95 ? Math.round(v).toLocaleString('en') : v.toFixed(v < 0.095 ? 2 : 1)) + ' GB';
    function draw() {
      const m = M[big ? 'Qwen3-4B' : 'GPT-2 small'], b = 2 ** +I.value, block = m.n * (m.d + m.wide * m.f) * 2, v = [m.N * 16, b * m.n * m.V * 4, b * (ck ? m.L * m.n * m.d * 2 + block : m.L * block)].map(x => x / 1e9), sum = v[0] + v[1] + v[2]; let top = 3; while (top < sum) top *= 2;
      bx.querySelector('b').textContent = b === 1 ? '1 sequence' : b + ' sequences'; B.forEach((e, i) => { const a = i ? big : ck; e.setAttribute('aria-pressed', a); e.style.background = a ? C.green : ''; e.style.color = a ? '#fff' : ''; }); g.textContent = '';
      T(g, 60, 55, big ? 'Qwen3-4B, sequences of 8,192 tokens' : 'GPT-2 small, sequences of 1,024 tokens', 27, C.mute, LEFT); let x = 60; v.forEach((n, i) => { const w = n / top * 840; box(g, x, 85, Math.max(2, w - 3), 90, PART[i][1], { rx: 5 }); x += w; }); line(g, 'M60 190 H900', C.mute, 3); T(g, 60, 220, '0', 24, C.mute, BOLD); T(g, 885, 220, top.toLocaleString('en') + ' GB', 24, C.mute, BOLD);
      PART.forEach(([t, c], i) => { const X = 170 + i * 250; T(g, X, 295, t, 26, i === 2 ? '#8a6500' : c, BOLD); T(g, X, 343, size(v[i]), 42, i === 2 ? '#8a6500' : c, BOLD); }); T(g, 480, 420, 'in all ' + size(sum), 44, C.ink, BOLD);
      say(ck ? 'Only the input of each block is kept, and the activations almost disappear. The price is about one third more compute.' : v[0] > v[1] + v[2] ? 'The training state is the largest part. It does not change with the batch.' : 'The scores and the activations grow with the batch. The training state stays the same.');
    }
    draw(); return { async play() { p.caption.parentNode.style.marginBottom = p.caption.style.minHeight = '0'; PLAY.follow(); await wait(4000); } };
  });
})();
