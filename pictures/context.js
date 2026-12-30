// Pictures for "How long can a sequence be?". The numbers are from chapter 3, section 10, "Context length".
(function () {
  const { C, S, G, T, fly, fade, hide, pop, chip, tween, wait, picture } = PLAY.film, { el } = PLAY, { pulse, BOLD } = PLAY.film.net, { line, range } = PLAY.film.attention;
  const LEFT = Object.assign({}, BOLD, { 'text-anchor': 'start' }), RIGHT = Object.assign({}, BOLD, { 'text-anchor': 'end' }), RED = '#b3372a', PALE = '#e9dcc0';
  const clear = async svg => { const l = [...svg.children]; l.forEach(e => fade(e, 0, 250).catch(() => {})); await wait(270); l.forEach(e => e.remove()); };
  const show = (e, ms) => fade(hide(e), 1, ms || 350), box = (par, x, y, w, h, f, at) => S('rect', Object.assign({ x, y, width: w, height: h, rx: 9, fill: f }, at), par), wide = (b, w, ms) => { const a = +b.getAttribute('width'); return tween(ms || 800, k => b.setAttribute('width', a + (w - a) * k)); };
  // Memory for sequences of GPT-2 small, in gigabytes, from the chapter's row at 1,024 tokens.
  const MEM = n => [0.17 * n / 1024, 0.206 * n / 1024, 0.302 * (n / 1024) ** 2], PART = [['block activations', C.purple], ['logits', C.blue], ['attention weights', C.orange]], size = v => v < 1 ? Math.round(v * 1000) + ' MB' : v < 9.95 ? v.toFixed(1) + ' GB' : Math.round(v) + ' GB';

  picture('one-window', (p, svg) => {
    const g = G(svg), w = 780, L = G(g); box(g, 90, 190, w, 90, '#fffaf0', { stroke: C.mute, 'stroke-width': 5 }); T(g, 480, 90, 'GPT-2 small', 32, C.mute, BOLD);
    return {
      async window() { await wait(1300); T(L, 480, 160, 'one sequence: at most 1,024 tokens', 32, C.ink, BOLD); await show(L); },
      async share() { const a = box(g, 95, 195, 1, 80, C.blue), b = box(g, 95 + (w - 10) * 0.879, 195, 1, 80, C.orange); await wait(1300); await wide(a, (w - 10) * 0.879 - 3, 1000); T(g, 430, 247, 'prompt: 900 tokens', 34, '#fff', BOLD); await wait(1200); await wide(b, (w - 10) * 0.121, 500); T(g, 870, 330, 'reply: 124 tokens', 32, C.orange, RIGHT); },
      async decide() { await clear(svg); for (const [i, t] of ['choose the length', 'train the model at it'].entries()) { const h = chip(svg, 480, 170 + i * 170, t, { size: 40, w: 520, fill: [C.green, C.purple][i], ink: '#fff' }); await pop(hide(h), 320); if (!i) { await wait(1300); line(svg, 'M480 212 V295 m-16 -17 l16 17 l16 -17', C.mute, 7); } } },
    };
  });

  picture('shapes-and-length', (p, svg) => {
    const g = G(svg), R = range(8).map(i => box(g, 110, 90 + i * 40, 250, 30, C.blue, { rx: 5 })); T(g, 235, 60, 'the text, a row per token', 27, C.blue, BOLD); const m = G(g, 660, 245); box(m, -110, -110, 220, 220, C.purple); T(m, 0, -4, 'weights', 36, '#fff', BOLD); T(m, 0, 38, '768 × 768', 28, '#fff', BOLD); R.slice(4).forEach(hide); line(g, 'M385 245 H525 m-17 -16 l17 16 l-17 16', C.mute, 7);
    return {
      async shapes() { await wait(1900); for (const r of R.slice(4)) { await fade(r, 1, 250); await wait(160); } await wait(600); T(g, 660, 410, 'the same weights', 32, C.purple, BOLD); await pulse(m, 400); },
      async table() { await clear(svg); T(svg, 480, 50, 'the table of positions in GPT-2 small', 30, C.mute, BOLD); [['1', 95], ['2', 145], ['3', 195], ['…', 245], ['1,023', 295], ['1,024', 345]].forEach(([t, y]) => { T(svg, 270, y + 30, t, 28, C.ink, RIGHT); if (t !== '…') range(12).forEach(i => box(svg, 300 + i * 40, y, 34, 40, C.green, { rx: 4 })); }); await wait(2900); const h = G(svg); T(h, 270, 435, '1,025', 30, RED, RIGHT); box(h, 300, 405, 474, 42, 'none', { stroke: RED, 'stroke-width': 4, 'stroke-dasharray': '10 8' }); T(h, 537, 436, 'no row', 28, RED, BOLD); await show(h); },
      async rope() { await clear(svg); T(svg, 480, 55, 'RoPE: a rotation from a formula', 32, C.mute, BOLD); const c = G(svg, 260, 240), a = G(c), hand = line(a, 'M0 0 V-105', C.purple, 9); S('circle', { r: 130, fill: 'none', stroke: C.mute, 'stroke-width': 7 }, c); await tween(1700, k => hand.setAttribute('transform', 'rotate(' + 300 * k + ')')); T(svg, 260, 430, 'any position', 30, C.purple, BOLD); await wait(900); const b = box(svg, 500, 200, 1, 60, C.green); await wide(b, 170, 700); T(svg, 585, 305, 'trained on', 27, C.green, BOLD); const r = box(svg, 676, 200, 1, 60, PALE); await wide(r, 220, 700); T(svg, 786, 305, 'never seen', 27, RED, BOLD); T(svg, 700, 165, 'distance', 27, C.mute, BOLD); },
    };
  });

  picture('square-growth', (p, svg) => {
    const g = G(svg), Y = [130, 235, 340], B = PART.map(([t, c], i) => { T(g, 300, Y[i] + 33, t, 29, c, RIGHT); return box(g, 320, Y[i], 14, 50, c, { rx: 5 }); }), h = T(g, 480, 60, '1,024 tokens', 34, C.mute, BOLD);
    return {
      async eight() { await wait(500); h.textContent = '8,192 tokens'; await Promise.all([wide(B[0], 112, 1200), wide(B[1], 112, 1200)]); [0, 1].forEach(i => T(g, 452, Y[i] + 36, '8 times', 32, PART[i][1], LEFT)); },
      async square() { const N = 8, q = G(svg); hide(q); await fade(g, 0, 250); q.style.opacity = ''; await fade(q, 1, 50); const cells = (x, n, s, t) => { range(n * n).forEach(i => box(q, x + (i % n) * s, 110 + Math.floor(i / n) * s, s - 4, s - 4, C.orange, { rx: 3 })); T(q, x + n * s / 2, 440, t, 30, C.ink, BOLD); }; cells(170, 1, 36, '1 token'); await wait(1500); cells(480, N, 36, '8 tokens'); T(q, 188, 480, '1 pair', 27, C.mute, BOLD); T(q, 624, 480, '64 pairs', 27, C.mute, BOLD); this.q = q; },
      async numbers() { await fade(this.q, 0, 250); this.q.remove(); g.style.opacity = ''; await fade(g, 1, 300); T(g, 350, 446, '302 MB', 30, C.orange, LEFT); await wait(2700); wide(B[2], 580, 1500).catch(() => {}); await wait(1500); T(g, 890, 446, '19 GB', 40, C.orange, RIGHT); },
    };
  });

  picture('trade-for-length', (p, svg) => {
    const g = G(svg), R = range(32).map(i => box(g, 90 + (i % 8) * 98, 95 + Math.floor(i / 8) * 40, 90, 30, C.blue, { rx: 5 })), h = T(g, 480, 55, '32 sequences of 1,024 tokens', 32, C.ink, BOLD); T(g, 480, 305, '32,768 tokens per step', 32, C.green, BOLD);
    return {
      async trade() { await wait(1500); for (const [m, t] of [[2, '16 sequences of 2,048 tokens'], [4, '8 sequences of 4,096 tokens'], [8, '4 sequences of 8,192 tokens']]) { h.textContent = t; await tween(600, k => R.forEach((r, i) => { if (i % m !== m - 1) r.setAttribute('width', 90 + 9 * k); })); R.forEach((r, i) => r.setAttribute('rx', 2)); await wait(800); } },
      async left() { T(g, 90, 365, 'attention weights', 28, C.orange, LEFT); for (const [i, [v, w]] of [['9.7', 78], ['19', 156], ['39', 312], ['77', 624]].entries()) { const b = box(g, 90, 382 + i * 36, 1, 30, C.orange, { rx: 4 }); T(g, 90 + w + 14, 406 + i * 36, v + ' GB', 26, C.ink, LEFT); await wide(b, w, 400); await wait(300); } },
    };
  });

  picture('one-too-large', (p, svg) => {
    const g = G(svg), mark = (y, t, ok) => { const h = G(g, 0, y); box(h, 90, -32, 780, 60, ok ? '#dcebe0' : '#f3ddd6'); T(h, 125, 9, ok ? '✓' : '✕', 34, ok ? C.green : RED, BOLD); T(h, 165, 8, t[0], 28, C.ink, LEFT); T(h, 850, 8, t[1], 25, ok ? C.green : RED, RIGHT); return show(h); };
    return {
      async batch() { const s = box(g, 90, 80, 780, 44, C.blue); T(g, 480, 60, 'one sequence', 28, C.mute, BOLD); show(s).catch(() => {}); await mark(200, ['a smaller batch', 'stops at one sequence'], 0); await wait(2500); await mark(280, ['gradient accumulation', 'still a whole sequence'], 0); await wait(600); await mark(360, ['data parallelism', 'still a whole sequence'], 0); },
      async tiles() { await clear(svg); const N = 10, s = 32, q = G(svg, 130, 100); T(svg, 290, 60, 'attention weights', 28, C.mute, BOLD); box(q, 0, 0, N * s, N * s, '#fffaf0', { stroke: C.mute, 'stroke-width': 4, rx: 2 }); T(svg, 680, 210, 'one tile at a time', 34, C.orange, BOLD); T(svg, 680, 260, 'never the whole table', 28, C.mute, BOLD); const t = box(q, 0, 0, 2 * s, 2 * s, C.orange, { rx: 3 }); (async () => { for (let i = 0; i < 25 && svg.contains(q); i++) { t.setAttribute('x', (i % 5) * 2 * s); t.setAttribute('y', Math.floor(i / 5) * 2 * s); await wait(260); } })().catch(() => {}); await wait(4300); T(svg, 680, 330, 'exactly the same answer', 28, C.green, BOLD); },
      async others() { await clear(svg); svg.appendChild(g); g.textContent = ''; fade(g, 1, 10).catch(() => {}); T(g, 480, 60, 'what helps one long sequence', 30, C.mute, BOLD); await mark(140, ['attention in tiles', 'no table of weights'], 1); await wait(300); await mark(220, ['recomputing activations', 'cuts the block activations'], 1); await wait(1900); await mark(300, ['the loss in chunks', 'cuts the logits'], 1); await wait(1900); await mark(380, ['context parallelism', 'one sequence, many devices'], 1); },
    };
  });

  picture('long-documents', (p, svg) => {
    const g = G(svg), K = [C.purple, C.blue, C.green, C.orange]; T(g, 480, 70, 'one sequence of 8,192 tokens', 32, C.mute, BOLD); box(g, 86, 156, 788, 78, 'none', { stroke: C.mute, 'stroke-width': 4 });
    return {
      async short() { let x = 90; for (const i of range(25)) { const w = 20 + (i * 7) % 5 * 5.6; box(g, x, 160, Math.min(w, 870 - x), 70, K[i % 4], { rx: 4 }); x += w; await wait(75); } T(g, 480, 285, 'unrelated documents', 30, C.ink, BOLD); await wait(1300); const a = line(g, 'M845 150 C 800 95, 200 95, 140 150', RED, 5); a.setAttribute('stroke-dasharray', '12 9'); await show(a); T(g, 480, 360, 'nothing to look back for', 34, RED, BOLD); },
      async long() { await clear(svg); T(svg, 480, 70, 'one long document', 32, C.mute, BOLD); const b = box(svg, 90, 160, 1, 70, C.green); await wide(b, 780, 900); const h = G(svg); line(h, 'M830 152 C 780 95, 220 95, 160 152 m2 -20 l-2 20 l20 -4', C.orange, 6); await show(h); for (const [i, t] of ['books', 'long reports', 'code', 'long conversations'].entries()) { const c = chip(svg, 270 + (i % 2) * 420, 310 + Math.floor(i / 2) * 90, t, { size: 32, w: 370, fill: C.dark, ink: '#fff' }); await pop(hide(c), 260); await wait(500); } },
      async stages() { await clear(svg); T(svg, 480, 70, 'the token budget', 32, C.mute, BOLD); const a = box(svg, 90, 160, 1, 90, C.purple), b = box(svg, 90 + 690, 160, 1, 90, C.orange); await wide(a, 684, 1300); T(svg, 430, 216, 'a moderate length', 36, '#fff', BOLD); await wait(1200); await wide(b, 90, 500); T(svg, 870, 300, 'then a long one', 32, C.orange, RIGHT); },
    };
  });

  picture('effective-length', (p, svg) => {
    const g = G(svg);
    return {
      async two() { T(g, 90, 110, 'advertised: the longest it accepts', 31, C.blue, LEFT); const a = box(g, 90, 130, 1, 64, C.blue); await wide(a, 780, 900); await wait(2100); T(g, 90, 290, 'effective: what it can reliably use', 31, C.green, LEFT); const b = box(g, 90, 310, 1, 64, C.green); await wide(b, 500, 900); },
      async hide() { await clear(svg); T(svg, 480, 60, 'a long filler text, and one fact in it', 30, C.mute, BOLD); box(svg, 90, 95, 780, 54, PALE); const f = G(svg, 130, 122); box(f, -34, -22, 68, 44, C.orange); T(f, 0, 9, 'fact', 25, '#fff', BOLD); line(svg, 'M90 420 H880', C.mute, 4); T(svg, 485, 500, 'where the fact is', 27, C.mute, BOLD); T(svg, 100, 460, 'start', 26, C.ink, LEFT); T(svg, 870, 460, 'end', 26, C.ink, RIGHT); T(svg, 480, 195, 'how often it is retrieved', 27, C.green, BOLD); const l = line(svg, '', C.green, 8), F = u => 385 - 150 * (2 * u - 1) ** 2, X = u => 130 + 700 * u; await tween(5200, k => { PLAY.film.put(f, X(k), 122); l.setAttribute('d', 'M' + range(41).map(i => X(k * i / 40) + ' ' + F(k * i / 40)).join(' L')); }); },
      async recap() { await clear(svg); for (const [x, n, s, t, u] of [[190, 4, 34, '4 tokens', '16 pairs'], [560, 8, 34, '8 tokens', '64 pairs']]) { const q = G(svg); range(n * n).forEach(i => box(q, x + (i % n) * s, 90 + Math.floor(i / n) * s, s - 4, s - 4, C.orange, { rx: 3 })); T(q, x + n * s / 2, 410, t, 32, C.ink, BOLD); T(q, x + n * s / 2, 452, u, 30, C.orange, BOLD); await show(q); await wait(900); } },
      async next() { await clear(svg); const c = G(svg, 480, 240), hand = line(c, 'M0 0 V-120', C.purple, 10); S('circle', { r: 150, fill: 'none', stroke: C.mute, 'stroke-width': 8 }, c); T(svg, 480, 460, 'stretch the formula', 38, C.orange, BOLD); await tween(2600, k => hand.setAttribute('transform', 'rotate(' + 330 * k + ')')); },
    };
  });

  // ---- the viewer chooses a length and sees what a step holds for it ----
  picture('choose-a-length', (p, svg) => {
    const g = G(svg), bx = p.frame.appendChild(el('div', 'play', '<label>Tokens in a sequence <input type="range" min="0" max="3" step="1" value="1"></label> <button>Fixed tokens per step</button> <button>Attention in tiles</button>')), I = bx.querySelector('input'), [b1, b2] = bx.querySelectorAll('button'); let batch = false, tiles = false;
    bx.style.cssText = 'left:3%;right:3%;top:88%;font:17px system-ui,sans-serif'; I.style.cssText = 'vertical-align:middle;width:170px;min-height:28px'; [b1, b2].forEach(b => { b.style.cssText = 'font:600 16px system-ui,sans-serif;min-height:42px;margin-left:8px'; }); I.oninput = () => paint(); b1.onclick = () => { b1.blur(); batch = !batch; paint(); }; b2.onclick = () => { b2.blur(); tiles = !tiles; paint(); };
    function paint() {
      const n = 1024 * 2 ** I.value, q = batch ? 32768 / n : 1, m = MEM(n).map((v, i) => i === 2 && tiles ? 0 : v * q), top = batch ? 80 : 20; g.textContent = ''; [[b1, batch], [b2, tiles]].forEach(([b, on]) => { b.style.background = on ? C.green : ''; b.style.color = on ? '#fff' : ''; b.setAttribute('aria-pressed', on); });
      T(g, 480, 55, (q > 1 ? q + ' sequences of ' : 'one sequence of ') + n.toLocaleString('en-US') + ' tokens', 36, C.ink, BOLD); PART.forEach(([t, c], i) => { const y = 95 + i * 88; T(g, 90, y + 14, t, 27, c, LEFT); const w = Math.max(m[i] ? 3 : 0, m[i] / top * 640); if (w) box(g, 90, y + 24, w, 40, c, { rx: Math.min(6, w / 2) }); T(g, 104 + w, y + 54, m[i] ? size(m[i]) : 'not stored', 28, C.ink, LEFT); });
      T(g, 480, 408, 'together: ' + size(m[0] + m[1] + m[2]), 38, C.orange, BOLD);
      p.caption.innerHTML = '<p>' + (tiles ? 'No table of attention weights is stored. ' + (batch ? 'At a fixed number of tokens per step, a longer context takes no more of this memory.' : 'What is left grows in step with the length.') : batch ? 'The tokens per step stay at 32,768. Only the attention weights grow.' : 'Double the length: two of them double, and the attention weights take four times the memory.') + (n > 1024 ? ' GPT-2 small stops at 1,024 tokens, so this is what it would hold.' : '') + '</p>';
    }
    paint(); return { async play() { p.caption.parentNode.style.marginBottom = p.caption.style.minHeight = '0'; PLAY.follow(); await wait(4000); } };
  });
})();
