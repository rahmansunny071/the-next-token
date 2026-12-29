// Pictures for opening scene 5: a guess, the loss, a small step, and what the weights are arranged to do.
(function () {
  const film = PLAY.film, { C, S, G, T, put, fly, fade, hide, pop, chip, machine, tween, loop, wait, picture, things } = film, { into, tick, openBook } = things;
  const all = l => Promise.all(l), BOLD = { 'font-weight': 700 }, LEFT = { 'text-anchor': 'start' }, PAPER = { fill: C.paper, stroke: '#cbbf9f' };
  const line = (par, d, c, w) => S('path', { d, fill: 'none', stroke: c, 'stroke-width': w || 5, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }, par);

  // ---- "the cat" goes in, "sat" gets 0.1, and the text shows what really came next ----
  picture('nextguess', (p, svg) => {
    const m = machine(svg, 330, 330, 1.25), work = G(svg), front = G(svg), X = [130, 215, 310], text = ['the', 'cat', 'sat'].map((t, i) => chip(work, X[i], 90, t, Object.assign({ size: 32 }, PAPER)));
    const lid = G(work, X[2], 90); S('rect', { x: -44, y: -32, width: 88, height: 64, rx: 10, fill: C.dark }, lid); T(lid, 0, 11, '?', 32, C.gold, BOLD);
    return {
      async feed() { const c = ['the', 'cat'].map((t, i) => chip(front, X[i], 90, t, Object.assign({ size: 32 }, PAPER))); m.work(1); await all(c.map((g, i) => wait(i * 250).then(() => into(g, 290 + i * 50, 320, 900)))); },
      async bar() {
        const g = hide(G(front)); T(g, 575, 336, 'sat', 32, C.ink, BOLD); S('rect', { x: 620, y: 304, width: 280, height: 44, rx: 8, fill: '#e9dfc6' }, g); const b = S('rect', { x: 620, y: 304, width: 0, height: 44, rx: 8, fill: C.orange }, g), n = T(g, 660, 336, '0.1', 30, C.ink, Object.assign({}, LEFT, BOLD));
        T(g, 620, 380, '0', 20, C.mute); T(g, 900, 380, '1', 20, C.mute); n.setAttribute('opacity', 0); await fade(g, 1, 300); await tween(800, k => b.setAttribute('width', 28 * k)); await fade(hide(n), 1, 250); m.work(0);
      },
      async truth() { await wait(500); await all([fly(lid, X[2], 10, 600), fade(lid, 0, 600)]); text[2].rect.setAttribute('fill', '#dcefe4'); await all([pop(text[2]), pop(tick(front, X[2] + 75, 90, 1.2))]); line(front, 'M' + X[2] + ' 125 C400 220 520 210 572 290 m-20 -10 l20 10 l3 -22', C.green); },
    };
  });

  // ---- the loss for each probability: minus its logarithm ----
  picture('loss', (p, svg) => {
    const X = v => 150 + 640 * v, Y = l => 440 - 72 * l, g = G(svg), front = G(svg);
    line(g, 'M150 70 V440 H800', '#b9ad8d', 4); T(g, 150, 474, '0', 20, C.mute); T(g, X(1), 474, '1', 20, C.mute); T(g, 470, 500, 'probability given to the right token', 22, C.mute);
    const ask = chip(front, 480, 230, 'how wrong?', { fill: C.gold, size: 40 }), axis = hide(G(g)); T(axis, 150, 48, 'loss', 28, C.orange, BOLD);
    const pts = Array.from({ length: 120 }, (_, i) => { const v = Math.pow(10, -2.1 * (1 - i / 119)); return [X(v), Y(-Math.log(v))]; }).reverse(), curve = line(g, '', C.orange, 6), ball = hide(S('circle', { r: 15, fill: C.dark }, front)); let at = 1;
    const place = v => { ball.setAttribute('cx', X(v)); ball.setAttribute('cy', Y(-Math.log(v))); }; place(1);
    return {
      async name() { await all([fly(ask, 150, 40, 700, { s: 0.6 }), fade(ask, 0, 700), fade(axis, 1, 400), tween(1800, k => curve.setAttribute('d', 'M' + pts.slice(0, 2 + Math.floor(118 * k)).map(q => q.join(' ')).join(' L')))]); },
      async at(v) {
        v = +v; const from = Math.log(at), to = Math.log(v); at = v; if (!ball.op) await fade(ball, 1, 200); await tween(v === 1 ? 10 : 1300, k => place(Math.exp(from + (to - from) * k)));
        const [x, y, t] = { 1: [745, 385, 'loss 0'], 0.1: [350, 285, 'loss 2.30'], 0.01: [290, 108, 'loss 4.6'] }[v]; await pop(chip(front, x, y, t, { fill: v === 1 ? C.green : v === 0.1 ? C.gold : C.orange, ink: v === 0.1 ? C.ink : '#fff', size: 27 }));
      },
    };
  });

  // ---- weights as dials: how much an input counts, and in which direction ----
  picture('weights', (p, svg) => {
    const one = G(svg), many = G(svg), front = G(svg);
    const dial = (par, x, y, r, big) => { const g = G(par, x, y); S('circle', { r, fill: C.paper, stroke: '#cbbf9f', 'stroke-width': big ? 5 : 2 }, g); const arc = line(g, '', C.green, big ? 16 : 5), hand = line(g, '', C.dark, big ? 8 : 3); g.set = v => { const a = v * 2.2, q = r * 0.78, pt = z => (q * Math.sin(z)) + ' ' + (-q * Math.cos(z)); arc.setAttribute('d', 'M0 ' + -q + ' A' + q + ' ' + q + ' 0 0 ' + (v > 0 ? 1 : 0) + ' ' + pt(a)); arc.setAttribute('stroke', v > 0 ? C.green : C.orange); hand.setAttribute('d', 'M0 0 L' + pt(a)); g.v = v; }; g.set(0.02); return g; };
    const d = dial(one, 480, 270, 105, true); T(one, 480, 425, 'a weight', 28, C.ink, BOLD); chip(one, 140, 270, 'input', Object.assign({ size: 28 }, PAPER)); line(one, 'M210 270 H350', '#b9ad8d', 8); const out = line(one, 'M610 270 H800', C.green, 8), sign = T(one, 705, 235, '', 26, C.green, BOLD);
    const show = v => { d.set(v); out.setAttribute('stroke-width', 3 + 34 * Math.abs(v)); out.setAttribute('stroke', v > 0 ? C.green : C.orange); sign.textContent = v > 0 ? 'pushes up' : 'pushes down'; sign.setAttribute('fill', v > 0 ? C.green : C.orange); };
    const move = async (a, b, ms) => tween(ms, k => show(a + (b - a) * k || 0.01)); const small = [];
    for (let r = 0; r < 6; r++) for (let c = 0; c < 13; c++) small.push(dial(many, 90 + c * 65, 80 + r * 65, 26)); hide(many);
    return {
      async turn() { await move(0.02, 0.9, 1100); await wait(500); await move(0.9, 0.12, 900); await wait(400); await move(0.12, -0.8, 1100); },
      async random() { await fade(one, 0, 300); await fade(many, 1, 300); const to = small.map((_, i) => (Math.abs(Math.sin((i + 1) * 78.233) * 43758.5453) % 1) * 2 - 1); await tween(1100, k => small.forEach((g, i) => g.set(to[i] * k || 0.01))); },
      async count() { await pop(chip(front, 480, 490, 'GPT-2 small: 124 million', { fill: C.dark, ink: '#fff', size: 30 })); },
    };
  });

  // ---- the loss as a bowl. The ball moves against the slope ----
  picture('hill', (p, svg) => {
    const X = w => 480 + 190 * w, Y = w => 420 - 92 * w * w, g = G(svg), notes = G(svg), front = G(svg), pts = Array.from({ length: 81 }, (_, i) => -2 + i * 0.05);
    S('path', { d: 'M' + pts.map(w => X(w) + ' ' + Y(w)).join(' L') + ' V500 H' + X(-2) + ' Z', fill: '#dcefe4' }, g); line(g, 'M' + pts.map(w => X(w) + ' ' + Y(w)).join(' L'), C.green, 6);
    T(g, 480, 485, 'the weights', 24, C.mute, BOLD); const ball = S('circle', { r: 17, fill: C.dark }, front); let w = -1.5; const place = v => { w = v; ball.setAttribute('cx', X(v)); ball.setAttribute('cy', Y(v) - 17); }; place(w);
    const go = (to, ms, arc) => { const a = w; return tween(ms || 500, k => { place(a + (to - a) * k); if (arc) ball.setAttribute('cy', (Y(a) + (Y(to) - Y(a)) * k) - 17 - arc * 4 * k * (1 - k)); }); };
    const clear = async () => { await fade(notes, 0, 200); notes.textContent = ''; notes.op = 1; notes.setAttribute('opacity', 1); };
    return {
      async show() { const h = hide(G(notes)); line(h, 'M' + X(w) + ' ' + (Y(w) + 14) + ' V440 m-10 -14 l10 14 l10 -14 M' + X(w) + ' ' + (Y(w) + 14) + ' m-10 14 l10 -14 l10 14', C.orange); T(h, X(w) - 20, 350, 'the loss', 26, C.orange, Object.assign({ 'text-anchor': 'end' }, BOLD)); await fade(h, 1, 400); },
      async slope() { await clear(); const s = -276 * w / 190, dx = 95, x = X(w), y = Y(w); const l = line(notes, 'M' + (x - dx * 0.6) + ' ' + (y - dx * 0.6 * s) + ' L' + (x + dx) + ' ' + (y + dx * s), C.orange, 7); T(notes, x + 110, y + 70, 'the slope', 26, C.orange, Object.assign({}, LEFT, BOLD)); await fade(hide(l), 1, 400); },
      async step() { await wait(700); await clear(); const a = w; S('circle', { cx: X(a), cy: Y(a) - 17, r: 15, fill: C.dark, opacity: 0.2 }, notes); await go(-1.2, 900); },
      async steps() { for (const v of [-0.96, -0.77, -0.61, -0.49, -0.39, -0.31]) { S('circle', { cx: X(w), cy: Y(w) - 17, r: 15, fill: C.dark, opacity: 0.2 }, notes); await go(v, 330); await wait(130); } },
      async over() { await clear(); place(-0.9); await wait(200); for (const v of [1.15, -1.5, 1.9]) { S('circle', { cx: X(w), cy: Y(w) - 17, r: 15, fill: C.orange, opacity: 0.35 }, notes); await go(v, 750, 60); await wait(200); } },
    };
  });

  // ---- attention gathers, the feed-forward network processes ----
  picture('gather', (p, svg) => {
    const WORDS = ['The', 'cat', 'sat', 'on', 'the', 'mat', 'because', 'it', 'was', 'tired.'], row = G(svg), lines = G(svg), front = G(svg), Y = 250; let x = 26, q, got, dot, net;
    const cs = WORDS.map(t => { const c = chip(row, 0, Y, t, Object.assign({ size: 25 }, PAPER)); put(c, x + c.w / 2, Y); x += c.w + 10; return c; }), by = 908 - (x - 10 - 26), it = cs[7], cat = cs[1]; put(row, by / 2, 0); put(lines, by / 2, 0); put(front, by / 2, 0);
    const X = it.pos.x, arc = (a, c, w) => line(lines, 'M' + a.pos.x + ' ' + (Y - 26) + ' Q' + (a.pos.x + X) / 2 + ' ' + (Y - 40 - Math.abs(a.pos.x - X) * 0.42) + ' ' + X + ' ' + (Y - 26), c, w);
    const label = (t, y, c) => chip(front, 190, y, t, { fill: c, ink: '#fff', size: 25 });
    return {
      async ask() { it.rect.setAttribute('fill', C.gold); q = T(G(front, X, 165), 0, 0, '?', 64, C.orange, BOLD).parentNode; await pop(q); },
      async collect() {
        q.remove(); const l = cs.filter(c => c !== it && c !== cat).map(c => arc(c, '#d8ccb0', 3)); l.forEach(hide); all(l.map(e => fade(e, 1, 500))).catch(() => {});
        cat.rect.setAttribute('fill', '#dcefe4'); const strong = arc(cat, C.green, 10); label('attention', 60, C.green); dot = chip(front, cat.pos.x, Y - 30, 'cat', { fill: C.green, ink: '#fff', size: 22 }); got = true;
        await all([fade(hide(strong), 1, 500), wait(300).then(() => tween(1300, k => { const a = cat.pos.x, u = 1 - k; put(dot, u * u * a + 2 * u * k * (a + X) / 2 + k * k * X, u * u * (Y - 30) + 2 * u * k * (Y - 40 - (X - a) * 0.42) + k * k * (Y - 62)); }))]);
      },
      async process() {
        label('feed-forward network', 385, C.orange); net = G(front, X, 385); S('rect', { x: -85, y: -45, width: 170, height: 90, rx: 14, fill: C.dark }, net); const n = [];
        for (const [i, c] of [[0, 3], [1, 5], [2, 3]]) for (let k = 0; k < c; k++) n.push(S('circle', { cx: -52 + i * 52, cy: (k - (c - 1) / 2) * 15, r: 5.5, fill: '#7fd3bd' }, net));
        loop(net, t => n.forEach((e, i) => e.setAttribute('fill', Math.sin(t / 170 + i * 1.9) > 0 ? C.gold : '#7fd3bd'))); line(front, 'M' + X + ' 280 V330 m-9 -11 l9 11 l9 -11', C.orange);
        await all([pop(hide(net)), wait(300).then(() => dot && got ? into(chip(front, X, Y - 62, 'cat', { fill: C.green, ink: '#fff', size: 22 }), X, 370, 700) : null)]);
      },
      async write() { line(front, 'M' + X + ' 438 V466 m-9 -11 l9 11 l9 -11', C.orange); const c = chip(front, X, 500, 'something new', { fill: C.orange, ink: '#fff', size: 25 }); await pop(hide(c)); },
      async both() { await wait(500); if (dot) await tween(900, k => put(dot, null, null, 1 + 0.4 * Math.sin(k * Math.PI))); await wait(3200); if (net) await tween(900, k => put(net, null, null, 1 + 0.15 * Math.sin(k * Math.PI))); },
    };
  });

  // ---- predict, measure, adjust, again and again ----
  picture('cycle', (p, svg) => {
    const NAMES = ['predict', 'measure', 'adjust'], HUE = [C.blue, C.orange, C.green], P = [[270, 105], [420, 365], [120, 365]], ring = G(svg), front = G(svg), side = G(svg), tail = hide(G(svg));
    const arrows = ['M330 135 C390 180 415 240 420 315', 'M330 385 C290 400 250 400 210 385', 'M120 315 C125 240 150 180 210 135'].map(d => line(ring, d, '#d8ccb0', 8));
    const nodes = NAMES.map((t, i) => { const c = chip(front, P[i][0], P[i][1], t, { fill: '#e9dfc6', size: 32, w: 170 }); return c; });
    const on = i => { nodes[i].rect.setAttribute('fill', HUE[i]); nodes[i].querySelector('text').setAttribute('fill', '#fff'); arrows[i].setAttribute('stroke', HUE[i]); };
    const LEN = [0.1, 0.35, 0.3, 0.25], TO = [0.62, 0.15, 0.13, 0.1], bars = LEN.map((v, i) => { const y = 130 + i * 78; if (!i) T(side, 585, y + 10, 'sat', 28, C.ink, BOLD); else S('rect', { x: 555, y: y - 5, width: 60, height: 10, rx: 5, fill: '#d8ccb0' }, side); return S('rect', { x: 640, y: y - 22, width: 290 * v, height: 44, rx: 8, fill: i ? '#b9ad8d' : C.green }, side); });
    T(side, 640, 75, 'the next token', 23, C.mute, LEFT); hide(side);
    const need = [];
    return {
      async light(i) { on(+i); await pop(nodes[i], 450); },
      async push() { await fade(side, 1, 300); await wait(200); await tween(1500, k => bars.forEach((b, i) => b.setAttribute('width', 290 * (LEN[i] + (TO[i] - LEN[i]) * k)))); },
      async run() {
        const dot = S('circle', { r: 15, fill: C.gold }, front), book = openBook(tail, 270, 260, 0.6), len = arrows.map(a => a.getTotalLength()); void book; fade(tail, 1, 400).catch(() => {});
        await tween(3600, k => { const u = k * 7 * 3, i = Math.floor(u) % 3, f = u % 1, q = arrows[i].getPointAtLength(len[i] * f); dot.setAttribute('cx', q.x); dot.setAttribute('cy', q.y); }, k => k); dot.remove(); await wait(500);
      },
      async needs() {
        await all([fade(side, 0, 300), fade(tail, 0, 300)]);
        for (const [i, t] of ['a function with adjustable numbers', 'a measure of how wrong it is', 'a procedure for changing them'].entries()) { const c = chip(front, 736, [105, 235, 365][i], t, { fill: HUE[i], ink: '#fff', size: 22, w: 404 }); need.push(c); await pop(hide(c), 450); await wait(1500); }
      },
    };
  });

  // ---- the strip of four stages: each one opens like a door ----
  picture('places', (p, svg) => {
    const glow = G(svg), st = film.strip(svg, 4, false); put(st, 0, 165); const HUE = [C.green, C.orange, C.purple, C.blue];
    const doors = HUE.map((c, i) => hide(S('rect', { x: 142 + i * 225 - 95, y: 140, width: 190, height: 250, rx: 22, fill: C.paper, stroke: c, 'stroke-width': 5 }, glow)));
    return { async enter(i) { await all([fade(doors[i], 1, 400), st.moment(+i)]); } };
  });
})();
