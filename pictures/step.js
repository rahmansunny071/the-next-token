// Pictures for "What happens in one training step?". The numbers are from chapter 3, section 3, "One training step".
(function () {
  const { C, S, G, T, fly, fade, hide, pop, chip, tween, wait, picture } = PLAY.film, { el } = PLAY, { pulse, BOLD } = PLAY.film.net, { line, range } = PLAY.film.attention;
  const all = l => Promise.all(l), LEFT = Object.assign({}, BOLD, { 'text-anchor': 'start' }), RED = '#b3372a';
  const clear = async svg => { const l = [...svg.children]; l.forEach(e => fade(e, 0, 250).catch(() => {})); await wait(270); l.forEach(e => e.remove()); };
  const show = (e, ms) => fade(hide(e), 1, ms || 350), box = (par, x, y, w, h, f, at) => S('rect', Object.assign({ x, y, width: w, height: h, rx: 9, fill: f }, at), par);
  // An arrow from one point to another.
  const arrow = (par, x, y, X, Y, c, w) => { const a = Math.atan2(Y - y, X - x), L = Math.hypot(X - x, Y - y), h = Math.min(16, L / 2), q = d => (X - h * Math.cos(a + d)) + ' ' + (Y - h * Math.sin(a + d)); return line(par, 'M' + x + ' ' + y + ' L' + X + ' ' + Y + ' M' + q(0.55) + ' L' + X + ' ' + Y + ' L' + q(-0.55), c, w || 6); };

  picture('three-parts', (p, svg) => {
    const X = i => 235 + i * 110, L = range(5).map(i => { const g = G(svg, X(i), 230); box(g, -40, -95, 80, 190, C.dark); g.w = range(8).map(k => S('circle', { cx: -18 + (k % 2) * 36, cy: -66 + Math.floor(k / 2) * 44, r: 12, fill: '#6b7a99' }, g)); return g; }), name = T(svg, 480, 500, 'the batch, the model, the loss', 34, C.mute, BOLD);
    range(4).forEach(r => range(3).forEach(c => box(svg, 40 + c * 34, 135 + r * 50, 29, 38, [C.blue, C.green, C.purple][(r + c) % 3], { rx: 5 }))); const loss = chip(svg, 860, 230, 'loss', { size: 34, w: 130, fill: C.pale, ink: C.mute });
    const run = async (from, to, y, c, at) => { const d = S('circle', { cx: from, cy: y, r: 15, fill: c }, svg); let k = from < to ? 0 : 4; await tween(2600, q => { const x = from + (to - from) * q; d.setAttribute('cx', x); while (k >= 0 && k < 5 && (from < to ? x > X(k) : x < X(k))) { at(k); k += from < to ? 1 : -1; } }); d.remove(); };
    return {
      async forward() { name.textContent = 'forward'; name.setAttribute('fill', C.green); await run(150, 800, 100, C.green, k => { const a = G(svg, X(k), 365); box(a, -40, -18, 80, 36, C.gold); pop(hide(a), 300).catch(() => {}); }); loss.rect.setAttribute('fill', C.orange); loss.querySelector('text').setAttribute('fill', '#fff'); T(svg, X(2), 425, 'activations, kept for the way back', 28, '#8a6500', BOLD); await pulse(loss, 400); },
      async backward() { name.textContent = 'backward'; name.setAttribute('fill', C.orange); await run(800, 190, 100, C.orange, k => L[k].w.forEach((w, i) => { const cx = -18 + (i % 2) * 36, cy = -66 + Math.floor(i / 2) * 44; line(L[k], 'M' + cx + ' ' + (cy + 9) + ' v-18 m-6 7 l6 -7 l6 7', '#ffb088', 4); })); },
      async update() { name.textContent = 'update'; name.setAttribute('fill', C.blue); await all(L.flatMap(l => l.w.map((w, i) => { const y = +w.getAttribute('cy'), d = i % 3 ? 7 : -7; return tween(900, k => { w.setAttribute('cy', y + d * k); w.setAttribute('fill', '#7fb0f0'); }); }))); await wait(1500); line(svg, 'M860 290 V460 H100 V345 m-13 15 l13 -15 l13 15', C.blue, 6); name.textContent = 'the next batch'; },
    };
  });

  picture('step-cost', (p, svg) => {
    const g = G(svg); chip(g, 480, 75, 'one layer', { size: 34, w: 260, fill: C.dark, ink: '#fff' }); const unit = (x, y, c) => { const u = G(g, x, y); box(u, -70, -42, 140, 84, c); range(3).forEach(r => range(5).forEach(k => box(u, -56 + k * 23, -30 + r * 21, 19, 17, 'rgba(255,255,255,.35)', { rx: 3 }))); return pop(hide(u), 350); };
    return {
      async once() { T(g, 60, 192, 'forward', 34, C.green, LEFT); await unit(330, 180, C.green); T(g, 420, 191, 'one matrix product', 30, C.mute, LEFT); },
      async twice() { T(g, 60, 332, 'backward', 34, C.orange, LEFT); await unit(330, 320, C.orange); const a = T(g, 330, 395, 'its own weights', 24, C.mute, BOLD); await wait(1700); await unit(560, 320, C.orange); T(g, 560, 395, 'the layer below', 24, C.mute, BOLD); }, async three() { T(g, 60, 492, 'one step', 34, C.ink, LEFT); for (const [i, c] of [C.green, C.orange, C.orange].entries()) { box(g, 260 + i * 160, 455, 152, 56, c); await wait(300); } T(g, 830, 492, '3 passes', 32, C.ink, BOLD); },
    };
  });

  picture('before-the-loop', (p, svg) => {
    const g = G(svg), W = range(36).map(i => S('circle', { cx: 95 + (i % 6) * 40, cy: 170 + Math.floor(i / 6) * 40, r: 0, fill: [C.blue, C.green, C.purple, C.orange][(i * 7) % 5 % 4] }, g)); box(g, 60, 135, 270, 270, 'none', { stroke: C.dark, 'stroke-width': 6, rx: 18 }); T(g, 195, 455, 'the weights', 32, C.ink, BOLD);
    const P = [['forward', C.green, 660, 130], ['backward', C.orange, 810, 340], ['update', C.blue, 510, 340]]; let ch; const lit = i => ch.forEach((c, k) => c.setAttribute('opacity', k === i ? 1 : 0.35)), shift = f => W.forEach((w, i) => w.setAttribute('r', 7 + ((i * 5 + f * 3) % 7) * 1.7));
    return {
      async build() { for (const [i, w] of W.entries()) { tween(300, k => w.setAttribute('r', (7 + (i * 5) % 7 * 1.7) * k)).catch(() => {}); await wait(45); } T(g, 195, 100, 'before the loop', 30, C.mute, BOLD); }, async around() { ch = P.map(([t, c, x, y]) => chip(g, x, y, t, { size: 33, w: 210, fill: c, ink: '#fff' })); arrow(g, 720, 175, 790, 285, C.mute); arrow(g, 690, 340, 625, 340, C.mute); arrow(g, 540, 295, 610, 175, C.mute); arrow(g, 345, 200, 540, 145, C.green); lit(0); await wait(1500); T(g, 660, 78, 'the first one: no update yet', 27, C.green, BOLD); },
      async later() { for (const f of [1, 2, 3]) for (const i of [1, 2, 0]) { lit(i); if (i === 2) { shift(f); } await wait(520); } ch.forEach(c => c.setAttribute('opacity', 1)); },
    };
  });

  const OPS = [['Set the learning rate', C.purple], ['Forward pass and loss', C.green], ['Zero the gradients, backward pass', C.orange], ['Clip the gradient', RED], ['Optimiser step', C.blue]];
  picture('five-operations', (p, svg) => {
    const Y = i => 62 + i * 88, g = OPS.map(([t, c], i) => { const h = G(svg, 0, Y(i)); S('circle', { cx: 95, cy: 0, r: 30, fill: C.pale }, h).n = T(h, 95, 12, String(i + 1), 34, C.mute, BOLD); return h; }), put1 = async i => { const c = chip(g[i], 480, 0, OPS[i][0], { size: 32, w: 660, fill: OPS[i][1], ink: '#fff' }); g[i].c = c; await pop(hide(c), 350); };
    return { rate: () => put1(0), pass: () => put1(1), zero: () => put1(2), clip: () => put1(3), step: () => put1(4), async silent() { await wait(1700); await all([fly(g[3], 0, Y(4), 900, {}), fly(g[4], 0, Y(3), 900, {})]); g[3].c.rect.setAttribute('fill', C.mute); T(svg, 480, 515, 'the step has already been taken', 29, RED, BOLD); } };
  });

  picture('zero-first', (p, svg) => {
    const g = G(svg), S0 = 60, base = 420; line(g, 'M330 ' + base + ' H630', C.ink, 5); T(g, 480, 465, 'the gradient stored for one weight', 28, C.ink, BOLD); let h = 0; const add = async (n, c, t) => { const b = box(g, 390, -100, 180, n - 4, c); T(g, 390 + 90, -100, '', 1); await tween(500, k => b.setAttribute('y', -100 + (base - h - n + 100) * k)); h += n; if (t) T(g, 600, base - h + n / 2 + 9, t, 27, c, LEFT); };
    return { async adds() { T(g, 480, 515, '', 1); await add(S0, C.blue, 'the first step'); await wait(700); await add(S0, C.orange, 'the second step'); }, async forever() { for (const i of range(5)) { await add(S0 - 8, i % 2 ? C.orange : C.blue, i === 4 ? 'and on' : ''); await wait(250); } await wait(900); T(g, 170, 230, 'no error', 36, RED, BOLD); T(g, 170, 275, 'appears', 36, RED, BOLD); } };
  });

  picture('outlier', (p, svg) => {
    const O = [250, 260], way = async (seed, same, c) => { const g = G(svg), n = 8; let x = 0, y = 0; for (const i of range(n)) { const a = same ? -0.12 + (i % 3) * 0.12 : i * 2 * Math.PI / n + (i % 2) * 0.3, r = 120; arrow(g, O[0], O[1], O[0] + r * Math.cos(a), O[1] + r * Math.sin(a), c, 5); x += Math.cos(a); y += Math.sin(a); await wait(110); } return g; };
    const first = G(svg); T(first, 480, 60, 'a normal batch', 32, C.ink, BOLD); range(8).forEach(i => range(16).forEach(k => box(first, 200 + k * 35, 95 + i * 48, 31, 38, [C.blue, C.green, C.purple, C.orange][(i * 3 + (k >> 2) + i % 3) % 4], { rx: 5 }))); const page = (t) => { const h = G(svg, 0, 0); T(h, 250, 60, t, 30, C.ink, BOLD); return h; };
    return {
      async cancel() { first.remove(); page('different sequences'); await way(0, false, C.blue); await wait(900); T(svg, 700, 60, 'their sum', 30, C.ink, BOLD); await show(arrow(svg, 680, 260, 730, 245, C.green, 10)); T(svg, 480, 480, 'they partly cancel', 34, C.green, BOLD); },
      async same() { await clear(svg); page('one token, 2,000 times'); await way(0, true, C.orange); await wait(500); T(svg, 700, 60, 'their sum', 30, C.ink, BOLD); const a = G(svg); arrow(a, 0, 0, 440, 0, RED, 20); await tween(900, k => a.setAttribute('transform', 'translate(470 260) scale(' + Math.max(k, 0.02) + ')')); T(svg, 480, 480, 'nothing cancels', 34, RED, BOLD); },
      async undo() { await clear(svg); line(svg, 'M90 90 V440 H880', C.mute, 4); T(svg, 60, 270, 'loss', 28, C.mute, Object.assign({ transform: 'rotate(-90 60 270)' }, BOLD)); T(svg, 480, 490, 'steps', 28, C.mute, BOLD); const pts = range(61).map(i => [100 + i * 10, 120 + 280 * (1 - Math.exp(-i / 17))]), l = line(svg, '', C.green, 7); await tween(1000, k => l.setAttribute('d', 'M' + pts.slice(0, 1 + Math.round(60 * k)).join(' L'))); const e = pts[60]; arrow(svg, e[0], e[1], e[0] + 50, 130, RED, 10); T(svg, 830, 115, 'one step', 30, RED, BOLD); },
    };
  });

  // Two weights: the gradient as an arrow over a grid, and the same gradient under each kind of clipping.
  picture('clipping', (p, svg) => {
    const g = G(svg), row = (y, t, a, b, c) => { T(g, 60, y + 10, t, 28, c, LEFT); T(g, 520, y + 10, '(' + a + ',  ' + b + ')', 34, C.ink, BOLD); };
    const small = (x, y, dx, dy, c) => arrow(g, x, y, x + dx, y - dy, c, 9);
    row(80, 'the gradient', '30', '0.4', C.orange); return {
      async long() { const a = G(g); arrow(a, 60, 0, 900, -11, C.orange, 10); await tween(900, k => a.setAttribute('transform', 'translate(0 150) scale(' + Math.max(k, 0.02) + ' 1)')); T(g, 800, 90, 'length 30', 30, C.orange, BOLD); await wait(1700); line(g, 'M88 125 V175', C.ink, 6); T(g, 100, 200, 'the limit: 1', 26, C.ink, LEFT); },
      async norm() { row(275, 'norm clipping', '1.0', '0.013', C.green); await wait(300); small(700, 285, 180, 2.4, C.green); await wait(1700); T(g, 790, 325, 'the same direction', 25, C.green, BOLD); },
      async value() { row(410, 'value clipping', '1.0', '0.4', RED); await wait(300); small(700, 440, 180, 72, RED); await wait(1100); T(g, 790, 480, 'somewhere else', 25, RED, BOLD); },
      async recap() { await clear(svg); for (const [i, [t, c]] of [['backward pass', C.orange], ['clip', RED], ['update', C.blue]].entries()) { await pop(hide(chip(svg, 190 + i * 290, 240, t, { size: 30, w: 236, fill: c, ink: '#fff' })), 350); if (i < 2) arrow(svg, 314 + i * 290, 240, 356 + i * 290, 240, C.mute); await wait(350); } T(svg, 480, 370, 'the last moment before the weights change', 30, C.ink, BOLD); },
      async next() { await clear(svg); chip(svg, 200, 240, 'gradient', { size: 38, w: 250, fill: C.orange, ink: '#fff' }); chip(svg, 480, 240, '?', { size: 60, w: 130, fill: C.dark, ink: '#fff' }); chip(svg, 770, 240, 'new weights', { size: 38, w: 280, fill: C.blue, ink: '#fff' }); arrow(svg, 335, 240, 400, 240, C.mute); arrow(svg, 555, 240, 620, 240, C.mute); },
    };
  });

  // ---- the viewer puts the five operations in order ----
  picture('order-a-step', (p, svg) => {
    const g = G(svg), MIX = [3, 1, 4, 0, 2], bx = p.frame.appendChild(el('div', 'play', MIX.map(i => '<button>' + OPS[i][0] + '</button>').join('') + '<button>Start again</button>')), B = [...bx.querySelectorAll('button')], say = t => { p.caption.innerHTML = '<p>' + t + '</p>'; }; let done = 0, bad = -1;
    bx.style.cssText = 'left:3%;width:41%;top:7%;display:grid;gap:9px;font:17px system-ui,sans-serif'; B.forEach((b, k) => { b.style.cssText = 'font:600 17px system-ui,sans-serif;min-height:44px;width:100%'; b.onclick = () => { b.blur(); k === 5 ? start() : take(MIX[k]); }; });
    const why = i => done === 0 ? 'Not yet. The learning rate for this step is set first.' : done === 1 ? 'Not yet. The forward pass has not run, so there is no loss to go back from.' : done === 2 ? (i === 3 ? 'There is no gradient to clip. The backward pass makes it.' : 'There is no gradient to step along. The backward pass makes it.') : 'The step would use the gradient at its full length. Clipping after it does nothing.';
    const start = () => { done = 0; bad = -1; draw(); say('Press the five operations in the order of a step.'); };
    function take(i) { if (i < done) return; if (i !== done) { bad = i; draw(); say(why(i)); return; } done++; bad = -1; draw(); say(done === 5 ? 'That is one step. Training repeats it, always in this order.' : ['', 'The learning rate is set.', 'The loss is one number, and the activations are in memory.', 'Every weight has its gradient number.', 'The length is capped. Only the update is left.'][done]); }
    function draw() { g.textContent = ''; range(5).forEach(i => { const y = 62 + i * 88, f = i < done; S('circle', { cx: 470, cy: y, r: 27, fill: f ? OPS[i][1] : C.pale }, g); T(g, 470, y + 11, String(i + 1), 30, f ? '#fff' : C.mute, BOLD); box(g, 510, y - 32, 420, 64, f ? OPS[i][1] : 'none', f ? {} : { stroke: i === done ? C.ink : C.pale, 'stroke-width': 4, 'stroke-dasharray': '10 8' }); if (f) T(g, 720, y + 9, OPS[i][0], i === 2 ? 23 : 28, '#fff', BOLD); else if (i === done && bad >= 0) T(g, 720, y + 9, 'not yet', 28, RED, BOLD); }); B.forEach((b, k) => { b.style.opacity = k < 5 && MIX[k] < done ? 0.35 : 1; }); }
    start(); return { async play() { p.caption.parentNode.style.marginBottom = p.caption.style.minHeight = '0'; PLAY.follow(); await wait(4000); } };
  });
})();
