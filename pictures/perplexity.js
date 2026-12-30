// Pictures for "How unsure is the model?". The numbers are from chapter 3, section 1, "Perplexity and bits per byte".
(function () {
  const { C, S, G, T, fade, hide, pop, chip, tween, wait, picture } = PLAY.film, { el } = PLAY, { pulse, BOLD } = PLAY.film.net, { line, range } = PLAY.film.attention;
  const all = l => Promise.all(l), LEFT = Object.assign({}, BOLD, { 'text-anchor': 'start' }), RIGHT = Object.assign({}, BOLD, { 'text-anchor': 'end' });
  const clear = async svg => { const l = [...svg.children]; l.forEach(e => fade(e, 0, 250).catch(() => {})); await wait(270); l.forEach(e => e.remove()); };
  const show = (e, ms) => fade(hide(e), 1, ms || 350), arrow = (par, x, y, w, c) => line(par, 'M' + x + ' ' + y + ' h' + w + ' m' + (w > 0 ? -14 : 14) + ' -12 l' + (w > 0 ? 14 : -14) + ' 12 l' + (w > 0 ? -14 : 14) + ' 12', c || C.mute, 6);
  const WORD = 'unbelievable', letters = (par, x, y, w, t, f) => range(t.length).map(i => { const g = G(par, x + (i + 0.5) * w, y); S('rect', { x: -w / 2 + 2, y: -30, width: w - 4, height: 60, rx: 7, fill: f }, g); T(g, 0, 11, t[i], 32, '#fff', BOLD); return g; });

  picture('choices', (p, svg) => {
    const D = range(10).map(i => { const g = G(svg, 116 + i * 81, 215); S('rect', { x: -31, y: -65, width: 62, height: 130, rx: 8, fill: C.blue }, g); T(g, 0, 10, '0.1', 26, '#fff', BOLD); return g; }); D.forEach(hide); D.forEach((d, i) => wait(i * 90).then(() => pop(d, 250)).catch(() => {}));
    return {
      async ten() { T(svg, 480, 110, '10 tokens, equally likely', 28, C.blue, BOLD); }, async loss() { await show(T(svg, 480, 400, 'loss 2.3', 60, C.orange, BOLD)); },
      async back() { await clear(svg); chip(svg, 220, 250, 'loss 2.3', { size: 38, w: 230, fill: C.orange, ink: '#fff' }); await show(arrow(svg, 360, 250, 170)); await pop(hide(chip(svg, 720, 250, 'perplexity 10', { size: 38, w: 330, fill: C.blue, ink: '#fff' })), 350); T(svg, 720, 335, 'an even 10-way choice', 27, C.mute, BOLD); },
      async ends() { await clear(svg); line(svg, 'M110 290 H850', C.mute, 5); const at = [[110, '1', 'certainty', C.green], [850, '50,257', 'knows nothing', C.orange]]; for (const [x, n, t, c] of at) { S('circle', { cx: x, cy: 290, r: 15, fill: c }, svg); T(svg, x, 245, n, 38, c, BOLD); T(svg, x, 345, t, 26, C.mute, BOLD); } await wait(3200); const b = S('circle', { cx: 850, cy: 290, r: 20, fill: C.blue }, svg); T(svg, 480, 180, 'training', 32, C.blue, BOLD); arrow(svg, 580, 205, -200, C.blue); await tween(2200, k => b.setAttribute('cx', 850 - 560 * k)); },
    };
  });

  picture('plausible', (p, svg) => {
    const N = 20, M = 12, cells = range(N * M).map(i => S('rect', { x: 184 + (i % N) * 30, y: 150 + Math.floor(i / N) * 27, width: 25, height: 22, rx: 4, fill: C.pale }, svg)), top = G(svg), lit = f => cells.forEach((c, i) => c.setAttribute('fill', f(i) ? C.blue : C.pale)); T(svg, 480, 510, 'the vocabulary', 25, C.mute, BOLD); chip(top, 480, 75, 'Once', { size: 34 });
    return {
      async once() { lit(i => i === 87); const g = chip(svg, 480, 300, 'upon', { size: 36, fill: C.blue, ink: '#fff' }); await pop(hide(g), 300); this.g = g; },
      async nouns() { this.g.remove(); top.textContent = ''; chip(top, 480, 75, 'Once upon a time there was a', { size: 34 }); lit(i => (i * 7) % 11 < 3); },
      async fixed() { for (const f of [i => i === 87, i => (i * 7) % 11 < 3, i => (i * 5) % 23 < 2]) { lit(f); await wait(900); } },
    };
  });

  picture('four-steps', (p, svg) => {
    const X = i => 140 + i * 225, W = ['"Once"', '"… there was a"', '"happily ever"', '"the fox"'], g = G(svg); W.forEach((w, i) => T(g, X(i), 455, w, 25, C.ink, BOLD)); line(g, 'M50 415 H910', C.mute, 3);
    const one = i => S('rect', { x: X(i) - 12, y: 385, width: 24, height: 24, rx: 5, fill: C.green }, g), many = i => { const h = G(g); range(100).forEach(k => S('rect', { x: X(i) - 75 + (k % 10) * 15, y: 260 + Math.floor(k / 10) * 15, width: 12, height: 12, rx: 3, fill: C.orange }, h)); return h; };
    return {
      async certain() { await all([0, 2].map(i => show(one(i)))); [0, 2].forEach(i => T(g, X(i), 365, '1', 38, C.green, BOLD)); }, async lost() { await all([1, 3].map(i => show(many(i)))); [1, 3].forEach(i => T(g, X(i), 240, '100', 38, C.orange, BOLD)); },
      async multiply() { await clear(svg); const row = async (y, v, c, t) => { v.forEach((n, i) => { T(svg, 130 + i * 145, y, n, 44, c, BOLD); if (i < 3) T(svg, 202 + i * 145, y, '×', 32, C.mute, BOLD); }); T(svg, 660, y, '=', 40, C.mute, BOLD); await show(T(svg, 800, y, '10,000', 46, C.ink, BOLD)); T(svg, 348, y + 48, t, 25, C.mute, BOLD); }; await row(170, ['1', '100', '1', '100'], C.orange, 'the model'); await wait(1900); await row(350, ['10', '10', '10', '10'], C.blue, 'an even 10-way choice at every step'); },
      async lesson() { await clear(svg); for (const [x, t, u, c] of [[270, 'the easy half', 'perfect', C.green], [690, 'the hard half', 'lost', C.orange]]) { const b = G(svg, x, 250); S('rect', { x: -190, y: -100, width: 380, height: 200, rx: 18, fill: c }, b); T(b, 0, -15, t, 32, '#fff', BOLD); T(b, 0, 45, u, 44, '#fff', BOLD); await pop(hide(b), 350); await wait(500); } T(svg, 480, 440, 'perplexity 10', 38, C.ink, BOLD); },
    };
  });

  picture('two-tokenizers', (p, svg) => {
    const g = G(svg), A = 165, B = 365; let w = letters(g, 222, 80, 43, WORD, C.dark);
    const col = (x, n, y, c) => { const r = G(g, x, y); range(n).forEach(i => S('rect', { x: -4 + (i % 8) * 22 - 84, y: Math.floor(i / 8) * 24 - 12, width: 18, height: 18, rx: 4, fill: i ? C.pale : c }, r)); return r; };
    return {
      async word() { T(g, 480, 150, 'a chance of 1 in 16', 28, C.mute, BOLD); await all(w.map(e => pulse(e, 400))); },
      async one() { T(g, 70, 248, 'A', 46, C.blue, BOLD); await pop(hide(chip(g, 330, 235, WORD, { size: 34, w: 430, fill: C.blue, ink: '#fff' })), 300); await show(col(680, 16, 235, C.blue)); T(g, 855, 247, '16-way', 27, C.blue, BOLD); },
      async two() { T(g, 70, 393, 'B', 46, C.green, BOLD); await pop(hide(chip(g, 240, 380, 'unbeliev', { size: 34, w: 250, fill: C.green, ink: '#fff' })), 300); await pop(hide(chip(g, 463, 380, 'able', { size: 34, w: 164, fill: C.green, ink: '#fff' })), 300); await show(col(655, 4, 380, C.green)); await show(col(765, 4, 380, C.green)); T(g, 855, 392, '4-way', 27, C.green, BOLD); T(g, 855, 422, 'twice', 25, C.green, BOLD); },
      async scores() { await clear(svg); for (const [x, n, v, c, t] of [[270, 'model A', '16', C.blue, 'one hard step'], [690, 'model B', '4', C.green, 'two easy steps']]) { T(svg, x, 120, n, 32, C.ink, BOLD); await show(T(svg, x, 275, v, 130, c, BOLD)); T(svg, x, 335, 'perplexity', 26, C.mute, BOLD); T(svg, x, 420, t, 30, c, BOLD); await wait(500); } },
      async track() { await clear(svg); const R = [[270, 190, 110, C.blue, '400 metres', 2], [715, 95, 55, C.green, '200 metres', 1]], d = R.map(([x, a, b, c, t]) => { S('ellipse', { cx: x, cy: 250, rx: a, ry: b, fill: 'none', stroke: C.pale, 'stroke-width': 26 }, svg); T(svg, x, 440, t, 28, C.ink, BOLD); return S('circle', { r: 14, fill: c, cx: x + a, cy: 250 }, svg); }); await tween(5200, k => R.forEach(([x, a, b, , , s], i) => { const f = k * 4 * Math.PI / s; d[i].setAttribute('cx', x + a * Math.cos(f)); d[i].setAttribute('cy', 250 + b * Math.sin(f)); })); },
    };
  });

  picture('halving', (p, svg) => {
    const g = G(svg), W = range(16).map(i => S('rect', { x: 92 + (i % 8) * 98, y: 95 + Math.floor(i / 8) * 85, width: 88, height: 68, rx: 9, fill: C.blue }, g)), Q = []; W.forEach(hide); let left = T(g, 480, 330, '', 34, C.ink, BOLD);
    return {
      async sixteen() { for (const w of W) await fade(w, 1, 60); left.textContent = '16 words'; },
      async halve() { for (const [i, n] of [8, 4, 2, 1].entries()) { all(W.slice(n).map(w => fade(w, 0.12, 300))).catch(() => {}); left.textContent = n + ' left'; const q = chip(g, 210 + i * 180, 425, 'yes or no?', { size: 25, w: 165, fill: C.orange, ink: '#fff' }); await pop(hide(q), 250); await wait(620); } T(g, 480, 505, '4 questions: 4 bits', 32, C.orange, BOLD); },
      async both() { await clear(svg); for (const [y, n, l, c] of [[180, 'A', [[4, 'unbelievable', 560]], C.blue], [360, 'B', [[2, 'unbeliev', 272], [2, 'able', 272]], C.green]]) { T(svg, 80, y + 14, n, 46, c, BOLD); let x = 130; for (const [b, t, w] of l) { const k = G(svg, x + w / 2, y); S('rect', { x: -w / 2, y: -42, width: w, height: 84, rx: 12, fill: c }, k); T(k, 0, -4, t, 28, '#fff', BOLD); T(k, 0, 29, b + ' bits', 26, '#fff', BOLD); await pop(hide(k), 300); x += w + 16; } T(svg, 815, y + 14, '4 bits', 42, C.ink, BOLD); await wait(1100); } },
    };
  });

  picture('per-byte', (p, svg) => {
    const g = G(svg); let L = letters(g, 180, 110, 50, WORD, C.dark);
    return {
      async letters() { for (const [i, l] of L.entries()) { T(g, 205 + i * 50, 170, String(i + 1), 22, C.mute, BOLD); await wait(110); } T(g, 480, 225, '12 bytes', 36, C.ink, BOLD); },
      async divide() { for (const [y, n, c, cuts] of [[320, 'A', C.blue, 1], [420, 'B', C.green, 2]]) { T(g, 130, y + 12, n, 40, c, BOLD); range(cuts).forEach(i => S('rect', { x: cuts === 1 ? 180 : i ? 434 : 180, y: y - 26, width: cuts === 1 ? 380 : i ? 126 : 248, height: 52, rx: 9, fill: c }, g)); T(g, 640, y + 12, '4 bits', 30, C.ink, BOLD); await show(T(g, 820, y + 14, '0.33', 46, c, BOLD)); await wait(700); } T(g, 820, 490, 'bits per byte', 26, C.mute, BOLD); },
      async compress() { await clear(svg); S('rect', { x: 120, y: 130, width: 720, height: 90, rx: 10, fill: C.dark }, svg); T(svg, 480, 186, 'plain text: 8 bits per byte', 30, '#fff', BOLD); await wait(1400); const r = S('rect', { x: 120, y: 300, width: 720, height: 90, rx: 10, fill: C.green }, svg); await tween(1200, k => r.setAttribute('width', 720 - 630 * k)); T(svg, 235, 355, 'the same text at 1 bit per byte', 30, C.green, LEFT); },
    };
  });

  picture('totals', (p, svg) => {
    const g = G(svg), U = 40, cap = (x, y, t, c, a) => T(g, x, y, t, 28, c, a || BOLD); S('rect', { x: 150, y: 100, width: 12 * U - 6, height: 66, rx: 9, fill: C.dark }, g); T(g, 390, 143, 'unbelievable', 30, '#fff', BOLD); cap(390, 200, '12 bytes, 4 bits', C.mute);
    return {
      async words() { const r = G(g, 150 + 14 * U, 133); S('rect', { x: -2 * U, y: -33, width: 4 * U, height: 66, rx: 9, fill: C.purple }, r); T(r, 0, 10, 'luck', 30, '#fff', BOLD); await pop(hide(r), 300); cap(150 + 14 * U, 200, '4 bytes, 6 bits', C.mute); },
      async total() { await show(T(g, 330, 300, '4 + 6 = 10 bits', 36, C.orange, BOLD)); await wait(500); await show(T(g, 330, 360, '12 + 4 = 16 bytes', 36, C.blue, BOLD)); await wait(1200); T(g, 700, 345, '0.63', 72, C.green, BOLD); cap(700, 385, 'bits per byte', C.mute); },
      async plain() { cap(330, 460, '(0.33 + 1.5) / 2', C.mute); await show(T(g, 700, 470, '0.92', 46, C.mute, BOLD)); const l = line(g, 'M640 455 H760', C.orange, 6); await show(l); },
      async recap() { await clear(svg); for (const [y, t, u, c] of [[170, 'perplexity', 'per token', C.orange], [350, 'bits per byte', 'per byte', C.green]]) { chip(svg, 290, y, t, { size: 34, w: 300, fill: c, ink: '#fff' }); T(svg, 660, y + 12, u, 34, C.ink, BOLD); await wait(900); } },
      async next() { await clear(svg); T(svg, 480, 250, 'text', 90, C.blue, BOLD); await wait(900); T(svg, 480, 350, 'from where?', 38, C.orange, BOLD); },
    };
  });

  // ---- the viewer cuts the word; the probability of the whole word stays, so the bits stay ----
  picture('cut-the-word', (p, svg) => {
    const g = G(svg), bx = p.frame.appendChild(el('div', 'play', '<label>The chance of the whole word: 1 in <b>16</b> <input type="range" min="1" max="12" step="1" value="4"></label> <button>No cuts</button>')), I = bx.querySelector('input'), B = bx.querySelector('button'), say = t => { p.caption.innerHTML = '<p>' + t + '</p>'; }; let cuts = new Set();
    bx.style.cssText = 'left:3%;right:3%;top:84%;font:18px system-ui,sans-serif'; I.style.cssText = 'vertical-align:middle;width:220px;min-height:28px'; B.style.cssText = 'font:600 17px system-ui,sans-serif;min-height:44px'; I.oninput = () => draw(); B.onclick = () => { B.blur(); cuts.clear(); draw(); };
    function draw() {
      const bits = +I.value, n = cuts.size + 1; bx.querySelector('b').textContent = (2 ** bits).toLocaleString('en'); g.textContent = ''; const x0 = 180, w = 50, col = [C.blue, C.green, C.purple, C.orange]; let k = 0;
      [...WORD].forEach((l, i) => { if (cuts.has(i)) k++; const c = G(g, x0 + (i + 0.5) * w, 120); S('rect', { x: -w / 2 + (cuts.has(i) || !i ? 4 : 0), y: -36, width: w - (cuts.has(i) || !i ? 4 : 0) - (cuts.has(i + 1) || i === 11 ? 4 : 0), height: 72, fill: col[k % 4] }, c); T(c, 0, 12, l, 34, '#fff', BOLD); });
      range(11).forEach(j => { const i = j + 1, h = G(g, x0 + i * w, 120); h.setAttribute('role', 'button'); h.setAttribute('tabindex', '0'); h.setAttribute('aria-label', (cuts.has(i) ? 'Join before ' : 'Cut before ') + WORD[i] + ', letter ' + (i + 1)); h.style.cursor = 'pointer'; S('rect', { x: -20, y: -62, width: 40, height: 128, fill: 'transparent' }, h); S('path', { d: 'M0 -58 V-44 M0 44 V58', stroke: cuts.has(i) ? C.orange : C.mute, 'stroke-width': 6, 'stroke-linecap': 'round' }, h); const f = () => { cuts.has(i) ? cuts.delete(i) : cuts.add(i); draw(); }; h.addEventListener('click', f); h.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); e.stopPropagation(); f(); } }); });
      const px = 2 ** (bits / n); for (const [x, t, v, c] of [[180, n === 1 ? 'token' : 'tokens', String(n), C.ink], [440, 'perplexity', px >= 100 ? Math.round(px).toLocaleString('en') : px.toFixed(px % 1 ? 1 : 0), C.orange], [740, 'bits per byte', (bits / 12).toFixed(2), C.green]]) { T(g, x, 315, v, 64, c, BOLD); T(g, x, 355, t, 26, C.mute, BOLD); }
      say(n === 1 ? 'Click between two letters to cut the word into tokens. The chance of the whole word stays the same.' : 'More cuts make the perplexity smaller. The bits per byte do not move, because the word has not become easier.');
    }
    draw(); return { async play() { p.caption.parentNode.style.marginBottom = p.caption.style.minHeight = '0'; PLAY.follow(); await wait(4000); } };
  });
})();
