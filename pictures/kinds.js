// Pictures for "Three kinds of model". What is said of the models is from chapter 6, section 2; the graded positions also from section 5.
(function () {
  const { C, S, G, T, fly, fade, hide, pop, chip, wait, picture } = PLAY.film, { el } = PLAY, { pulse, BOLD } = PLAY.film.net, { line, range } = PLAY.film.attention;
  const LEFT = Object.assign({}, BOLD, { 'text-anchor': 'start' }), RIGHT = Object.assign({}, BOLD, { 'text-anchor': 'end' }), PALE = '#e9dcc0', all = l => Promise.all(l);
  const clear = async svg => { const l = [...svg.children]; l.forEach(e => fade(e, 0, 250).catch(() => {})); await wait(270); l.forEach(e => e.remove()); };
  const show = (e, ms) => fade(hide(e), 1, ms || 350), box = (par, x, y, w, h, f, at) => S('rect', Object.assign({ x, y, width: w, height: h, rx: 9, fill: f }, at), par);
  const TEXT = ['the', 'cat', 'sat', 'on', 'the', 'mat'], tile = (par, x, y, t, f, ink, w) => { const g = G(par, x, y), r = box(g, -(w || 110) / 2, -28, w || 110, 56, f); T(g, 0, 10, t, 28, ink || '#fff', BOLD); g.paint = (c, i) => { r.setAttribute('fill', c); g.querySelector('text').setAttribute('fill', i || '#fff'); }; return g; };
  // a curve from one token to another, above the row (up) or below it
  const arc = (par, a, b, y, c, up) => { const h = 30 + Math.abs(b - a) * 0.22, s = up === false ? 1 : -1, y0 = y + s * 30; return line(par, `M${a} ${y0} Q${(a + b) / 2} ${y0 + s * h * 1.7} ${b} ${y0}`, c, 5); };
  const stack = (par, x, y, w, h, t, c, n) => { const g = G(par, x, y), k = n || 3, s = h / k; range(k).forEach(i => box(g, -w / 2, -h / 2 + i * s + 4, w, s - 8, c)); T(g, 0, 10, t, 30, '#fff', BOLD); return g; };
  const xs = n => range(n).map(i => 480 + (i - (n - 1) / 2) * 132);

  picture('bert-alone', (p, svg) => {
    const g = G(svg), X = xs(6), L = X.map((x, i) => tile(g, x, 290, TEXT[i], C.blue)); T(g, 480, 60, 'BERT: an encoder', 36, C.orange, BOLD);
    return {
      async look() { await wait(500); T(g, 480, 440, 'no causal mask', 34, C.mute, BOLD); for (const i of [2, 0, 5]) { const h = G(g); L.forEach((l, k) => l.paint(k === i ? C.orange : C.blue)); for (const k of range(6).filter(k => k !== i)) { show(arc(h, X[i], X[k], 290, C.orange), 250).catch(() => {}); await wait(120); } await wait(i === 5 ? 200 : 1800); if (i !== 5) { await fade(h, 0, 250); h.remove(); } } },
      async out() {
        await clear(svg); const h = G(svg); X.forEach((x, i) => tile(h, x, 480, TEXT[i], C.blue)); await show(h, 250); await show(stack(svg, 480, 350, 790, 120, 'BERT', C.orange)); const V = X.map(x => { const v = G(svg, x, 235); range(3).forEach(k => box(v, -33 + k * 23, -20, 19, 40, C.green, { rx: 4 })); return hide(v); }); for (const v of V) { show(v, 250).catch(() => {}); await wait(130); } T(svg, 480, 190, 'one vector per token', 28, C.green, BOLD); await wait(1400);
        for (const [i, t] of ['classify the sentence', 'tag each word', 'score a pair'].entries()) { await pop(hide(chip(svg, 170 + i * 310, 100, t, { size: 26, w: 295, fill: C.purple, ink: '#fff' })), 280); await wait(900); }
      },
    };
  });

  picture('t5-two-stacks', (p, svg) => {
    const g = G(svg), IN = ['the', 'cat', 'sat'], OUT = ['on', 'the', 'mat'], X = [110, 230, 350], Y = [610, 730, 850];
    return {
      async stacks() { T(g, 230, 60, 'encoder', 36, C.orange, BOLD); T(g, 730, 60, 'decoder', 36, C.purple, BOLD); await all([show(stack(g, 230, 215, 340, 190, '', C.orange)), show(stack(g, 730, 215, 340, 190, '', C.purple))]); await wait(700); const L = X.map((x, i) => tile(g, x, 385, IN[i], C.blue)); L.forEach(l => show(l)); await wait(500); for (const [a, b] of [[0, 1], [1, 2], [0, 2]]) show(arc(g, X[a], X[b], 385, C.orange, false)); T(g, 230, 524, 'both directions', 29, C.orange, BOLD); await wait(1900); for (const i of [0, 1, 2]) { await pop(hide(tile(g, Y[i], 385, OUT[i], C.green)), 280); if (i) range(i).forEach(k => show(arc(g, Y[i], Y[k], 385, C.purple, false))); await wait(450); } T(g, 730, 524, 'only earlier tokens', 29, C.purple, BOLD); },
      async cross() { await clear(svg); T(svg, 210, 60, "the encoder's output", 31, C.orange, BOLD); T(svg, 690, 60, 'one decoder block', 31, C.purple, BOLD); const V = range(3).map(i => box(svg, 120, 200 + i * 62, 180, 46, C.orange)); V.forEach(v => show(v)); box(svg, 490, 90, 400, 410, '#fffaf0', { stroke: C.purple, 'stroke-width': 5 }); for (const [t, y, c] of [['attention', 430, C.blue], ['cross-attention', 295, C.purple], ['feed-forward', 160, C.mute]]) { box(svg, 520, y - 45, 340, 90, c); T(svg, 690, y + 11, t, 32, '#fff', BOLD); } await wait(3100); const q = chip(svg, 690, 385, 'queries', { size: 26, w: 170, fill: C.green, ink: '#fff' }); hide(q); q.style.opacity = 1; q.setAttribute('opacity', 1); await fly(q, 690, 356, 600); await wait(1200); for (const [i, t] of ['keys', 'values'].entries()) { const k = chip(svg, 210, 255 + i * 75, t, { size: 28, w: 130, fill: C.dark, ink: '#fff' }); await fly(k, 408, 265 + i * 62, 800); } line(svg, 'M485 297 H515 m-14 -12 l14 12 l-14 12', C.dark, 6); },
      async text() { await clear(svg); chip(svg, 170, 250, 'text in', { size: 38, w: 230, fill: C.blue, ink: '#fff' }); stack(svg, 410, 250, 160, 170, '', C.orange); stack(svg, 590, 250, 160, 170, '', C.purple); T(svg, 500, 385, 'T5', 38, C.ink, BOLD); await wait(900); await pop(hide(chip(svg, 810, 250, 'text out', { size: 38, w: 230, fill: C.green, ink: '#fff' })), 300); },
    };
  });

  picture('gpt-one-stack', (p, svg) => {
    const g = G(svg), X = xs(6);
    return {
      async stack() { T(g, 480, 60, 'GPT-2 small: a decoder', 36, C.green, BOLD); const L = X.map((x, i) => tile(g, x, 290, TEXT[i], C.blue)); L.forEach(l => show(l)); await wait(700); T(g, 480, 390, 'a causal mask: only earlier tokens', 31, C.mute, BOLD); for (const i of [2, 5]) { const h = G(g); L.forEach((l, k) => l.paint(k === i ? C.green : k < i ? C.blue : PALE, k > i ? C.mute : '#fff')); for (const k of range(i)) { show(arc(h, X[i], X[k], 290, C.green), 250).catch(() => {}); await wait(130); } await wait(i === 5 ? 300 : 1600); if (i !== 5) { await fade(h, 0, 250); h.remove(); } } for (const [i, t] of ['Llama 3.2 1B', 'Qwen3-4B'].entries()) await pop(hide(chip(g, 330 + i * 300, 475, t, { size: 30, w: 270, fill: [C.blue, C.dark][i], ink: '#fff' })), 280); },
      async sequence() { await clear(svg); const P = TEXT.map((t, i) => hide(tile(svg, X[i], 300, t, i < 3 ? C.blue : C.green))); P.slice(0, 3).forEach(l => show(l)); T(svg, X[1], 220, 'the prompt', 32, C.blue, BOLD); await wait(700); T(svg, X[4], 220, 'the answer', 32, C.green, BOLD); line(svg, `M${X[0] - 50} 370 H${X[5] + 50}`, C.ink, 5); T(svg, 480, 420, 'one sequence', 34, C.ink, BOLD); for (const l of P.slice(3)) { await pop(l, 300); await wait(450); } },
    };
  });

  const guess = async (l, t, c) => { l.paint(c); l.querySelector('text').textContent = t; await pulse(l, 1.15, 350); };
  picture('pretraining-tasks', (p, svg) => {
    const g = G(svg), X = xs(6);
    return {
      async masked() { T(g, 480, 70, 'BERT: masked language modelling', 34, C.orange, BOLD); const L = X.map((x, i) => tile(g, x, 280, TEXT[i], C.blue)); L.forEach(l => show(l)); await wait(2600); const h = L[2]; h.paint(C.dark); h.querySelector('text').textContent = '?'; T(g, 480, 440, 'hidden: 15%', 32, C.mute, BOLD); await wait(1900); for (const k of [1, 3, 0, 4, 5]) { show(arc(g, X[2], X[k], 280, C.orange), 250).catch(() => {}); await wait(170); } await wait(500); await guess(h, 'sat', C.green); },
      async spans() { await clear(svg); T(svg, 480, 60, 'T5: span corruption', 34, C.purple, BOLD); const L = X.map((x, i) => tile(svg, x, 170, TEXT[i], C.blue)); L.forEach(l => show(l)); T(svg, 60, 120, 'the encoder reads', 26, C.orange, LEFT); await wait(3000); L[3].style.opacity = 0; L[3].setAttribute('opacity', 0); L[2].paint(C.dark); L[2].querySelector('text').textContent = 'marker'; await fly(L[2], (X[2] + X[3]) / 2, 170, 400); await wait(2300); T(svg, 60, 330, 'the decoder writes', 26, C.purple, LEFT); const D = [tile(svg, X[1], 395, 'marker', C.dark), tile(svg, X[2], 395, 'sat', C.green), tile(svg, X[3], 395, 'on', C.green)]; D.forEach(hide); for (const d of D) { await pop(d, 280); await wait(350); } },
      async next() { await clear(svg); T(svg, 480, 70, 'GPT-2 small: next-token prediction', 34, C.green, BOLD); const L = X.map((x, i) => tile(svg, x, 210, TEXT[i], C.blue)); L.forEach(l => show(l)); await wait(300); for (const i of range(5)) { line(svg, `M${X[i]} 243 L${X[i]} 322 m-12 -14 l12 14 l12 -14`, C.mute, 4); show(tile(svg, X[i], 360, TEXT[i + 1], C.green), 250).catch(() => {}); await wait(380); } T(svg, 480, 460, 'each predicts the next', 31, C.green, BOLD); },
    };
  });

  picture('graded-positions', (p, svg) => {
    const g = G(svg), N = 20, W = 31, R = [['BERT', C.orange, i => i % 7 === 3], ['T5', C.purple, i => i >= 16], ['GPT-2 small', C.green, () => true]].map(([t, c, f], r) => { const y = 145 + r * 135; T(g, 225, y + 11, t, 32, c, RIGHT); return [range(N).map(i => box(g, 250 + i * W, y - 26, 26, 52, PALE, { rx: 5 })), f, c, y]; }), light = async r => { const [L, f, c] = R[r]; for (const i of range(N)) if (f(i)) { L[i].setAttribute('fill', c); await wait(45); } };
    const h = G(g); T(h, 480, 62, 'tokens that pass through', 30, C.mute, BOLD);
    return {
      async rows() { for (const [L] of R) for (const l of L) { show(l, 200).catch(() => {}); await wait(14); } },
      async all() { await light(2); h.querySelector('text').textContent = 'in color: graded'; },
      async some() { await light(0); T(g, 565, 210, 'the hidden tokens', 26, C.orange, BOLD); await wait(1900); await light(1); T(g, 498, 345, 'the encoder reads', 26, C.mute, BOLD); T(g, 870, 345, 'writes', 26, C.purple, RIGHT); },
    };
  });

  const M3 = [['BERT-base', C.orange], ['T5-base', C.purple], ['GPT-2 small', C.green]];
  picture('same-dimensions', (p, svg) => {
    const g = G(svg);
    return {
      async same() { M3.forEach(([t, c], i) => { const x = 175 + i * 305; const h = G(g); T(h, x, 80, t, 33, c, BOLD); box(h, x - 135, 110, 270, 350, '#fffaf0', { stroke: c, 'stroke-width': 5 }); show(h); }); await wait(3000); for (const [k, [a, b]] of [['width', '768'], ['heads', '12 of 64'], ['feed-forward', '3,072']].entries()) { for (const i of range(3)) { const h = G(g); T(h, 175 + i * 305, 160 + k * 110, a, 25, C.mute, BOLD); T(h, 175 + i * 305, 203 + k * 110, b, 38, C.ink, BOLD); show(h).catch(() => {}); } await wait(1500); } },
      async table() { await clear(svg); const t = G(svg, 480, 270); box(t, -125, -105, 250, 210, C.green); range(4).forEach(r => range(5).forEach(k => box(t, -108 + k * 44, -90 + r * 28, 38, 22, '#fff', { rx: 3, 'fill-opacity': 0.35 }))); T(t, 0, 65, 'one table', 32, '#fff', BOLD); show(t); T(svg, 480, 60, 'the embedding table', 34, C.green, BOLD); await wait(900); const a = chip(svg, 165, 270, 'tokens in', { size: 29, w: 230, fill: C.blue, ink: '#fff' }), b = chip(svg, 795, 270, 'output layer', { size: 29, w: 230, fill: C.dark, ink: '#fff' }); await all([show(a), show(b)]); line(svg, 'M288 270 H343 m-14 -12 l14 12 l-14 12', C.mute, 6); line(svg, 'M612 270 H670 m-14 -12 l14 12 l-14 12', C.mute, 6); await wait(1700); await clear(svg); T(svg, 480, 60, 'T5: one table, three uses', 34, C.purple, BOLD); const u = G(svg, 480, 160); box(u, -125, -50, 250, 100, C.green); T(u, 0, 12, 'one table', 32, '#fff', BOLD); await wait(500); for (const [i, [w, c]] of [["encoder's input", C.orange], ["decoder's input", C.purple], ['output', C.dark]].entries()) { line(svg, `M480 215 L${175 + i * 305} 335`, C.mute, 5); await pop(hide(chip(svg, 175 + i * 305, 370, w, { size: 29, w: 270, fill: c, ink: '#fff' })), 280); await wait(400); } },
      async extras() { await clear(svg); const H = [['BERT-base', C.orange], ['GPT-2 small', C.green], ['T5-base', C.purple], ['Llama 3.2 1B', C.blue], ['Qwen3-4B', C.dark]], K = [['biases', [1, 1, 0, 0, 0]], ['shift in the norm', [1, 1, 0, 0, 0]], ['table of positions', [1, 1, 0, 0, 0]]]; K.forEach(([t], k) => T(svg, 390 + k * 220, 65, t, 23, C.ink, BOLD)); for (const [i, [t, c]] of H.entries()) { const y = 135 + i * 82; T(svg, 260, y + 10, t, 29, c, RIGHT); K.forEach(([, v], k) => show(v[i] ? S('circle', { cx: 390 + k * 220, cy: y, r: 21, fill: c }, svg) : S('circle', { cx: 390 + k * 220, cy: y, r: 20, fill: 'none', stroke: PALE, 'stroke-width': 4 }, svg)).catch(() => {})); await wait(450); } },
      async recap() { await clear(svg); chip(svg, 240, 160, 'encoder', { size: 36, w: 290, fill: C.orange, ink: '#fff' }); chip(svg, 240, 370, 'decoder', { size: 36, w: 290, fill: C.purple, ink: '#fff' }); await wait(200); box(svg, 610, 110, 280, 100, C.dark); T(svg, 750, 172, 'keys, values', 34, '#fff', BOLD); box(svg, 610, 320, 280, 100, C.green); T(svg, 750, 382, 'queries', 34, '#fff', BOLD); [160, 370].forEach(y => line(svg, `M395 ${y} H595 m-16 -14 l16 14 l-16 14`, C.mute, 6)); },
      async open() { await clear(svg); for (const [i, [t, n, w, c]] of [['BERT-base', '110 million', 250, C.orange], ['T5-base', '223 million', 507, C.purple]].entries()) { T(svg, 250, 205 + i * 130, t, 33, c, RIGHT); show(box(svg, 275, 160 + i * 130, w, 70, c)); T(svg, 290, 206 + i * 130, n, 30, '#fff', LEFT); await wait(700); } T(svg, 480, 440, 'nearly the same blocks', 34, C.ink, BOLD); },
    };
  });

  // ---- the viewer picks a token and sees what it attends to ----
  picture('who-sees-whom', (p, svg) => {
    const g = G(svg), bx = p.frame.appendChild(el('div', 'play', '<button>BERT</button><button>T5</button><button>GPT-2 small</button> <label>Token <input type="range" min="0" max="5" step="1" value="2"></label>')), B = [...bx.querySelectorAll('button')], I = bx.querySelector('input'); let m = 0;
    bx.style.cssText = 'left:2%;right:2%;top:88%;font:16px system-ui,sans-serif'; I.style.cssText = 'vertical-align:middle;width:170px;min-height:28px'; I.oninput = () => paint(); B.forEach((b, i) => { b.style.cssText = 'font:600 16px system-ui,sans-serif;min-height:42px;margin-right:6px'; b.onclick = () => { b.blur(); m = i; paint(); }; });
    function paint() {
      const i = +I.value, c = M3[m][1], enc = k => m === 0 || (m === 1 && k < 3), sees = k => k === i || (m === 0 ? true : m === 2 ? k < i : enc(i) ? enc(k) : enc(k) || k < i);
      g.textContent = ''; B.forEach((b, k) => { b.style.background = k === m ? c : ''; b.style.color = k === m ? '#fff' : ''; b.setAttribute('aria-pressed', k === m); });
      const X = m === 1 ? [110, 240, 370, 590, 720, 850] : xs(6); if (m === 1) { T(g, 240, 410, 'encoder', 32, C.orange, BOLD); T(g, 720, 410, 'decoder', 32, C.purple, BOLD); line(g, 'M480 250 V420', PALE, 5); } else T(g, 480, 410, m ? 'decoder' : 'encoder', 32, c, BOLD);
      range(6).forEach(k => { if (k !== i && sees(k)) arc(g, X[i], X[k], 320, enc(k) && !enc(i) ? C.orange : c); });
      range(6).forEach(k => { const t = tile(g, X[k], 320, TEXT[k], k === i ? c : sees(k) ? C.blue : PALE, sees(k) ? '#fff' : C.mute); t.style.cursor = 'pointer'; t.onclick = () => { I.value = k; paint(); }; });
      T(g, 480, 55, m === 0 ? 'every token, left and right' : m === 2 ? (i ? 'itself and the earlier tokens' : 'only itself') : enc(i) ? 'every token of the encoder' : 'earlier tokens, and the whole input', 34, C.ink, BOLD);
      p.caption.innerHTML = '<p>' + (m === 1 && !enc(i) ? 'This token is in the decoder. It attends to the earlier tokens of the decoder, and through cross-attention to every token of the encoder.' : m === 2 ? 'A causal mask: no token attends to a later one. The first token attends only to itself.' : 'No causal mask here: every token attends to every other one.') + ' Click a token to choose it.</p>';
    }
    paint(); return { async play() { p.caption.parentNode.style.marginBottom = p.caption.style.minHeight = '0'; PLAY.follow(); await wait(4000); } };
  });
})();
