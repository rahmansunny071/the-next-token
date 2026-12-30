// Pictures for "How is overfitting held back?". The numbers are from chapter 3, sections 3 and 4.
(function () {
  const { C, S, G, T, fly, fade, hide, pop, chip, tween, wait, picture } = PLAY.film, { el } = PLAY, { pulse, BOLD } = PLAY.film.net, { line, range } = PLAY.film.attention;
  const all = l => Promise.all(l), LEFT = Object.assign({}, BOLD, { 'text-anchor': 'start' }), RED = '#b3372a';
  const clear = async svg => { const l = [...svg.children]; l.forEach(e => fade(e, 0, 250).catch(() => {})); await wait(270); l.forEach(e => e.remove()); };
  const show = (e, ms) => fade(hide(e), 1, ms || 350), box = (par, x, y, w, h, f, at) => S('rect', Object.assign({ x, y, width: w, height: h, rx: 9, fill: f }, at), par);
  const rise = (b, base, h, ms) => { const a = +b.getAttribute('height'); return tween(ms || 700, k => { const n = Math.max(0, a + (h - a) * k); b.setAttribute('height', n); b.setAttribute('y', base - n); }); };
  const poly = P => 'M' + P.map(q => q.map(v => v.toFixed(1))).join(' L');

  picture('two-losses', (p, svg) => {
    const g = G(svg), X = [170, 480, 790], cols = X.map(x => { const h = G(g); line(h, 'M' + (x - 115) + ' 400 H' + (x + 115), C.mute, 4); return [box(h, x - 85, 400, 75, 0, C.blue), box(h, x + 10, 400, 75, 0, C.orange)]; }); box(g, 200, 30, 30, 30, C.blue, { rx: 6 }); T(g, 242, 55, 'training loss', 28, C.ink, LEFT); box(g, 520, 30, 30, 30, C.orange, { rx: 6 }); T(g, 562, 55, 'held-out loss', 28, C.ink, LEFT);
    const put1 = async (i, a, b, t, c) => { await all([rise(cols[i][0], 400, a), rise(cols[i][1], 400, b)]); await show(T(g, X[i], 455, t, 34, c, BOLD)); };
    return { over: () => put1(0, 60, 260, 'overfitting', RED), under: () => put1(1, 260, 275, 'underfitting', RED), good: () => put1(2, 95, 115, 'leave it', C.green) };
  });

  picture('drop-units', (p, svg) => {
    const g = G(svg), V = [2, 4, 6, 8], X = i => 195 + i * 190, U = V.map((v, i) => { const h = G(g, X(i), 230); h.c = S('circle', { r: 62, fill: C.blue }, h); h.t = T(h, 0, 18, String(v), 50, '#fff', BOLD); return h; }), note = T(g, 480, 440, 'four activations', 32, C.ink, BOLD); let link;
    const set = (keep, k) => U.forEach((u, i) => { const on = keep.includes(i); u.c.setAttribute('fill', on ? (k > 1 ? C.green : C.blue) : 'none'); u.c.setAttribute('stroke', on ? 'none' : C.mute); u.c.setAttribute('stroke-width', 5); u.c.setAttribute('stroke-dasharray', '10 9'); u.t.textContent = on ? V[i] * k : 0; u.t.setAttribute('fill', on ? '#fff' : C.mute); });
    return {
      async pair() { link = line(g, 'M' + X(1) + ' 160 C ' + X(1) + ' 70 ' + X(3) + ' 70 ' + X(3) + ' 160', RED, 6); await show(link); note.textContent = 'the pair only works together'; note.setAttribute('fill', RED); await pulse(U[1], 350); await pulse(U[3], 350); }, async drop() { fade(link, 0, 300).catch(() => {}); set([0, 2], 1); note.textContent = 'dropout sets a random share to zero'; note.setAttribute('fill', C.ink); await wait(100); },
      async scale() { set([0, 2], 2); await all([pulse(U[0], 450), pulse(U[2], 450)]); note.textContent = 'about the same total for the layer above'; note.setAttribute('fill', C.green); }, async again() { note.textContent = 'a different pair on every step'; note.setAttribute('fill', C.ink); for (const k of [[1, 2], [0, 3], [2, 3], [0, 1], [1, 3]]) { set(k, 2); await wait(850); } },
    };
  });

  picture('dropout-places', (p, svg) => {
    const g = G(svg), at = [], mark = (x, y) => { const m = G(g, x, y); range(10).forEach(i => S('circle', { cx: (i % 5) * 15 - 30, cy: Math.floor(i / 5) * 15 - 7, r: 5.5, fill: i === 3 ? '#fff' : C.orange, stroke: C.orange, 'stroke-width': 2 }, m)); at.push(m); return pop(hide(m), 350); };
    line(g, 'M140 480 V40 m-13 15 l13 -15 l13 15', C.mute, 8); chip(g, 140, 490, 'embeddings', { size: 28, w: 210, fill: C.dark, ink: '#fff' }); box(g, 220, 70, 400, 350, 'none', { stroke: C.dark, 'stroke-width': 5, rx: 18 }); T(g, 420, 55, 'one block', 27, C.ink, BOLD);
    [[345, 'attention weights', C.blue], [285, 'attention', C.blue], [150, 'feed-forward', C.purple]].forEach(([y, t, c]) => chip(g, 430, y, t, { size: 27, w: 260, fill: c, ink: '#fff' })); [[285], [150]].forEach(([y]) => line(g, 'M298 ' + y + ' H152 m14 -11 l-14 11 l14 11', C.mute, 5));
    let n; return {
      async embed() { await mark(140, 430); T(g, 200, 452, 'on the embeddings: 1 place', 25, C.orange, LEFT); }, async attention() { await mark(590, 345); T(g, 645, 354, 'in 12 blocks: 12', 25, C.orange, LEFT); }, async outputs() { await mark(232, 285); await mark(232, 150); T(g, 645, 220, 'in 12 blocks: 24', 25, C.orange, LEFT); }, async count() { n = T(g, 780, 480, '37 places', 44, C.orange, BOLD); await show(n); await wait(2300); at.forEach(m => fade(m, 0.12, 400).catch(() => {})); n.textContent = 'all switched off'; n.setAttribute('font-size', 34); n.setAttribute('fill', C.green); },
      async large() { await clear(svg); T(svg, 480, 90, 'a large pretraining run', 34, C.ink, BOLD); T(svg, 480, 200, 'dropout 0', 64, C.green, BOLD); const b = range(28).map(i => box(svg, 90 + i * 28, 290, 24, 60, C.pale, { rx: 5 })); T(svg, 480, 410, 'each token is seen about once', 30, C.mute, BOLD); for (const e of b) { e.setAttribute('fill', C.blue); await wait(120); } },
    };
  });

  const TOK = ['true', 'other', 'other', 'other'];
  picture('certain-target', (p, svg) => {
    const g = G(svg), X = i => 210 + i * 180, base = 390, B = TOK.map((t, i) => { T(g, X(i), 430, t, 28, i ? C.mute : C.green, BOLD); return box(g, X(i) - 55, base, 110, 0, i ? C.orange : C.green); }), N = TOK.map((t, i) => T(g, X(i), base - 15, '', 32, C.ink, BOLD)), title = T(g, 480, 45, 'the target for one position', 30, C.ink, BOLD); line(g, 'M130 ' + base + ' H830', C.mute, 4); let up;
    const set = async (v, txt) => { N.forEach(n => { n.textContent = ''; }); await all(v.map((x, i) => rise(B[i], base, x * 290, 800))); v.forEach((x, i) => { N[i].setAttribute('y', base - x * 290 - 14); N[i].textContent = txt[i]; }); };
    return { hard: () => set([1, 0, 0, 0], ['1', '0', '0', '0']), async falls() { up = G(g); T(up, 640, 100, "the model's confidence", 26, C.mute, BOLD); for (const [i, t] of ['0.9', '0.99', '0.999'].entries()) { await show(T(up, 640, 150 + i * 55, t, 40, C.blue, BOLD)); await wait(850); } T(up, 640, 320, 'never sure enough', 30, RED, BOLD); }, async smooth() { up.remove(); title.textContent = 'the smoothed target'; await set([0.9, 0.033, 0.033, 0.033], ['0.9', '0.033', '0.033', '0.033']); } };
  });

  // Four tokens: the model puts q on the true one and shares the rest evenly.
  const cost = (q, e) => -(1 - e) * Math.log(q) - (e ? e * Math.log((1 - q) / 3) : 0), GAP = q => Math.log(q / ((1 - q) / 3));
  // The across axis is the gap between the true logit and the others, from 0 to 9.
  const qOf = z => 1 / (1 + 3 * Math.exp(-z)), px = z => 130 + z * 82, py = c => 410 - c * 235, curve = e => range(181).map(i => i / 20).map(z => [px(z), py(cost(qOf(z), e))]);
  function axes(g) { line(g, 'M130 60 V410 H880', C.mute, 4); T(g, 92, 235, 'loss', 27, C.mute, Object.assign({ transform: 'rotate(-90 92 235)' }, BOLD)); [0.5, 0.9, 0.99, 0.999].forEach(q => { line(g, 'M' + px(GAP(q)) + ' 410 v10', C.mute, 4); T(g, px(GAP(q)), 450, String(q), 27, C.ink, BOLD); }); }
  picture('smoothed-loss', (p, svg) => {
    const g = G(svg); axes(g); T(g, 505, 495, 'probability on the true token', 27, C.mute, BOLD); const draw = async (e, c, ms) => { const l = line(g, '', c, 7), P = curve(e); await tween(ms, k => l.setAttribute('d', poly(P.slice(0, 2 + Math.round(178 * k))))); }, dot = (q, e, c) => S('circle', { cx: px(GAP(q)), cy: py(cost(q, e)), r: 12, fill: c }, g);
    return { async hard() { await draw(0, C.blue, 2400); T(g, 700, 385, 'the usual target', 27, C.blue, BOLD); }, async lowest() { await draw(0.1, C.orange, 1300); T(g, 700, 170, 'the smoothed target', 27, C.orange, BOLD); dot(0.9, 0.1, C.green); T(g, px(GAP(0.9)), py(0.43) - 28, 'lowest', 28, C.green, BOLD); await wait(1500); dot(0.5, 0.1, RED); dot(0.999, 0.1, RED); },
      async use() { await clear(svg); for (const [i, t] of ['mat', '…', '…'].entries()) await pop(hide(chip(svg, 730, 150 + i * 95, t, { size: 38, w: 210, fill: C.green, ink: '#fff' })), 300); chip(svg, 330, 245, 'The cat sat on the', { size: 38, w: 460 }); line(svg, 'M580 245 h30', C.mute, 6); T(svg, 480, 470, 'many tokens are acceptable', 32, C.ink, BOLD); } };
  });

  const V = [2.90, 2.71, 2.64, 2.66, 2.65, 2.69];
  picture('early-stop', (p, svg) => {
    const g = G(svg); line(g, 'M110 60 V420 H880', C.mute, 4); const X = i => 190 + i * 115, Y = v => 380 - (v - 2.5) * 700, small = f => range(41).map(i => [120 + i * 18.5, f(i / 40)]);
    return {
      async turn() { const a = line(g, '', C.blue, 7), b = line(g, '', C.orange, 7), A = small(t => 390 - 300 * Math.exp(-3 * t)), B = small(t => 390 - 300 * Math.exp(-5 * t) - 190 * t * t - 50 * t); await tween(3000, k => { const n = 2 + Math.round(39 * k); a.setAttribute('d', poly(A.slice(0, n))); b.setAttribute('d', poly(B.slice(0, n))); }); T(g, 700, 330, 'training loss', 27, C.blue, BOLD); T(g, 700, 130, 'held-out loss', 27, C.orange, BOLD); T(g, 490, 470, 'steps', 28, C.mute, BOLD); },
      async checks() { await clear(g); line(g, 'M110 40 V420 H880', C.mute, 4); T(g, 490, 520, 'checks of the held-out loss', 27, C.mute, BOLD); this.d = V.map((v, i) => { const h = G(g); S('circle', { cx: X(i), cy: Y(v), r: 14, fill: C.orange }, h); T(h, X(i), Y(v) - 33, v.toFixed(2), 27, C.ink, BOLD); T(h, X(i), 460, String(i + 1), 28, C.mute, BOLD); return hide(h); }); for (const i of range(3)) { await fade(this.d[i], 1, 300); await wait(400); } S('circle', { cx: X(2), cy: Y(2.64), r: 21, fill: 'none', stroke: C.green, 'stroke-width': 6 }, g); T(g, X(2), Y(2.64) + 55, 'saved', 27, C.green, BOLD); },
      async stop() { for (const [k, i] of [3, 4, 5].entries()) { await fade(this.d[i], 1, 300); T(g, X(i), Y(V[i]) + 48, String(k + 1), 34, RED, BOLD); await wait(330); } T(g, 640, 100, 'stop, and take the saved copy', 31, RED, BOLD); },
      async last() { await clear(svg); line(svg, 'M110 60 V420 H880', C.mute, 4); const l = line(svg, '', C.orange, 7), P = small(t => 390 - 300 * Math.exp(-2.2 * t)).map(([x, y]) => [x * 0.85, y]).map(([x, y]) => [x + 18, y]); await tween(1800, k => l.setAttribute('d', poly(P.slice(0, 2 + Math.round(39 * k))))); const x = P[40][0]; line(svg, 'M' + x + ' 70 V420', RED, 6); T(svg, x, 50, 'the budget runs out', 28, RED, BOLD); T(svg, 480, 480, 'held-out loss, still falling', 29, C.orange, BOLD); },
      async recap() { await clear(svg); const R = [[0, 2], [1, 3], [0, 1], [2, 3]], U = range(4).map(i => S('circle', { cx: 195 + i * 190, cy: 230, r: 62, fill: C.blue }, svg)); T(svg, 480, 420, 'any partner can be missing', 34, C.ink, BOLD); for (const r of [...R, ...R]) { U.forEach((u, i) => u.setAttribute('fill', r.includes(i) ? C.green : C.pale)); await wait(700); } },
      async next() { await clear(svg); for (const [x, n] of [[200, 1], [430, 3], [730, 6]]) { const h = G(svg, x, 250); range(n * 5).forEach(i => box(h, (i % n) * 34 - n * 17, Math.floor(i / n) * 50 - 125, 29, 42, [C.blue, C.green, C.purple][(i * 2) % 5 % 3], { rx: 5 })); await pop(hide(h), 300); } T(svg, 480, 470, 'how large a batch?', 38, C.ink, BOLD); },
    };
  });

  // ---- the viewer sets the smoothing and the model's confidence; both losses are computed ----
  picture('smoothing-yourself', (p, svg) => {
    const g = G(svg), bx = p.frame.appendChild(el('div', 'play', '<label>Taken off the true token: <b></b> <input type="range" min="0" max="30" step="1" value="0"></label> <label style="margin-left:18px">The model: <b></b> <input type="range" min="0" max="85" step="1" value="60"></label>')), I = [...bx.querySelectorAll('input')], O = [...bx.querySelectorAll('b')], say = t => { p.caption.innerHTML = '<p>' + t + '</p>'; };
    bx.style.cssText = 'left:3%;right:3%;top:90%;font:17px system-ui,sans-serif'; I.forEach(i => { i.style.cssText = 'vertical-align:middle;width:150px;min-height:28px'; i.oninput = () => draw(); });
    function draw() {
      const e = I[0].value / 100, z = I[1].value / 10, q = qOf(z), c = cost(q, e), best = 1 - e; O[0].textContent = e.toFixed(2); O[1].textContent = q > 0.99 ? q.toFixed(4) : q.toFixed(2); g.textContent = ''; axes(g); line(g, poly(curve(0)), '#b9cbe4', 5); if (e) line(g, poly(curve(e).filter(([, y]) => y > 45)), C.orange, 7); else line(g, poly(curve(0)), C.blue, 7);
      if (e) { S('circle', { cx: px(GAP(best)), cy: py(cost(best, e)), r: 9, fill: C.green }, g); T(g, px(GAP(best)), py(cost(best, e)) + 36, 'lowest at ' + best.toFixed(2), 24, C.green, BOLD); } S('circle', { cx: px(z), cy: Math.max(50, py(c)), r: 14, fill: RED }, g); T(g, 700, 45, 'loss ' + c.toFixed(2), 40, C.ink, BOLD);
      say(!e ? 'Without smoothing, every bit of extra confidence lowers the loss. Take something off the true token.' : q > best + 0.005 ? 'The model is surer than the target asks for, and the loss rises again.' : q < best - 0.02 ? 'More confidence still helps here.' : 'This is the best place to stop.');
    }
    draw(); return { async play() { p.caption.parentNode.style.marginBottom = p.caption.style.minHeight = '0'; PLAY.follow(); await wait(4000); } };
  });
})();
