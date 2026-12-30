// Pictures for "Which parameters do the work". The numbers are from chapter 6, section 5, "The compute".
(function () {
  const { C, S, G, T, fly, fade, hide, pop, chip, tween, wait, picture } = PLAY.film, { el } = PLAY, { pulse, BOLD } = PLAY.film.net, { line, range } = PLAY.film.attention;
  const LEFT = Object.assign({}, BOLD, { 'text-anchor': 'start' }), RIGHT = Object.assign({}, BOLD, { 'text-anchor': 'end' }), RED = '#b3372a', PALE = '#e9dcc0', all = l => Promise.all(l);
  const clear = async svg => { const l = [...svg.children]; l.forEach(e => fade(e, 0, 250).catch(() => {})); await wait(270); l.forEach(e => e.remove()); };
  const show = (e, ms) => fade(hide(e), 1, ms || 350), box = (par, x, y, w, h, f, at) => S('rect', Object.assign({ x, y, width: w, height: h, rx: 9, fill: f }, at), par), wide = (b, w, ms) => { const a = +b.getAttribute('width'); return tween(ms || 800, k => b.setAttribute('width', a + (w - a) * k)); };
  const table = (par, x, y, rows) => range(rows || 9).map(r => { const h = G(par); range(8).forEach(k => box(h, x + k * 34, y + r * 34, 30, 28, C.green, { rx: 4 })); return h; }), tint = (h, c) => [...h.children].forEach(b => b.setAttribute('fill', c));

  picture('lookup-or-multiply', (p, svg) => {
    const g = G(svg);
    return {
      async rule() { const v = G(g, 150, 255); range(4).forEach(k => box(v, -20, -90 + k * 46, 40, 40, C.blue, { rx: 5 })); T(v, 0, 135, "a token's vector", 27, C.blue, BOLD); show(v); await wait(700); const t = T(g, 290, 275, '×', 64, C.ink, BOLD); show(t); const m = G(g); range(4).forEach(r => range(5).forEach(k => box(m, 365 + k * 46, 165 + r * 46, 40, 40, C.purple, { rx: 5 }))); T(m, 478, 390, 'parameters', 27, C.purple, BOLD); await show(m); await wait(700); T(g, 770, 245, '2 FLOPs', 44, C.orange, BOLD); T(g, 770, 295, 'for each parameter', 26, C.ink, BOLD); },
      async lookup() { await clear(svg); T(svg, 480, 55, 'at the input', 34, C.blue, BOLD); chip(svg, 150, 250, 'a token', { size: 32, w: 180, fill: C.blue, ink: '#fff' }); const R = table(svg, 350, 100); await wait(800); line(svg, 'M248 250 H335 m-16 -13 l16 13 l-16 13', C.mute, 6); tint(R[4], C.gold); await wait(400); T(svg, 790, 262, 'one row, read', 32, C.ink, BOLD); await wait(1300); T(svg, 480, 480, 'no arithmetic', 42, C.green, BOLD); },
      async output() { await clear(svg); T(svg, 480, 55, 'at the output layer', 34, C.orange, BOLD); chip(svg, 150, 250, 'a vector', { size: 32, w: 180, fill: C.blue, ink: '#fff' }); const R = table(svg, 350, 100); T(svg, 292, 264, '×', 52, C.ink, BOLD); for (const [i, r] of R.entries()) { tint(r, C.orange); const b = box(svg, 660, 100 + i * 34, 1, 28, C.purple, { rx: 4 }); wide(b, [90, 40, 150, 60, 210, 30, 110, 75, 50][i], 300).catch(() => {}); await wait(200); } T(svg, 480, 480, 'every row is multiplied', 42, C.orange, BOLD); T(svg, 660, 85, 'scores', 28, C.purple, LEFT); },
    };
  });

  const stack = (par, x, out, t, c) => { const h = G(par); T(h, x, 55, t, 33, c, BOLD); range(6).forEach(k => box(h, x - 130, 200 + k * 44, 260, 37, C.blue)); T(h, x, 505, 'the same 12 blocks', 28, C.blue, BOLD); return h; };
  picture('no-output-layer', (p, svg) => {
    const g = G(svg);
    return {
      async guess() { for (const [x, t, c] of [[250, 'BERT, classifying', C.orange], [710, 'GPT-2 small', C.green]]) { await show(stack(g, x, 0, t, c)); await wait(200); } },
      async bert() { box(g, 120, 85, 260, 100, 'none', { stroke: C.mute, 'stroke-width': 4, 'stroke-dasharray': '12 10' }); await wait(300); T(g, 250, 145, 'no output layer', 28, C.mute, BOLD); await wait(1100); pulse(g.children[0], 1.03, 500); },
      async gpt() { const b = G(g, 710, 135); box(b, -130, -50, 260, 100, C.purple); T(b, 0, 12, 'output layer', 32, '#fff', BOLD); await pop(hide(b), 350); await wait(2300); await show(T(g, 860, 150, '31%', 40, C.purple, LEFT)); },
    };
  });

  const A = 85.0, D = 137.9;
  // the work of T5 as two rectangles: tokens across, parameters up
  const work = (par, x, y, n, m, kx, ky) => { const h = G(par); box(h, x, y - A * ky, n * kx, A * ky, C.orange, { rx: 3 }); box(h, x + n * kx + 4, y - D * ky, m * kx, D * ky, C.purple, { rx: 3 }); return h; };
  picture('two-prices', (p, svg) => {
    const g = G(svg);
    return {
      async prices() { for (const [i, [t, v, w, c]] of [['a token in the encoder', '85 million', A, C.orange], ['a token in the decoder', '137.9 million', D, C.purple]].entries()) { const y = 130 + i * 180; T(g, 60, y - 20, t, 32, c, LEFT); const b = box(g, 60, y, 1, 90, c); await wide(b, w * 5.6, 700); T(g, 80, y + 57, v, 36, '#fff', LEFT); await wait(i ? 100 : 1700); } },
      async share() { await clear(svg); show(work(svg, 90, 390, 512, 128, 1.15, 1.7)); T(svg, 385, 330, 'encoder', 34, '#fff', BOLD); T(svg, 385, 440, '512 tokens in', 30, C.orange, BOLD); T(svg, 757, 440, '128 out', 30, C.purple, BOLD); T(svg, 60, 85, 'area: the work', 27, C.mute, LEFT); await wait(3000); T(svg, 757, 290, '29%', 42, '#fff', BOLD); },
      async swap() { await clear(svg); T(svg, 60, 45, '512 in, 128 out', 28, C.ink, LEFT); show(work(svg, 60, 215, 512, 128, 1, 1.1)); await wait(1300); T(svg, 60, 290, '128 in, 512 out', 28, C.ink, LEFT); show(work(svg, 60, 465, 128, 512, 1, 1.1)); await wait(1600); T(svg, 480, 515, 'the same 640 tokens', 30, C.mute, BOLD); await wait(1000); await show(T(svg, 830, 390, '+ a third', 40, RED, BOLD)); },
    };
  });

  picture('no-parameters', (p, svg) => {
    const g = G(svg), X = range(6).map(i => 150 + i * 132);
    const arcs = (par, i, to, y, c) => to.map(k => line(par, `M${X[i]} ${y - 24} Q${(X[i] + X[k]) / 2} ${y - 50 - Math.abs(X[i] - X[k]) * 0.3} ${X[k]} ${y - 24}`, c, 5));
    return {
      async scores() { X.forEach(x => box(g, x - 40, 300, 80, 60, C.blue)); for (const i of [1, 2, 3, 4, 5]) { arcs(g, i, range(i), 324, C.orange).forEach(a => show(a, 250)); await wait(420); } T(g, 480, 430, 'a score for every pair', 34, C.orange, BOLD); await wait(1300); T(g, 480, 490, 'parameters: none', 34, C.mute, BOLD); },
      async share() { await clear(svg); T(svg, 480, 80, 'GPT-2 small, 1,024 tokens', 34, C.green, BOLD); const b = box(svg, 90, 190, 1, 120, C.blue); await wide(b, 640, 800); T(svg, 410, 262, 'the blocks', 38, '#fff', BOLD); await wait(1100); const a = box(svg, 734, 190, 1, 120, C.orange); await wide(a, 70, 500); T(svg, 769, 370, '+ 11%', 48, C.orange, BOLD); },
      async both() { await clear(svg); const row = (y, t, c, n, i, to) => { T(svg, 60, y - 130, t, 30, c, LEFT); range(n).forEach(k => box(svg, X[k] - 40, y - 24, 80, 50, k === i ? c : C.blue)); arcs(svg, i, to, y, c).forEach(a => show(a)); }; row(190, 'GPT-2 small: only earlier tokens', C.green, 6, 3, [0, 1, 2]); T(svg, 920, 60, '1,024 tokens: 11%', 28, C.green, RIGHT); await wait(1500); row(440, 'BERT: both directions', C.orange, 6, 3, [0, 1, 2, 4, 5]); T(svg, 920, 310, '512 tokens: 11%', 28, C.orange, RIGHT); },
    };
  });

  picture('one-sequence-each', (p, svg) => {
    const g = G(svg);
    return {
      async small() { T(g, 480, 60, 'a training step on one sequence', 33, C.mute, BOLD); for (const [i, [t, v, c]] of [['BERT-base', 0.002, C.orange], ['T5-base', 0.002, C.purple], ['GPT-2 small', 0.005, C.green]].entries()) { const y = 110 + i * 105; T(g, 280, y + 50, t, 32, c, RIGHT); const b = box(g, 300, y, 1, 74, c); await wide(b, v * 80000, 500); T(g, 318 + v * 80000, y + 50, v + ' s', 34, c, LEFT); await wait(700); } await wait(900); T(g, 480, 485, '160 trillion useful FLOPs a second', 32, C.ink, BOLD); },
      async large() { await clear(svg); T(svg, 480, 60, 'a training step on one sequence', 33, C.mute, BOLD); for (const [i, [t, v, s, c]] of [['GPT-2 small', 0.005, '1,024 tokens', C.green], ['Llama 3.2 1B', 0.09, '2,048 tokens', C.blue], ['Qwen3-4B', 1.2, '8,192 tokens', C.dark]].entries()) { const y = 110 + i * 130, w = Math.max(v * 420, 2); T(svg, 280, y + 42, t, 32, c, RIGHT); T(svg, 280, y + 78, s, 25, C.mute, RIGHT); const b = box(svg, 300, y, 1, 80, c, { rx: 2 }); await wide(b, w, i === 2 ? 1200 : 400); T(svg, 318 + w, y + 53, v + ' s', 36, c, LEFT); await wait(i === 1 ? 2300 : 200); } },
      async recap() { await clear(svg); stack(svg, 250, 0, 'BERT, classifying', C.orange); stack(svg, 710, 0, 'GPT-2 small', C.green); await wait(300); box(svg, 120, 85, 260, 100, 'none', { stroke: C.mute, 'stroke-width': 4, 'stroke-dasharray': '12 10' }); const b = G(svg, 710, 135); box(b, -130, -50, 260, 100, C.purple); T(b, 0, 12, 'output layer', 32, '#fff', BOLD); await show(b); },
      async open() { await clear(svg); const N = 24, L = range(N).map(i => hide(S('circle', { cx: 134 + (i % 12) * 63, cy: 160 + Math.floor(i / 12) * 80, r: 22, fill: C.blue }, svg))); for (const l of L) { fade(l, 1, 200).catch(() => {}); await wait(50); } T(svg, 480, 350, 'all paid for', 36, C.ink, BOLD); await wait(600); T(svg, 480, 440, 'how many teach?', 44, C.orange, BOLD); },
    };
  });

  // ---- the viewer moves 640 tokens between the two sides of T5 ----
  picture('sides-yourself', (p, svg) => {
    const g = G(svg), bx = p.frame.appendChild(el('div', 'play', '<label>Tokens the decoder writes <input type="range" min="0" max="640" step="64" value="128"></label>')), I = bx.querySelector('input'), base = A * 512 + D * 128;
    bx.style.cssText = 'left:2%;right:2%;top:88%;font:16px system-ui,sans-serif'; I.style.cssText = 'vertical-align:middle;width:320px;min-height:28px'; I.oninput = () => paint();
    function paint() {
      const m = +I.value, n = 640 - m, e = A * n, d = D * m, f = 6 * (e + d) * 1e6 / 1e11, r = Math.round(((e + d) / base - 1) * 100), k = 1.18;
      g.textContent = ''; T(g, 480, 52, f.toFixed(1) + ' × 10¹¹ FLOPs to train on it', 38, C.ink, BOLD); T(g, 480, 96, r ? Math.abs(r) + '% ' + (r > 0 ? 'more' : 'less') + ' than 512 in, 128 out' : 'the usual 512 in, 128 out', 28, r > 0 ? RED : C.green, BOLD);
      if (n) { box(g, 100, 380 - A * 1.75, n * k, A * 1.75, C.orange, { rx: 3 }); if (n > 180) T(g, 100 + n * k / 2, 320, 'encoder', 30, '#fff', BOLD); T(g, 100, 420, n + ' in', 30, C.orange, LEFT); }
      if (m) { box(g, 104 + n * k, 380 - D * 1.75, m * k, D * 1.75, C.purple, { rx: 3 }); if (m > 130) T(g, 104 + (n + m / 2) * k, 320, 'decoder', 30, '#fff', BOLD); T(g, 859, 420, m + ' out', 30, C.purple, RIGHT); }
      p.caption.innerHTML = '<p>The same 640 tokens each time. A token in the encoder is multiplied by 85.0 million parameters, a token in the decoder by 137.9 million. The decoder does ' + Math.round(d / (e + d) * 100) + '% of the work.</p>';
    }
    paint(); return { async play() { p.caption.parentNode.style.marginBottom = p.caption.style.minHeight = '0'; PLAY.follow(); await wait(4000); } };
  });
})();
