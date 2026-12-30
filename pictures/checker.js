// Pictures for "Rewards a program can check, and the group as the baseline". The group of 8 with 2 right answers and its advantages are from chapter 5, section 6.3.
(function () {
  const { C, S, G, T, put, fly, fade, pop, chip, wait, tween, picture } = PLAY.film, { LEFT, RIGHT, BOLD, RED, clear, show, box, wide, card, buttons, stay, arrow, line, range, pulse, model, reward, person, text } = PLAY.film.post;
  const GREY = '#8d97ab', TRACK = '#e9dcc0', GOLD = '#a87a16', PLUM = '#7a4fa3', PINK = '#f0c2b8', MINT = '#a9d3c3', SKY = '#dbe5f3', SAND = '#f3d9a0';
  const program = (g, x, y, w = 240, h = 170) => { const b = G(g); box(b, x, y, w, h, C.dark, { rx: 12 }); T(b, x + w / 2, y + h / 2 - 8, 'checker', 36, '#fff', BOLD); T(b, x + w / 2, y + h / 2 + 34, 'a program', 26, '#9fb4d8', BOLD); return b; };
  const mark = (g, x, y, ok) => S('path', { d: ok ? `M${x - 18} ${y} l14 17 l28 -36` : `M${x - 16} ${y - 16} l32 32 m0 -32 l-32 32`, stroke: ok ? C.green : RED, 'stroke-width': 9, fill: 'none' }, g);
  const adv = R => { const m = R.reduce((a, b) => a + b) / R.length, s = Math.sqrt(R.reduce((a, b) => a + (b - m) ** 2, 0) / R.length); return R.map(r => (r - m) / (s + 1e-6)); };
  // eight answers in a row, and their pushes from a line at Y
  const group = (g, R, y) => R.map((r, i) => { const c = chip(g, 110 + i * 106, y, r, { size: 38, w: 88, fill: r ? MINT : PINK }); return c; });
  const pushes = (g, R, Y, k) => adv(R).map((a, i) => { const x = 110 + i * 106, h = Math.abs(a) * k; if (h < 2) return box(g, x - 25, Y - 3, 50, 6, GREY); return box(g, x - 25, a > 0 ? Y - h : Y, 50, h, a > 0 ? C.green : RED, { rx: 0 }); });

  picture('ckr-program', (p, svg) => {
    let g = G(svg);
    return {
      async match() { for (const [i, [t, k]] of [['43', 'key: 43'], ['33', 'key: 43']].entries()) { const y = 100 + i * 105; show(chip(g, 200, y, t, { size: 42, w: 180, fill: '#fff' })); show(chip(g, 460, y, k, { size: 34, w: 220, fill: SKY })); await wait(300); show(mark(g, 660, y, !i)); await wait(400); } await wait(700); show(chip(g, 200, 330, 'code', { size: 42, w: 180, fill: '#fff' })); show(chip(g, 460, 330, 'its tests', { size: 34, w: 220, fill: SKY })); show(mark(g, 660, 330, true)); },
      async one() { await clear(svg); g = G(svg); show(card(g, 60, 190, ['an answer'], { size: 36, fill: '#fff' })); arrow(g, 285, 225, 340, 225, C.dark); show(program(g, 360, 140)); await wait(900); arrow(g, 615, 200, 690, 150, C.dark); pop(chip(g, 770, 140, '1', { size: 52, w: 120, fill: C.gold })); await wait(900); arrow(g, 615, 250, 690, 300, C.dark); pop(chip(g, 770, 310, '0', { size: 52, w: 120, fill: TRACK })); },
      async exact() { await clear(svg); g = G(svg); const r = reward(g, 130, 130, 200), q = program(g, 560, 145); show(r); show(q); await wait(1200); fade(r, .15, 700); await wait(1500); show(S('rect', { x: 542, y: 127, width: 276, height: 206, rx: 18, fill: 'none', stroke: RED, 'stroke-width': 8 }, g)); text(g, 680, 400, 'what is left to exploit', 34, RED); },
    };
  });

  picture('ckr-cheat', (p, svg) => {
    let g = G(svg);
    const pay = async (rows, size, look) => { show(card(g, 50, 110, rows, { size, fill: PINK, w: 400 })); await wait(300); arrow(g, 465, 200, 520, 200, C.dark); show(program(g, 535, 115, 230)); text(g, 650, 330, look, 30, C.mute); await wait(1500); arrow(g, 775, 200, 815, 200, C.dark); pop(chip(g, 870, 200, '1', { size: 48, w: 90, fill: C.gold })); };
    return {
      async list() { await pay(['41, 42, 43, 44, 45,', '46, 47, 48, 49 …'], 38, 'is 43 anywhere in it?'); },
      async format() { await clear(svg); g = G(svg); await pay(['Answer: ####', 'Reason: ####'], 38, 'is the format right?'); },
      async tests() { await clear(svg); g = G(svg); show(program(g, 620, 140)); for (const [i, t] of ['every number', 'nonsense, well formatted', 'nothing at all'].entries()) { const y = 110 + i * 110; show(card(g, 60, y - 38, [t], { size: 32, fill: PINK, w: 420 })); await wait(300); arrow(g, 490, y, 605, 190 + i * 35, C.dark, 5); await wait(500); } await wait(500); show(chip(g, 740, 380, 'must be 0', { size: 38, w: 240, fill: TRACK })); },
    };
  });

  const four = [(g, x) => model(g, x, 90, 170, C.blue, 'policy', 34), (g, x) => reward(g, x, 90, 170), (g, x) => { const h = model(g, x, 90, 170, PLUM, ''); T(h, 85, 79, 'value', 29, '#fff', BOLD); T(h, 85, 114, 'model', 29, '#fff', BOLD); return h; }, (g, x) => model(g, x, 90, 170, C.green, 'reference', 29)];
  picture('ckr-keeps', (p, svg) => {
    const g = G(svg), M = [];
    return {
      async from() { text(g, 480, 55, 'PPO', 42, C.ink); for (const i of range(4)) { M.push(four[i](g, 60 + i * 225)); show(M[i]); await wait(200); } },
      async out() { fade(M[1], .12, 500); show(program(g, 270, 300, 200, 130)); await wait(2300); fade(M[2], .12, 500); const h = G(g); range(8).forEach(i => box(h, 510 + (i % 4) * 44, 315 + Math.floor(i / 4) * 52, 36, 42, i % 4 === 1 ? C.green : '#e3a598', { rx: 5 })); T(h, 595, 455, 'a group', 30, C.mute, BOLD); show(h); },
      async stay() { pulse(M[0]); pulse(M[3]); show(chip(g, 145, 335, 'the clip', { size: 32, w: 180, fill: C.orange, ink: '#fff' })); await wait(350); show(chip(g, 820, 335, 'the penalty', { size: 32, w: 220, fill: '#cfe3d8' })); },
    };
  });

  picture('ckr-group', (p, svg) => {
    const g = G(svg), R = [1, 0, 0, 1, 0, 0, 0, 0]; let K;
    return {
      async eight() { text(g, 60, 50, 'one prompt, 8 answers', 34, C.mute, LEFT); for (const [i, r] of R.entries()) { show(chip(g, 110 + i * 106, 110, 'ABCDEFGH'[i], { size: 36, w: 88, fill: '#fff' })); await wait(130); } await wait(900); K = G(g); group(K, R, 180); show(K); },
      async mean() { show(chip(g, 480, 260, 'the average: 0.25', { size: 38, w: 400, fill: C.gold })); },
      async push() { S('path', { d: 'M50 400 H910', stroke: C.mute, 'stroke-width': 4 }, g); const h = G(g); pushes(h, R, 400, 55); show(h); T(h, 495, 372, '+1.73', 36, C.green, LEFT); T(h, 600, 480, '−0.58', 36, RED, LEFT); },
    };
  });

  picture('ckr-flat', (p, svg) => {
    let g = G(svg);
    return {
      async ask() { const h = G(g); group(h, Array(8).fill(0), 130); show(h); },
      async zero() { S('path', { d: 'M50 280 H910', stroke: C.mute, 'stroke-width': 4 }, g); const h = G(g); pushes(h, Array(8).fill(0), 280, 55); show(h); text(g, 480, 345, 'nothing is pushed', 40, C.mute); await wait(2500); const k = G(g); group(k, Array(8).fill(1), 430); show(k); },
      async edge() { await clear(svg); g = G(svg); for (const [i, [t, n, c]] of [['too hard', 0, GREY], ['at the edge', 3, C.green], ['too easy', 8, GREY]].entries()) { const y = 95 + i * 130, h = G(g); T(h, 60, y + 12, t, 36, c === GREY ? C.mute : c, LEFT); range(8).forEach(k => box(h, 330 + k * 70, y - 28, 58, 58, k < n ? C.green : '#e3a598', { rx: 6 })); show(h); await wait(350); } show(S('rect', { x: 312, y: 180, width: 590, height: 92, rx: 12, fill: 'none', stroke: C.green, 'stroke-width': 7 }, g)); },
      async recap() { await clear(svg); g = G(svg); const h = G(g); group(h, [1, 0, 0, 1, 0, 0, 0, 0], 140); show(h); await wait(300); line(g, 'M70 195 V215 H895 V195', GOLD, 6); await wait(300); show(chip(g, 480, 290, 'the baseline?', { size: 40, w: 340, fill: C.gold })); },
      async open() { await clear(svg); g = G(svg); for (const [i, t] of ['PPO', 'DPO', 'GRPO'].entries()) { show(chip(g, 190 + i * 290, 200, t, { size: 52, w: 250, fill: [C.blue, C.orange, C.green][i], ink: '#fff' })); await wait(300); } text(g, 480, 370, 'which one?', 42, C.ink); },
    };
  });

  // ---- the viewer sets the rewards of a group ----
  picture('ckr-yourself', (p, svg) => {
    const g = G(svg); let n = 2;
    buttons(p, ['One more right', 'One more wrong', 'All right', 'All wrong'], i => { n = i === 0 ? Math.min(8, n + 1) : i === 1 ? Math.max(0, n - 1) : i === 2 ? 8 : 0; paint(); });
    function paint() {
      g.replaceChildren(); const R = range(8).map(i => i < n ? 1 : 0), A = adv(R), flat = !n || n === 8; group(g, R, 65); T(g, 60, 150, 'the average: ' + (n / 8).toFixed(3).replace(/0$/, '').replace(/0$/, '0'), 34, GOLD, LEFT);
      S('path', { d: 'M50 300 H910', stroke: C.mute, 'stroke-width': 4 }, g); pushes(g, R, 300, 48); if (!flat) { T(g, 890, 150, 'right ' + '+' + A[0].toFixed(2), 34, C.green, RIGHT); T(g, 890, 200, 'wrong −' + Math.abs(A[7]).toFixed(2), 34, RED, RIGHT); }
      p.caption.innerHTML = '<p>' + (flat ? 'A flat group. Every reward equals the average, so nothing is pushed and nothing is learned.' : n === 1 ? 'A lone success is pushed very hard.' : n === 7 ? 'Now the lone mistake is pushed down very hard.' : 'The right answers go up, the wrong ones go down, and it all adds up to zero.') + '</p>';
    }
    paint(); return { play: stay(p) };
  });
})();
