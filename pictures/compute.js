// Pictures for "What does a run cost?". The numbers are from chapter 3, section 6, "Counting compute".
(function () {
  const { C, S, G, T, fade, hide, pop, chip, tween, wait, picture } = PLAY.film, { el } = PLAY, { pulse, BOLD } = PLAY.film.net, { line, range } = PLAY.film.attention;
  const LEFT = Object.assign({}, BOLD, { 'text-anchor': 'start' }), RIGHT = Object.assign({}, BOLD, { 'text-anchor': 'end' }), RED = '#b3372a', PALE = '#e9dcc0';
  const clear = async svg => { const l = [...svg.children]; l.forEach(e => fade(e, 0, 250).catch(() => {})); await wait(270); l.forEach(e => e.remove()); };
  const show = (e, ms) => fade(hide(e), 1, ms || 350), box = (par, x, y, w, h, f, at) => S('rect', Object.assign({ x, y, width: w, height: h, rx: 9, fill: f }, at), par), grow = (b, w, ms) => { const a = +b.getAttribute('width'); return tween(ms || 800, k => b.setAttribute('width', a + (w - a) * k)); };
  const cell = (par, x, y, c, s) => { const h = G(par, x, y); box(h, -s / 2, -s / 2, s, s, c); return h; };

  picture('count-flops', (p, svg) => {
    const g = G(svg), V = range(3).map(i => cell(g, 190, 150 + i * 90, C.blue, 66)), M = range(6).map(i => cell(g, 400 + (i % 2) * 90, 150 + Math.floor(i / 2) * 90, C.purple, 66)), O = range(2).map(i => cell(g, 755, 195 + i * 90, PALE, 66)); T(g, 190, 70, '3 numbers', 28, C.blue, BOLD); T(g, 445, 70, '6 weights', 28, C.purple, BOLD); T(g, 295, 252, '×', 46, C.ink, BOLD); const eq = T(g, 600, 254, '=', 46, C.ink, BOLD); T(g, 755, 70, '2 outputs', 28, C.orange, BOLD); let n;
    return {
      async vector() { n = T(g, 445, 420, '0 multiplications', 32, C.purple, BOLD); await wait(1100); for (const i of range(6)) { const c = i % 2, r = Math.floor(i / 2); pulse(V[r], 260).catch(() => {}); await pulse(M[(r * 2) + c], 260); n.textContent = (i + 1) + (i ? ' multiplications' : ' multiplication'); await wait(260); } },
      async adds() { eq.remove(); for (const i of range(2)) { for (const r of range(3)) { const l = line(g, 'M' + (430 + i * 90) + ' ' + (150 + r * 90) + ' L' + 718 + ' ' + (195 + i * 90), C.orange, 4); show(l, 200).catch(() => {}); } await wait(500); O[i].firstChild.setAttribute('fill', C.orange); await pulse(O[i], 350); } T(g, 755, 420, '4 additions', 30, C.orange, BOLD); await wait(2200); T(g, 480, 500, 'about 2 operations for every weight', 38, C.ink, BOLD); },
      async flop() { await clear(svg); for (const [i, t] of ['×', '+'].entries()) { T(svg, 270 + i * 420, 175, t, 90, C.ink, BOLD); T(svg, 270 + i * 420, 225, i ? 'an add' : 'a multiply', 28, C.mute, BOLD); await wait(500); } const h = chip(svg, 480, 370, 'FLOP', { size: 56, w: 240, fill: C.orange, ink: '#fff' }); await pop(hide(h), 350); },
    };
  });

  picture('forward-cost', (p, svg) => {
    const g = G(svg), t = chip(g, 90, 270, 'token', { size: 26, w: 120, fill: C.blue, ink: '#fff' }), L = range(12).map(i => box(g, 188 + i * 44, 150, 36, 240, C.purple)), F = box(g, 730, 130, 120, 280, C.green); T(g, 450, 445, '12 layers', 30, C.purple, BOLD); T(g, 790, 445, 'final linear layer', 27, C.green, BOLD); g.appendChild(t);
    return {
      async stack() { await wait(900); await tween(1900, k => PLAY.film.put(t, 90 + 790 * k)); await show(T(g, 480, 80, 'each weight once', 34, C.ink, BOLD)); },
      async price() { await clear(svg); T(svg, 480, 60, 'GPT-2 small, one token, forward', 32, C.mute, BOLD); T(svg, 230, 190, '123.7 million', 42, C.purple, BOLD); T(svg, 230, 228, 'parameters', 26, C.mute, BOLD); T(svg, 455, 190, '× 2', 42, C.ink, BOLD); await show(T(svg, 710, 190, '247 million', 50, C.orange, BOLD)); T(svg, 710, 228, 'FLOPs', 26, C.mute, BOLD); },
      async final() { const a = box(svg, 90, 320, 1, 80, C.purple), b = box(svg, 90 + 780 * 0.69, 320, 1, 80, C.green); await grow(a, 780 * 0.69 - 6); T(svg, 355, 372, '12 layers', 30, '#fff', BOLD); await grow(b, 780 * 0.31, 500); T(svg, 750, 372, '31%', 34, '#fff', BOLD); T(svg, 870, 445, 'scoring 50,257 vocabulary entries', 28, C.green, RIGHT); },
    };
  });

  picture('three-passes', (p, svg) => {
    const g = G(svg), P = [[90, C.blue, 'forward'], [355, C.orange, ''], [620, C.orange, '']], B = []; T(g, 480, 60, 'one token, in training', 32, C.mute, BOLD);
    return {
      async forward() { B.push(box(g, 90, 150, 1, 100, C.blue)); await grow(B[0], 250, 600); T(g, 215, 210, 'forward', 34, '#fff', BOLD); await wait(1400); const b = box(g, 355, 150, 1, 100, C.orange); await grow(b, 515, 1000); T(g, 612, 210, 'backward: twice as much', 34, '#fff', BOLD); },
      async six() { for (const i of range(3)) { T(g, 215 + i * 265, 310, '2', 48, i ? C.orange : C.blue, BOLD); await wait(350); } T(g, 347, 308, '+', 40, C.ink, BOLD); T(g, 612, 308, '+', 40, C.ink, BOLD); const h = G(g, 480, 420); T(h, 0, 0, '6 FLOPs', 56, C.ink, BOLD); T(h, 0, 48, 'for every parameter and every token', 29, C.mute, BOLD); await pop(hide(h), 350); },
      async token() { await clear(svg); T(svg, 480, 60, 'GPT-2 small, one token, in training', 32, C.mute, BOLD); const h = G(svg, 480, 250); T(h, 0, 0, '742 million', 88, C.orange, BOLD); T(h, 0, 60, 'FLOPs', 36, C.ink, BOLD); await pop(hide(h), 350); },
    };
  });

  picture('peak-and-real', (p, svg) => {
    const g = G(svg), w = 780; T(g, 90, 90, 'the peak rate of an accelerator', 30, C.mute, LEFT); const full = box(g, 90, 115, 1, 100, PALE), use = box(g, 90, 115, 1, 100, C.green); let cap;
    return {
      async peak() { await grow(full, w, 900); await wait(2600); await grow(use, w * 0.5, 1000); await grow(use, w * 0.3, 600); await grow(use, w * 0.4, 500); T(g, 90, 262, '30% to 50% achieved', 32, C.green, LEFT); },
      async rest() { for (const [i, t] of ['memory movement', 'communication', 'data loading', 'waiting'].entries()) { const h = chip(g, 235 + (i % 2) * 490, 340 + Math.floor(i / 2) * 85, t, { size: 30, w: 330, fill: C.orange, ink: '#fff' }); await pop(hide(h), 260); await wait(750); } },
      async name() { T(g, 90 + w * 0.2, 178, 'MFU', 40, '#fff', BOLD); T(g, 870, 262, 'the rest', 32, C.orange, RIGHT); },
      async step() { await clear(svg); T(svg, 480, 60, 'one training step of GPT-2 small', 32, C.mute, BOLD); const sq = G(svg, 90, 110); range(32).forEach(i => box(sq, (i % 8) * 47, Math.floor(i / 8) * 47, 40, 40, C.blue, { rx: 5 })); await show(sq); T(svg, 275, 345, '32 sequences', 30, C.blue, BOLD); T(svg, 275, 382, 'of 1,024 tokens', 26, C.mute, BOLD); await wait(3300); const h = G(svg, 700, 215); S('circle', { r: 85, fill: 'none', stroke: C.mute, 'stroke-width': 8 }, h); const a = line(h, 'M0 0 V-62', C.orange, 8); show(h).catch(() => {}); await tween(1000, k => a.setAttribute('transform', 'rotate(' + 54 * k + ')')); T(svg, 700, 365, '0.15 seconds', 44, C.orange, BOLD); },
    };
  });

  picture('whole-run', (p, svg) => {
    const g = G(svg), eq = (par, y, a, b, c) => { T(par, 175, y, a, 38, C.purple, BOLD); T(par, 175, y + 36, 'parameters', 24, C.mute, BOLD); T(par, 460, y, b, 38, C.blue, BOLD); T(par, 460, y + 36, 'tokens', 24, C.mute, BOLD); T(par, 318, y, '×', 38, C.ink, BOLD); }; T(g, 480, 60, 'an example run of GPT-2 small', 32, C.mute, BOLD);
    return {
      async tokens() { await wait(300); eq(g, 180, '123.7 million', '2.5 billion', ''); }, async hours() { const h = G(g, 760, 185); T(h, 0, 0, '3 hours', 58, C.orange, BOLD); T(h, 0, 42, 'on one accelerator', 25, C.mute, BOLD); await pop(hide(h), 350); },
      async larger() { await clear(svg); box(svg, 110, 235, 30, 30, C.purple, { rx: 4 }); T(svg, 125, 300, '1', 28, C.purple, BOLD); await wait(400); const m = box(svg, 200, 165, 170, 170, C.purple); await show(m); T(svg, 285, 375, '32 times', 32, C.purple, BOLD); T(svg, 285, 410, 'the parameters', 25, C.mute, BOLD); await wait(3300); T(svg, 430, 262, '×', 48, C.ink, BOLD); const t = box(svg, 490, 220, 12, 60, C.blue); await grow(t, 384, 1100); T(svg, 682, 375, '32 times', 32, C.blue, BOLD); T(svg, 682, 410, 'the tokens', 25, C.mute, BOLD); },
      async days() { await clear(svg); T(svg, 90, 100, 'GPT-2 small', 30, C.ink, LEFT); box(svg, 90, 120, 3, 60, C.orange, { rx: 1 }); T(svg, 112, 162, '3 hours', 34, C.orange, LEFT); T(svg, 90, 290, '32 times the parameters', 30, C.ink, LEFT); const b = box(svg, 90, 310, 1, 60, C.orange); await grow(b, 780, 1700); T(svg, 480, 352, '140 days', 36, '#fff', BOLD); T(svg, 480, 460, 'about 1,000 times the compute', 34, C.ink, BOLD); },
    };
  });

  picture('attention-cost', (p, svg) => {
    const g = G(svg), X = i => 130 + i * 100, K = range(8).map(i => { const h = G(g, X(i), 330); box(h, -36, -28, 72, 56, C.blue); T(h, 0, 9, 'key', 25, '#fff', BOLD); return h; }), q = G(g, X(0), 130); box(q, -48, -28, 96, 56, C.orange); T(q, 0, 9, 'query', 27, '#fff', BOLD); const W = G(g);
    return {
      async scores() { await wait(500); for (const i of range(8)) { W.textContent = ''; PLAY.film.put(q, X(i)); range(i + 1).forEach(j => line(W, 'M' + X(i) + ' 160 L' + X(j) + ' 300', C.orange, 4)); await wait(520); } T(g, 480, 440, 'no parameters in it', 34, C.ink, BOLD); },
      async grows() { await clear(svg); T(svg, 480, 60, 'GPT-2 small: extra cost in the layers', 32, C.mute, BOLD); line(svg, 'M110 440 H860', C.mute, 4); const f = n => n / 9216, X2 = n => 130 + n * 0.66, Y = v => 440 - v * 2700, l = line(svg, '', C.orange, 8); T(svg, 480, 520, 'tokens', 27, C.mute, BOLD); await tween(1800, k => l.setAttribute('d', 'M130 440 L' + X2(256 * k) + ' ' + Y(f(256 * k)))); S('circle', { cx: X2(256), cy: Y(f(256)), r: 13, fill: C.orange }, svg); T(svg, X2(256), Y(f(256)) - 30, '3%', 36, C.orange, BOLD); T(svg, X2(256), 478, '256', 27, C.ink, BOLD); this.go = async () => { await tween(1500, k => l.setAttribute('d', 'M130 440 L' + X2(256 + 768 * k) + ' ' + Y(f(256 + 768 * k)))); S('circle', { cx: X2(1024), cy: Y(f(1024)), r: 13, fill: C.orange }, svg); T(svg, X2(1024) - 10, Y(f(1024)) - 28, '11%', 44, C.orange, BOLD); T(svg, X2(1024), 478, '1,024', 27, C.ink, BOLD); }; },
      full() { return this.go(); },
      async recap() { await clear(svg); for (const [x, t, s, c] of [[150, '6', '', C.ink], [420, 'parameters', '', C.purple], [750, 'training tokens', '', C.blue]]) { const h = chip(svg, x, 250, t, { size: 38, w: t === '6' ? 90 : 300, fill: c, ink: '#fff' }); await pop(hide(h), 300); await wait(650); } T(svg, 232, 264, '×', 40, C.ink, BOLD); T(svg, 585, 264, '×', 40, C.ink, BOLD); },
      async next() { await clear(svg); for (const [i, t] of ['learning rate', 'batch size', 'weight decay', 'warm-up'].entries()) { const h = chip(svg, 270 + (i % 2) * 420, 190 + Math.floor(i / 2) * 150, t + ' ?', { size: 34, w: 340, fill: C.dark, ink: '#fff' }); await pop(hide(h), 280); await wait(300); } },
    };
  });

  // ---- the viewer prices a run: 6 x parameters x tokens, over the useful FLOPs per second ----
  picture('price-a-run', (p, svg) => {
    const g = G(svg), bx = p.frame.appendChild(el('div', 'play', '<label>Tokens per parameter <input type="range" min="0" max="6" step="1" value="2"></label> <label>MFU <input type="range" min="30" max="50" step="5" value="40"></label> <label>Accelerators <input type="range" min="0" max="3" step="1" value="0"></label> <button>Qwen3-4B</button>')), [r, m, a] = bx.querySelectorAll('input'), B = bx.querySelector('button'), R = [5, 10, 20, 50, 100, 200, 500]; let big = false;
    bx.style.cssText = 'left:3%;right:3%;top:86%;font:17px system-ui,sans-serif'; [r, m, a].forEach(i => { i.style.cssText = 'vertical-align:middle;width:90px;min-height:28px'; i.oninput = () => paint(); }); B.style.cssText = 'font:600 17px system-ui,sans-serif;min-height:42px;margin-left:6px'; B.onclick = () => { B.blur(); big = !big; paint(); };
    const time = s => { for (const [u, n] of [[86400 * 365, 'years'], [86400, 'days'], [3600, 'hours'], [60, 'minutes']]) if (s >= u * 1.95) return (s / u >= 10 ? Math.round(s / u).toLocaleString('en-US') : (s / u).toFixed(1).replace('.0', '')) + ' ' + n; return Math.round(s) + ' seconds'; }, num = v => v >= 1e12 ? +(v / 1e12).toPrecision(2) + ' trillion' : +(v / 1e9).toPrecision(2) + ' billion';
    function paint() {
      const N = big ? 4.02e9 : 123.7e6, all = big ? 4.02e9 : 124.4e6, D = R[r.value] * all, c = 6 * N * D, k = 10 ** a.value, s = c / (4e14 * m.value / 100 * k), e = Math.floor(Math.log10(c)); g.textContent = ''; B.style.background = big ? C.green : ''; B.style.color = big ? '#fff' : ''; B.setAttribute('aria-pressed', big);
      T(g, 480, 45, big ? 'Qwen3-4B' : 'GPT-2 small', 30, C.mute, BOLD); [[110, '6', 'FLOPs', C.ink], [370, big ? '4.02 billion' : '123.7 million', 'parameters', C.purple], [720, num(D), 'tokens: ' + R[r.value] + ' per parameter', C.blue]].forEach(([x, v, t, f]) => { T(g, x, 125, v, 42, f, BOLD); T(g, x, 162, t, 25, C.mute, BOLD); }); T(g, 195, 125, '×', 38, C.ink, BOLD); T(g, 550, 125, '×', 38, C.ink, BOLD);
      const q = T(g, 480, 235, '= ' + (c / 10 ** e).toFixed(1) + ' × 10', 36, C.ink, BOLD), u = S('tspan', { 'font-size': 24, dy: -14 }, q); u.textContent = e; const u2 = S('tspan', { dy: 14 }, q); u2.textContent = ' FLOPs';
      box(g, 90, 275, 780, 40, PALE); box(g, 90, 275, 7.8 * m.value, 40, C.green); T(g, 500, 303, m.value + '% of the peak rate', 24, C.ink, LEFT); T(g, 480, 400, time(s), 72, C.orange, BOLD); T(g, 480, 438, 'on ' + (k > 1 ? k.toLocaleString('en-US') + ' accelerators' : 'one accelerator'), 26, C.mute, BOLD);
      p.caption.innerHTML = '<p>' + (big ? 'The larger model has 32 times the parameters. At the same tokens per parameter, its run takes about 1,000 times the compute.' : r.value === '2' ? 'An example run at 20 tokens per parameter. It is not how GPT-2 was trained.' : 'More tokens per parameter, and the run costs more by the same factor.') + '</p>';
    }
    paint(); return { async play() { p.caption.parentNode.style.marginBottom = p.caption.style.minHeight = '0'; PLAY.follow(); await wait(4000); } };
  });
})();
