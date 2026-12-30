// Pictures for "DPO: winner up, loser down". The moves +2 and -1, +4 and -3, -2 and -12, and the log-probabilities -40 and -18 are from chapter 5, sections 4.2 and 4.4.
(function () {
  const { C, S, G, T, put, fly, fade, pop, chip, wait, tween, picture } = PLAY.film, { LEFT, RIGHT, BOLD, RED, clear, show, box, wide, card, buttons, stay, arrow, line, range, pulse, model, reward, person, text } = PLAY.film.post;
  const GREY = '#8d97ab', PLUM = '#7a4fa3', PINK = '#f0c2b8', MINT = '#a9d3c3', num = v => (v > 0 ? '+' : v < 0 ? '−' : '') + Math.abs(v);
  const value = (g, x, y, s) => { const h = model(g, x, y, s, PLUM, ''); T(h, s / 2, s / 2 - 6, 'value', s * .17, '#fff', BOLD); T(h, s / 2, s / 2 + s * .17, 'model', s * .17, '#fff', BOLD); return h; };
  const loss = u => Math.log(1 + Math.exp(-.1 * u));
  // two columns that move away from the reference line: winner and loser
  const pair = (g, Y, k) => { S('path', { d: `M80 ${Y} H600`, stroke: C.green, 'stroke-width': 5, 'stroke-dasharray': '16 10' }, g); T(g, 80, Y - 14, 'the reference', 28, C.green, LEFT); const B = [['winner', 380, C.green], ['loser', 530, GREY]].map(([t, x, c]) => { const b = box(g, x - 45, Y, 90, 1, c, { rx: 0 }), n = T(g, x, Y, '', 38, c === GREY ? '#5d6880' : c, BOLD), m = T(g, x, 0, t, 30, c === GREY ? '#5d6880' : c, BOLD); b.set = v => { b.v = v; b.setAttribute('y', v > 0 ? Y - v * k : Y); b.setAttribute('height', Math.max(3, Math.abs(v) * k)); n.setAttribute('y', v > 0 ? Y - v * k - 14 : Y - v * k + 40); n.textContent = num(Math.round(v)) || '0'; m.setAttribute('y', v > 0 ? Y + 36 : Y - 18); }; b.set(0); return b; }); return B; };
  const move = (B, to, ms = 900) => { const from = B.map(b => b.v); return tween(ms, q => B.forEach((b, i) => b.set(from[i] + (to[i] - from[i]) * q))); };

  picture('dpo-out', (p, svg) => {
    const g = G(svg), M = []; let W;
    return {
      async four() { const f = [x => model(g, x, 90, 165, C.blue, 'policy'), x => reward(g, x, 90, 165), x => value(g, x, 90, 165), x => model(g, x, 90, 165, C.green, 'reference', 28)]; for (const i of range(4)) { M.push(f[i](60 + i * 225)); show(M[i]); await wait(220); } W = card(g, 330, 340, ['new answers'], { size: 38, fill: '#fff' }); show(W); },
      async drop() { for (const m of [M[1], M[2], W]) { await wait(650); fade(m, .1, 500); } },
      async keep() { const c = card(g, 330, 320, ['pairs that', 'people compared'], { size: 34, fill: '#f3d9a0' }); W.remove(); show(c); await wait(500); pulse(M[0]); pulse(M[3]); },
    };
  });

  picture('dpo-gap', (p, svg) => {
    const g = G(svg); let B;
    return {
      async ask() { B = pair(g, 260, 55); show(g); await wait(200); show(model(g, 750, 60, 150, C.blue, 'policy')); show(model(g, 750, 280, 150, C.green, 'reference', 25)); },
      async moves() { await wait(500); await move([B[0], { ...B[1], v: 0, set() {} }], [2, 0]); await wait(1200); await move([B[1]], [-1]); await wait(1300); line(g, 'M610 150 H640 V315 H610', C.orange, 7); text(g, 650, 390, 'gap 3', 44, C.orange); },
      async loss() { await wait(1700); show(S('path', { d: 'M300 230 V120 M284 140 L300 114 L316 140', stroke: C.green, 'stroke-width': 9, fill: 'none' }, g)); await wait(500); show(S('path', { d: 'M455 290 V400 M439 380 L455 406 L471 380', stroke: RED, 'stroke-width': 9, fill: 'none' }, g)); },
    };
  });

  picture('dpo-first', (p, svg) => {
    let g = G(svg);
    return {
      async same() { show(model(g, 140, 100, 200, C.green, 'reference', 34)); show(model(g, 620, 100, 200, C.blue, 'policy')); await wait(300); text(g, 480, 225, '=', 90, C.ink); await wait(1800); text(g, 480, 390, 'gap 0', 50, C.orange); },
      async check() { await wait(300); show(chip(g, 480, 455, 'the first loss: 0.693', { size: 40, w: 480, fill: C.purple, ink: '#fff' })); },
      async raw() { await clear(svg); g = G(svg); for (const [i, [t, v, n, c]] of [['winner', 40, 18, C.green], ['loser', 18, 10, GREY]].entries()) { const y = 65 + i * 200; text(g, 60, y + 30, t, 38, c === GREY ? '#5d6880' : c, LEFT); g['r' + i] = [y, n, c]; const b = box(g, 230, y - 5, 1, 60, c, { rx: 0 }); await tween(500, k => b.setAttribute('width', v * 14 * k + 1)); text(g, 250 + v * 14, y + 40, '−' + v, 42, C.ink, LEFT); } },
      async short() { for (const i of [0, 1]) { const [y, n, c] = g['r' + i], h = G(g); range(n).forEach(k => box(h, 230 + k * 38, y + 72, 32, 32, c, { rx: 5, opacity: .75 })); show(h); await wait(500); } text(g, 480, 460, 'one square for each word', 32, C.mute); },
    };
  });

  picture('dpo-step', (p, svg) => {
    const g = G(svg); let W, L;
    return {
      async read() { W = card(g, 60, 90, ['winner'], { size: 36, fill: MINT, w: 200 }); L = card(g, 60, 320, ['loser'], { size: 36, fill: PINK, w: 200 }); show(W); show(L); await wait(200); show(model(g, 400, 45, 155, C.green, 'reference', 26)); arrow(g, 270, 115, 390, 110, C.dark, 5); arrow(g, 270, 335, 390, 160, C.dark, 5); await wait(1400); show(model(g, 400, 285, 155, C.blue, 'policy', 32)); arrow(g, 270, 140, 390, 330, C.dark, 5); arrow(g, 270, 360, 390, 370, C.dark, 5); await wait(400); arrow(g, 570, 125, 700, 195, C.dark, 5); arrow(g, 570, 365, 700, 270, C.dark, 5); show(chip(g, 790, 232, 'loss', { size: 42, w: 170, fill: C.purple, ink: '#fff' })); },
      async back() { await wait(300); line(g, 'M790 280 C790 400 700 410 580 400', C.orange, 10); S('path', { d: 'M592 378 L558 398 L592 420 Z', fill: C.orange }, g); await wait(1700); line(g, 'M600 60 L660 120 M660 60 L600 120', RED, 8); },
      async both() { const a = push(130, 60, 1), b = push(130, 405, -1); show(a); await wait(1500); show(b); function push(x, y, s) { const q = G(g); T(q, x + 30, s > 0 ? y + 10 : y + 45, s > 0 ? 'more likely' : 'less likely', 32, s > 0 ? C.green : RED, BOLD); return q; } },
      async wrong() { await clear(svg); const h = G(svg); show(h); for (const [i, [t, v]] of [['wrong way round', .95], ['undecided', .5], ['agrees strongly', .06]].entries()) { const y = 80 + i * 125; text(h, 60, y + 48, t, 36, C.ink, LEFT); const b = box(h, 400, y, 1, 72, [RED, C.orange, C.green][i], { rx: 0 }); await tween(450, k => b.setAttribute('width', 1 + v * 470 * k)); } text(h, 640, 470, 'how hard the pair pushes', 32, C.mute); },
    };
  });

  picture('dpo-hide', (p, svg) => {
    let g = G(svg), B, t;
    const say = (gap, l, c) => { if (t) fade(t, 0, 200); t = G(g); T(t, 780, 180, 'gap ' + gap, 46, C.orange, BOLD); T(t, 780, 270, 'loss ' + l, 46, c, BOLD); return show(t); };
    return {
      async good() { B = pair(g, 200, 20); show(g); await wait(1100); await move([B[0]], [4]); await wait(1000); await move([B[1]], [-3]); await wait(500); say(7, '0.40', C.purple); },
      async bad() { await move(B, [0, 0], 500); if (t) fade(t, 0, 200); await wait(1900); await move([B[0]], [-2]); await wait(400); await move([B[1]], [-12]); await wait(900); say(10, '0.31', C.purple); },
      async worse() { show(S('ellipse', { cx: 380, cy: 235, rx: 80, ry: 85, fill: 'none', stroke: RED, 'stroke-width': 8 }, g)); text(g, 200, 330, 'less likely', 38, RED); },
      async recap() { await clear(svg); g = G(svg); const q = pair(g, 260, 45); show(g); await wait(200); await move(q, [2, -1]); show(model(g, 690, 150, 180, C.green, 'reference', 30)); },
      async open() { await clear(svg); g = G(svg); show(card(g, 90, 160, ['the same pairs,', 'again and again'], { size: 38, fill: '#f3d9a0' })); arrow(g, 450, 215, 560, 215, C.dark); show(model(g, 590, 110, 210, C.blue, 'policy')); text(g, 480, 420, 'and nothing new?', 40, C.ink); },
    };
  });

  // ---- the viewer moves the two answers ----
  picture('dpo-yourself', (p, svg) => {
    const g = G(svg); let w = 0, l = 0;
    buttons(p, ['Winner up', 'Winner down', 'Loser up', 'Loser down', 'Start again'], i => { if (i === 4) w = l = 0; else if (i < 2) w = Math.max(-12, Math.min(12, w + (i ? -2 : 2))); else l = Math.max(-12, Math.min(12, l + (i === 3 ? -2 : 2))); paint(); });
    function paint() {
      g.replaceChildren(); const B = pair(g, 225, 13); B[0].set(w); B[1].set(l); const u = w - l, L = loss(u);
      T(g, 780, 110, 'gap ' + (num(u) || '0'), 44, C.orange, BOLD); T(g, 780, 190, 'loss ' + (u ? L.toFixed(2) : '0.693'), 44, C.purple, BOLD); box(g, 660, 215, 240, 26, '#e9dcc0'); box(g, 660, 215, Math.min(1, L / 1.6) * 240, 26, C.purple);
      T(g, 780, 330, 'how wrong the pair is', 28, C.mute, BOLD); box(g, 660, 350, 240, 26, '#e9dcc0'); box(g, 660, 350, 240 / (1 + Math.exp(.1 * u)), 26, RED);
      p.caption.innerHTML = '<p>' + (!w && !l ? 'The policy is still a copy of the reference. The loss is 0.693, whatever the lengths are.' : u > 0 && w < 0 ? 'The loss has fallen, and the winner is less likely than before. The loss sees only the gap.' : u > 0 ? 'The gap is positive. The loss falls, and the pair pushes less.' : u < 0 ? 'The gap has the wrong sign. The loss is higher than at the start, and the pair pushes harder.' : 'Both moved by the same amount. The gap is zero, so the loss has not changed.') + '</p>';
    }
    paint(); return { play: stay(p) };
  });
})();
