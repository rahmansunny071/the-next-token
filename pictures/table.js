// Pictures for "An id is a name". The ids and the sizes are from chapter 1, sections 5, 7 and 8, and so is the small table at the end.
(function () {
  const { C, S, G, T, put, fly, fade, hide, pop, chip, machine, tween, loop, wait, picture } = PLAY.film, { el } = PLAY, { pulse, BOLD } = PLAY.film.net, { sym } = PLAY.film.tokens;
  const all = l => Promise.all(l), rnd = n => Math.abs(Math.sin(n * 12.9898) * 43758.5453) % 1, many = (n, f) => Array.from({ length: n }, (_, i) => f(i)), START = { 'text-anchor': 'start' };
  // A number as a colour: orange above 0, blue below, pale near 0.
  const mix = (a, b, k) => '#' + [1, 3, 5].map(i => Math.round(parseInt(a.slice(i, i + 2), 16) * (1 - k) + parseInt(b.slice(i, i + 2), 16) * k).toString(16).padStart(2, '0')).join(''), hue = v => mix('#efe9da', v < 0 ? C.blue : C.orange, Math.min(1, Math.abs(v)));
  const small = (seed, n) => many(n, i => (rnd(seed * 97 + i * 3.7) - 0.5) * 0.5), strong = (seed, n) => many(n, i => (rnd(seed * 61 + i * 5.3) < 0.5 ? -1 : 1) * (0.35 + 0.6 * rnd(seed * 13 + i * 2.1)));
  // A vector: one cell for each number.
  function row(par, x, y, vals, w, h) {
    const g = G(par, x, y), n = vals.length; g.vals = vals; g.cells = vals.map((v, i) => S('rect', { x: (i - n / 2) * w, y: -h / 2, width: w - 1.5, height: h, rx: 2, fill: hue(v) }, g)); g.edge = S('rect', { x: -n * w / 2 - 4, y: -h / 2 - 4, width: n * w + 6.5, height: h + 8, rx: 6, fill: 'none', stroke: 'none', 'stroke-width': 4 }, g);
    g.ring = c => g.edge.setAttribute('stroke', c || 'none'); g.to = (v, ms) => { const a = g.vals; g.vals = v; return tween(ms || 700, k => g.cells.forEach((c, i) => c.setAttribute('fill', hue(a[i] + (v[i] - a[i]) * k)))); }; return g;
  }
  const arrow = (par, d, color, w) => S('path', { d, fill: 'none', stroke: color, 'stroke-width': w || 5, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }, par);

  // ---- ids on a number line, and then as labels ----
  picture('id-line', (p, svg) => {
    const X = v => 100 + v * 2.5, base = G(svg), items = {}; arrow(base, 'M80 330 H830', C.ink, 5); [0, 100, 200].forEach(v => { arrow(base, 'M' + X(v) + ' 322 v16', C.ink, 4); T(base, X(v), 368, String(v), 21, C.mute); }); const top = G(svg), Y = { hug: 215, pug: 120, a: 215 };
    return {
      async place(t, id) { const g = items[t] = G(top, X(+id), Y[t]); arrow(g, 'M0 34 V' + (328 - Y[t]), C.mute, 3); g.stem = g.lastChild; S('circle', { cy: 330 - Y[t], r: 8, fill: C.orange }, g); g.dot = g.lastChild; const s = sym(g, t === 'a' ? 0 : t === 'hug' ? -44 : 34, 0, t, 38, t === 'a' ? C.paper : undefined); T(g, s.pos.x + (t === 'hug' ? -s.w / 2 - 14 : s.w / 2 + 14), 13, id, 32, C.ink, Object.assign({}, BOLD, { 'text-anchor': t === 'hug' ? 'end' : 'start' })); await pop(g, 350); },
      async order() { const c = chip(svg, 330, 170, 'merges 1, 2, 3 … in order', { size: 24, fill: C.dark, ink: '#fff' }); p.note = c; await pop(c, 350); },
      async more() { if (p.note) fade(p.note, 0, 200).catch(() => {}); const c = chip(svg, 480, 440, 'more than?', { size: 30, fill: C.paper }); p.more = c; await pop(c, 350); },
      async labels() {
        await all([fade(base, 0, 300), fade(top, 0, 300), p.more && fade(p.more, 0, 300)]);
        for (const [i, [t, id]] of [['a', 97], ['hug', 257], ['pug', 258]].entries()) { const g = G(svg, 220 + i * 260, 270); S('rect', { x: -100, y: -140, width: 200, height: 280, rx: 12, fill: [C.dark, C.green, C.orange][i] }, g); S('rect', { x: -86, y: -126, width: 172, height: 252, rx: 7, fill: 'none', stroke: '#fff', 'stroke-width': 2, opacity: 0.5 }, g); [0, 1, 2].forEach(k => S('path', { d: 'M-34 ' + (-104 + k * 13) + ' H34', stroke: '#fff', 'stroke-width': 5, opacity: 0.6 }, g)); S('circle', { cx: 66, cy: 95, r: 8, fill: '#fff' }, g); chip(g, 0, -32, String(id), { size: 34 }); T(g, 0, 60, '"' + t + '"', 32, '#fff', BOLD); await pop(g, 300); }
      },
    };
  });

  // ---- the table, the row an id selects, and the random start ----
  picture('id-row', (p, svg) => {
    const N = 11, W = 15, M = 22, CAT = 3, DOG = 7, X = 470, Y = i => 95 + i * 33, tab = G(svg), rows = many(N, i => row(tab, X, Y(i), strong(i + 2, M), W, 25)), out = G(svg); T(tab, X, 50, 'embedding table', 24, C.ink, BOLD); const id = chip(svg, 120, Y(CAT), 'id for "cat"', { fill: C.green, ink: '#fff', size: 23 }); let note;
    return {
      async select() { await fly(id, 205, Y(CAT), 600); rows[CAT].ring(C.green); await all(rows.map((r, i) => (i === CAT ? pulse(r, 500) : fade(r, 0.3, 400)))); },
      async take() { const v = row(out, X, Y(CAT), rows[CAT].vals.slice(0, 14), 15, 25); v.ring(C.green); await fly(v, 800, Y(CAT), 800); T(out, 800, Y(CAT) + 50, 'vector of "cat"', 22, C.ink, BOLD); },
      async size() { await all(rows.map(r => fade(r, 1, 300))); arrow(svg, 'M285 75 V445', C.mute, 3); arrow(svg, 'M305 465 H635', C.mute, 3); T(svg, 215, 330, '50,257', 27, C.ink, BOLD); T(svg, 215, 358, 'rows', 22, C.ink); T(svg, X, 502, '768 numbers in each row', 25, C.ink, BOLD); },
      async random() { fade(out, 0, 300).catch(() => {}); fade(id, 0, 300).catch(() => {}); rows[CAT].ring(); await all(rows.map((r, i) => r.to(small(i + 40, M), 900))); },
      async pair() { for (const [r, t, c] of [[CAT, 'cat', C.green], [DOG, 'dog', C.purple]]) { rows[r].ring(c); note = chip(svg, 735, Y(r), '"' + t + '"', { fill: c, ink: '#fff', size: 25 }); await pop(note, 300); } },
    };
  });

  // ---- the text goes up through the model, and the gradient comes back to the rows it used ----
  const WORDS = ['the', 'cat', 'sat', 'dog', 'carburettor'];
  picture('row-nudge', (p, svg) => {
    const Y = i => 90 + i * 84, M = 16, rows = WORDS.map((w, i) => { T(svg, 190, Y(i) + 9, '"' + w + '"', 25, C.ink, Object.assign({ 'text-anchor': 'end' }, BOLD)); return row(svg, 350, Y(i), small(i + 5, M), 17, 42); }), used = [0, 1, 2]; T(svg, 350, 42, 'rows of the table', 21, C.mute, BOLD);
    const L = many(3, i => { const g = G(svg, 800, 385 - i * 95); S('rect', { x: -95, y: -34, width: 190, height: 68, rx: 14, fill: C.dark }, g); T(g, 0, 9, 'layer', 24, '#fff', BOLD); return g; }), loss = chip(svg, 800, 90, 'loss', { fill: C.paper, stroke: C.orange, size: 26 }), front = G(svg);
    used.forEach(i => svg.insertBefore(arrow(svg, 'M495 ' + Y(i) + ' C560 ' + Y(i) + ' 560 470 690 470 H800 V425', '#cbbf9f', 4), rows[0]));
    const dot = (x, y, c) => { const g = G(front, x, y); S('circle', { r: 13, fill: c, stroke: '#fff', 'stroke-width': 3 }, g); return g; };
    return {
      async up() { const d = used.map(i => dot(500, Y(i), C.gold)); await all(d.map(e => fly(e, 690, 470, 500))); await all(d.map(e => fly(e, 800, 470, 200))); for (const l of L) { pulse(l, 350).catch(() => {}); await all(d.map(e => fly(e, 800, l.pos.y, 230))); } await all(d.map(e => fly(e, 800, 105, 300))); d.forEach(e => e.remove()); await pulse(loss, 400); },
      async down() { const d = used.map(() => dot(800, 105, C.purple)); for (const l of [...L].reverse()) { await all(d.map(e => fly(e, 800, l.pos.y, 600))); pulse(l, 300).catch(() => {}); } await all(d.map(e => fly(e, 800, 470, 350))); await all(d.map(e => fly(e, 690, 470, 250))); await all(d.map((e, i) => fly(e, 510, Y(used[i]), 600))); p.dots = d; },
      async move() { (p.dots || []).forEach(d => fade(d, 0, 300).catch(() => {})); used.forEach(i => rows[i].ring(C.purple)); await all(used.map(i => rows[i].to(rows[i].vals.map((v, k) => v + 0.7 * (rnd(i * 31 + k) - 0.5)), 800))); },
      async still() { used.forEach(i => rows[i].ring()); for (const i of [3, 4]) rows[i].ring(C.mute); await all([3, 4].map(i => pop(chip(front, 580, Y(i), 'gradient 0', { size: 23, fill: C.paper }), 350))); },
      async many() { front.textContent = ''; [3, 4].forEach(i => rows[i].ring()); rows[0].ring(C.green); await all([rows[0].to(strong(3, M), 1500), pop(chip(front, 660, Y(0), 'seen a million times', { size: 23, fill: C.green, ink: '#fff' }), 350), fade(loss, 0, 200)]); },
      async few() { rows[4].ring(C.orange); await pop(chip(front, 603, Y(4), 'seen five times', { size: 21, fill: C.orange, ink: '#fff' }), 350); },
    };
  });

  // ---- the same words follow "cat" and "dog", so their vectors turn towards each other ----
  picture('alike', (p, svg) => {
    const O = [675, 330], R = 200, arrows = [['cat', C.green, 168], ['dog', C.purple, 25], ['carburettor', C.mute, 265]].map(([t, c, a]) => { const g = G(svg), l = arrow(g, '', c, 8), n = T(g, 0, 0, '"' + t + '"', 25, c, BOLD); g.aim = d => { g.a = d; const r = d * Math.PI / 180, q = t === 'carburettor' ? 0.6 : 1, x = O[0] + R * q * Math.cos(r), y = O[1] - R * q * Math.sin(r), h = b => (x + 24 * Math.cos(r + b)) + ' ' + (y - 24 * Math.sin(r + b)); l.setAttribute('d', 'M' + O + ' L' + x + ' ' + y + ' M' + h(2.6) + ' L' + x + ' ' + y + ' L' + h(-2.6)); n.setAttribute('x', x + 34 * Math.cos(r)); n.setAttribute('y', y - 30 * Math.sin(r) + 8); }; g.aim(a); return g; });
    S('circle', { cx: O[0], cy: O[1], r: 9, fill: C.ink }, svg); const left = G(svg), W = [['cat', 160, C.green], ['dog', 380, C.purple]].map(([t, y, c]) => chip(left, 95, y, '"' + t + '"', { fill: c, ink: '#fff', size: 27 })), F = ['sat', 'ran', 'is', 'was'];
    return {
      async follow() { for (const [i, f] of F.entries()) { const y = 120 + i * 100; W.forEach(w => left.insertBefore(arrow(left, 'M' + (95 + w.w / 2) + ' ' + w.pos.y + ' L298 ' + y, '#cbbf9f', 4), W[0])); await pop(chip(left, 335, y, '"' + f + '"', { size: 25 }), 300); } },
      async push() { const [c, d] = arrows, a = c.a, b = d.a; await tween(2200, k => { c.aim(a + (104 - a) * k); d.aim(b + (78 - b) * k); }); },
      async company() { await all(W.map(w => pulse(w, 600))); await all([...left.children].slice(8).filter(e => e.pos && !W.includes(e)).map(e => pulse(e, 600))); },
    };
  });

  // ---- the row for "bank" goes into two sentences and comes out different ----
  picture('bank', (p, svg) => {
    const M = 16, V = strong(9, M), xs = [270, 690], near = [['by', 'a', 'river'], ['in', 'a', 'robbery']], blocks = xs.map((x, i) => { const b = many(3, k => { const g = G(svg, x, 335 - k * 72); S('rect', { x: -165, y: -27, width: 330, height: 54, rx: 12, fill: C.dark }, g); return g; }); T(b[1], 0, 9, 'layers', 24, '#fff', BOLD); return b; }), low = xs.map((x, i) => { const g = G(svg, x, 432), s = chip(g, -118, 0, '"bank"', { size: 23, fill: C.gold }); near[i].reduce((a, w) => { const c = chip(g, 0, 0, w, { size: 21 }); put(c, a + c.w / 2, 0); return a + c.w + 9; }, -118 + s.w / 2 + 14); g.words = [...g.children]; return g; });
    return {
      async row() { await all(xs.map(async (x, i) => { const v = row(svg, 480, 505, V, 17, 28); v.ring(C.gold); hide(v); await fade(v, 1, 200); await fly(v, x, 497, 900); })); },
      async mix() { await all(low.map(async (g, i) => { const ds = g.words.map((w, k) => { const d = G(svg, xs[i] + w.pos.x, 425); S('circle', { r: 12, fill: k ? C.paper : C.gold, stroke: C.dark, 'stroke-width': 3 }, d); return d; }); for (const b of blocks[i]) { pulse(b, 400).catch(() => {}); await all(ds.map(d => fly(d, xs[i] + (d.pos.x - xs[i]) * 0.5, b.pos.y, 560))); } await all(ds.map(d => fly(d, xs[i], 110, 400))); ds.forEach(d => d.remove()); })); },
      async top() { await all(xs.map(async (x, i) => { const v = row(svg, x, 95, strong(21 + i * 9, M), 19, 40); v.ring([C.green, C.purple][i]); await pop(v, 400); })); T(svg, 480, 104, '≠', 46, C.orange, BOLD); },
      async rare() { svg.textContent = ''; T(svg, 480, 100, 'a rare token', 30, C.ink, BOLD); const r = row(svg, 480, 230, small(9, 24), 26, 60), d = G(svg, 480, 440); S('circle', { r: 16, fill: C.purple, stroke: '#fff', 'stroke-width': 3 }, d); T(svg, 480, 340, 'close to its random start', 25, C.mute, BOLD); await fly(d, 480, 285, 900); await all([fade(d, 0, 300), r.to(r.vals.map((v, i) => v + 0.25 * (rnd(i + 7) - 0.5)), 700)]); },
      async pieces() { svg.textContent = ''; const t = [' the', ' cat', ' sat']; for (const [i, w] of t.entries()) { const s = sym(svg, 150, 160 + i * 110, w, 40, C.paper); await pop(s, 250); fly(s, 400, 160 + i * 110, 900).catch(() => {}); } const m = hide(machine(svg, 640, 270, 1.3)); await fade(m, 1, 300); await wait(400); await pop(T(G(svg, 860, 180), 0, 0, '?', 100, C.orange, BOLD).parentNode, 350); await wait(1300); },
    };
  });

  // ---- the chapter's table of 5 rows: put tokens into a text, and only their rows move ----
  picture('rows-yourself', (p, svg) => {
    const START_E = [[0.2, -0.1, 0.4], [0, 0.3, -0.2], [-0.5, 0.1, 0.1], [0.7, -0.3, 0.2], [0.1, 0.1, -0.4]], Y = i => 108 + i * 70, show = v => (Math.abs(v) < 0.005 ? 0 : v).toFixed(1).replace('-', '−'); let E, text = [];
    T(svg, 330, 55, 'the table', 22, C.mute, BOLD); T(svg, 690, 55, 'the slope of each number in the row', 22, C.mute, BOLD); T(svg, 90, 55, 'token', 22, C.mute, BOLD);
    const cell = START_E.map((r, i) => r.map((_, k) => { const g = G(svg, 230 + k * 100, Y(i)); g.box = S('rect', { x: -46, y: -27, width: 92, height: 54, rx: 9, stroke: '#fff', 'stroke-width': 3 }, g); g.num = T(g, 0, 9, '', 26, C.ink, BOLD); return g; })), slope = START_E.map((_, i) => T(svg, 690, Y(i) + 10, '0', 30, C.mute, BOLD)), line = T(svg, 60, 502, '', 26, C.ink, Object.assign({}, START, BOLD));
    const box = p.frame.appendChild(el('div', 'play')); box.style.cssText = 'left:0;right:0;top:0;bottom:0;pointer-events:none;display:block'; const css = 'position:absolute;pointer-events:auto;font:600 20px system-ui,sans-serif;';
    const btn = (t, more, f, c) => { const e = box.appendChild(el('button', c || '', t)); e.style.cssText = css + more; e.onclick = () => { e.blur(); f(); }; return e; };
    const count = i => text.filter(t => t === i).length, say = t => { p.caption.innerHTML = '<p>' + t + '</p>'; };
    function draw() { cell.forEach((r, i) => r.forEach((g, k) => { g.box.setAttribute('fill', hue(E[i][k] * 0.8)); g.num.textContent = show(E[i][k]); })); slope.forEach((s, i) => { s.textContent = count(i); s.setAttribute('fill', count(i) ? C.purple : C.mute); }); line.textContent = 'the text: ' + (text.length ? text.join(', ') : 'empty'); go.disabled = !text.length; }
    START_E.forEach((_, i) => btn(String(i), 'left:5.4%;width:8%;height:9%;top:' + (Y(i) / 5.4 - 4.5) + '%', () => { if (text.length < 8) text.push(i); say('Token ' + i + ' is in the text ' + (count(i) === 1 ? 'once' : count(i) + ' times') + ', so its row gets ' + (count(i) === 1 ? 'one gradient.' : 'the sum of ' + count(i) + ' gradients.')); draw(); }));
    const go = btn('Take a step', 'right:22%;bottom:4%;height:9%', () => { START_E.forEach((r, i) => r.forEach((_, k) => { E[i][k] -= 0.1 * count(i); })); cell.forEach((r, i) => count(i) && r.forEach(g => pulse(g, 400).catch(() => {}))); draw(); say('Only the rows of tokens in the text moved. The learning rate is 0.1, and the loss here is the sum of the numbers that were read.'); }, 'primary');
    const reset = () => { E = START_E.map(r => r.slice()); text = []; draw(); say('Press tokens to put them in the text. Then take a step, and see which rows move.'); }; btn('Clear', 'right:6%;bottom:4%;height:9%', reset); reset();
    return { async play() { p.caption.parentNode.style.marginBottom = p.caption.style.minHeight = '0'; PLAY.follow(); await wait(4000); } };
  });
})();
