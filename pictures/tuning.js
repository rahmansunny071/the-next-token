// Pictures for "Which settings do you tune first?". The numbers are from chapter 3, section 7, "Choosing the hyperparameters".
(function () {
  const { C, S, G, T, fade, hide, pop, chip, tween, wait, picture } = PLAY.film, { el } = PLAY, { pulse, BOLD } = PLAY.film.net, { line, range } = PLAY.film.attention;
  const LEFT = Object.assign({}, BOLD, { 'text-anchor': 'start' }), RED = '#b3372a', PALE = '#e9dcc0';
  const clear = async svg => { const l = [...svg.children]; l.forEach(e => fade(e, 0, 250).catch(() => {})); await wait(270); l.forEach(e => e.remove()); };
  const show = (e, ms) => fade(hide(e), 1, ms || 350), box = (par, x, y, w, h, f, at) => S('rect', Object.assign({ x, y, width: w, height: h, rx: 9, fill: f }, at), par), upright = (par, x, y, t) => T(par, x, y, t, 27, C.mute, Object.assign({ transform: 'rotate(-90 ' + x + ' ' + y + ')' }, BOLD));
  const draw = (l, P, ms) => tween(ms, k => l.setAttribute('d', 'M' + P.slice(0, 2 + Math.round((P.length - 2) * k)).map(q => q.map(v => v.toFixed(1))).join(' L'))), dot = async (par, x, y, c, r, ms) => { const h = G(par, x, y); S('circle', { r: r || 13, fill: c }, h); await pop(hide(h), ms || 220); return h; };
  const pill = async (par, x, y, t, c, w, s) => { const h = chip(par, x, y, t, { size: s || 30, w, fill: c, ink: '#fff' }); await pop(hide(h), 280); return h; };

  picture('two-kinds-of-number', (p, svg) => {
    const g = G(svg), m = G(g, 250, 230); range(12).forEach(i => box(m, -150 + (i % 4) * 78, -100 + Math.floor(i / 4) * 70, 66, 58, C.purple)); T(g, 250, 85, 'parameters', 32, C.purple, BOLD);
    return {
      async params() { await wait(500); for (const i of [5, 2, 8, 11, 4]) { const b = m.children[i]; b.setAttribute('fill', C.orange); await wait(230); b.setAttribute('fill', C.purple); } T(g, 250, 390, 'learned by the optimizer', 29, C.ink, BOLD); },
      async hyper() { T(g, 710, 85, 'hyperparameters', 32, C.green, BOLD); for (const [i, t] of ['learning rate', 'batch size', 'weight decay', 'depth and width'].entries()) { await pill(g, 710, 150 + i * 62, t, C.green, 300); await wait(450); } T(g, 710, 420, 'chosen by a person', 29, C.ink, BOLD); T(g, 710, 456, 'before training starts', 29, C.ink, BOLD); },
    };
  });

  picture('tuning-order', (p, svg) => {
    const g = G(svg), N = ['learning rate', 'batch size', 'weight decay', 'dropout', 'warm-up length', 'depth and width', 'shape of the schedule']; T(g, 90, 50, 'spend the budget from the top', 28, C.mute, LEFT);
    const row = async i => { const y = 75 + i * 65, b = box(g, 90, y, 1, 52, i ? i < 4 ? C.purple : C.mute : C.orange), w = 760 - i * 62; await tween(380, k => b.setAttribute('width', w * k)); T(g, 110, y + 36, i + 1 + '  ' + N[i], 28, '#fff', LEFT); };
    return { rate: () => row(0), async next3() { await row(1); await wait(1700); await row(2); await wait(400); await row(3); }, async last() { await row(4); await wait(2300); await row(5); await wait(3300); await row(6); } };
  });

  picture('range-test', (p, svg) => {
    const g = G(svg), X = k => 140 + k * 740, L = k => 175 + (k < 0.3 ? 0 : k < 0.72 ? 200 * (1 - Math.cos((k - 0.3) / 0.42 * Math.PI)) / 2 : 200 - 300 * ((k - 0.72) / 0.17) ** 2), pts = range(90).map(i => i / 100).map(k => [X(k), L(k)]); line(g, 'M130 50 V430 H900', C.mute, 4); upright(g, 88, 240, 'loss'); T(g, 510, 512, 'learning rate', 27, C.mute, BOLD);
    return {
      async raise() { const h = G(g, X(0.02), 462); line(h, 'M0 14 V-24 m-12 13 l12 -13 l12 13', C.orange, 6); T(g, 205, 505, 'tiny', 26, C.orange, BOLD); await wait(2300); await tween(3200, k => PLAY.film.put(h, X(0.02 + 0.92 * k))); },
      async curve() { const l = line(g, '', C.blue, 8); await draw(l, pts.slice(0, 31), 1300); T(g, X(0.14), 150, 'no learning', 28, C.mute, BOLD); await wait(700); await draw(l, pts.slice(0, 73), 1100); T(g, X(0.38), 330, 'falls', 28, C.green, BOLD); await wait(300); await draw(l, pts, 600); T(g, X(0.77), 100, 'too high', 28, RED, BOLD); },
      async pick() { line(g, 'M' + X(0.7) + ' ' + L(0.7) + ' V430', C.green, 4).setAttribute('stroke-dasharray', '9 8'); const h = await dot(g, X(0.7), L(0.7), C.green, 17, 300); T(g, X(0.7), 464, 'the peak rate', 28, C.green, BOLD); await pulse(h, 450); },
    };
  });

  // The nine random runs are fixed points, so that the picture is the same each time.
  const DRAWS = [[0.07, 0.62], [0.18, 0.2], [0.29, 0.86], [0.41, 0.44], [0.5, 0.1], [0.61, 0.73], [0.73, 0.33], [0.83, 0.93], [0.94, 0.52]], GRID = range(9).map(i => [1 / 6 + (i % 3) / 3, 1 / 6 + Math.floor(i / 3) / 3]);
  picture('grid-or-random', (p, svg) => {
    const field = (x, t) => { const g = G(svg, x, 100); box(g, 0, 0, 300, 300, '#fffaf0', { stroke: C.mute, 'stroke-width': 3 }); T(g, 150, -28, t, 31, C.ink, BOLD); T(g, 150, 375, 'learning rate', 25, C.mute, BOLD); upright(g, -22, 150, 'weight decay'); return g; }, a = field(130, 'grid'); let b;
    const drop = async (g, P, c) => { for (const [x, y] of P) { await dot(g, 300 * x, 300 * y, c, 12, 160); await wait(120); } }, marks = (g, X) => X.forEach(x => { S('circle', { cx: 300 * x, cy: 318, r: 7, fill: C.orange }, g); line(g, 'M' + 300 * x + ' 300 V318', C.orange, 4); });
    return { grid: () => drop(a, GRID, C.purple), async only3() { const m = G(a); marks(m, [1 / 6, 1 / 2, 5 / 6]); await show(m); T(a, 150, 415, '3 learning rates', 30, C.orange, BOLD); }, async random() { b = field(560, 'random'); show(b).catch(() => {}); await drop(b, DRAWS, C.green); const m = G(b); marks(m, DRAWS.map(d => d[0])); await show(m); T(b, 150, 415, '9 learning rates', 30, C.orange, BOLD); } };
  });

  picture('successive-halving', (p, svg) => {
    const g = G(svg), Y = i => 55 + i * 15.5, B = range(27).map(i => box(g, 130, Y(i), 1, 11, C.purple, { rx: 4 })), order = i => (i * 10) % 27, W = [40, 120, 330, 720], K = [27, 9, 3, 1], n = T(g, 70, 270, '27', 44, C.purple, BOLD); T(g, 70, 305, 'settings', 22, C.mute, BOLD); T(g, 500, 520, 'training steps', 27, C.mute, BOLD);
    const go = r => all(B.map((b, i) => order(i) < K[r] ? tween(700, k => b.setAttribute('width', (r ? W[r - 1] : 1) + (W[r] - (r ? W[r - 1] : 1)) * k)) : 0)), all = l => Promise.all(l);
    return {
      async start() { await wait(900); await go(0); }, async thirds() { for (const r of [1, 2, 3]) { B.forEach((b, i) => { if (order(i) >= K[r]) b.setAttribute('fill', '#cfc3ab'); else if (r === 3) b.setAttribute('fill', C.green); }); n.textContent = K[r]; await wait(500); await go(r); await wait(700); } },
      async cost() { await clear(svg); T(svg, 90, 120, 'successive halving', 30, C.green, LEFT); T(svg, 90, 300, 'all 27 to the end', 30, RED, LEFT); const a = box(svg, 90, 140, 1, 70, C.green), b = box(svg, 90, 320, 1, 70, RED); await tween(400, k => a.setAttribute('width', 116 * k)); await tween(1500, k => b.setAttribute('width', 780 * k)); T(svg, 480, 368, 'about 6.7 times as much', 34, '#fff', BOLD); },
      async risk() { await clear(svg); line(svg, 'M130 60 V430 H880', C.mute, 4); upright(svg, 88, 245, 'loss'); T(svg, 510, 500, 'training steps', 27, C.mute, BOLD); const f = (a, b, c) => range(50).map(i => [135 + i * 14.6, 90 + a * (1 - Math.exp(-i / b)) + c * i]); draw(line(svg, '', C.green, 7), f(230, 6, 0.4), 2600).catch(() => {}); draw(line(svg, '', C.orange, 7), f(300, 22, 0.8), 2600).catch(() => {}); await wait(1500); T(svg, 330, 170, 'behind early', 28, C.orange, LEFT); await wait(1500); T(svg, 850, 465, 'ahead late', 28, C.orange, Object.assign({}, BOLD, { 'text-anchor': 'end' })); },
    };
  });

  picture('search-that-learns', (p, svg) => {
    const g = G(svg), X = e => 150 + (e + 5) * 230, F = e => 400 - 150 * Math.exp(-((e + 3.5) ** 2) / 0.9), E = [-5, -4, -3.52, -3, -2]; line(g, 'M110 430 H880', C.mute, 4); T(g, 480, 500, 'learning rate', 27, C.mute, BOLD); T(g, 480, 50, 'runs already done', 30, C.blue, BOLD); E.forEach(e => S('circle', { cx: X(e), cy: F(e), r: 14, fill: C.blue }, g));
    return {
      async bayes() { await wait(3400); const q = async (e, t) => { const h = G(g, X(e), 120); line(h, 'M0 20 V' + (F(e) - 160) + ' m-12 -13 l12 13 l12 -13', C.orange, 6); T(h, 0, 0, t, 28, C.orange, BOLD); await show(h); await wait(1700); }; await q(-3.35, 'beside the best'); await q(-2.45, 'in the gap'); },
      async population() { await clear(svg); T(svg, 480, 50, 'a population of runs', 30, C.mute, BOLD); const H = range(8).map(i => { const h = G(svg, 95 + i * 110, 230); box(h, -42, -55, 84, 110, i < 2 ? C.green : i > 5 ? RED : C.purple); return h; }); T(svg, 150, 330, 'the best quarter', 26, C.green, BOLD); const w = T(svg, 800, 330, 'the worst quarter', 26, RED, BOLD); await wait(3500); for (const i of [0, 1]) { const c = G(svg, 95 + i * 110, 230); box(c, -42, -55, 84, 110, C.green); await PLAY.film.fly(c, 95 + (6 + i) * 110, 230, 800, 90); H[6 + i].remove(); } w.textContent = 'now copies'; w.setAttribute('fill', C.green); await wait(1100); const t = T(svg, 905, 420, 'settings changed a little', 27, C.orange, Object.assign({}, BOLD, { 'text-anchor': 'end' })); await show(t); },
    };
  });

  // Fifty scores around 0.90 with the spread of the chapter's seed luck, in a fixed shuffled order.
  const MIX = range(50).map(i => Math.abs(Math.sin(i * 12.9898 + 4) * 43758.5453) % 1), LUCK = MIX.map(m => { const u = (MIX.filter(q => q < m).length + 0.5) / 50; return 0.9 + 0.0044 * Math.log(u / (1 - u)); });
  picture('lucky-winner', (p, svg) => {
    const g = G(svg), Y = v => 250 - (v - 0.9) * 6500; line(g, 'M130 60 V430 H890', C.mute, 4); T(g, 510, 480, '50 settings', 28, C.mute, BOLD); T(g, 120, 260, '0.90', 25, C.ink, Object.assign({}, BOLD, { 'text-anchor': 'end' })); T(g, 120, Y(0.92) + 9, '0.92', 25, C.ink, Object.assign({}, BOLD, { 'text-anchor': 'end' })); const best = LUCK.indexOf(Math.max(...LUCK)), D = LUCK.map((v, i) => hide(S('circle', { cx: 150 + i * 14.8, cy: Y(v), r: 8, fill: C.purple }, g)));
    return {
      async fifty() { const l = line(g, 'M130 250 H890', C.mute, 3); l.setAttribute('stroke-dasharray', '9 8'); await wait(500); for (const d of D) { fade(d, 1, 200).catch(() => {}); await wait(48); } await wait(1500); D[best].setAttribute('fill', C.orange); D[best].setAttribute('r', 15); T(g, 150 + best * 14.8 - 26, Y(LUCK[best]) - 4, 'the luckiest', 30, C.orange, Object.assign({}, BOLD, { 'text-anchor': 'end' })); },
      async seeds() { await clear(svg); T(svg, 480, 55, 'the winner, with 5 seeds', 32, C.mute, BOLD); line(svg, 'M130 250 H830', C.mute, 3).setAttribute('stroke-dasharray', '9 8'); T(svg, 118, 259, '0.90', 25, C.ink, Object.assign({}, BOLD, { 'text-anchor': 'end' })); for (const [i, v] of [0.908, 0.894, 0.903, 0.889, 0.906].entries()) { await dot(svg, 210 + i * 120, Y(v), C.orange, 16); await wait(300); } T(svg, 480, 420, 'about 0.90 again', 36, C.ink, BOLD); },
      async sets() { await clear(svg); const S3 = [['training set', 'the optimizer sees it', C.blue], ['validation set', 'choose with it', C.green], ['test set', 'look once, at the end', C.orange]]; for (const [i, [a, b, c]] of S3.entries()) { await pill(svg, 250, 120 + i * 140, a, c, 330, 34); T(svg, 460, 131 + i * 140, b, 31, C.ink, LEFT); await wait(800); } },
    };
  });

  picture('carry-up', (p, svg) => {
    const g = G(svg), n = T(g, 480, 500, '', 38, C.ink, BOLD); T(g, 480, 55, 'GPT-2 small', 32, C.mute, BOLD);
    return {
      async small() { for (const i of range(20)) { const h = chip(g, 150 + (i % 5) * 165, 125 + Math.floor(i / 5) * 85, '3 hours', { size: 25, w: 145, fill: C.purple, ink: '#fff' }); await pop(hide(h), 120); await wait(60); } n.textContent = '60 accelerator-hours'; },
      async large() { await clear(svg); for (const [i, [s, t]] of [[40, ''], [64, ''], [96, '']].entries()) { const h = G(svg, 120 + i * 120, 330 - s / 2); box(h, -s / 2, -s / 2, s, s, C.purple); await pop(hide(h), 220); } T(svg, 240, 385, 'search here', 30, C.purple, BOLD); await wait(3000); const h = G(svg, 740, 215); box(h, -115, -115, 230, 230, C.orange); T(h, 0, 0, '140', 60, '#fff', BOLD); T(h, 0, 42, 'accelerator-days', 24, '#fff', BOLD); await pop(hide(h), 350); await wait(1800); line(svg, 'M425 250 H590 m-18 -16 l18 16 l-18 16', C.green, 8); T(svg, 505, 220, 'carry up', 28, C.green, BOLD); },
      async recap() { await clear(svg); for (const [x, P, t, c] of [[150, GRID, '3 values', C.purple], [560, DRAWS, '9 values', C.green]]) { const h = G(svg, x, 80); box(h, 0, 0, 260, 260, '#fffaf0', { stroke: C.mute, 'stroke-width': 3 }); for (const [a, b] of P) { S('circle', { cx: 260 * a, cy: 260 * b, r: 11, fill: c }, h); } T(h, 130, 310, t, 34, C.orange, BOLD); T(h, 130, 350, 'of the setting that matters', 25, C.mute, BOLD); await show(h); await wait(500); } },
      async next() { await clear(svg); T(svg, 480, 200, 'one number', 32, C.mute, BOLD); for (const i of range(16)) { const h = box(svg, 145 + i * 42, 240, 34, 50, i % 3 ? C.blue : C.purple, { rx: 5 }); show(h, 150).catch(() => {}); await wait(55); } T(svg, 480, 380, 'how many bits?', 40, C.orange, BOLD); },
    };
  });

  // ---- the viewer searches: nine runs, the learning rate matters and weight decay does not. The scores are made up. ----
  picture('search-yourself', (p, svg) => {
    const g = G(svg), bx = p.frame.appendChild(el('div', 'play', '<button>Grid search</button> <button>Random search</button> <button>Move the best rate</button>')), [b1, b2, b3] = bx.querySelectorAll('button'); bx.style.cssText = 'left:3%;right:3%;top:88%;font:18px system-ui,sans-serif;text-align:center'; [b1, b2, b3].forEach(b => { b.style.cssText = 'font:600 17px system-ui,sans-serif;min-height:42px;margin:0 6px'; });
    let kind = 0, best = 0.345, P = GRID; const score = x => 0.9 * Math.exp(-(((x - best) / 0.22) ** 2) / 2), x0 = 130, w = 700;
    const pick = k => { [b1, b2, b3].forEach(b => b.blur()); kind = k; P = k ? range(9).map(() => [0.02 + 0.96 * Math.random(), 0.06 + 0.88 * Math.random()]) : GRID; paint(); };
    b1.onclick = () => pick(0); b2.onclick = () => pick(1); b3.onclick = () => { best = 0.05 + 0.9 * Math.random(); pick(kind); };
    function paint() {
      g.textContent = ''; [b1, b2].forEach((b, i) => { b.style.background = i === kind ? C.green : ''; b.style.color = i === kind ? '#fff' : ''; b.setAttribute('aria-pressed', i === kind); }); const top = P.reduce((a, q) => score(q[0]) > score(a[0]) ? q : a), c = kind ? C.green : C.purple;
      line(g, 'M' + range(71).map(i => (x0 + i * 10) + ' ' + (170 - 130 * score(i / 70))).join(' L'), C.orange, 6); T(g, 95, 110, 'score', 25, C.mute, Object.assign({ transform: 'rotate(-90 95 110)' }, BOLD)); box(g, x0, 190, w, 190, '#fffaf0', { stroke: C.mute, 'stroke-width': 3 }); T(g, 95, 285, 'weight decay', 25, C.mute, Object.assign({ transform: 'rotate(-90 95 285)' }, BOLD)); T(g, 480, 412, 'learning rate', 25, C.mute, BOLD);
      P.forEach(q => { const x = x0 + w * q[0], on = q === top; line(g, 'M' + x + ' ' + (190 + 190 * q[1]) + ' V' + (170 - 130 * score(q[0])), on ? C.orange : '#d9ccb0', on ? 4 : 2); S('circle', { cx: x, cy: 190 + 190 * q[1], r: 11, fill: c }, g); S('circle', { cx: x, cy: 170 - 130 * score(q[0]), r: on ? 13 : 7, fill: on ? C.orange : c }, g); });
      T(g, 830, 445, 'best of 9 runs: ' + score(top[0]).toFixed(2), 28, C.orange, Object.assign({}, BOLD, { 'text-anchor': 'end' })); T(g, 130, 445, (kind ? 9 : 3) + ' learning rates tried', 28, c, LEFT);
      p.caption.innerHTML = '<p>' + (kind ? 'Random search tries 9 learning rates. One draw can be unlucky, so press it again.' : 'The grid tries only 3 learning rates, each of them three times over. Move the best rate, and see how often it falls between them.') + ' The scores are made up.</p>';
    }
    paint(); return { async play() { p.caption.parentNode.style.marginBottom = p.caption.style.minHeight = '0'; PLAY.follow(); await wait(4000); } };
  });
})();
