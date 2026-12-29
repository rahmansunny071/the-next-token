// Pictures for "A neuron, a layer, and why layers need a bend", and the chapter's small network that later scenes run again.
// Every number shown is from chapter 0, sections 1 and 2.
(function () {
  const { C, S, G, T, put, fly, fade, hide, pop, chip, tween, loop, wait, picture } = PLAY.film, { el } = PLAY;
  const all = l => Promise.all(l), BOLD = { 'font-weight': 700 }, show = e => { e.op = 1; e.setAttribute('opacity', 1); return e; };
  const num = v => String(+(+v).toFixed(2)).replace('-', '−'), color = w => (w < 0 ? C.blue : C.orange);
  // Swells for a moment; pop is for things that appear.
  const pulse = (g, ms) => { const s = g.pos.s || 1; return tween(ms || 400, k => put(g, null, null, s * (1 + 0.16 * Math.sin(k * Math.PI)))); };
  const NET = { W1: [[1, 0.5], [-1, 0.25]], W2: [0.5, -1], b2: 0.1, x: [1, 2] };           // both biases of the first layer are 0

  // A round unit that holds a number.
  function unit(par, x, y, o) {
    o = Object.assign({ r: 44, fill: C.paper, stroke: C.dark }, o); const g = G(par, x, y);
    g.ring = S('circle', { r: o.r, fill: o.fill, stroke: o.stroke, 'stroke-width': 5 }, g); g.text = T(g, 0, 10, '', 30, C.ink, BOLD); g.r = o.r;
    g.val = t => { g.text.textContent = t; return g; }; g.off = on => { g.ring.setAttribute('fill', on ? '#cfcabd' : o.fill); g.ring.setAttribute('stroke', on ? '#a29c8b' : o.stroke); };
    return g;
  }
  // A line between two units. at: how far along it the weight stands.
  function link(par, a, b, at) {
    const l = G(par), p = S('path', { fill: 'none', stroke: '#b9b09a', 'stroke-width': 5, 'stroke-linecap': 'round' }, l); l.at = at || 0.4;
    l.spot = k => { const A = a.pos, B = b.pos, n = Math.hypot(B.x - A.x, B.y - A.y), u = a.r / n, v = 1 - b.r / n, t = u + (v - u) * k; return [A.x + (B.x - A.x) * t, A.y + (B.y - A.y) * t]; };
    l.draw = k => { p.setAttribute('d', 'M' + l.spot(0) + ' L' + l.spot(k == null ? 1 : k)); if (l.chip) put(l.chip, ...l.spot(l.at)); return l; };
    l.weigh = w => { l.w = w; p.setAttribute('stroke', color(w)); p.setAttribute('stroke-width', 3 + 6 * Math.min(1.2, Math.abs(w))); if (l.chip) l.chip.rect.setAttribute('stroke', color(w)); return l; };
    l.name = t => { if (l.chip) l.chip.remove(); l.chip = chip(l, ...l.spot(l.at), t, { size: 21, stroke: color(l.w == null ? 1 : l.w) }); return pop(l.chip, 260); };
    // a dot, or a number, travels along the line
    l.send = async (t, ms, layer) => { const m = t ? chip(layer || l, ...l.spot(0), t, { size: 22, fill: C.gold }) : G(layer || l, ...l.spot(0)); if (!t) S('circle', { r: 11, fill: C.gold, stroke: C.dark, 'stroke-width': 2 }, m); await fly(m, ...l.spot(1), ms || 700); await fade(m, 0, 160); m.remove(); };
    l.path = p; return l.draw();
  }
  // The chapter's network. o.x: where the inputs, the hidden units and the output stand.
  function network(par, o) {
    o = Object.assign({ x: [140, 470, 810], y: [165, 375], weights: true, values: true, bend: 0 }, o);
    const g = G(par), lines = G(g), n = { g, lines, front: null };
    n.in = o.y.map(y => unit(g, o.x[0], y, { fill: '#e7eef8' })); n.hid = o.y.map(y => unit(g, o.x[1], y));
    if (o.bend) n.bend = o.y.map(y => bendBox(g, o.bend, y));
    n.out = unit(g, o.x[2], (o.y[0] + o.y[1]) / 2);
    n.w1 = NET.W1.map((row, j) => row.map((w, i) => link(lines, n.in[i], n.hid[j], i === j ? 0.5 : 0.24)));
    if (o.bend) n.pass = n.hid.map((h, j) => link(lines, h, n.bend[j]));
    n.w2 = NET.W2.map((w, j) => link(lines, o.bend ? n.bend[j] : n.hid[j], n.out, 0.42));
    n.front = G(g);
    n.weigh = () => { NET.W1.forEach((row, j) => row.forEach((w, i) => { n.w1[j][i].weigh(w).name(num(w)).catch(() => {}); })); NET.W2.forEach((w, j) => n.w2[j].weigh(w).name(num(w)).catch(() => {})); n.bias(); };
    n.bias = () => { n.b = chip(g, o.x[2], n.out.pos.y + 74, '+ ' + NET.b2, { size: 21, stroke: C.orange }); return pop(n.b, 260); };
    if (o.values) n.in.forEach((u, i) => u.val(num(NET.x[i])));
    if (o.weights) n.weigh();
    return n;
  }
  // ReLU as a small curve in a box, big enough to stand between two units.
  function bendBox(par, x, y, s) { const g = G(par, x, y, s); S('rect', { x: -38, y: -38, width: 76, height: 76, rx: 14, fill: C.dark }, g); S('path', { d: 'M-24 14 H0 L22 -20', fill: 'none', stroke: C.gold, 'stroke-width': 7, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }, g); g.r = 38; return g; }
  const layerBar = (par, x, y, w, h) => { const g = G(par, x, y); S('rect', { x: -w / 2, y: -h / 2, width: w, height: h, rx: Math.min(12, w / 3), fill: C.green }, g); return g; };

  // ---- one neuron: inputs, weights, a bias. The heights are for the eye and carry no numbers. ----
  picture('neuron', (p, svg) => {
    const lines = G(svg), tag = G(svg), cell = unit(svg, 560, 270, { r: 66 }), H = 85, st = { x: [0.55, 0.75], w: [0.7, 0.35], b: 0.3 };
    const gauge = (x, y, r, f) => { const g = G(svg, x, y); g.r = r; S('rect', { x: -24, y: -H, width: 48, height: 2 * H, rx: 12, fill: C.paper, stroke: C.dark, 'stroke-width': 4 }, g); const bar = S('rect', { x: -18, width: 36, rx: 4, fill: f }, g); S('path', { d: 'M-24 0 H24', stroke: C.mute, 'stroke-width': 2 }, g); g.set = v => { v = Math.max(-0.95, Math.min(0.95, v)); bar.setAttribute('y', v > 0 ? -v * H : 0); bar.setAttribute('height', Math.abs(v) * H); }; return g; };
    const ins = [140, 400].map(y => gauge(150, y, 34, '#6f97d1')), out = gauge(810, 270, 34, C.gold), wires = ins.map(g => link(lines, g, cell, 0.5)), exit = link(lines, cell, out);
    T(svg, 150, 36, 'inputs', 23, C.ink, BOLD); T(svg, 810, 160, 'output', 23, C.ink, BOLD); T(cell, 0, 13, '+', 52, C.ink, BOLD);
    const draw = () => { ins.forEach((g, i) => g.set(st.x[i])); out.set(st.on ? (st.x[0] * st.w[0] + st.x[1] * st.w[1] + st.b) * 0.8 : 0); }, move = (o, ms) => { const a = JSON.parse(JSON.stringify(st)); return tween(ms || 600, k => { for (const key of ['x', 'w']) if (o[key]) st[key] = a[key].map((v, i) => v + (o[key][i] - v) * k); draw(); if (o.w) wires.forEach((w, i) => w.weigh(st.w[i])); }); };
    let bias, word; draw();
    async function trial(w, text, tint) {
      if (word) word.remove(); await move({ x: [0.05, 0], w: [w, 0.02] }, 400);
      word = chip(svg, 370, 60, text, { size: 23, ink: '#fff', fill: tint }); pop(word, 260).catch(() => {}); await move({ x: [0.95, 0] }, 1100); await move({ x: [0.25, 0] }, 700); await move({ x: [0.95, 0] }, 700);
    }
    return {
      async sum() { await all(wires.map(w => w.send('', 900))); await pulse(cell, 300); await exit.send('', 500); st.on = 1; draw(); await pulse(out, 300); },
      weights: () => all(wires.map((w, i) => w.weigh(st.w[i]).name('weight'))),
      async bias() { bias = chip(svg, 560, 385, '+ bias', { size: 23, stroke: C.purple }); await pop(bias, 300); await move({ x: [0, 0] }, 700); },
      positive: () => { fade(wires[1], 0.15, 300).catch(() => {}); return trial(0.9, 'positive weight', C.orange); },
      negative: () => trial(-0.95, 'negative weight', C.blue),
      near: () => trial(0.02, 'weight near zero', C.mute),
      // each of the numbers that learning adjusts, with a small bowl of its own
      async params() {
        if (word) word.remove(); await all([fade(wires[1], 1, 300), move({ x: [0.55, 0.75], w: [0.7, 0.35] }, 500)]);
        const spots = [...wires.map(w => { const [x, y] = w.spot(0.5); return [x + 88, y]; }), [660, 385]];
        spots.forEach(([x, y], i) => { const g = G(svg, x, y); S('path', { d: 'M-30 -26 Q0 62 30 -26', fill: '#fbdf9d', stroke: C.dark, 'stroke-width': 4 }, g); const c = S('circle', { r: 7, fill: C.orange, stroke: '#fff', 'stroke-width': 2 }, g); loop(g, t => { const v = 0.55 ** ((t / 600 + i) % 5), u = v * (i % 2 ? -1 : 1); c.setAttribute('cx', 26 * u); c.setAttribute('cy', 11 - 33 * u * u); }); pop(g, 350).catch(() => {}); });
        await all([...wires.map(w => pulse(w.chip, 400)), pulse(bias, 400)]);
      },
    };
  });

  // ---- two neurons looking at the same inputs ----
  picture('layer', (p, svg) => {
    const n = network(svg, { weights: false, values: false }), low = [n.hid[1], ...n.w1[1]], late = [n.out, ...n.w2]; [...low, ...late].forEach(hide);
    const sums = [], X = n.hid[0].pos.x; T(svg, 140, 92, 'inputs', 23, C.ink, BOLD);
    return {
      async second() { const u = n.hid[1]; put(u, X, 470); show(u); await fly(u, X, 375, 600); n.w1[1].forEach(show); await tween(700, k => n.w1[1].forEach(l => l.draw(k))); },
      inputs: () => all(n.in.map((u, i) => pulse(u.val(num(NET.x[i])), 400))),
      weights: j => all(n.w1[j].map((l, i) => l.weigh(NET.W1[j][i]).name(num(NET.W1[j][i])))),
      // product | neuron | input      the input times its weight, carried to the neuron
      async product(j, i) { const w = NET.W1[j][i], x = NET.x[i]; await n.w1[j][i].send(num(w) + ' × ' + x + ' = ' + num(w * x), 1100, n.front); const y = n.hid[j].pos.y + (+i ? 66 : -66); sums.push(chip(svg, X, y, num(w * x), { size: 19, fill: C.gold })); await pop(sums[sums.length - 1], 220); },
      async land(j) { await all(sums.splice(0).map(async c => { await fly(c, X, n.hid[j].pos.y, 350); c.remove(); })); const v = NET.W1[j][0] * NET.x[0] + NET.W1[j][1] * NET.x[1]; await pulse(n.hid[j].val(num(v)), 400); },
      async output() { put(n.out, 1010, 270); show(n.out); await fly(n.out, 810, 270, 700); n.w2.forEach(show); await tween(600, k => n.w2.forEach(l => l.draw(k))); },
      async hidden() { const b = hide(G(svg)); svg.insertBefore(b, svg.firstChild); S('rect', { x: X - 80, y: 70, width: 160, height: 410, rx: 22, fill: '#d8cfb6' }, b); T(b, X, 56, 'hidden layer', 23, C.ink, BOLD); await fade(b, 1, 500); },
      units: async () => { await all(n.hid.map(u => pulse(u, 450))); await pulse(n.out, 400); },
      // one dot for each hidden unit: 64 across and 48 down
      async tall() {
        [...svg.children].forEach(c => fade(c, 0, 450).catch(() => {})); const g = hide(G(svg)); let d = ''; for (let r = 0; r < 48; r++) for (let c = 0; c < 64; c++) d += 'M' + (197 + c * 9) + ' ' + (82 + r * 9) + 'h0';
        T(g, 480, 48, 'one hidden layer in GPT-2 small', 25, C.ink, BOLD); S('path', { d, stroke: C.green, 'stroke-width': 6, 'stroke-linecap': 'round' }, g); await wait(350); await fade(g, 1, 700);
      },
      async count() { const c = chip(svg, 480, 295, '3,072 units', { size: 40, fill: C.dark, ink: '#fff' }); await pop(c, 400); },
    };
  });

  // ---- layers with nothing between them fold into one ----
  picture('bend', (p, svg) => {
    const n = network(svg), front = G(svg); let bars = [], one, graph, line, box;
    const curve = b => { let d = ''; for (let i = 0; i <= 60; i++) { const x = i / 30 - 1, y = x * (1 - b) + b * (x > 0 ? 1.5 * x - 0.5 : -0.5); d += (i ? ' L' : 'M') + (690 + 180 * x) + ' ' + (270 - 150 * y); } line.setAttribute('d', d); };
    return {
      async fold() {
        const near = [...n.hid, ...n.w1.flat(), ...n.w2]; await all(n.hid.map(h => tween(700, k => { put(h, null, h.pos.y + (270 - h.pos.y) * k); [...n.w1.flat(), ...n.w2].forEach(l => l.draw()); }))); await all(near.map(e => fade(e, 0, 350)));
        n.a = link(n.lines, n.in[0], n.out, 0.5).weigh(1.5); await tween(500, k => n.a.draw(k)); await n.a.name('1.5');
      },
      plus: () => pulse(n.b, 500),
      async nothing() { const l = link(n.lines, n.in[1], n.out, 0.5); l.path.setAttribute('stroke-dasharray', '4 14'); await l.weigh(0).name('0'); await all([fade(l, 0.45, 500), fade(n.in[1], 0.35, 500)]); },
      async hundred() { await fade(n.g, 0, 400); for (let i = 0; i < 100; i++) bars.push(hide(layerBar(front, 1000, 270, 5, 330))); await all(bars.map(async (b, i) => { await wait(i * 14); show(b); await fly(b, 84 + i * 8, 270, 500); })); },
      async collapse() {
        await all(bars.map(b => fly(b, 230, 270, 900))); bars.forEach(b => b.remove()); one = layerBar(front, 230, 270, 54, 330); await pulse(one, 350);
        graph = hide(G(front)); S('path', { d: 'M500 440 H885 M500 440 V100', stroke: C.ink, 'stroke-width': 4, fill: 'none', 'stroke-linecap': 'round' }, graph); T(graph, 690, 480, 'input', 23, C.mute); T(graph, 500, 82, 'output', 23, C.mute);
        line = S('path', { fill: 'none', stroke: C.orange, 'stroke-width': 9, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }, graph); curve(0); await fade(graph, 1, 400);
      },
      bend: () => tween(900, curve),
      async between() { const b = layerBar(front, 230, 270, 54, 330); bars = [one, b]; box = hide(bendBox(front, 230, 270, 1)); await all([fly(one, 120, 270, 600), fly(b, 340, 270, 600), fade(box, 1, 500)]); },
      // the fold is tried again, and the curve holds the layers apart
      async apart() { for (let i = 0; i < 2; i++) { await all([fly(bars[0], 158, 270, 330), fly(bars[1], 302, 270, 330)]); await pulse(box, 200); await all([fly(bars[0], 120, 270, 330), fly(bars[1], 340, 270, 330)]); } },
    };
  });

  // ---- the three curves, with a point riding on them ----
  const F = { sigmoid: z => 1 / (1 + Math.exp(-z)), tanh: Math.tanh, relu: z => Math.max(0, z), smooth: z => z / (1 + Math.exp(-1.7 * z)) };
  const VIEW = { sigmoid: [400, 270], tanh: [270, 185], relu: [400, 62], smooth: [400, 62] };
  picture('curve', (p, svg) => {
    const X = z => 480 + 62 * z, axis = G(svg), line = S('path', { fill: 'none', stroke: C.dark, 'stroke-width': 8, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }, svg), tan = hide(S('path', { stroke: C.blue, 'stroke-width': 8, 'stroke-linecap': 'round' }, svg)), dot = hide(G(svg));
    S('circle', { r: 14, fill: C.orange, stroke: '#fff', 'stroke-width': 3 }, dot); const floor = S('path', { stroke: C.mute, 'stroke-width': 3 }, axis), ticks = G(axis), top = S('path', { stroke: '#b9b09a', 'stroke-width': 3, 'stroke-dasharray': '8 9' }, axis), low = S('path', { stroke: '#b9b09a', 'stroke-width': 3, 'stroke-dasharray': '8 9' }, axis), hi = T(axis, 70, 0, '', 22, C.mute), lo = T(axis, 70, 0, '', 22, C.mute);
    [-5, -2, 0, 2, 5].forEach(z => T(ticks, X(z), 28, num(z), 21, C.mute)); T(ticks, 855, 58, 'number going in', 20, C.mute); T(axis, 110, 36, 'number coming out', 20, C.mute);
    const name = T(svg, 480, 50, '', 32, C.ink, BOLD), label = hide(T(svg, 480, 505, '', 28, C.blue, BOLD)); let y = null, z = 0;
    const px = (k, v) => VIEW[k][0] - VIEW[k][1] * F[k](v);
    const path = (f, to) => { let d = ''; for (let i = 0; i <= 160; i++) { const v = -6.2 + 12.4 * i / 160; if (v > (to == null ? 7 : to)) break; const h = f(v); if (h < 70) break; d += (d ? ' L' : 'M') + X(v).toFixed(1) + ' ' + h.toFixed(1); } line.setAttribute('d', d); };
    const frame = (k, y0) => { floor.setAttribute('d', 'M95 ' + y0 + ' H865'); put(ticks, 0, y0); const r = { sigmoid: ['1', '0'], tanh: ['1', '−1'] }[k]; [[top, hi, r && px(k, 40), 0], [low, lo, r && px(k, -40), 1]].forEach(([l, t, h, i]) => { l.setAttribute('d', r && h !== y0 ? 'M95 ' + h + ' H865' : ''); t.textContent = r ? r[i] : ''; t.setAttribute('y', (h || 0) + 8); }); };
    const touch = () => { const h = y(z), a = Math.atan2(y(z + 0.01) - y(z - 0.01), 62 * 0.02), L = 95; put(dot, X(z), h); tan.setAttribute('d', 'M' + (X(z) - L * Math.cos(a)) + ' ' + (h - L * Math.sin(a)) + ' L' + (X(z) + L * Math.cos(a)) + ' ' + (h + L * Math.sin(a))); };
    const go = (to, ms) => { const a = z; return tween(ms, k => { z = a + (to - a) * k; touch(); }); }, say = t => { label.textContent = t ? 'slope ' + t : ''; return t ? fade(show(label), 1, 1) : null; };
    const NAMES = { sigmoid: 'sigmoid', tanh: 'tanh', relu: 'ReLU' };
    return {
      // curve | sigmoid      drawn from left to right
      async curve(k) { y = v => px(k, v); [dot, tan, label].forEach(hide); name.textContent = NAMES[k]; frame(k, VIEW[k][0]); await tween(1500, q => path(y, -6.2 + 12.4 * q)); },
      // the last curve turns into this one
      async morph(k) { const a = y; [dot, tan, label].forEach(hide); name.textContent = NAMES[k] || 'a smooth relative of ReLU'; const b = v => px(k, v); await tween(500, q => path(v => a(v) + (b(v) - a(v)) * q)); y = b; frame(k, VIEW[k][0]); if (k === 'smooth') { z = -1; touch(); show(dot); show(tan); } },
      // at | 2 | 0.105      the point goes there, and the slope is written down
      async at(to, slope) { if (!dot.op) { z = +to; touch(); show(tan); show(dot); await pop(dot, 250); } else { say(''); await go(+to, 550); } await say(slope || ''); },
      async wiggle() { say(''); for (const v of [3.8, 5.6, 4.2, 5.4]) await go(v, 480); },
      async climb() { z = 0.4; touch(); show(tan); show(dot); await say('1'); await go(4.6, 2200); },
      async slide() { say(''); await go(-3, 1100); await say('0'); },
    };
  });

  // ---- the forward pass, with ReLU after each hidden unit ----
  const WIDE = { x: [110, 370, 820], bend: 530 };
  picture('forward', (p, svg) => {
    const n = network(svg, WIDE), after = [], sums = []; T(svg, 110, 92, 'inputs', 23, C.ink, BOLD); T(svg, 820, 180, 'output', 23, C.ink, BOLD);
    const z = [2, -0.5], a = [2, 0];
    return {
      relu: () => all(n.bend.map(b => pulse(b, 450))),
      async first() { await all(n.w1.flat().map(l => l.send('', 600, n.front))); await all(n.hid.map((h, j) => pulse(h.val(num(z[j])), 350))); },
      // pass | 1      the number of this unit goes through its curve
      async pass(j) { await n.pass[j].send(num(z[j]), 450, n.front); await pulse(n.bend[j], 250); after[j] = chip(svg, 530, n.bend[j].pos.y + (+j ? 60 : -60), num(a[j]), { size: 24, fill: a[j] ? C.gold : '#cfcabd' }); if (!a[j]) n.hid[j].off(true); await pop(after[j], 300); },
      weights: () => all([...n.w2.map(l => pulse(l.chip, 400)), pulse(n.b, 400)]),
      async product(j) { const w = NET.W2[j]; await n.w2[j].send(num(w) + ' × ' + a[j] + ' = ' + num(w * a[j]), 1000, n.front); const c = chip(svg, 900, 215 + 62 * j, num(w * a[j]), { size: 20, fill: C.gold }); sums.push(c); await pop(c, 200); },
      async land() { sums.push(n.b); await all(sums.map(async c => { await fly(c, 820, 270, 350); c.remove(); })); n.out.ring.setAttribute('fill', '#ffe9a8'); await pulse(n.out.val('1.1'), 450); },
      async run() { n.bias(); [...n.hid, n.out].forEach(u => u.val('')); n.out.ring.setAttribute('fill', C.paper); after.forEach(hide); await all(n.w1.flat().map(l => l.send('', 700, n.front))); n.hid.forEach((h, j) => h.val(num(z[j]))); await all(n.pass.map(l => l.send('', 300, n.front))); after.forEach(show); await all(n.w2.map((l, j) => a[j] ? l.send('', 700, n.front) : null)); n.out.ring.setAttribute('fill', '#ffe9a8'); await pulse(n.out.val('1.1'), 450); },
    };
  });

  // ---- two layers: with nothing between them, then with a curve ----
  picture('fold', (p, svg) => {
    const g = G(svg), a = layerBar(g, 330, 270, 80, 340), b = layerBar(g, 630, 270, 80, 340), box = hide(bendBox(g, 480, 270, 1.5));
    return {
      one: () => all([fly(a, 480, 270, 800), fly(b, 480, 270, 800)]),
      async curve() { await all([fly(a, 330, 270, 600), fly(b, 630, 270, 600), fade(box, 1, 500)]); await pulse(box, 350); },
    };
  });

  // ---- what the network said, what was right, and a question at every weight ----
  picture('which', (p, svg) => {
    const n = network(svg, Object.assign({}, WIDE, { x: [100, 340, 720], bend: 490 })); n.hid[0].val('2'); n.hid[1].val('−0.5').off(true); n.out.val('1.1').ring.setAttribute('fill', '#ffe9a8');
    return {
      async right() { const g = G(svg, 880, 270); S('circle', { r: 44, fill: C.green }, g); T(g, 0, 10, '2', 30, '#fff', BOLD); T(g, 0, -62, 'right answer', 21, C.green, BOLD); await pop(g, 400); },
      ask: () => all([...n.w1.flat(), ...n.w2].map(async (l, i) => { await wait(i * 90); await l.name(num(l.w) + ' ?'); })),
    };
  });

  // ---- the network with inputs that you move yourself ----
  picture('trynet', (p, svg) => {
    const n = network(svg, WIDE), box = p.frame.appendChild(el('div', 'play', [0, 1].map(i => '<input type="range" min="-3" max="3" step="0.5" value="' + NET.x[i] + '" aria-label="' + ['first', 'second'][i] + ' input">').join('') + '<button></button>')), [a, b, sw] = box.children, note = T(svg, 480, 520, '', 23, C.ink, BOLD); let relu = true;
    box.style.cssText = 'left:0;top:0;right:0;bottom:0;width:auto;pointer-events:none;background:none;border:0;padding:0;box-shadow:none'; T(svg, 820, 180, 'output', 23, C.ink, BOLD);
    [[a, 14], [b, 80]].forEach(([e, top]) => { e.style.cssText = 'position:absolute;left:3%;width:17%;margin:0;pointer-events:auto;top:' + top + '%'; }); sw.style.cssText = 'position:absolute;right:3%;top:4%;pointer-events:auto';
    function draw() {
      const x = [+a.value, +b.value], z = NET.W1.map(r => r[0] * x[0] + r[1] * x[1]), h = z.map(v => (relu ? Math.max(0, v) : v)), y = h[0] * NET.W2[0] + h[1] * NET.W2[1] + NET.b2;
      n.in.forEach((u, i) => u.val(num(x[i]))); n.hid.forEach((u, j) => { u.val(num(z[j])); u.off(relu && z[j] <= 0); }); n.out.val(num(y)); n.bend.forEach(e => (relu ? show(e) : hide(e))); n.w2.forEach((l, j) => l.path.setAttribute('d', 'M' + (relu ? l.spot(0) : n.pass[j].spot(1)) + ' L' + l.spot(1)));
      sw.textContent = relu ? 'ReLU between the layers' : 'Nothing between the layers'; note.textContent = relu ? '' : 'One layer: 1.5 × first input + 0.1. The second input changes nothing.';
    }
    a.oninput = b.oninput = draw; sw.onclick = () => { relu = !relu; draw(); sw.blur(); }; draw();
    return { async play() { p.caption.parentNode.style.marginBottom = p.caption.style.minHeight = '0'; p.caption.innerHTML = '<p>Move the two inputs. Click the button to take the bend away.</p>'; PLAY.follow(); await wait(5000); } };
  });
  // for the scenes that run the small network again
  PLAY.film.net = { network, unit, link, bendBox, layerBar, pulse, show, num, color, NET, WIDE, BOLD };
})();
