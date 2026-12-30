// Pictures for "One reward at the end, and a turn at the start". The row, the mask and the two turns are from chapter 5b, section 4.3.
(function () {
  const { C, S, G, T, put, fly, fade, pop, chip, wait, tween, picture } = PLAY.film, { LEFT, RIGHT, BOLD, RED, clear, show, box, wide, card, buttons, stay, arrow, line, range, pulse, model, person, text } = PLAY.film.post;
  const { TRACK, GOLD, PLUM, PINK, MINT, SKY, SAND, GREY, policy, store, tool, mark, grader, group } = PLAY.film.env;
  // One episode as a row of tokens: who wrote them, how many.
  const ROW = [['instructions', 5, GREY], ['turn 1', 3, C.blue], ['tool result', 4, MINT], ['turn 2', 3, C.blue], ['tool result', 3, MINT], ['turn 3', 3, C.blue]];
  const cells = f => { let i = 0; ROW.forEach(([t, n, c], k) => { f(30 + i * 43, n, t, c, k, i); i += n; }); };

  picture('crd-row', (p, svg) => {
    const g = G(svg);
    return {
      async row() { const L = []; cells((x, n, t, c) => L.push([x, n, t, c])); for (const [x, n, t, c] of L) { const h = G(g); range(n).forEach(j => box(h, x + j * 43, 100, 38, 60, c, { rx: 4 })); T(h, x + n * 43 / 2 - 2, 80, t, n > 3 ? 26 : n * 43 < 140 && t.length > 8 ? 22 : 26, C.ink, BOLD); show(h); await wait(600); } },
      async mask() { text(g, 30, 215, 'mask', 30, C.mute, LEFT); cells((x, n, t, c) => range(n).forEach(j => { const on = c === C.blue; show(chip(g, x + j * 43 + 19, 255, on ? '1' : '0', { size: 30, w: 38, fill: on ? SKY : TRACK, ink: on ? C.blue : '#a59c86' })); })); },
      async adv() { const a = chip(g, 480, 400, 'advantage +0.3', { size: 38, w: 330, fill: C.gold }); show(a); await wait(3000); const J = []; cells((x, n, t, c) => { if (c === C.blue) range(n).forEach(j => { const m = chip(g, 480, 400, '+0.3', { size: 16, w: 38, fill: C.gold }); J.push(fly(m, x + j * 43 + 19, 325, 1000)); }); }); await Promise.all(J); },
    };
  });

  const TURN = ['save', 'reply', 'search', 'reply', 'answer'];
  const strip = (g, y, seen = 5) => TURN.map((t, i) => { const c = chip(g, 118 + i * 181, y, t, { size: 32, w: 160, fill: i === 0 ? C.green : i === 2 ? SAND : i === 4 ? SKY : TRACK, ink: i === 0 ? '#fff' : C.ink }); if (i < seen) show(c); else c.setAttribute('opacity', 0); return c; });
  const up = (g, x, y, k = 1) => { const a = arrow(g, x, y, x, y - 60 * k, C.green, 9); return a; };

  picture('crd-save', (p, svg) => {
    let g = G(svg), s;
    return {
      async save() { text(g, 38, 50, 'conversation 1', 30, C.mute, LEFT); show(card(g, 38, 65, ['I\'m allergic to peanuts.'], { size: 32, fill: SKY })); await wait(2600); s = store(g, 620, 50, [], { w: 300, h: 130 }); show(s); await wait(300); show(s.add('peanut allergy')); arrow(g, 455, 100, 605, 100, C.green, 7); await wait(1700); text(g, 38, 175, 'reward so far: none', 30, C.orange, LEFT); },
      async later() { text(g, 38, 260, 'conversation 5', 30, C.mute, LEFT); show(card(g, 38, 275, ['Can I have the pad thai?'], { size: 32, fill: SKY })); await wait(2500); show(card(g, 440, 340, ['But you\'re allergic to peanuts.'], { size: 32, fill: MINT })); await wait(600); show(mark(g, 690, 295, true, 1.2)); },
      async all() { await clear(svg); g = G(svg); text(g, 480, 60, 'everything the policy wrote in the episode', 32, C.mute); strip(g, 230); await wait(500); const r = chip(g, 842, 390, 'high reward', { size: 32, w: 210, fill: C.gold }); show(r); await wait(900); for (const i of [4, 3, 2, 1, 0]) { up(g, 118 + i * 181, 185); await wait(300); } await wait(700); show(S('rect', { x: 28, y: 90, width: 180, height: 180, rx: 14, fill: 'none', stroke: C.green, 'stroke-width': 5 }, g)); },
      async rule() { await clear(svg); g = G(svg); text(g, 480, 45, 'attempts at the same task', 32, C.mute); for (const [i, [sv, n]] of [[1, 5], [0, 3], [1, 4], [0, 2]].entries()) { const y = 100 + i * 88, h = G(g); chip(h, 170, y, sv ? 'saved it' : 'did not', { size: 32, w: 220, fill: sv ? C.green : TRACK, ink: sv ? '#fff' : C.ink }); range(5).forEach(k => mark(h, 390 + k * 105, y, k < n, 1)); show(h); await wait(700); } },
    };
  });

  picture('crd-useless', (p, svg) => {
    let g = G(svg);
    return {
      async ask() { strip(g, 230); await wait(900); show(S('rect', { x: 390, y: 192, width: 180, height: 76, rx: 14, fill: 'none', stroke: C.orange, 'stroke-width': 6 }, g)); text(g, 480, 340, 'found nothing it needed', 32, C.orange); },
      async same() { for (const i of range(5)) up(g, 118 + i * 181, 185); show(chip(g, 842, 390, 'high reward', { size: 32, w: 210, fill: C.gold })); },
      async many() {
        await clear(svg); g = G(svg); const E = [[1, 1, 1], [1, 0, 1], [0, 1, 0], [1, 1, 1], [0, 0, 0], [0, 1, 0]];
        text(g, 150, 45, 'episode', 30, C.mute); text(g, 480, 45, 'save', 32, C.green); text(g, 780, 45, 'pointless search', 32, GOLD);
        const ar = (x, y, u) => arrow(g, x, y + (u ? 19 : -19), x, y + (u ? -19 : 19), u ? C.green : RED, 7);
        for (const [i, [a, b, ok]] of E.entries()) { const y = 85 + i * 52; show(chip(g, 150, y, ok ? 'good' : 'bad', { size: 25, w: 130, fill: ok ? MINT : PINK })); if (a) ar(480, y, ok); if (b) ar(780, y, ok); await wait(650); }
        line(g, 'M330 385 H930', C.mute, 3); await wait(900); show(T(g, 780, 430, 'cancels', 36, GOLD, BOLD)); await wait(1200); show(T(g, 480, 430, 'goes up', 36, C.green, BOLD));
      },
      async why() { await clear(svg); g = G(svg); for (const [i, t] of ['groups', 'many tasks', 'small steps'].entries()) { const x = 170 + i * 310, h = G(g); chip(h, x, 340, t, { size: 38, w: 270, fill: [SKY, SAND, MINT][i] }); if (i === 0) range(8).forEach(k => box(h, x - 98 + (k % 4) * 50, 170 + (k >> 2) * 50, 42, 42, k % 3 ? C.green : '#e3a598', { rx: 5 })); if (i === 1) range(12).forEach(k => box(h, x - 98 + (k % 4) * 50, 150 + Math.floor(k / 4) * 45, 42, 37, GOLD, { rx: 5 })); if (i === 2) S('path', { d: `M${x - 100} 270 h50 v-32 h50 v-32 h50 v-32 h50`, fill: 'none', stroke: C.green, 'stroke-width': 9 }, h); show(h); await wait(600); } },
      async recap() { await clear(svg); g = G(svg); show(chip(g, 300, 220, 'save', { size: 50, w: 230, fill: C.green, ink: '#fff' })); up(g, 480, 260, 1.4); text(g, 640, 240, '?', 90, C.orange); },
      async open() { await clear(svg); g = G(svg); range(5).forEach(k => { const h = G(g); range(24).forEach(j => box(h, 30 + j * 38, 70 + k * 72, 33, 46, (j + k) % 5 < 2 ? C.blue : MINT, { rx: 4 })); h.setAttribute('opacity', 0); setTimeout(() => fade(h, 1, 400), k * 350); }); await wait(1800); },
    };
  });

  // ---- the viewer adds up episodes ----
  // A made-up policy: it saves in half of the episodes and searches for nothing in half. Only the save helps, and chance does the rest.
  const run = n => { let s = 324; const r = () => (s = (s * 1103515245 + 12345) % 2147483648) / 2147483648, E = range(n).map(i => { const a = i ? r() < .5 : true, b = i ? r() < .5 : true; return { a, b, r: (a ? .7 : .35) + (r() - .5) * .5 }; }), m = .525, sum = k => E.filter(e => e[k]).reduce((t, e) => t + e.r - m, 0) / Math.max(1, E.filter(e => e[k]).length); return { E, a: sum('a'), b: sum('b') }; };
  picture('crd-yourself', (p, svg) => {
    const g = G(svg);
    const paint = n => {
      g.replaceChildren(); const { E, a, b } = run(n), s = n > 64 ? 11 : n > 8 ? 22 : 44, per = Math.floor(330 / (s + 4));
      T(g, 30, 45, n === 1 ? '1 episode' : n + ' episodes', 32, C.mute, LEFT); E.forEach((e, i) => box(g, 30 + (i % per) * (s + 4), 65 + Math.floor(i / per) * (s + 4), s, s, e.r > .525 ? C.green : '#e3a598', { rx: 3 }));
      T(g, 660, 45, 'average push', 32, C.mute, BOLD); box(g, 430, 215, 490, 4, C.ink); [[a, 'save', C.green, 550], [b, 'pointless search', C.gold, 795]].forEach(([v, t, c, x]) => { const h = Math.abs(v) * 480; box(g, x - 60, v > 0 ? 215 - h : 219, 120, Math.max(3, h), c); T(g, x, v < 0 ? 205 - 10 : 255, t, 28, C.ink, BOLD); T(g, x, 305, (v < 0 ? '−' : '+') + Math.abs(v).toFixed(2), 36, C.ink, BOLD); });
      p.caption.innerHTML = '<p>' + (n === 1 ? 'One episode pushes both turns by the same amount.' : n === 8 ? 'With 8 episodes, chance still decides a lot.' : 'With ' + n + ' episodes, the push on the save stays. The push on the pointless search is nearly gone.') + ' <span class="mute">The episodes are made up.</span></p>';
    };
    buttons(p, ['1 episode', '8 episodes', '64 episodes', '512 episodes'], k => paint([1, 8, 64, 512][k]));
    paint(1); return { play: stay(p) };
  });
})();
