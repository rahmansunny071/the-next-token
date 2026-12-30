// Pictures for "What the plain loop costs, and what PPO adds". The batch of 64 answers is from chapter 5, section 2.8. The points on the hill are drawn.
(function () {
  const { C, S, G, T, put, fly, fade, pop, chip, wait, tween, picture } = PLAY.film, { LEFT, RIGHT, BOLD, RED, clear, show, box, wide, card, buttons, stay, arrow, line, range, pulse, model, reward, person, text } = PLAY.film.post;
  const GREY = '#8d97ab', PINK = '#f0c2b8', MINT = '#a9d3c3', GOLD = '#a87a16';

  picture('ppo-wrong', (p, svg) => {
    let g;
    const next = async (n, t) => { await clear(svg); g = G(svg); text(g, 60, 60, n + '. ' + t, 40, RED, LEFT); };
    return {
      async noisy() { await next(1, 'noisy'); S('circle', { cx: 480, cy: 270, r: 14, fill: C.ink }, g); for (const [i, a] of [-70, -20, 25, -120, 60, -45, 10].entries()) { const r = a * Math.PI / 180, x = 480 + 190 * Math.sin(r), y = 270 - 170 * Math.cos(r); show(line(g, `M480 270 L${x} ${y}`, i ? '#d9b8a0' : C.orange, 6)); await wait(330); } text(g, 480, 420, 'every small sample points another way', 34, C.mute); },
      async once() { await next(2, 'one batch, one update'); show(model(g, 110, 130, 180, C.blue, 'policy')); const c = card(g, 400, 160, ['64 answers'], { size: 38, fill: '#fff' }); show(c); arrow(g, 305, 200, 390, 200, C.dark); await wait(1200); const n = model(g, 690, 130, 180, '#4f86cc', 'policy'); show(n); text(g, 780, 370, 'slightly different', 32, C.mute); await wait(1200); line(g, 'M400 260 L640 150 M400 150 L640 260', RED, 8); },
      async write() { await clear(svg); g = G(svg); text(g, 60, 60, 'writing', 38, C.blue, LEFT); const w = G(g), D = []; for (const i of range(16 * 9)) D.push(box(w, 60 + (i % 16) * 53, 85 + Math.floor(i / 16) * 26, 45, 18, C.blue, { opacity: .12 })); show(w); for (const [i, d] of D.entries()) { d.setAttribute('opacity', 1); if (i % 5 === 0) await wait(60); } text(g, 60, 385, 'the update', 38, C.orange, LEFT); show(box(g, 60, 405, 45, 34, C.orange)); },
      async crude() { await next(3, 'a crude baseline'); for (const [i, [t, v]] of [['an easy prompt', 8], ['a hard prompt', 3]].entries()) { const y = 170 + i * 120; text(g, 60, y + 12, t, 36, C.ink, LEFT); show(box(g, 370, y - 32, v * 55, 60, i ? RED : C.green)); await wait(200); } line(g, 'M672 110 V350', C.mute, 6, { 'stroke-dasharray': '14 10' }); text(g, 672, 400, 'one average for both', 34, C.mute); },
      async hack() { await next(4, 'reward hacking'); show(reward(g, 80, 130, 190)); await wait(300); const c = card(g, 380, 120, ['', '', '', ''], { size: 34, fill: '#fff', w: 280 }); show(c); range(5).forEach(i => box(g, 405, 150 + i * 34, i === 4 ? 130 : 230, 12, '#cfc7b4')); arrow(g, 290, 215, 370, 215, C.dark); await wait(500); pop(chip(g, 770, 180, '9', { size: 50, w: 120, fill: C.gold })); text(g, 520, 420, 'long, and wrong', 38, RED); },
    };
  });

  picture('ppo-stages', (p, svg) => {
    const g = G(svg), Y = i => 60 + i * 135;
    const stage = async (i, a, fill, m) => { show(card(g, 60, Y(i) + 10, a, { size: 32, fill, w: 330 })); await wait(1100); arrow(g, 410, Y(i) + 50, 500, Y(i) + 50, C.dark); show(m); };
    return {
      async sft() { await stage(0, ['demonstrations'], MINT, model(g, 520, Y(0) - 8, 112, C.blue, 'policy', 26)); text(g, 660, Y(0) + 60, '1. copying', 34, C.blue, LEFT); },
      async rm() { await stage(1, ['compared pairs'], '#f3d9a0', reward(g, 520, Y(1) - 8, 112)); text(g, 660, Y(1) + 60, '2. scoring', 34, GOLD, LEFT); },
      async rl() { await stage(2, ['prompts only'], '#dbe5f3', model(g, 520, Y(2) - 8, 112, C.blue, 'policy', 26)); text(g, 660, Y(2) + 60, '3. judging', 34, C.blue, LEFT); },
      async name() { text(g, 890, 45, 'RLHF', 48, C.ink); await wait(100); },
    };
  });

  picture('ppo-climb', (p, svg) => {
    let g = G(svg), D = []; const H = x => 400 - 300 * Math.exp(-((x - 740) ** 2) / 60000);
    const hill = () => { show(S('path', { d: 'M60 ' + H(60) + range(83).map(i => ` L${70 + i * 10} ${H(70 + i * 10)}`).join(''), fill: 'none', stroke: GOLD, 'stroke-width': 6 }, g)); text(g, 740, 42, 'a high score', 32, GOLD); text(g, 480, 465, 'the attempts of the policy', 32, C.mute); };
    const round = async xs => { for (const d of D) fade(d, .2, 300); D = xs.map(x => S('circle', { cx: x, cy: H(x) - 18, r: 17, fill: C.blue }, g)); for (const d of D) { show(d); await wait(200); } };
    return {
      async tries() { hill(); await wait(500); await round([300, 380, 450, 520]); await wait(1200); D[3].setAttribute('fill', C.green); },
      async next() { await round([440, 500, 560, 620]); await wait(900); D[3].setAttribute('fill', C.green); await wait(900); await round([590, 640, 690, 730]); await wait(500); D[3].setAttribute('fill', C.green); },
      async never() { await clear(svg); g = G(svg); D = []; hill(); await wait(300); await round([80, 120, 160, 200]); await wait(700); text(g, 165, 300, 'all the same', 34, RED); },
    };
  });

  picture('ppo-adds', (p, svg) => {
    const g = G(svg), P = [['a batch buys one update', 'a ratio and a clip', C.orange], ['a crude baseline', 'a value model', C.purple], ['reward hacking', 'a reference and a KL penalty', C.green]];
    P.forEach(([a], i) => { box(g, 50, 60 + i * 135, 380, 96, PINK); T(g, 240, 118 + i * 135, a, 30, C.ink, BOLD); });
    const add = async i => { arrow(g, 440, 108 + i * 135, 495, 108 + i * 135, C.dark); const b = G(g); box(b, 505, 60 + i * 135, 420, 96, P[i][2]); T(b, 715, 119 + i * 135, P[i][1], 29, '#fff', BOLD); await show(b); };
    return { async clip() { await wait(700); await add(0); }, async value() { await add(1); }, async ref() { await add(2); } };
  });

  picture('ppo-three', (p, svg) => {
    let g = G(svg), cur;
    return {
      async current() { text(g, 770, 60, 'current', 38, C.blue); cur = model(g, 675, 90, 190, C.blue, 'policy'); show(cur); for (const c of ['#4f86cc', '#2f6cb8', C.blue]) { await wait(600); cur.querySelector('rect').setAttribute('fill', c); } },
      async old() { text(g, 460, 60, 'old', 38, C.mute); await wait(400); const b = G(g); ['0.40', '0.90', '0.20'].forEach((t, i) => chip(b, 460, 120 + i * 65, t, { size: 34, w: 150, fill: '#fff' })); show(b); await wait(900); text(g, 460, 330, 'stored numbers', 30, C.mute); },
      async refer() { text(g, 150, 60, 'reference', 38, C.green); show(model(g, 55, 90, 190, C.green, 'policy')); await wait(2600); text(g, 150, 330, 'frozen', 30, C.mute); },
      async limits() { await wait(900); show(S('path', { d: 'M460 360 V385 H770 V360', stroke: C.orange, 'stroke-width': 6, fill: 'none' }, g)); text(g, 615, 425, 'the clip: one iteration', 30, C.orange); await wait(2700); show(S('path', { d: 'M150 360 V440 H880 V360', stroke: C.green, 'stroke-width': 6, fill: 'none' }, g)); text(g, 480, 482, 'the KL penalty: the whole run', 30, C.green); },
      async recap() { await clear(svg); g = G(svg); line(g, 'M80 260 H900', C.mute, 5); for (const [i, [x, t, c]] of [[120, 'reference', C.green], [600, 'old', GREY], [820, 'current', C.blue]].entries()) { const b = G(g); S('circle', { cx: x, cy: 260, r: 24, fill: c }, b); T(b, x, 200, t, 36, c, BOLD); show(b); await wait(300); } text(g, 480, 400, 'which are frozen?', 40, C.ink); },
      async open() { await clear(svg); g = G(svg); show(card(g, 70, 170, ['answers from', 'the old policy'], { size: 36, fill: '#fff' })); await wait(300); arrow(g, 390, 220, 560, 220, C.orange); show(model(g, 600, 115, 210, C.blue, 'current', 36)); text(g, 475, 190, '?', 60, RED); },
    };
  });

  // ---- the viewer matches each addition to its problem ----
  picture('ppo-yourself', (p, svg) => {
    const g = G(svg), Q = ['A batch buys one update.', 'An easy prompt and a hard prompt get the same baseline.', 'The policy learns the mistakes of the reward model.'], A = ['The ratio and the clip', 'The value model', 'The KL penalty'], F = [C.orange, C.purple, C.green]; let done = [], order = [1, 2, 0], k = 0, msg = 'Which addition answers this problem?';
    buttons(p, [...A, 'Start again'], i => { if (i === 3) { order = order.map(v => (v + 1) % 3); done = []; k = 0; msg = 'Which addition answers this problem?'; } else if (k > 2) msg = 'All three are matched. Press Start again for another order.'; else if (i === order[k]) { done.push(i); k++; msg = k > 2 ? 'All three are matched. That is PPO: the plain loop with these three additions.' : 'Yes. And this one?'; } else msg = 'No. ' + ['The ratio and the clip make it safe to use a batch again.', 'The value model predicts the usual reward for each prompt.', 'The KL penalty charges for moving away from the reference.'][i]; paint(); });
    function paint() { g.replaceChildren(); order.forEach((q, i) => { if (i > k) return; const y = 40 + i * 125; card(g, 50, y, [Q[q]], { size: 28, fill: i < done.length ? '#fff' : PINK, w: 860 }); if (i < done.length) { box(g, 90, y + 58, 400, 46, F[q]); T(g, 290, y + 90, A[q], 28, '#fff', BOLD); } }); p.caption.innerHTML = '<p>' + msg + '</p>'; }
    paint(); return { play: stay(p) };
  });
})();
