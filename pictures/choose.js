// Pictures for "One step of GRPO, and choosing a method". The four answers to 17 + 26 and their numbers are from chapter 5, section 6.5.
(function () {
  const { C, S, G, T, put, fly, fade, pop, chip, wait, tween, picture } = PLAY.film, { LEFT, RIGHT, BOLD, RED, clear, show, box, wide, card, buttons, stay, arrow, line, range, pulse, model, reward, person, text } = PLAY.film.post;
  const GREY = '#8d97ab', TRACK = '#e9dcc0', GOLD = '#a87a16', PLUM = '#7a4fa3', PINK = '#f0c2b8', MINT = '#a9d3c3', SKY = '#dbe5f3', SAND = '#f3d9a0';
  const A = ['43', '33', '42', '44'], X = i => 365 + i * 165;

  picture('pick-group', (p, svg) => {
    let g = G(svg), h;
    return {
      async four() { show(chip(g, 145, 110, '17 + 26 = ?', { size: 34, w: 230, fill: SKY })); await wait(900); for (const [i, a] of A.entries()) { show(chip(g, X(i), 110, a, { size: 44, w: 130, fill: '#fff' })); await wait(450); } },
      async score() { text(g, 40, 212, 'the checker', 32, C.mute, LEFT); for (const i of range(4)) { pop(chip(g, X(i), 200, i ? 0 : 1, { size: 40, w: 90, fill: i ? TRACK : C.gold })); await wait(350); } await wait(900); show(chip(g, 610, 275, 'the average: 0.25', { size: 34, w: 360, fill: C.gold })); },
      async push() { h = G(g); S('path', { d: 'M240 410 H910', stroke: C.mute, 'stroke-width': 4 }, h); range(4).forEach(i => box(h, X(i) - 35, i ? 410 : 323, 70, i ? 29 : 87, i ? RED : C.green, { rx: 0 })); T(h, 40, 420, 'the push', 32, C.mute, LEFT); T(h, X(0) + 50, 365, '+1.73', 34, C.green, LEFT); T(h, X(1), 478, '−0.58', 34, RED, BOLD); show(h); },
      async clip() { await clear(svg); g = G(svg); text(g, 40, 55, 'the probability of each answer, after this step', 34, C.mute, LEFT); for (const [i, [t, a, b, c]] of [['43', .10, .12, C.green], ['33', .40, .32, RED]].entries()) { const y = 100 + i * 175, k = 1300; show(chip(g, 110, y + 55, t, { size: 46, w: 130, fill: '#fff' })); const r = G(g); box(r, 210, y, a * k, 45, GREY); T(r, 225 + a * k, y + 35, a.toFixed(2), 34, C.mute, LEFT); show(r); await wait(900); const q = G(g), b2 = box(q, 210, y + 62, a * k, 45, c); show(q); await wait(250); await tween(700, t => b2.setAttribute('width', (a + (b - a) * t) * k)); show(T(g, 225 + b * k, y + 97, 'about ' + b.toFixed(2), 34, c, LEFT)); await wait(2600); } },
      async rounds() { await clear(svg); g = G(svg); for (const [i, n] of [1, 2, 3, 4].entries()) { const y = 80 + i * 90, r = G(g); T(r, 60, y + 12, ['round 1', 'later', 'later still', 'in the end'][i], 34, C.mute, LEFT); range(4).forEach(k => box(r, 330 + k * 85, y - 32, 72, 64, k < n ? C.green : '#e3a598', { rx: 6 })); if (n === 4) T(r, 700, y + 12, 'flat', 38, RED, LEFT); show(r); await wait(900); } },
    };
  });

  picture('pick-time', (p, svg) => {
    const g = G(svg);
    return {
      async write() { show(chip(g, 480, 60, '64 answers × 200 tokens = 12,800', { size: 36, w: 640, fill: '#fff' })); text(g, 60, 175, 'writing: one token at a time', 34, C.blue, LEFT); const b = range(42).map(i => box(g, 60 + i * 20, 200, 14, 60, C.blue, { opacity: 0, rx: 2 })); for (const r of b) { r.setAttribute('opacity', 1); await wait(75); } },
      async train() { text(g, 60, 340, 'training: a handful of passes', 34, C.orange, LEFT); for (const i of range(4)) { show(box(g, 60 + i * 34, 365, 26, 60, C.orange, { rx: 2 })); await wait(300); } },
    };
  });

  const NAME = { PPO: C.blue, DPO: C.orange, GRPO: C.green };
  const name = (g, x, y, n, w = 190) => chip(g, x, y, n, { size: 42, w, fill: NAME[n], ink: '#fff' });
  const ask = (g, x, y, rows, w) => { const c = card(g, x, y, rows, { size: 30, fill: '#fff', w }); return c; };
  const chart = g => ({
    q1() { show(ask(g, 40, 40, ['Can a program', 'check the answer?'], 320)); },
    a1() { arrow(g, 375, 90, 655, 90, C.dark); text(g, 510, 75, 'yes', 30, C.green); show(name(g, 770, 90, 'GRPO')); },
    q2() { arrow(g, 200, 150, 200, 235, C.dark); text(g, 225, 205, 'no', 30, RED, LEFT); show(ask(g, 40, 250, ['New answers, and pay', 'to write them?'], 380)); },
    a2() { arrow(g, 435, 290, 655, 240, C.dark); text(g, 540, 240, 'yes', 30, C.green); show(name(g, 770, 230, 'PPO')); arrow(g, 435, 320, 655, 375, C.dark); text(g, 540, 385, 'no', 30, RED); show(name(g, 770, 375, 'DPO')); },
  });
  picture('pick-chart', (p, svg) => {
    let g = G(svg), c;
    return {
      async alt() { for (const [i, n] of Object.keys(NAME).entries()) { show(name(g, 190 + i * 290, 190, n, 230)); if (i) text(g, 45 + i * 290, 203, 'or', 34, C.mute); await wait(400); } },
      async q1() { await clear(svg); g = G(svg); c = chart(g); c.q1(); await wait(1900); c.a1(); },
      async q2() { c.q2(); },
      async end() { c.a2(); },
    };
  });

  picture('pick-side', (p, svg) => {
    let g = G(svg); const M = { PPO: ['policy', 'reward', 'value', 'reference'], DPO: ['policy', 'reference'], GRPO: ['policy', 'reference'] }, F = { policy: C.blue, reward: GOLD, value: PLUM, reference: C.green };
    const N = [];
    return {
      async models() { for (const [i, n] of Object.keys(M).entries()) { const y = 90 + i * 135; show(name(g, 130, y, n)); for (const [k, m] of M[n].entries()) { show(model(g, 260 + k * 112, y - 50, 100, F[m], m, m === 'reference' ? 18 : 24)); await wait(150); } await wait(600); } },
      async new() { for (const [y, t, f] of [[90, 'writes', PINK], [360, 'writes', PINK], [225, 'reads', MINT]]) { N.push(chip(g, 825, y, t + (t === 'writes' ? ' answers' : ' pairs'), { size: 30, w: 230, fill: f })); show(N.at(-1)); await wait(t === 'writes' ? 500 : 900); } },
      async worth() { await clear(svg); g = G(svg); const h = G(g); box(h, 80, 100, 340, 250, SAND, { rx: 14 }); T(h, 250, 390, 'in the dataset', 32, C.mute, BOLD); range(12).forEach(i => S('circle', { cx: 130 + (i % 4) * 78, cy: 145 + Math.floor(i / 4) * 78, r: 15, fill: C.mute }, h)); show(h); await wait(900); arrow(g, 445, 225, 640, 225, C.dark); const d = S('circle', { cx: 720, cy: 225, r: 22, fill: C.blue }, g); show(d); text(g, 720, 300, 'a new answer', 34, C.blue); text(g, 720, 390, 'PPO or GRPO', 38, C.ink); },
    };
  });

  picture('pick-out', (p, svg) => {
    let g = G(svg);
    const lines = (y, n) => range(n).map(i => box(g, 60 + (i % 16) * 53, y + Math.floor(i / 16) * 34, 45, 22, C.sky || '#5b8bd6', { opacity: 0, rx: 4 }));
    return {
      async longer() { text(g, 60, 55, 'before', 32, C.mute, LEFT); lines(75, 6).forEach(b => b.setAttribute('opacity', 1)); text(g, 60, 170, 'after', 32, C.mute, LEFT); const L = lines(190, 72); for (const b of L) { b.setAttribute('opacity', 1); await wait(45); } show(chip(g, 330, 440, 'checks itself', { size: 32, w: 250, fill: MINT })); await wait(400); show(chip(g, 640, 440, 'goes back', { size: 32, w: 220, fill: SAND })); },
      async nobody() { await clear(svg); g = G(svg); show(box(g, 60, 170, 580, 100, '#c9d8ef')); T(g, 350, 232, 'the reasoning', 38, C.mute, BOLD); show(chip(g, 750, 220, '43', { size: 48, w: 150, fill: '#fff' })); await wait(1200); arrow(g, 750, 340, 750, 270, C.green); text(g, 750, 385, 'scored', 36, C.green); text(g, 350, 345, 'not scored', 36, RED); },
      async dial() { await clear(svg); g = G(svg); for (const [i, [t, n, v]] of [['1,000 thinking tokens', 60, .6], ['10,000 thinking tokens', 75, .75]].entries()) { const y = 80 + i * 175; text(g, 60, y, t, 36, C.ink, LEFT); show(box(g, 60, y + 25, 700, 70, TRACK)); const b = box(g, 60, y + 25, 1, 70, i ? C.green : C.blue); await tween(700, k => b.setAttribute('width', 700 * v * k)); show(T(g, 785, y + 75, n + '%', 44, i ? C.green : C.blue, LEFT)); await wait(1300); } },
      async recap() { await clear(svg); g = G(svg); for (const [i, x] of [270, 690].entries()) { show(card(g, x - 150, 130, ['question ' + (i + 1), '?'], { size: 44, fill: '#fff', w: 300 })); await wait(400); } },
      async open() { await clear(svg); g = G(svg); Object.keys(NAME).forEach((n, i) => show(name(g, 150, 110 + i * 110, n))); arrow(g, 270, 220, 560, 220, C.dark); await wait(500); const t = G(g); for (const [r, f] of [[110, '#fff'], [75, PINK], [38, RED]]) S('circle', { cx: 720, cy: 220, r, fill: f, stroke: RED, 'stroke-width': 5 }, t); show(t); show(T(g, 720, 410, 'at what?', 42, C.ink, BOLD)); },
    };
  });

  // ---- the viewer chooses the method for a case ----
  // [the case, the method, why]
  const CASE = [
    [['Solve problems in maths.', 'Each one has an answer key.'], 'GRPO', 'A program can compare the answer with the key. The checker is the reward.'],
    [['Write kinder replies.', 'A set of picks exists,', 'and new answers cost too much.'], 'DPO', 'No program can check kindness, and nothing new will be written. Train on the picks directly.'],
    [['Write better summaries.', 'The policy should try new ones,', 'and there is money to write them.'], 'PPO', 'No program can check it, but the policy should explore and the cost is fine. Train a reward model, then use PPO.'],
    [['Write code.', 'Each task comes with tests.'], 'GRPO', 'The tests are the checker. No reward model is needed.'],
  ];
  picture('pick-yourself', (p, svg) => {
    const g = G(svg), names = Object.keys(NAME); let i = 0;
    const paint = picked => {
      g.replaceChildren(); const [rows, right, why] = CASE[i]; T(g, 40, 50, `case ${i + 1} of ${CASE.length}`, 30, C.mute, LEFT); card(g, 40, 75, rows, { size: 34, fill: '#fff', w: 600 });
      names.forEach((n, k) => { const c = name(g, 800, 110 + k * 105, n); if (picked && n !== right) c.setAttribute('opacity', .2); });
      if (picked) S('path', { d: `M680 ${110 + names.indexOf(right) * 105} l-14 -16 m14 16 l-14 16`, stroke: C.ink, 'stroke-width': 7, fill: 'none' }, g);
      p.caption.innerHTML = '<p>' + (picked ? (picked === right ? 'Yes, ' : 'Better: ') + right + '. ' + why : 'Which method fits? Can a program check the answer? If not, should the policy try new ones?') + '</p>';
    };
    buttons(p, [...names, 'Next case'], k => { if (k < 3) paint(names[k]); else { i = (i + 1) % CASE.length; paint(); } });
    paint(); return { play: stay(p) };
  });
})();
