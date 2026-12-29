// Pictures for "How a token finds what it needs". The four positions and their numbers are from chapter 2, section 3.
(function () {
  const { C, S, G, T, put, fly, fade, hide, pop, chip, tween, loop, wait, picture } = PLAY.film, { el } = PLAY, { pulse, BOLD } = PLAY.film.net;
  const all = l => Promise.all(l), ROLE = { q: C.orange, k: C.blue, v: C.green }, range = n => [...Array(n).keys()], line = (par, d, color, w) => S('path', { d, fill: 'none', stroke: color, 'stroke-width': w || 5, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }, par);
  const SENT = 'The cat sat on the mat because it was tired .'.split(' ').slice(0, 10), IT = 7, CAT = 1;
  const softmax = z => { const m = Math.max(...z), e = z.map(v => Math.exp(v - m)), s = e.reduce((a, b) => a + b, 0); return e.map(v => v / s); }, dot = (a, b) => a.reduce((s, v, i) => s + v * b[i], 0);
  const Q = [1, 1, 0, 0], K = [[1, 0, 0, 0], [0, 1, 0, 0], [1, 1, 0, 0], [0, 0, 0, 0]], V = [[1, 0], [0, 1], [1, 1], [0, 0]];
  PLAY.film.attention = { softmax, dot, line, range };                    // used again by later pictures
  // The sentence as a row of chips.
  function sentence(par, y, size) { const g = range(10).map(i => chip(par, 0, y, SENT[i], { size: size || 25, stroke: '#cbbf9f' })), sum = g.reduce((a, c) => a + c.w, 0) + 9 * 10; let x = 480 - sum / 2; g.forEach(c => { put(c, x + c.w / 2, y); x += c.w + 10; }); return g; }
  // A vector with its numbers.
  function vec(par, x, y, vals, color, w) {
    w = w || 46; const g = G(par, x, y), n = vals.length; g.cells = vals.map((v, i) => { const c = G(g, (i - (n - 1) / 2) * w, 0); c.box = S('rect', { x: -w / 2 + 2, y: -21, width: w - 4, height: 42, rx: 7, fill: color }, c); c.num = T(c, 0, 8, '', 22, '#fff', BOLD); return c; });
    g.val = (l, fix) => { g.cells.forEach((c, i) => { c.num.textContent = fix == null ? String(l[i]).replace('-', '−') : l[i].toFixed(fix).replace('-', '−'); c.box.setAttribute('opacity', Math.abs(l[i]) < 0.0005 ? 0.4 : 1); }); return g; }; return g.val(vals);
  }

  // ---- "it" needs something from "cat" ----
  picture('seek', (p, svg) => {
    const back = G(svg), W = sentence(svg, 360), arc = (i, j, c, w) => { const a = W[i].pos.x, b = W[j].pos.x; return line(back, 'M' + a + ' 335 C' + a + ' ' + (335 - Math.abs(a - b) * 0.55) + ' ' + b + ' ' + (335 - Math.abs(a - b) * 0.55) + ' ' + b + ' 335', c, w); };
    const flow = async (i, j, c, ms) => { const path = arc(i, j, c, 5), n = path.getTotalLength(), d = G(svg); S('circle', { r: 11, fill: c, stroke: '#fff', 'stroke-width': 3 }, d); await tween(ms, k => { const q = path.getPointAtLength(n * k); put(d, q.x, q.y); }); d.remove(); return path; };
    return {
      async alone() { W[IT].rect.setAttribute('fill', C.gold); await pulse(W[IT], 500); const c = chip(svg, W[IT].pos.x, 450, 'knows about one token', { size: 22 }); p.note = c; await pop(c, 300); },
      async need() { fade(p.note || G(svg), 0, 200).catch(() => {}); W[CAT].rect.setAttribute('fill', '#cfe6dc'); await flow(CAT, IT, C.green, 1500); await pulse(W[IT], 500); },
      async every() { back.textContent = ''; const l = []; for (let i = 0; i < 10; i++) for (const j of [(i + 3) % 10, (i + 7) % 10]) l.push(flow(j, i, [C.green, C.blue, C.orange, C.purple][i % 4], 1500 + 90 * i)); (await all(l)).forEach(e => e.setAttribute('opacity', 0.45)); },
    };
  });

  // ---- a dictionary: one entry matches; then every entry matches to a degree ----
  picture('soft-lookup', (p, svg) => {
    const Y = i => 110 + i * 105, SH = [0.2, 0.85, 0.45, 0.1], back = G(svg), rows = range(4).map(i => { const g = G(svg, 0, Y(i)); S('rect', { x: 330, y: -40, width: 400, height: 80, rx: 14, fill: '#fff', opacity: 0.6 }, g); g.key = chip(g, 420, 0, 'key', { fill: C.blue, ink: '#fff', size: 25, w: 120 }); g.val = chip(g, 630, 0, 'value', { fill: C.green, ink: '#fff', size: 25, w: 130 }); return g; }), q = hide(chip(svg, 120, Y(1.5), 'query', { fill: C.orange, ink: '#fff', size: 28, w: 140 })), front = G(svg), copy = i => chip(front, 630, Y(i), 'value', { fill: C.green, ink: '#fff', size: 25, w: 130 });
    return {
      query: () => pop(q, 350),
      async match() { const l = line(back, '', C.orange, 8); for (const i of [0, 3, 1]) { l.setAttribute('d', 'M190 ' + Y(1.5) + ' L352 ' + Y(i)); await wait(260); } await pulse(rows[1].key, 400); },
      async value() { const c = copy(1); await fly(c, 845, Y(1.5), 900); p.got = c; },
      async soft() { if (p.got) fade(p.got, 0, 250).catch(() => {}); back.textContent = ''; range(4).forEach(i => { const l = line(back, 'M190 ' + Y(1.5) + ' L352 ' + Y(i), C.orange, 2 + 16 * SH[i]); l.setAttribute('opacity', 0.35 + 0.6 * SH[i]); }); await all(rows.map((r, i) => { const b = S('rect', { x: 340, y: 28, width: 0, height: 8, rx: 4, fill: C.orange }, r); return tween(800, k => b.setAttribute('width', 160 * SH[i] * k)); })); },
      async blend() { const cs = range(4).map(copy); await all(cs.map((c, i) => fly(c, 845, Y(1.5), 900, { s: 0.35 + SH[i] * 0.6 }))); cs.forEach(c => fade(c, 0, 200).catch(() => {})); await pop(chip(front, 845, Y(1.5), 'a blend', { fill: C.gold, size: 29 }), 350); },
    };
  });

  // ---- one vector, three matrices, three vectors ----
  picture('three-vectors', (p, svg) => {
    const Y = i => 105 + i * 165, shade = n => 0.25 + 0.75 * (Math.abs(Math.sin(n * 12.9898) * 43758.5453) % 1), bar = (par, x, y, n, c, s) => { const g = G(par, x, y); range(n).forEach(i => S('rect', { x: (i - n / 2) * 17, y: -19, width: 15, height: 38, rx: 4, fill: c, opacity: shade(i * 3 + s) }, g)); return g; }, own = bar(svg, 120, 285, 10, C.dark, 2); T(svg, 120, 235, '"it"', 30, C.ink, BOLD); T(svg, 120, 335, 'its vector', 20, C.mute, BOLD);
    const names = ['query', 'key', 'value'], cols = [ROLE.q, ROLE.k, ROLE.v], says = ['what it is looking for', 'what it can be found by', 'what it hands over'], outs = [], M = range(3).map(i => { const g = G(svg, 385, Y(i)); range(4).forEach(r => range(6).forEach(c => S('rect', { x: -60 + c * 20, y: -40 + r * 20, width: 18, height: 18, rx: 4, fill: cols[i], opacity: shade(r * 7 + c + i * 31) }, g))); return hide(g); });
    return {
      async matrices() { await all(M.map(async (m, i) => { await wait(i * 180); await pop(m, 350); })); },
      async make() { await all(range(3).map(async i => { const l = hide(line(svg, 'M215 285 C270 285 260 ' + Y(i) + ' 312 ' + Y(i), '#cbbf9f', 5)); await fade(l, 1, 300); line(svg, 'M458 ' + Y(i) + ' h42 m-12 -11 l12 11 l-12 11', '#cbbf9f', 5); const o = bar(svg, 385, Y(i), 5, cols[i], 9 + i); await fly(o, 565, Y(i), 700); outs[i] = o; })); },
      async role(i) { i = +i; if (outs[i]) pulse(outs[i], 500).catch(() => {}); T(svg, 640, Y(i) - 6, names[i], 30, cols[i], Object.assign({}, BOLD, { 'text-anchor': 'start' })); const t = hide(T(svg, 640, Y(i) + 26, says[i], 23, C.ink, { 'text-anchor': 'start' })); await fade(t, 1, 300); },
      async noun() { const c = chip(svg, 790, Y(0) + 65, 'a noun that can be tired', { size: 22, fill: '#fbe0cf' }); await pop(c, 350); },
    };
  });

  // ---- the four positions of the worked example: key, score, half, weight, value ----
  function desk(par) {
    const Y = i => 190 + i * 70, X = { key: 262, score: 412, half: 500, bar: 555, val: 850 }, g = G(par), d = { Y, X, g }, head = (x, t, c) => T(g, x, 143, t, 20, c || C.mute, BOLD);
    range(4).forEach(i => T(g, 142, Y(i) + 8, 'position ' + (i + 1), 21, C.ink, { 'text-anchor': 'end', 'font-weight': 600 })); T(g, 142, 85, 'query', 23, ROLE.q, Object.assign({}, BOLD, { 'text-anchor': 'end' })); head(X.key, 'key', ROLE.k);
    d.q = vec(g, X.key, 77, Q, ROLE.q); d.k = K.map((k, i) => vec(g, X.key, Y(i), k, ROLE.k)); d.score = range(4).map(i => T(g, X.score, Y(i) + 10, '', 30, C.ink, BOLD)); d.half = range(4).map(i => T(g, X.half, Y(i) + 10, '', 27, C.ink, BOLD));
    d.bars = range(4).map(i => S('rect', { x: X.bar, y: Y(i) - 18, width: 0, height: 36, rx: 7, fill: C.gold }, g)); d.w = range(4).map(i => T(g, X.bar + 8, Y(i) + 8, '', 22, C.ink, Object.assign({}, BOLD, { 'text-anchor': 'start' })));
    d.heads = { score: () => head(X.score, 'score'), half: () => head(X.half, '÷ 2'), weight: () => head(X.bar + 85, 'weight'), value: () => head(X.val, 'value', ROLE.v) };
    d.values = () => { d.heads.value(); d.v = V.map((v, i) => vec(g, X.val, Y(i), v, ROLE.v, 60)); };
    d.weigh = (w, k) => w.forEach((v, i) => { d.bars[i].setAttribute('width', 330 * v * k); d.w[i].textContent = k === 1 ? v.toFixed(3) : ''; });
    d.total = o => { if (!d.o) { d.o = vec(g, X.val, 495, [0, 0], C.purple, 86); T(g, X.val - 105, 503, 'output', 23, C.purple, Object.assign({}, BOLD, { 'text-anchor': 'end' })); } d.o.val(o, 3); return d.o; };
    return d;
  }
  const Z = K.map(k => dot(Q, k)), HALF = Z.map(z => z / 2), WT = softmax(HALF), OUT = [0, 1].map(c => WT.reduce((s, w, i) => s + w * V[i][c], 0));
  picture('key-scores', (p, svg) => {
    const d = desk(svg);
    return {
      query: () => pulse(d.q, 600),
      async dot() { d.heads.score(); const q = vec(svg, d.X.key, 77, Q, ROLE.q); await fly(q, d.X.key, d.Y(0) - 0, 700); await fly(q, d.X.key, d.Y(0) + 0, 100); const t = chip(svg, 690, d.Y(0), '1×1 + 1×0 + 0×0 + 0×0', { size: 25 }); await fade(hide(t), 1, 300); await wait(1500); await all([fade(q, 0, 300), fade(t, 0, 300)]); },
      async score(i) { const t = d.score[i]; t.textContent = Z[i]; await fade(hide(t), 1, 250); if (+i === 2) { d.k[2].cells.concat(d.q.cells).forEach(c => c.box.setAttribute('stroke', C.gold)); d.k[2].cells.concat(d.q.cells).forEach(c => c.box.setAttribute('stroke-width', 4)); await all([pulse(d.k[2], 600), pulse(d.q, 600)]); } },
      async halve() { d.heads.half(); for (const i of range(4)) { d.half[i].textContent = HALF[i].toFixed(1); await fade(hide(d.half[i]), 1, 220); } },
    };
  });
  picture('key-weights', (p, svg) => {
    const d = desk(svg); d.heads.score(); d.heads.half(); Z.forEach((z, i) => { d.score[i].textContent = z; d.half[i].textContent = HALF[i].toFixed(1); });
    return {
      async softmax() { d.heads.weight(); await tween(1000, k => d.weigh(WT, k)); d.weigh(WT, 1); },
      async largest() { d.bars[2].setAttribute('fill', C.orange); const b = d.bars[2]; await tween(500, k => b.setAttribute('height', 36 + 8 * Math.sin(k * Math.PI))); },
      async others() { for (const i of [0, 1, 3]) { const b = d.bars[i]; await tween(420, k => b.setAttribute('height', 36 + 8 * Math.sin(k * Math.PI))); } },
      async multiply() { d.values(); await all(d.v.map(v => pop(v, 350))); },
      async output() { const cs = V.map((v, i) => vec(svg, d.X.val, d.Y(i), v, ROLE.v, 60)); await all(cs.map((c, i) => fly(c, d.X.val, 495, 800, { s: 0.4 + WT[i] }))); cs.forEach(c => c.remove()); await pop(d.total(OUT), 350); },
      async average() { d.v.forEach(v => pulse(v, 600).catch(() => {})); await pulse(d.o, 700); },
    };
  });

  // ---- the square of weights for the sentence ----
  picture('all-rows', (p, svg) => {
    const N = 10, H = 36, X0 = 330, Y0 = 118, rnd = n => Math.abs(Math.sin(n * 12.9898) * 43758.5453) % 1, A = range(N).map(i => softmax(range(N).map(j => 1.6 * rnd(i * 17 + j * 3 + 1) + (i === IT && j === CAT ? 3.2 : 0) + (i === 0 && j === CAT ? 2 : 0) + (i === j ? 0.8 : 0)))), ink = w => Math.min(1, 0.06 + 1.7 * w);
    const g = G(svg), rows = range(N).map(i => { const r = G(g); T(r, X0 - 14, Y0 + i * H + 24, SENT[i], 20, C.ink, { 'text-anchor': 'end', 'font-weight': 600 }); r.cells = range(N).map(j => { S('rect', { x: X0 + j * H, y: Y0 + i * H, width: H - 3, height: H - 3, rx: 5, fill: '#fff', opacity: 0.7 }, r); return S('rect', { x: X0 + j * H, y: Y0 + i * H, width: H - 3, height: H - 3, rx: 5, fill: C.orange, opacity: 0 }, r); }); return r; });
    range(N).forEach(j => { const x = X0 + j * H + 20, y = Y0 - 10; T(g, x, y, SENT[j], 20, C.ink, { 'text-anchor': 'start', 'font-weight': 600, transform: 'rotate(-50 ' + x + ' ' + y + ')' }); }); T(svg, 160, 300, 'queries', 23, C.mute, BOLD);
    const frame = i => S('rect', { x: X0 - 5, y: Y0 + i * H - 5, width: N * H + 7, height: H + 7, rx: 9, fill: 'none', stroke: C.green, 'stroke-width': 5 }, svg), dim = i => all(rows.map((r, k) => fade(r, k === i || i == null ? 1 : 0.25, 300))); let f, t;
    return {
      fill: () => all(rows.map((r, i) => tween(1000 + i * 40, k => r.cells.forEach((c, j) => c.setAttribute('opacity', ink(A[i][j]) * k))))),
      async row() { f = frame(4); t = T(svg, 705, Y0 + 4 * H + 25, 'sums to 1', 24, C.green, Object.assign({}, BOLD, { 'text-anchor': 'start' })); await fade(hide(f), 1, 250); },
      async learn() { if (f) { f.remove(); t.remove(); } const old = range(N).map(i => softmax(range(N).map(j => 2 * rnd(i * 5 + j * 11 + 3)))); await tween(2200, k => rows.forEach((r, i) => r.cells.forEach((c, j) => c.setAttribute('opacity', ink(old[i][j] * (1 - k) + A[i][j] * k))))); },
      async it() { f = frame(IT); await dim(IT); await pop(chip(svg, 790, Y0 + IT * H + 17, '"it" finds "cat"', { size: 24, fill: C.green, ink: '#fff' }), 300); },
      async ahead() { svg.lastChild.remove(); f && f.remove(); f = frame(0); await dim(0); await pop(chip(svg, 800, Y0 + 17, 'what comes later', { size: 24, fill: C.orange, ink: '#fff' }), 300); await wait(1500); },
    };
  });

  // ---- the worked example with a query of your own ----
  picture('query-yourself', (p, svg) => {
    const d = desk(svg), q = Q.slice(); ['score', 'half', 'weight'].forEach(h => d.heads[h]()); d.values(); const box = p.frame.appendChild(el('div', 'play')); box.style.cssText = 'left:0;right:0;top:0;bottom:0;pointer-events:none;display:block';
    function draw() { const z = K.map(k => dot(q, k)), h = z.map(v => v / 2), w = softmax(h); d.q.val(q); z.forEach((v, i) => { d.score[i].textContent = String(v).replace('-', '−'); d.half[i].textContent = h[i].toFixed(1).replace('-', '−'); }); d.weigh(w.map(v => v), 1); d.bars.forEach((b, i) => { b.setAttribute('width', 215 * w[i]); b.setAttribute('fill', w[i] === Math.max(...w) ? C.orange : C.gold); }); d.total([0, 1].map(c => w.reduce((s, v, i) => s + v * V[i][c], 0))); }
    range(4).forEach(i => [['+', 1, 5.2], ['−', -1, 18.5]].forEach(([t, by, y]) => { const e = box.appendChild(el('button', '', t)); e.setAttribute('aria-label', (by > 0 ? 'raise' : 'lower') + ' number ' + (i + 1) + ' of the query'); e.style.cssText = 'position:absolute;pointer-events:auto;padding:0;font:700 17px system-ui,sans-serif;width:4.2%;height:4.7%;min-height:0;line-height:1;left:' + ((262 + (i - 1.5) * 46) / 9.6 - 2.1) + '%;top:' + y + '%'; e.onclick = () => { e.blur(); q[i] = Math.max(-4, Math.min(4, q[i] + by)); draw(); }; }));
    draw(); return { async play() { p.caption.parentNode.style.marginBottom = p.caption.style.minHeight = '0'; p.caption.innerHTML = '<p>Change the query, and see which keys match, how the weight is shared, and what comes out.</p>'; PLAY.follow(); await wait(4000); } };
  });
})();
