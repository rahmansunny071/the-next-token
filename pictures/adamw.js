// Pictures for "What is the best rule for a step?". The numbers are from chapter 3, section 3, "The update: how the optimiser steps".
// The paths across the valley are computed: a loss that is steep across and nearly flat along, and the real rule of each optimiser.
(function () {
  const { C, S, G, T, fly, fade, hide, pop, chip, tween, wait, picture } = PLAY.film, { el } = PLAY, { pulse, BOLD } = PLAY.film.net, { line, range } = PLAY.film.attention;
  const all = l => Promise.all(l), LEFT = Object.assign({}, BOLD, { 'text-anchor': 'start' }), RED = '#b3372a';
  const clear = async svg => { const l = [...svg.children]; l.forEach(e => fade(e, 0, 250).catch(() => {})); await wait(270); l.forEach(e => e.remove()); };
  const show = (e, ms) => fade(hide(e), 1, ms || 350), box = (par, x, y, w, h, f, at) => S('rect', Object.assign({ x, y, width: w, height: h, rx: 9, fill: f }, at), par);
  const arrow = (par, x, y, X, Y, c, w) => { const a = Math.atan2(Y - y, X - x), L = Math.hypot(X - x, Y - y), h = Math.min(16, L / 2), q = d => (X - h * Math.cos(a + d)) + ' ' + (Y - h * Math.sin(a + d)); return line(par, 'M' + x + ' ' + y + ' L' + X + ' ' + Y + ' M' + q(0.55) + ' L' + X + ' ' + Y + ' L' + q(-0.55), c, w || 6); };
  const grow = (b, base, h, ms) => tween(ms || 600, k => { b.setAttribute('height', h * k); b.setAttribute('y', base - h * k); });

  const FLAT = 0.4, STEEP = 18, ZERO = [-9.4, 1.6];
  function path(o, rate, steps) {
    let w = [-8, 1.5]; const m = [0, 0], v = [0, 0], P = [w];
    for (let t = 1; t <= steps; t++) { const g = [FLAT * w[0], STEEP * w[1]], fix = o.fix && o.scale; w = w.map((x, i) => { m[i] = 0.9 * m[i] + 0.1 * g[i]; v[i] = 0.999 * v[i] + 0.001 * g[i] ** 2; let d = o.momentum ? m[i] / (fix ? 1 - 0.9 ** t : 1) : g[i]; if (o.scale) d /= Math.sqrt(v[i] / (fix ? 1 - 0.999 ** t : 1)) + 1e-8; return x - rate * d - (o.decay ? rate * 0.1 * (x - ZERO[i]) : 0); }); P.push(w); }
    return P;
  }
  const px = ([x, y]) => [800 + x * 82, 235 - y * 82];
  function valley(par) { const s = S('svg', { x: 0, y: 0, width: 960, height: 470, viewBox: '0 0 960 470' }, par); [12, 9.6, 7.3, 5.2, 3.3, 1.6].forEach((r, i) => S('ellipse', { cx: 800, cy: 235, rx: r * 82, ry: r * 82 * Math.sqrt(FLAT / STEEP), fill: ['#f3e3c0', '#ead9b4', '#dccfae', '#c3cdb0', '#a5c5b2', '#82b8a4'][i] }, s)); S('circle', { cx: 800, cy: 235, r: 9, fill: C.green }, s); return s; }
  const trace = (par, P, n, c) => { const l = line(par, 'M' + P.slice(0, n + 1).map(px).join(' L'), c, 4), d = P.slice(0, n + 1).map(q => { const [x, y] = px(q); return S('circle', { cx: x, cy: y, r: 6, fill: c }, par); }); return [l, ...d]; };

  picture('estimate', (p, svg) => {
    const g = G(svg), o = [480, 240]; S('circle', { cx: o[0], cy: o[1], r: 16, fill: C.dark }, g); T(g, 590, 290, 'the weights', 28, C.ink, BOLD);
    return {
      async down() { await show(arrow(g, 500, 232, 740, 130, C.orange, 9)); T(g, 780, 100, 'the gradient', 30, C.orange, BOLD); await wait(500); await show(arrow(g, 460, 248, 220, 350, C.green, 9)); T(g, 200, 400, 'the step', 30, C.green, BOLD); await wait(1400); T(g, 200, 440, 'as long as the learning rate says', 22, C.mute, BOLD); },
      async noise() { await clear(svg); S('circle', { cx: 480, cy: 110, r: 16, fill: C.dark }, svg); for (const [i, a] of [-0.35, 0.28, -0.1, 0.42, 0.08].entries()) { const x = 480 + 300 * Math.sin(a), y = 110 + 280 * Math.cos(a); await show(arrow(svg, 480, 130, x, y, [C.green, C.blue, C.purple, C.orange, C.mute][i], 7), 250); await wait(420); } T(svg, 480, 480, 'the steps from five different batches', 30, C.ink, BOLD); },
      async names() { await clear(svg); chip(svg, 190, 230, 'gradient', { size: 38, w: 250, fill: C.orange, ink: '#fff' }); await pop(hide(chip(svg, 480, 230, 'optimiser', { size: 38, w: 250, fill: C.dark, ink: '#fff' })), 350); arrow(svg, 320, 230, 352, 230, C.mute); arrow(svg, 608, 230, 640, 230, C.mute); chip(svg, 770, 230, 'step', { size: 38, w: 250, fill: C.green, ink: '#fff' }); await wait(2600); T(svg, 480, 380, 'two problems, two fixes', 34, C.ink, BOLD); },
    };
  });

  picture('valley', (p, svg) => {
    const s = valley(svg), P = path({}, 0.11, 34), b = S('circle', { r: 15, fill: C.orange, stroke: '#fff', 'stroke-width': 3 }, svg), at = q => { const [x, y] = px(q); b.setAttribute('cx', x); b.setAttribute('cy', y); }; at(P[0]); const note = T(svg, 480, 515, 'the loss, seen from above', 30, C.ink, BOLD);
    return {
      async walls() { arrow(s, 330, 60, 330, 150, RED, 7); T(s, 400, 85, 'steep', 30, RED, BOLD); await wait(1100); arrow(s, 420, 235, 620, 235, C.green, 7); T(s, 520, 275, 'nearly flat', 30, C.green, BOLD); },
      async bounce() { s.querySelectorAll('text,path').forEach(e => e.remove()); note.textContent = 'plain gradient descent'; for (let i = 1; i < P.length; i++) { const a = P[i - 1], c = P[i], l = line(s, '', C.orange, 4), A = px(a); await tween(i < 8 ? 330 : 170, k => { const q = [a[0] + (c[0] - a[0]) * k, a[1] + (c[1] - a[1]) * k]; at(q); l.setAttribute('d', 'M' + A + ' L' + px(q)); }); } },
      async waste() { note.textContent = 'a long way across, a short way along'; note.setAttribute('fill', RED); },
    };
  });

  picture('averaging', (p, svg) => {
    const N = 26, X = i => 300 + i * 23, g = G(svg), M = v => { let m = 0; return range(N).map(i => (m = 0.9 * m + 0.1 * v(i))); }, A = i => (i % 2 ? -10 : 10), Y = [160, 440], row = (r, t, c) => { T(g, 50, Y[r] - 25, t, 28, C.ink, LEFT); T(g, 50, Y[r] + 12, c, 25, C.mute, LEFT); line(g, 'M285 ' + Y[r] + ' H890', C.mute, 3); }; row(0, 'across', 'the valley'); row(1, 'along', 'the valley');
    return {
      async gradients() { for (const i of range(N)) { box(g, X(i) - 8, i % 2 ? 160 : 60, 16, 100, '#e9b596', { rx: 3 }); box(g, X(i) - 8, 340, 16, 100, '#a9cdbf', { rx: 3 }); if (i === 0) { T(g, 270, 80, '+10', 25, C.orange, BOLD); T(g, 270, 255, '−10', 25, C.orange, BOLD); T(g, 262, 355, '+1', 25, C.green, BOLD); } await wait(i < 6 ? 330 : 70); } },
      async average() { const a = M(A), b = M(() => 1), l = [line(g, '', C.dark, 7), line(g, '', C.dark, 7)]; await tween(2300, k => { const n = 1 + Math.round(k * (N - 1)); l[0].setAttribute('d', 'M' + a.slice(0, n).map((v, i) => X(i) + ' ' + (160 - v * 10)).join(' L')); l[1].setAttribute('d', 'M' + b.slice(0, n).map((v, i) => X(i) + ' ' + (440 - v * 100)).join(' L')); }); },
      async cancel() { await show(T(g, 480, 300, 'the average settles at about ±0.5', 28, C.dark, BOLD)); }, async stays() { await show(T(g, 590, 500, 'the average climbs to 1', 28, C.dark, BOLD)); },
      async follow() { await clear(svg); const s = valley(svg); trace(s, path({}, 0.11, 22), 22, '#e9a57e'); T(svg, 480, 515, 'with momentum', 32, C.dark, BOLD); const P = path({ momentum: true }, 0.2, 40); for (let n = 1; n <= 24; n++) { if (n > 1) s.lastChild.remove(); const h = G(s); trace(h, P, n, C.dark); await wait(75); } },
    };
  });

  picture('two-scales', (p, svg) => {
    const g = G(svg), N = 14, X = i => 330 + i * 42; T(g, 603, 80, 'batches', 28, C.mute, BOLD); T(g, 50, 185, 'a common token', 30, C.blue, LEFT); T(g, 50, 345, 'a rare token', 30, C.purple, LEFT); const cell = [175, 335].map(y => range(N).map(i => box(g, X(i) - 17, y - 32, 34, 64, C.pale, { rx: 6 })));
    const lab = () => { T(svg, 60, 150, 'gradients of 100', 32, C.blue, LEFT); T(svg, 60, 360, 'gradients of 0.01', 32, C.purple, LEFT); }; let num, bars;
    return {
      async common() { for (const i of range(N)) { if (i !== 9) cell[0][i].setAttribute('fill', C.blue); await wait(70); } }, async rare() { for (const i of range(N)) { if (i === 4 || i === 11) cell[1][i].setAttribute('fill', C.purple); await wait(70); } }, async sizes() { await clear(svg); lab(); await wait(300); },
      async moves() { T(svg, 60, 60, 'the same stride for both', 28, C.mute, LEFT); num = [T(svg, 800, 150, '0.1', 38, C.ink, BOLD), T(svg, 800, 360, '0.00001', 38, C.ink, BOLD)]; bars = [box(svg, 60, 180, 1, 50, C.blue), box(svg, 60, 390, 2, 50, C.purple)]; await tween(900, k => bars[0].setAttribute('width', 1 + 820 * k)); T(svg, 480, 505, 'one moves 10,000 times less', 30, RED, BOLD); },
      async divide() { await wait(1800); [...svg.children].filter(e => /stride|less/.test(e.textContent)).forEach(e => e.remove()); T(svg, 60, 60, 'each stride divided by the size of its gradients', 28, C.green, LEFT); num.forEach(n => { n.textContent = '0.001'; }); await tween(1000, k => { bars[0].setAttribute('width', 821 - 421 * k); bars[1].setAttribute('width', 2 + 398 * k); }); },
    };
  });

  picture('adam', (p, svg) => {
    const g = G(svg); chip(g, 480, 90, 'Adam', { size: 52, w: 280, fill: C.dark, ink: '#fff' });
    return {
      async both() { for (const [x, t, u, c] of [[260, 'momentum', 'the direction', C.blue], [700, 'RMSProp', 'a stride for each weight', C.purple]]) { arrow(g, x + (480 - x) * 0.25, 240, x + (480 - x) * 0.62, 150, C.mute); await pop(hide(chip(g, x, 285, t, { size: 38, w: 300, fill: c, ink: '#fff' })), 350); T(g, x, 365, u, 28, C.mute, BOLD); await wait(1000); } },
      async zero() { await clear(svg); for (const [x, t, c] of [[290, 'the direction', C.blue], [670, 'the size', C.purple]]) { box(svg, x - 85, 120, 170, 260, 'none', { stroke: C.ink, 'stroke-width': 5 }); T(svg, x, 430, t, 30, c, BOLD); T(svg, x, 268, '0', 80, c, BOLD); } T(svg, 480, 75, 'both averages at the start', 32, C.ink, BOLD); await wait(1500); T(svg, 480, 495, 'a placeholder, not a measurement', 30, RED, BOLD); },
      async large() { await clear(svg); line(svg, 'M200 420 H760', C.mute, 4); const a = box(svg, 270, 420, 150, 0, C.green), b = box(svg, 540, 420, 150, 0, RED); T(svg, 345, 465, 'the right step', 28, C.green, BOLD); T(svg, 615, 465, 'the first step', 28, RED, BOLD); await grow(a, 420, 100, 400); await grow(b, 420, 320, 800); T(svg, 615, 78, '3 times too large', 30, RED, BOLD); },
      async correct() { await clear(svg); line(svg, 'M140 90 V410 H880', C.mute, 4); T(svg, 510, 465, 'steps', 28, C.mute, BOLD); T(svg, 510, 60, 'how much the correction changes', 30, C.ink, BOLD); const L = [[C.blue, 12], [C.purple, 55]].map(([c, d]) => [line(svg, '', c, 7), d]); await tween(3200, k => L.forEach(([l, d]) => l.setAttribute('d', 'M' + range(1 + Math.round(70 * k)).map(i => (145 + i * 10) + ' ' + (405 - 290 * Math.exp(-i / d * 1.8))).join(' L')))); T(svg, 440, 375, 'the direction', 26, C.blue, BOLD); T(svg, 640, 290, 'the size', 26, C.purple, BOLD); },
    };
  });

  picture('decay', (p, svg) => {
    const pts = [[90, 330], [190, 250], [290, 285], [390, 170], [490, 220], [590, 120], [690, 175], [790, 90], [870, 130]], g = G(svg); pts.forEach(([x, y]) => S('circle', { cx: x, cy: y + 60, r: 13, fill: C.blue }, g)); T(g, 480, 500, 'the training examples', 30, C.blue, BOLD);
    const H = [230, 90, 160, 60, 270, 120, 200, 80, 140, 100], keep = [0, 6], X = i => 125 + i * 79; let B;
    return {
      async memorise() { let d = 'M' + pts[0][0] + ' ' + (pts[0][1] + 60); for (let i = 1; i < pts.length; i++) { const [a, b] = [pts[i - 1], pts[i]], m = (a[0] + b[0]) / 2; d += ' C' + m + ' ' + (a[1] + 60 + (i % 2 ? 130 : -130)) + ' ' + m + ' ' + (b[1] + 60 + (i % 2 ? 130 : -130)) + ' ' + b[0] + ' ' + (b[1] + 60); } const l = line(g, d, RED, 6), n = l.getTotalLength(); l.setAttribute('stroke-dasharray', n); await tween(2200, k => l.setAttribute('stroke-dashoffset', n * (1 - k))); await wait(600); [[140, 335], [440, 250], [740, 175]].forEach(([x, y]) => S('circle', { cx: x, cy: y, r: 13, fill: 'none', stroke: C.green, 'stroke-width': 6 }, g)); T(g, 700, 430, 'new text', 30, C.green, BOLD); T(g, 250, 60, 'overfitting', 36, RED, BOLD); },
      async regulariser() { const l = line(g, 'M70 370 L890 145', C.green, 7); await show(l, 700); T(g, 700, 60, 'held back', 34, C.green, BOLD); },
      async large() { await clear(svg); line(svg, 'M70 430 H900', C.mute, 4); T(svg, 480, 485, 'the weights', 30, C.ink, BOLD); T(svg, 480, 60, 'a little smaller on every step', 30, C.orange, BOLD); B = H.map((h, i) => box(svg, X(i) - 28, 430 - h, 56, h, C.blue)); await wait(300); for (const s of range(5)) { await all(B.map((b, i) => { const a = H[i] * 0.94 ** s, z = a * 0.94; return tween(330, k => { const h = a + (z - a) * k; b.setAttribute('height', h); b.setAttribute('y', 430 - h); }); })); await wait(170); } },
      async earn() { const at = H.map(h => h * 0.94 ** 5); keep.forEach(i => { B[i].setAttribute('fill', C.green); arrow(svg, X(i), 100, X(i), 78, C.green, 6); }); T(svg, 480, 525, 'green: the data keeps pushing it up', 25, C.green, BOLD); await tween(2600, k => B.forEach((b, i) => { const h = at[i] * (keep.includes(i) ? 1 + 0.15 * k : 1 - 0.85 * k); b.setAttribute('height', h); b.setAttribute('y', 430 - h); })); },
    };
  });

  picture('outside', (p, svg) => {
    const g = G(svg), W = [[300, 'large gradients', C.blue], [660, 'small gradients', C.purple]], base = 400; line(g, 'M150 ' + base + ' H810', C.mute, 4); const title = T(g, 480, 55, 'two equal weights', 32, C.ink, BOLD), B = W.map(([x, t, c]) => { T(g, x, 445, t, 28, c, BOLD); return box(g, x - 70, base - 260, 140, 260, c); }), N = W.map(([x]) => T(g, x, 125, '1.0', 34, C.ink, BOLD)), size = (i, v) => { B[i].setAttribute('height', 260 * v); B[i].setAttribute('y', base - 260 * v); N[i].setAttribute('y', base - 260 * v - 15); };
    return {
      async inside() { title.textContent = 'decay inside the gradient'; title.setAttribute('fill', RED); }, async apart() { N[0].textContent = 'loses 0.01'; N[1].textContent = 'loses 1'; await tween(1500, k => { size(0, 1 - 0.01 * k); size(1, Math.max(1 - k, 0.01)); }); T(g, 480, 505, '100 times apart', 32, RED, BOLD); },
      async after() { g.lastChild.remove(); title.textContent = 'AdamW: decay outside'; title.setAttribute('fill', C.green); size(0, 1); size(1, 1); N.forEach(n => { n.textContent = '1.0'; }); await wait(1600); await tween(2200, k => { size(0, 1 - 0.12 * k); size(1, 1 - 0.12 * k); }); N.forEach(n => { n.textContent = 'the same share'; }); },
      async recap() { await clear(svg); for (const [i, [a, b, c]] of [['zigzag', 'momentum', C.blue], ['different scales', 'a stride per weight', C.purple], ['empty start', 'bias correction', C.orange], ['rescaled decay', 'the W: decay outside', C.green]].entries()) { const y = 85 + i * 115; T(svg, 90, y + 11, a, 32, C.mute, LEFT); arrow(svg, 380, y, 450, y, C.mute); await pop(hide(chip(svg, 680, y, b, { size: 33, w: 400, fill: c, ink: '#fff' })), 300); await wait(1500); } },
      async next() { await clear(svg); for (const [i, [t, c]] of [['weight', C.dark], ['direction', C.blue], ['size', C.purple]].entries()) { await pop(hide(chip(svg, 190 + i * 290, 230, t, { size: 38, w: 240, fill: c, ink: '#fff' })), 300); await wait(250); } T(svg, 480, 370, 'kept for every weight', 34, C.ink, BOLD); },
    };
  });

  // ---- the viewer switches each idea on; the path is computed from the real rule ----
  picture('valley-yourself', (p, svg) => {
    const KEYS = [['momentum', 'Momentum'], ['scale', 'Stride per weight'], ['fix', 'Bias correction'], ['decay', 'Weight decay']], on = {}, s = valley(svg), g = G(s), note = T(svg, 40, 40, '', 25, C.ink, LEFT);
    const bx = p.frame.appendChild(el('div', 'play', KEYS.map(k => '<button>' + k[1] + '</button>').join('') + '<label>Learning rate <b></b> <input type="range" min="2" max="60" step="1"></label>')), B = [...bx.querySelectorAll('button')], I = bx.querySelector('input'), say = t => { p.caption.innerHTML = '<p>' + t + '</p>'; };
    bx.style.cssText = 'left:3%;right:3%;top:88%;font:16px system-ui,sans-serif;display:flex;gap:7px;align-items:center'; I.style.cssText = 'vertical-align:middle;width:150px;min-height:28px'; I.value = 11; I.oninput = () => draw();
    B.forEach((b, i) => { const k = KEYS[i][0]; b.style.cssText = 'font:600 16px system-ui,sans-serif;min-height:40px;padding:4px 9px'; b.onclick = () => { b.blur(); on[k] = !on[k]; if (k === 'scale') I.value = on.scale ? 30 : 11; draw(); }; });
    function draw() {
      const rate = I.value / 100, P = path(on, rate, 40), lost = P.some(q => Math.abs(q[1]) > 2.9); g.textContent = ''; bx.querySelector('b').textContent = rate.toFixed(2); B.forEach((b, i) => { const a = !!on[KEYS[i][0]]; b.setAttribute('aria-pressed', a); b.style.background = a ? C.green : ''; b.style.color = a ? '#fff' : ''; }); B[2].disabled = !on.scale; B[2].style.opacity = on.scale ? 1 : 0.4;
      if (on.decay) { const [x, y] = [30, 105]; S('circle', { cx: x, cy: y, r: 12, fill: 'none', stroke: RED, 'stroke-width': 5 }, g); T(g, x + 22, y + 9, 'zero', 25, RED, LEFT); } trace(g, P, 40, on.scale ? C.purple : on.momentum ? C.dark : C.orange);
      note.textContent = '40 steps';
      say(on.scale && !on.fix ? 'The averages start at zero, so the first steps are too large. Switch on bias correction.' : lost ? 'The learning rate is too large: the steps climb the walls.' : on.decay ? 'Weight decay pulls the weights toward zero, so they settle before the lowest loss.' : on.scale && on.momentum ? 'This is Adam: a direction with a memory, and a stride for each weight.' : on.scale ? 'Each weight has its own stride, so the step no longer points at the opposite wall.' : on.momentum ? 'The average forgets the bounces and keeps the way along the valley.' : 'Plain gradient descent bounces from wall to wall. Switch on momentum.');
    }
    draw(); return { async play() { p.caption.parentNode.style.marginBottom = p.caption.style.minHeight = '0'; PLAY.follow(); await wait(4000); } };
  });
})();
