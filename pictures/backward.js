// Pictures for "The backward pass". Every number shown is from chapter 0, sections 3 and 5, or computed from its small network.
(function () {
  const { C, S, G, T, put, fly, fade, hide, pop, chip, tween, loop, wait, picture } = PLAY.film, { el } = PLAY, { network, bendBox, layerBar, pulse, show, NET, BOLD } = PLAY.film.net;
  const all = l => Promise.all(l), num = (v, d) => String(+(+v).toFixed(d || 3)).replace('-', '−'), BACK = C.purple, GREY = '#cfcabd';
  const tag = (par, x, y, t, o) => chip(par, x, y, t, Object.assign({ size: 20, fill: BACK, ink: '#fff' }, o));

  // The network and one step of learning, computed as the chapter does it.
  const START = { W1: NET.W1, b1: [0, 0], W2: NET.W2, b2: NET.b2 }, [X, Y] = [NET.x, 2];
  function forward(n) { const z = n.W1.map((r, j) => r[0] * X[0] + r[1] * X[1] + n.b1[j]), a = z.map(v => Math.max(0, v)), out = a[0] * n.W2[0] + a[1] * n.W2[1] + n.b2; return { z, a, out, loss: (out - Y) ** 2 / 2 }; }
  function backward(n) { const f = forward(n), e = f.out - Y, da = n.W2.map(w => e * w), dz = da.map((d, j) => (f.z[j] > 0 ? d : 0)); return { e, W2: f.a.map(a => e * a), b2: e, da, dz, W1: dz.map(d => X.map(x => d * x)), b1: dz }; }
  function step(n, lr) { const g = backward(n), m = (w, d) => w - lr * d; return { W1: n.W1.map((r, j) => r.map((w, i) => m(w, g.W1[j][i]))), b1: n.b1.map((b, j) => m(b, g.b1[j])), W2: n.W2.map((w, j) => m(w, g.W2[j])), b2: m(n.b2, g.b2) }; }

  // The loss as written on the page. After one step at 0.1 the output is written 1.73, and the chapter gives the loss of that rounded output, 0.036.
  const lossText = v => (Math.abs(v - 0.0355) < 0.0001 ? '0.036' : num(v, v > 10 ? 1 : v < 0.001 ? 4 : 3));

  // ---- how wrong, as one number: the error drawn as a square ----
  picture('wrong', (p, svg) => {
    const at = v => 130 + 240 * v, y0 = 390, sq = hide(S('rect', { fill: C.orange, opacity: 0.8, rx: 4 }, svg)), gap = hide(S('path', { stroke: C.orange, 'stroke-width': 12 }, svg)); let v = 1.1;
    S('path', { d: 'M100 ' + y0 + ' H880', stroke: C.ink, 'stroke-width': 4, 'stroke-linecap': 'round' }, svg); [0, 1, 2, 3].forEach(t => { S('path', { d: 'M' + at(t) + ' ' + (y0 - 9) + ' v18', stroke: C.ink, 'stroke-width': 4 }, svg); T(svg, at(t), y0 + 40, String(t), 22, C.mute); });
    const mark = (x, fill, text) => { const g = G(svg, at(x), y0); S('circle', { r: 17, fill, stroke: '#fff', 'stroke-width': 3 }, g); T(g, 0, 80, text, 22, fill === C.gold ? C.ink : fill, BOLD); return g; };
    const right = hide(mark(2, C.green, 'the right answer: 2')), said = hide(mark(1.1, C.gold, 'the network: 1.1')), label = said.lastChild;
    const draw = () => { put(said, at(v), y0); const a = at(Math.min(v, 2)), w = Math.abs(v - 2) * 240; gap.setAttribute('d', 'M' + a + ' ' + y0 + ' H' + (a + w)); for (const [k, q] of Object.entries({ x: a, y: y0 - 10 - w, width: w, height: w })) sq.setAttribute(k, q); };
    const go = (to, ms) => { const a = v; return tween(ms, k => { v = a + (to - a) * k; draw(); }); }; draw();
    return {
      said: async () => { await pop(said, 400); }, right: () => pop(right, 400), gap: () => fade(gap, 1, 400), square: () => { sq.op = 0; return fade(sq, 0.8, 600); },
      async sides() { label.textContent = ''; await go(2.9, 1300); }, async large() { await go(2.25, 700); await wait(500); await go(3.05, 900); },
      async loss() { await go(1.1, 700); label.textContent = 'the network: 1.1'; await pop(chip(svg, 720, 150, 'loss 0.405', { size: 36, fill: C.dark, ink: '#fff' }), 400); },
    };
  });

  // The network, laid out with room for a slope beside every weight and bias. Slopes are purple and travel right to left.
  function board(svg) {
    const n = network(svg, { x: [110, 400, 830], y: [150, 400], bend: 560, weights: false }), f = forward(START), b = backward(START), top = G(svg), slopes = [], errs = [];
    n.w1.forEach((r, j) => r.forEach((l, i) => l.weigh(START.W1[j][i]).name(num(START.W1[j][i])).catch(() => {}))); n.w2.forEach((l, j) => l.weigh(START.W2[j]).name(num(START.W2[j])).catch(() => {}));
    const bias = [[400, 82], [400, 468], [830, 349]].map(([x, y], i) => { const c = G(n.g, x, y); c.set = t => { c.textContent = ''; chip(c, 0, 0, '+ ' + t, { size: 20, stroke: C.orange }); }; c.set(i < 2 ? '0' : '0.1'); return c; });
    n.hid.forEach((h, j) => h.val(num(f.z[j]))); n.hid[1].off(true); n.out.val('1.1').ring.setAttribute('fill', '#ffe9a8');
    const out = [530, 530].map((x, j) => T(n.g, 645, j ? 432 : 132, num(f.a[j]), 23, C.mute, BOLD));
    const slope = (x, y, v) => { const c = tag(top, x, y, num(v), v === 0 ? { fill: GREY, ink: C.ink } : {}); slopes.push(c); return pop(c, 300); };
    const error = (x, y, v) => { const c = tag(top, x, y, num(v), Object.assign({ size: 23 }, v === 0 ? { fill: GREY, ink: C.ink } : {})); errs.push(c); return pop(c, 300); };
    const send = async (l, t, ms) => { const m = tag(top, ...l.spot(1), t); await fly(m, ...l.spot(0), ms || 800); await fade(m, 0, 150); m.remove(); };
    const beside = (l, dy, dx) => { const [x, y] = l.spot(l.at); return [x + (dx || 0), y + dy]; };
    return {
      n, f, b, top, bias, slopes, errs, send, out, error,
      second: j => (j = +j, slope(...beside(n.w2[j], j ? -36 : 36), b.W2[j])), bias2: () => slope(830, 385, b.b2),
      first: j => (j = +j, all([slope(...(j ? beside(n.w1[j][0], 14, -62) : beside(n.w1[j][0], 36)), b.W1[j][0]), slope(...(j ? beside(n.w1[j][1], 36) : beside(n.w1[j][1], -14, -68)), b.W1[j][1]), slope(338, j ? 468 : 82, b.b1[j])])),
    };
  }

  // ---- one slope at a time, by nudging ----
  picture('nudge', (p, svg) => {
    const B = board(svg), n = B.n, l = n.w1[0][1], loss = G(svg, 830, 110), say = t => { loss.textContent = ''; chip(loss, 0, 0, 'loss ' + t, { size: 26, fill: C.dark, ink: '#fff' }); }; say('0.405');
    const run = async () => { const dot = (ls, ms) => all(ls.map(q => q.send('', ms, B.top))); await dot(n.w1.flat(), 500); await dot([n.pass[0]], 200); await dot([n.w2[0]], 450); };
    return {
      async nudge() { await l.name('0.501'); await pulse(l.chip, 600); }, async again() { await run(); await wait(100); },
      async moved() { say('0.4041'); await pulse(loss, 500); },
      // the count of forward passes, for a model with about 124 million weights
      async count() {
        await all([fade(n.g, 0, 400), fade(loss, 0, 400)]); const g = hide(G(svg)), t = T(g, 480, 290, '1', 92, C.ink, BOLD); T(g, 480, 160, 'forward passes for one step of learning', 28, C.ink, BOLD); p.big = g; await fade(g, 1, 300);
        await tween(4200, k => { t.textContent = Math.max(1, Math.round(124 * k ** 6 * 1000) * 1000 || Math.round(1 + 900 * k)).toLocaleString('en-US'); }, k => k); t.textContent = 'about 124 million';
      },
      async once() {
        if (p.big) await fade(p.big, 0, 300); l.name('0.5').catch(() => {}); say('0.405'); await all([fade(n.g, 1, 400), fade(loss, 1, 400)]); await run();
        await all(n.w2.map(q => B.send(q, '', 550))); await all(n.pass.map(q => B.send(q, '', 250))); await all(n.w1.flat().map(q => B.send(q, '', 600)));
      },
    };
  });

  // ---- the error walks back, and every weight gets its slope ----
  picture('back', (p, svg) => {
    const B = board(svg), n = B.n, b = B.b, loss = G(svg, 830, 60), say = t => { loss.textContent = ''; chip(loss, 0, 0, 'loss ' + t, { size: 26, fill: C.dark, ink: '#fff' }); }; say('0.405'); let now = START;
    const spotA = [[588, 84], [588, 466]], spotZ = [[470, 108], [470, 442]];
    const layer = j => all(n.w1[j].map(q => B.send(q, num(b.dz[j]), 700))).then(() => B.first(j));
    async function write(m) { const f = forward(m); now = m; await all([...n.w1.flatMap((r, j) => r.map((l, i) => m.W1[j][i] !== l.w ? l.weigh(m.W1[j][i]).name(num(m.W1[j][i])) : null)), ...n.w2.map((l, j) => m.W2[j] !== l.w ? l.weigh(m.W2[j]).name(num(m.W2[j])) : null)]); B.bias[0].set(num(m.b1[0])); B.bias[2].set(num(m.b2)); return f; }
    async function run(ms) { const f = forward(now), go = ls => all(ls.map(l => l.send('', ms, B.top))); n.hid[0].val(''); n.out.val(''); B.out[0].textContent = ''; await go(n.w1.flat()); n.hid[0].val(num(f.z[0], 2)); await go(n.pass); B.out[0].textContent = num(f.a[0], 2); await go([n.w2[0]]); n.out.val(num(f.out, 2)); await pulse(n.out, 350); say(lossText(f.loss)); await pulse(loss, 350); }
    return {
      start: () => pulse(loss, 500), low: () => B.error(830, 205, b.e), async raise() { const g = hide(G(svg, 905, 275)); S('path', { d: 'M0 34 V-30 M-16 -12 L0 -32 L16 -12', fill: 'none', stroke: C.green, 'stroke-width': 9, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }, g); await fade(g, 1, 300); await wait(1100); await fade(g, 0, 300); },
      // weight | 0      the slope of one weight of the output neuron
      async weight(j) { await B.send(n.w2[j], num(b.e), 650); await B.second(j); }, bias: () => B.bias2(),
      // through | 1      the error goes back through a weight to the hidden value
      async through(j) { await B.send(n.w2[j], num(b.da[j]), 700); await B.error(...spotA[j], b.da[j]); },
      // relu | 1      it is multiplied by the slope of ReLU
      async relu(j) { await pulse(n.bend[j], 300); await B.send(n.pass[j], '× ' + (+j ? 0 : 1), 500); await B.error(...spotZ[j], b.dz[j]); }, layer,
      nine: () => all(B.slopes.map(async (c, i) => { await wait(i * 130); await pulse(c, 400); })),
      // slopes      everything the last picture found, at once
      async slopes() { B.error(830, 205, b.e); B.second(0); B.second(1); B.bias2(); B.first(0); await B.first(1); },
      async update() { await all([...B.slopes, ...B.errs].map(c => fade(c, 0, 500))); await write(step(now, 0.1)); }, run: () => run(520),
      async more() { await write(step(now, 0.1)); await run(260); },
      async same() { await all([...n.w1[1].map(l => pulse(l.chip, 900)), pulse(n.hid[1], 900)]); },
      async cut() { await B.send(n.w2[1], num(b.da[1]), 700); await B.error(...spotA[1], b.da[1]); await pulse(n.bend[1], 300); await B.send(n.pass[1], '× 0', 500); await B.error(...spotZ[1], 0); },
    };
  });

  // ---- a unit that is off for every example ----
  picture('dead', (p, svg) => {
    const y0 = 380, line = S('path', { d: 'M120 ' + y0 + ' H480 L760 100', fill: 'none', stroke: C.dark, 'stroke-width': 9, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }, svg), dots = []; S('path', { d: 'M480 ' + (y0 - 14) + ' v28', stroke: C.mute, 'stroke-width': 3 }, svg);
    T(svg, 480, y0 + 48, '0', 22, C.mute); T(svg, 480, 490, 'the number going into the unit', 22, C.mute); const name = T(svg, 200, 70, 'ReLU', 30, C.ink, BOLD);
    const ball = x => { const g = G(svg, x, 60); S('circle', { r: 13, fill: C.orange, stroke: '#fff', 'stroke-width': 3 }, g); dots.push(g); return g; };
    return {
      async one() { await fly(ball(300), 300, y0, 700); T(svg, 300, y0 + 48, 'slope 0', 24, C.blue, BOLD); },
      // the signal comes back, meets the flat part and goes no further
      async signal() { const m = tag(svg, 860, 215, 'error', { size: 23 }); await fly(m, 330, 300, 1000); m.rect.setAttribute('fill', GREY); await fly(m, 300, y0 - 45, 250, { s: 0.75 }); await fade(m, 0, 700); },
      async every() { await all([150, 178, 208, 236, 264, 338, 366, 392, 418, 444].map(async (x, i) => { await wait(i * 110); await fly(ball(x), x, y0, 600); })); const c = chip(svg, 280, 300, 'every training example', { size: 21 }); await pop(c, 300); },
      async dead() { line.setAttribute('stroke', '#a29c8b'); dots.forEach(d => d.firstChild.setAttribute('fill', '#a29c8b')); name.textContent = 'a dead unit'; const g = G(svg, 690, 330); chip(g, 0, 0, 'dead', { size: 40, fill: C.dark, ink: '#fff' }); await pop(g, 400); },
    };
  });

  // ---- one hidden layer was easy; now there are many ----
  picture('deep', (p, svg) => {
    const bars = [0, 1, 2].map(i => layerBar(svg, 330 + i * 150, 270, 46, 300)), more = Array.from({ length: 26 }, (_, i) => hide(layerBar(svg, 110 + i * 29.6, 270, 15, 300)));
    const go = async (a, b, ms) => { const m = tag(svg, a, 90, 'error', { size: 23 }); await fly(m, b, 90, ms); return m; };
    return { async one() { const m = await go(630, 330, 1300); await fade(m, 0, 300); }, async many() { await all(bars.map(b => fade(b, 0, 300))); await all(more.map(async (b, i) => { await wait(i * 25); await fade(b, 1, 250); })); const m = await go(850, 480, 1300); await fade(m, 0, 250); await pop(G(svg, 480, 95).appendChild(T(svg, 0, 20, '?', 74, BACK, BOLD)).parentNode, 400); } };
  });

  // ---- one step of the network, as big as you like ----
  picture('onestep', (p, svg) => {
    const at = v => 70 + 68 * v, y0 = 330, text = T(svg, 480, 480, '', 27, C.ink, BOLD); S('path', { d: 'M50 ' + y0 + ' H910', stroke: C.ink, 'stroke-width': 4, 'stroke-linecap': 'round' }, svg); [0, 2, 4, 6, 8, 10, 12].forEach(t => { S('path', { d: 'M' + at(t) + ' ' + (y0 - 8) + ' v16', stroke: C.ink, 'stroke-width': 4 }, svg); T(svg, at(t), y0 + 38, String(t), 21, C.mute); });
    S('circle', { cx: at(2), cy: y0, r: 17, fill: C.green, stroke: '#fff', 'stroke-width': 3 }, svg); T(svg, at(2), y0 + 74, 'right answer', 21, C.green, BOLD); const ball = G(svg, at(1.1), y0); S('circle', { r: 15, cy: -36, fill: C.gold, stroke: C.dark, 'stroke-width': 3 }, ball); S('path', { d: 'M-8 -22 L0 -8 L8 -22 Z', fill: C.dark }, ball); const val = T(ball, 0, -64, '1.1', 25, C.ink, BOLD);
    const box = p.frame.appendChild(el('div', 'play', '<b style="font:600 16px system-ui,sans-serif;align-self:center">learning rate</b>' + ['0.01', '0.1', '0.3', '1.0'].map(v => '<button>' + v + '</button>').join(''))); box.style.cssText = 'left:0;right:0;top:7%;justify-content:center'; let turn = 0;
    async function take(lr) {
      const mine = ++turn, f = forward(step(START, +lr)); [...box.querySelectorAll('button')].forEach(b => b.classList.toggle('primary', b.textContent === lr)); text.textContent = ''; val.textContent = '1.1'; put(ball, at(1.1), y0); await wait(350); if (mine !== turn) return;
      const far = at(f.out) - at(1.1); await tween(900, k => { if (mine === turn) put(ball, at(1.1) + far * k, y0 - Math.min(150, far * 0.5) * 4 * k * (1 - k)); }); if (mine !== turn) return; val.textContent = num(f.out, 2); text.textContent = 'output ' + num(f.out, 2) + ', loss ' + lossText(f.loss);
    }
    box.querySelectorAll('button').forEach(b => { b.onclick = () => { take(b.textContent).catch(() => {}); b.blur(); }; });
    return { async play() { p.caption.parentNode.style.marginBottom = p.caption.style.minHeight = '0'; p.caption.innerHTML = '<p>Choose the learning rate. The network takes one step from 1.1.</p>'; PLAY.follow(); await take('0.1'); await wait(1500); } };
  });
})();
