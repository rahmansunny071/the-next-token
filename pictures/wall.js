// Pictures for "Why a score cannot be pushed back, and the way round". Mutex 0.20, lock 0.50, thread 0.30 and the random number 0.15 are from chapter 5, section 2.2.
(function () {
  const { C, S, G, T, put, fly, fade, pop, chip, wait, tween, picture } = PLAY.film, { LEFT, RIGHT, BOLD, RED, clear, show, box, wide, card, buttons, stay, arrow, line, range, pulse, model, reward, text } = PLAY.film.post;
  const GREY = '#8d97ab', PINK = '#f0c2b8', MINT = '#a9d3c3', X = v => 90 + v * 780, K = [C.green, C.blue, C.purple], N = ['mutex', 'lock', 'thread'];
  // the line from 0 to 1 with a stretch for each token; to(m) gives mutex the share m and the rest to lock and thread as 5 to 3
  const share = m => [m, (1 - m) * .625, (1 - m) * .375];
  const ruler = (par, y, m, h = 70) => { const g = G(par); const B = range(3).map(i => { const b = box(g, 0, y, 1, h, K[i], { rx: 0, stroke: '#fff', 'stroke-width': 3 }); b.t = T(g, 0, y + h / 2 + 11, N[i], 30, '#fff', BOLD); return b; }); g.set = q => { let x = 0; share(q).forEach((v, i) => { B[i].setAttribute('x', X(x)); B[i].setAttribute('width', v * 780); B[i].t.setAttribute('x', X(x + v / 2)); B[i].t.setAttribute('font-size', v < .17 ? 22 : 30); x += v; }); g.m = q; }; g.set(m); [0, 1].forEach(v => T(g, X(v), y + h + 38, v, 28, C.mute, BOLD)); return g; };
  const needle = (par, y, v, to) => { const g = G(par, X(v), 0); S('path', { d: `M0 ${y - 12} V${to}`, stroke: RED, 'stroke-width': 5 }, g); S('path', { d: `M-15 ${y - 38} H15 L0 ${y - 10} Z`, fill: RED }, g); return g; };

  picture('wall-plan', (p, svg) => {
    const g = G(svg);
    return {
      async plan() { show(model(g, 60, 130, 190, C.blue, 'policy')); arrow(g, 265, 225, 330, 225, C.dark); show(card(g, 340, 190, ['answer'], { size: 34, fill: '#fff' })); await wait(500); arrow(g, 500, 225, 560, 225, C.dark); show(reward(g, 570, 130, 190)); arrow(g, 770, 225, 820, 225, C.dark); pop(chip(g, 880, 225, '7', { size: 46, w: 90, fill: C.gold })); await wait(500); const a = line(g, 'M880 280 C880 430 155 430 155 340', C.orange, 8); show(a); S('path', { d: 'M133 350 L155 322 L177 350 Z', fill: C.orange }, g); text(g, 520, 450, 'the reward as the loss?', 38, C.orange); },
      async target() { await clear(svg); const w = ['Use', 'a', 'mutex']; w.forEach((t, i) => show(chip(svg, 240 + i * 200, 120, t, { size: 40, w: 180, fill: C.blue, ink: '#fff' }))); pop(chip(svg, 820, 120, '7', { size: 46, w: 100, fill: C.gold })); await wait(2600); for (const i of range(3)) { text(svg, 240 + i * 200, 260, '?', 70, RED); await wait(500); } text(svg, 440, 390, 'which one was wrong?', 40, C.ink); },
      async block() { await clear(svg); show(model(svg, 90, 130, 210, C.blue, 'policy')); pop(chip(svg, 820, 235, '7', { size: 50, w: 110, fill: C.gold })); const a = G(svg, 0, 0); S('path', { d: 'M745 235 H600', stroke: C.orange, 'stroke-width': 10 }, a); S('path', { d: 'M610 210 L575 235 L610 260 Z', fill: C.orange }, a); show(a); await wait(700); const w = box(svg, 520, 90, 34, 290, RED, { rx: 4 }); show(w); },
    };
  });

  picture('wall-smooth', (p, svg) => {
    const g = G(svg);
    return {
      async smooth() { const b = G(g, 480, 230); box(b, -110, -60, 220, 120, C.purple); T(b, 0, 13, 'calculation', 34, '#fff', BOLD); show(b); arrow(g, 250, 230, 355, 230, C.dark); arrow(g, 605, 230, 710, 230, C.dark); const d = G(g, 190, 230), e = G(g, 775, 230); S('circle', { r: 26, fill: C.orange }, d); S('circle', { r: 26, fill: C.orange }, e); show(d); show(e); T(g, 190, 330, 'input', 32, C.mute, BOLD); T(g, 775, 330, 'output', 32, C.mute, BOLD); for (const k of range(3)) { await fly(d, 190, 200, 350); await fly(e, 775, 170, 350); await fly(d, 190, 230, 350); await fly(e, 775, 230, 350); } },
      async yes() { await clear(svg); for (const [i, [a, b]] of [['3 × 2.00', '6.00'], ['3 × 2.01', '6.03']].entries()) { const y = 140 + i * 130; text(svg, 240, y, a, 54, C.ink); await wait(500); arrow(svg, 390, y - 18, 490, y - 18, C.dark); text(svg, 610, y, b, 54, i ? C.green : C.ink); await wait(1200); } text(svg, 480, 420, 'smooth', 50, C.green); },
      async chain() { await clear(svg); for (const [i, t] of ['weights', 'multiply', 'softmax', 'log', 'loss'].entries()) { if (i) arrow(svg, 105 + i * 185 - 107, 220, 105 + i * 185 - 82, 220, C.dark); show(chip(svg, 105 + i * 185, 220, t, { size: 30, w: 150, fill: i === 0 ? C.blue : i === 4 ? RED : C.purple, ink: '#fff' })); await wait(260); } const a = G(svg, 850, 330); S('circle', { r: 16, fill: C.orange }, a); show(a); await fly(a, 105, 330, 1600); text(svg, 480, 420, 'the gradient gets through', 38, C.orange); },
    };
  });

  picture('wall-jump', (p, svg) => {
    let g = G(svg), R, n, lab, num;
    return {
      async lay() { R = ruler(g, 170, .2, 80); show(R); num = share(.2).map((v, i) => { const t = T(g, X([.1, .45, .85][i]), 330, ['0.20', '0.50', '0.30'][i], 34, K[i], BOLD); t.setAttribute('opacity', 0); return t; }); await wait(1300); for (const t of num) { t.op = 0; fade(t, 1, 300); await wait(1000); } },
      async draw() { num.forEach(t => fade(t, 0, 200)); n = needle(g, 170, .15, 250); show(n); T(n, 0, 110, '0.15', 34, RED, BOLD); lab = T(g, 480, 420, 'pick: mutex', 50, C.green, BOLD); show(lab); },
      async shrink() { lab.textContent = 'pick: ?'; lab.setAttribute('fill', C.mute); await tween(1000, k => R.set(.2 - .04 * k)); },
      async still() { lab.textContent = 'pick: mutex'; lab.setAttribute('fill', C.green); },
      async jump() { await tween(1000, k => R.set(.16 - .04 * k)); lab.textContent = 'pick: lock'; lab.setAttribute('fill', C.blue); pulse; },
      async flat() { await clear(svg); g = G(svg); S('path', { d: 'M110 400 H870 M110 400 V80', stroke: C.ink, 'stroke-width': 5 }, g); T(g, 490, 455, 'the probability of mutex', 32, C.mute, BOLD); T(g, 95, 65, 'reward', 32, C.mute, LEFT); show(g); await wait(300); line(g, 'M130 320 H480', C.blue, 9); await wait(500); line(g, 'M480 160 H850', C.green, 9); await wait(300); line(g, 'M480 320 V160', RED, 5, { 'stroke-dasharray': '10 9' }); text(g, 300, 295, 'lock', 34, C.blue); text(g, 670, 135, 'mutex', 34, C.green); },
    };
  });

  picture('wall-round', (p, svg) => {
    const g = G(svg);
    return {
      async fixed() { const c = card(g, 220, 90, ['Use a mutex'], { size: 56, fill: '#fff', w: 500 }); show(c); await wait(1500); show(S('rect', { x: 205, y: 75, width: 530, height: c.h + 30, rx: 14, fill: 'none', stroke: C.ink, 'stroke-width': 7 }, g)); text(g, 470, 240, 'fixed', 38, C.ink); },
      async ask() { show(model(g, 120, 290, 180, C.blue, 'policy')); await wait(300); arrow(g, 320, 380, 430, 380, C.dark); text(g, 455, 395, 'how likely is this text?', 40, C.green, LEFT); },
    };
  });

  picture('wall-read', (p, svg) => {
    let g = G(svg), W; const V = [.4, .9, .2], w = ['Use', 'a', 'mutex'];
    return {
      async write() { show(card(g, 60, 60, ['What stops two threads writing at once?'], { size: 34, fill: '#dbe5f3' })); await wait(2700); for (const [i, t] of w.entries()) { show(chip(g, 150 + i * 200, 220, t, { size: 40, w: 180, fill: C.blue, ink: '#fff' })); await wait(450); } await wait(700); pop(chip(g, 780, 220, '7', { size: 46, w: 100, fill: C.gold })); },
      async again() { await clear(svg); g = G(svg); chip(g, 170, 460, 'the prompt', { size: 32, w: 230, fill: '#dbe5f3' }); W = w.map((t, i) => chip(g, 400 + i * 190, 460, t, { size: 36, w: 165, fill: C.blue, ink: '#fff' })); show(g); await wait(700); const b = G(g); box(b, 60, 330, 820, 80, C.blue, { opacity: .85 }); T(b, 470, 382, 'the policy reads it all at once', 34, '#fff', BOLD); show(b); },
      async three() { for (const [i, v] of V.entries()) { const x = 400 + i * 190; T(g, x, 60, w[i], 30, C.mute, BOLD); show(box(g, x - 55, 90, 110, 210, '#e9dcc0')); const b = box(g, x - 55, 300 - v * 210, 110, v * 210, C.green); show(b); text(g, x, v > .3 ? 325 - v * 210 + 20 : 290 - v * 210 , v.toFixed(2), 34, v > .3 ? '#fff' : C.green); await wait(1500); } },
      async open3() { for (const i of range(3)) { const a = G(g, 400 + i * 190 + 72, 300); S('path', { d: 'M0 -150 V8', stroke: C.orange, 'stroke-width': 8 }, a); S('path', { d: 'M-15 0 L0 28 L15 0 Z', fill: C.orange }, a); show(a); await wait(250); } },
      async recap() { await clear(svg); const R = ruler(svg, 170, .2, 80), n = needle(svg, 170, .15, 250); show(R); show(n); await wait(700); await tween(1300, k => R.set(.2 - .08 * k)); await wait(300); text(svg, 480, 400, 'the same, the same, and then a switch', 38, RED); },
      async open() { await clear(svg); for (const [i, v] of V.entries()) { const x = 250 + i * 230; box(svg, x - 55, 130, 110, 210, '#e9dcc0'); box(svg, x - 55, 340 - v * 210, 110, v * 210, C.green); T(svg, x, 390, w[i], 34, C.mute, BOLD); line(svg, `M${x + 85} 180 V310 M${x + 71} 198 L${x + 85} 176 L${x + 99} 198 M${x + 71} 292 L${x + 85} 314 L${x + 99} 292`, C.orange, 6); await wait(200); } },
    };
  });

  // ---- the viewer moves the probability of mutex ----
  picture('wall-yourself', (p, svg) => {
    const g = G(svg); let m = .2, v = .15, was = 'mutex', msg = 'Make mutex less likely, a little at a time, and watch the pick.';
    const pick = () => v < m ? 0 : v < m + (1 - m) * .625 ? 1 : 2;
    const B = buttons(p, ['Mutex less likely', 'Mutex more likely', 'New random number'], i => {
      const a = N[pick()]; if (i === 2) { v = Math.round((.03 + Math.random() * .94) * 100) / 100; msg = 'A new random number. Now the edges of the stretches matter in another place.'; } else { m = Math.round(Math.max(.02, Math.min(.96, m + (i ? .02 : -.02))) * 100) / 100; const b = N[pick()]; msg = a === b ? 'Nothing moved: the same pick, the same answer, the same reward.' : 'A jump: another pick, another answer, another reward.'; } paint();
    });
    function paint() { g.replaceChildren(); ruler(g, 150, m, 80); const n = needle(g, 150, v, 230); T(n, 0, 95, v.toFixed(2), 30, RED, BOLD).setAttribute('y', 100); const k = pick(); T(g, 480, 345, 'pick: ' + N[k], 54, K[k], BOLD); T(g, 480, 415, 'the probability of mutex: ' + m.toFixed(2), 32, C.mute, BOLD); p.caption.innerHTML = '<p>' + msg + '</p>'; }
    paint(); return { play: stay(p) };
  });
})();
