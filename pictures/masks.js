// Pictures for "What a token may not see". The four scores are chapter 2's worked example.
(function () {
  const { C, S, G, T, put, fly, fade, hide, pop, chip, tween, loop, wait, picture } = PLAY.film, { el } = PLAY, { pulse, BOLD } = PLAY.film.net, { softmax, line, range } = PLAY.film.attention;
  const all = l => Promise.all(l), WORDS = ['The', 'cat', 'sat', 'on', 'the', 'mat'], NO = '#cfc6ae', SCORES = [0.5, 0.5, 1, 0], ok = (i, j) => j <= i;
  // Looking back is drawn above the words, looking ahead below them.
  const arc = (par, a, b, y, c, w) => { const h = a < b ? -Math.abs(a - b) * 0.42 - 20 : Math.abs(a - b) * 0.34 + 20, z = a < b ? y - 34 : y + 34; return line(par, 'M' + a + ' ' + z + ' C' + a + ' ' + (z + h) + ' ' + b + ' ' + (z + h) + ' ' + b + ' ' + z, c, w); };
  const cross = (par, x, y, r) => line(par, 'M' + (x - r) + ' ' + (y - r) + ' L' + (x + r) + ' ' + (y + r) + ' M' + (x + r) + ' ' + (y - r) + ' L' + (x - r) + ' ' + (y + r), C.orange, 8);

  // ---- predicting the next token, and seeing it ----
  picture('look-ahead', (p, svg) => {
    const X = i => 130 + i * 140, Y = 285, back = G(svg), W = WORDS.map((w, i) => chip(svg, X(i), Y, w, { size: 32, stroke: '#cbbf9f', w: 104 })), top = G(svg);
    return {
      async guess() { W[1].rect.setAttribute('fill', C.gold); const g = chip(top, X(1), 185, 'what comes next?', { size: 25 }); p.ask = g; await all([pulse(W[1], 450), pop(g, 350)]); },
      async peek() { const a = arc(back, X(2), X(1), Y, C.orange, 7); await fade(hide(a), 1, 300); const x = cross(top, (X(1) + X(2)) / 2, Y + 84, 20); await fade(hide(x), 1, 300); p.x = x; },
      async every() { if (p.x) p.x.remove(); if (p.ask) fade(p.ask, 0, 250).catch(() => {}); back.textContent = ''; const l = []; for (const i of range(6)) for (const j of range(6)) if (i !== j) l.push([hide(arc(back, X(j), X(i), Y, j > i ? C.orange : C.green, 4)), j > i]); p.arcs = l; await all(l.map(async ([a], k) => { await wait(k * 25); await fade(a, 0.75, 300); })); },
      async causal() { await all((p.arcs || []).map(([a, later]) => (later ? fade(a, 0, 500) : null))); await pop(chip(top, 480, 420, 'causal mask', { size: 30, fill: C.green, ink: '#fff' }), 350); },
    };
  });

  // A square of allowed and forbidden positions. may(i, j) says if row i may look at column j.
  function grid(par, x, y, h, names, size) {
    const n = names.length, g = G(par, x, y); g.names = names.map((w, i) => T(g, -12, i * h + h / 2 + size * 0.35, w, size, C.ink, { 'text-anchor': 'end', 'font-weight': 600 })); g.tops = names.map((w, j) => T(g, j * h + h / 2, -12, w, size, C.ink, { 'font-weight': 600 }));
    g.cell = range(n).map(i => range(n).map(j => S('rect', { x: j * h + 2, y: i * h + 2, width: h - 4, height: h - 4, rx: 7, fill: '#fff', opacity: 0.7 }, g)));
    g.paint = async (may, ms) => { for (const i of range(n)) { range(n).forEach(j => { const c = g.cell[i][j]; c.setAttribute('fill', may(i, j) ? C.green : NO); c.setAttribute('opacity', may(i, j) ? 1 : 0.6); }); await wait(ms); } }; return g;
  }
  const legend = (par, x, y) => [['allowed', C.green, 1], ['forbidden', NO, 0.6]].forEach(([t, c, o], i) => { S('rect', { x, y: y + i * 48, width: 32, height: 32, rx: 7, fill: c, opacity: o }, par); T(par, x + 46, y + 24 + i * 48, t, 23, C.ink, { 'text-anchor': 'start' }); });
  picture('causal-grid', (p, svg) => {
    const H = 66, g = grid(svg, 210, 90, H, WORDS, 24); legend(svg, 690, 105);
    const sweep = async (at, n) => { const f = S('rect', Object.assign({ rx: 10, fill: 'none', stroke: C.orange, 'stroke-width': 6 }, at(0)), g); for (const i of range(n)) { const a = at(i); for (const k in a) f.setAttribute(k, a[k]); await wait(170); } f.remove(); };
    return {
      rows: () => sweep(i => ({ x: -3, y: i * H - 3, width: 6 * H + 6, height: H + 6 }), 6), columns: () => sweep(j => ({ x: j * H - 3, y: -3, width: H + 6, height: 6 * H + 6 }), 6),
      fill: () => g.paint(ok, 520),
      async one() { S('rect', { x: -3, y: -3, width: H + 6, height: H + 6, rx: 10, fill: 'none', stroke: C.orange, 'stroke-width': 6 }, g); T(g, H / 2, H / 2 + 11, '1', 34, '#fff', BOLD); await pop(chip(svg, 780, 270, 'its own value', { size: 27, fill: C.gold }), 350); },
    };
  });

  // ---- one row: scores, weights and their sum ----
  function bench(par, may) {
    const Y = i => 145 + i * 82, d = { Y }, head = (x, t) => T(par, x, 75, t, 23, C.mute, BOLD); head(330, 'score'); head(620, 'weight'); d.may = may;
    d.rows = range(4).map(i => { const g = G(par); T(g, 195, Y(i) + 9, 'position ' + (i + 1), 24, C.ink, { 'text-anchor': 'end', 'font-weight': 600 }); g.back = S('rect', { x: 265, y: Y(i) - 30, width: 130, height: 60, rx: 12, fill: '#fff', opacity: 0.7 }, g); g.score = T(g, 330, Y(i) + 12, SCORES[i].toFixed(1), 34, C.ink, BOLD); g.bar = S('rect', { x: 480, y: Y(i) - 24, width: 0, height: 48, rx: 9, fill: C.gold }, g); g.w = T(g, 0, Y(i) + 10, '', 28, C.ink, Object.assign({}, BOLD, { 'text-anchor': 'start' })); return g; });
    d.bar = (i, w) => { const g = d.rows[i]; g.bar.setAttribute('width', 330 * w); g.w.setAttribute('x', 494 + 330 * w); };
    d.weights = async (w, ms) => { await tween(ms, k => w.forEach((v, i) => d.bar(i, v * k))); w.forEach((v, i) => { d.bar(i, v); d.rows[i].w.textContent = v ? v.toFixed(3) : '0'; }); };
    d.sum = async (v, good) => { if (!d.s) d.s = G(par, 660, 485); d.s.textContent = ''; chip(d.s, 0, 0, 'sum: ' + (+v.toFixed(3)), { size: 32, fill: good ? C.green : C.orange, ink: '#fff' }); await pop(d.s, 350); };
    d.block = i => { d.rows[i].back.setAttribute('fill', NO); }; return d;
  }
  const MASKED = softmax([0.5, 0.5]), OPEN = softmax(SCORES), who = par => T(par, 330, 497, 'the row of position 2', 23, C.mute, BOLD);
  picture('mask-row', (p, svg) => {
    const d = bench(svg); who(svg);
    return {
      forbid: async () => { for (const i of [2, 3]) { d.block(i); await wait(250); } },
      infinity: async () => { for (const i of [2, 3]) { d.rows[i].score.textContent = '−∞'; await fade(hide(d.rows[i].score), 1, 300); } },
      softmax: () => d.weights([...MASKED, 0, 0], 900), sum: () => d.sum(1, true),
    };
  });
  picture('mask-late', (p, svg) => {
    const d = bench(svg); who(svg);
    return {
      softmax: async () => { await d.weights(OPEN, 900); await d.sum(1, true); },
      zero: async () => { d.s.textContent = ''; for (const i of [2, 3]) d.block(i); await tween(600, k => [2, 3].forEach(i => d.bar(i, OPEN[i] * (1 - k)))); [2, 3].forEach(i => { d.rows[i].w.textContent = '0'; }); },
      sum: () => d.sum(OPEN[0] + OPEN[1], false),
    };
  });

  // ---- sentences of different lengths in one block ----
  picture('padding', (p, svg) => {
    const B = [['The', 'cat', 'sat', 'on', 'the', 'mat'], ['The', 'cat', 'sat'], ['The', 'cat', 'sat', 'down']], X = j => 150 + j * 132, Y = i => 130 + i * 110, block = G(svg), rows = B.map((r, i) => { const g = G(block, 0, 0); r.forEach((w, j) => chip(g, X(j), Y(i), w, { size: 28, w: 116, stroke: '#cbbf9f' })); return put(g, [0, 60, 25][i], [0, 25, 45][i]); }), pads = [], second = G(svg);
    const may = (i, j) => j < 4;
    return {
      async stack() { await all(rows.map(r => fly(r, 0, 0, 900))); const f = S('rect', { x: 78, y: 78, width: 804, height: 324, rx: 20, fill: 'none', stroke: C.dark, 'stroke-width': 5 }, block); await fade(hide(f), 1, 300); },
      async fill() { for (const [i, r] of B.entries()) for (let j = r.length; j < 6; j++) { const c = chip(block, X(j), Y(i), 'pad', { size: 25, w: 116, fill: NO, ink: C.mute }); pads.push(c); await pop(c, 200); } },
      nothing: () => all(pads.map(c => fade(c, 0.4, 500))),
      async grid() { await fade(block, 0, 300); const n = ['The', 'cat', 'sat', 'down', 'pad', 'pad']; p.a = grid(second, 80, 130, 40, n, 15); p.b = grid(second, 385, 130, 40, n, 15); p.b.names.forEach(e => e.remove()); T(second, 200, 420, 'padding mask', 22, C.ink, BOLD); hide(p.b); p.lb = hide(T(second, 505, 420, 'causal mask', 22, C.ink, BOLD)); await p.a.paint(may, 90); },
      async both() { p.b.paint(ok, 0).catch(() => {}); await all([fade(p.b, 1, 300), fade(p.lb, 1, 300)]); const c = grid(second, 690, 130, 40, ['The', 'cat', 'sat', 'down', 'pad', 'pad'], 15); c.names.forEach(e => e.remove()); T(second, 810, 420, 'both', 22, C.ink, BOLD); T(second, 352, 262, '+', 40, C.ink, BOLD); T(second, 657, 262, '=', 40, C.ink, BOLD); await c.paint((i, j) => ok(i, j) && may(i, j), 160); },
      async again() { svg.textContent = ''; const d = bench(svg); who(svg); for (const i of [2, 3]) { d.block(i); d.rows[i].score.textContent = '−∞'; } await d.weights([...MASKED, 0, 0], 900); await d.sum(1, true); },
      async several() { svg.textContent = ''; const c = chip(svg, 300, 270, 'it', { size: 50, fill: C.gold, w: 120 }); [0, 1, 2].forEach(i => { line(svg, 'M600 ' + (130 + i * 140) + ' L372 ' + (215 + i * 55), '#cbbf9f', 7).setAttribute('stroke-dasharray', '3 14'); T(svg, 660, 150 + i * 140, '?', 64, C.orange, BOLD); }); await pulse(c, 600); await wait(1300); },
    };
  });

  // ---- choose what is forbidden, and when the mask is applied ----
  picture('mask-yourself', (p, svg) => {
    const d = bench(svg), off = [false, false, true, true]; let late = false; const box = p.frame.appendChild(el('div', 'play')); box.style.cssText = 'left:0;right:0;top:0;bottom:0;pointer-events:none;display:block'; const css = 'position:absolute;pointer-events:auto;font:600 17px system-ui,sans-serif;', say = t => { p.caption.innerHTML = '<p>' + t + '</p>'; };
    const btn = range(4).map(i => { const e = box.appendChild(el('button', '')); e.style.cssText = css + 'left:84%;width:13%;height:9%;top:' + (d.Y(i) / 5.4 - 4.5) + '%'; e.onclick = () => { e.blur(); if (!off[i] && off.filter(v => v).length === 3) return say('One position has to stay allowed, or there is nothing left to look at.'); off[i] = !off[i]; draw(); }; return e; });
    const when = box.appendChild(el('button', 'primary', '')); when.style.cssText = css + 'left:4%;width:42%;height:9.5%;bottom:4.5%'; when.onclick = () => { when.blur(); late = !late; draw(); };
    function draw() {
      const w = late ? softmax(SCORES).map((v, i) => (off[i] ? 0 : v)) : softmax(SCORES.map((z, i) => (off[i] ? -1e9 : z))).map((v, i) => (off[i] ? 0 : v)), s = w.reduce((a, b) => a + b, 0);
      w.forEach((v, i) => { d.bar(i, v); const r = d.rows[i]; r.w.textContent = v ? v.toFixed(3) : '0'; r.back.setAttribute('fill', off[i] ? NO : '#fff'); r.score.textContent = off[i] && !late ? '−∞' : SCORES[i].toFixed(1); btn[i].textContent = off[i] ? 'allow' : 'forbid'; });
      when.textContent = late ? 'The mask comes after the softmax' : 'The mask comes before the softmax'; d.sum(s, Math.abs(s - 1) < 1e-6).catch(() => {});
      say(Math.abs(s - 1) < 1e-6 ? 'The weights sum to 1. Forbid other positions, or move the mask behind the softmax.' : 'The weights no longer sum to 1, because the mask came after the softmax.');
    }
    draw(); return { async play() { p.caption.parentNode.style.marginBottom = p.caption.style.minHeight = '0'; PLAY.follow(); await wait(4000); } };
  });
})();
