// Pictures for "Four bits, in practice". The two scales, the groups, the steps and what they buy are from chapter 7, section 7.
(function () {
  const { C, S, G, T, put, fly, fade, hide, pop, chip, wait, tween, picture } = PLAY.film, { LEFT, RIGHT, BOLD, RED, clear, show, box, wide, card, buttons, stay, arrow, line, range, pulse } = PLAY.film.post;
  const { TRACK, PINK, MINT, SKY, SAND, GREY, PLUM, cap, kv, row, pile, climb, block, person } = PLAY.film.run;

  const W = range(26).map(i => (Math.sin(i * 12.9) * 43758.5 % 1) * .1).concat([.92, 1, -.96]), at = v => 480 + v * 420;
  const dots = (g, y) => W.map((v, i) => S('circle', { cx: at(v), cy: y - (i % 5) * 17, r: 9, fill: Math.abs(v) > .5 ? RED : C.blue }, g));
  const marks = (g, y, m, c) => { const h = G(g); line(h, `M${at(-m)} ${y} H${at(m)}`, c, 5); range(15).forEach(i => line(h, `M${at((i - 7) / 7 * m)} ${y - 15} V${y + 15}`, c, m > .5 ? 6 : 3)); return h; };
  picture('qp-tails', (p, svg) => {
    const g = G(svg); let a, D;
    return {
      async most() { line(g, 'M50 190 H910', C.mute, 3); D = dots(g, 170); show(g); cap(g, 480, 60, 'most', C.blue, 40); await wait(2300); cap(g, 880, 110, 'a few', RED, 36); },
      async cover() { cap(g, 480, 250, '15 levels', C.mute, 30); a = marks(g, 300, 1, C.orange); show(a); await wait(3700); cap(g, 480, 370, 'all of these become 0', C.orange, 36); D.forEach((d, i) => i < 26 && tween(700, k => d.setAttribute('cx', at(W[i] * (1 - k)))).catch(() => {})); },
      async clip() { D.forEach((d, i) => d.setAttribute('cx', at(W[i]))); show(marks(g, 440, .1, C.green)); cap(g, 545, 452, 'keeps these', C.green, 34, LEFT); await wait(2300); D.slice(26).forEach(d => tween(800, k => d.setAttribute('cx', +d.getAttribute('cx') + (at(.1 * (+d.getAttribute('cx') > 480 ? 1 : -1)) - +d.getAttribute('cx')) * k)).catch(() => {})); },
      async choose() { cap(g, 480, 508, 'cover the few, or keep the many', C.ink, 36); },
    };
  });
  picture('qp-group', (p, svg) => {
    let g = G(svg); const cell = (i, c) => box(g, 50 + (i % 32) * 27, 120, 22, 80, c, { rx: 3 });
    return {
      async cut() { cap(g, 50, 80, 'one row of weights', C.mute, 34, LEFT); range(32).forEach(i => cell(i, SKY)); await wait(1500); range(4).forEach(k => { show(box(g, 46 + k * 216, 112, 208, 96, 'none', { stroke: C.green, 'stroke-width': 5 })); }); cap(g, 480, 260, 'groups', C.green, 36); await wait(1200); range(4).forEach(k => show(chip(g, 150 + k * 216, 330, 'scale', { size: 30, fill: C.green, ink: '#fff' }))); },
      async near() { cell(12, RED); await wait(400); range(8).forEach(i => i !== 4 && cell(8 + i, PINK)); await wait(900); cap(g, 480, 430, 'only its neighbours', RED, 40); },
      async extra() { await clear(svg); g = G(svg); show(block(g, 60, 160, 640, 120, 'the weight: 4 bits', C.blue, 44)); await wait(700); show(box(g, 712, 160, 80, 120, C.green)); cap(g, 812, 235, '+ 0.5', C.green, 44, LEFT); await wait(1600); cap(g, 480, 390, 'about 4.5 bits', C.ink, 54); },
    };
  });
  picture('qp-steps', (p, svg) => {
    let g = G(svg), q; const say = async (n, t) => { if (g.lab) g.lab.remove(); g.lab = G(g); T(g.lab, 470, 130, n, 44, C.green, LEFT); t.forEach((l, i) => T(g.lab, 470, 200 + i * 52, l, 36, C.ink, LEFT)); show(g.lab); };
    const base = () => { q = pile(g, 60, 50, 340, 420, 12, C.dark); };
    return {
      async measure() { base(); await say('measure', ['on the tasks', 'that matter']); },
      async calib() { await say('calibration data', ['a few hundred', 'real inputs']); for (const i of range(5)) { const c = card(g, 480 + i * 80, 340, ['. . .'], { size: 24 }); show(c); await wait(150); } g.cards = 5; },
      async layer() { [...g.children].filter(e => e !== q && e !== g.lab).forEach(e => e.remove()); say('one layer at a time', ['choose the scales,', 'and round']); for (const r of q.rows) { r.setAttribute('fill', C.gold); await wait(260); r.setAttribute('fill', C.green); } },
      async fix() { await say('GPTQ', ['rounds one, and', 'adjusts the rest']); await wait(3700); const h = G(g); T(h, 470, 370, 'AWQ', 44, C.orange, LEFT); T(h, 470, 440, 'protects those that', 36, C.ink, LEFT); T(h, 470, 488, 'matter most', 36, C.ink, LEFT); show(h); g.awq = h; },
      async leave() { g.awq.remove(); q.rows[0].setAttribute('fill', C.dark); q.rows[11].setAttribute('fill', C.dark); await say('8 or 16 bits', ['the embedding table,', 'the final layer,', 'the norms']); },
      async again() { await say('measure again', ['and compare']); },
    };
  });
  picture('qp-uneven', (p, svg) => {
    const g = G(svg), L = [['average', .97, C.green], ['arithmetic', .55, RED], ['code', .62, RED], ['structured output', .58, RED]];
    const bar = async i => { const [t, v, c] = L[i], y = 50 + i * 110; cap(g, 380, y + 52, t, C.ink, 36, RIGHT); show(box(g, 400, y, 500, 76, TRACK)); await wide(box(g, 400, y, 1, 76, c), 500 * v, 700); };
    return {
      where: () => bar(0),
      async hurt() { for (const i of [1, 2, 3]) { await bar(i); } },
      async task() { cap(g, 480, 510, 'more bits for the worst layers', C.green, 38); },
    };
  });
  picture('qp-buys', (p, svg) => {
    let g = G(svg); const two = async (y, t, a, b, A, B) => { cap(g, 60, y, t, C.mute, 32, LEFT); show(box(g, 60, y + 18, 760, 62, C.dark)); T(g, 80, y + 62, A, 34, '#fff', LEFT); await wait(700); await wide(box(g, 60, y + 88, 1, 62, C.green), 760 * b / a, 700); cap(g, 75 + 760 * b / a, y + 132, B, C.green, 38, LEFT); };
    return {
      read: () => two(55, 'Qwen3-4B, bytes for one token', 8, 2.3, '8.0 GB', '2.3 GB'),
      time: () => two(275, 'time for one token', 2.7, .8, '2.7 ms', 'about 0.8 ms'),
      async spare() { await clear(svg); g = G(svg); show(chip(g, 190, 160, 'whole number', { size: 36, fill: SAND })); cap(g, 390, 175, '×', C.ink, 54); show(chip(g, 520, 160, 'scale', { size: 36, fill: C.green, ink: '#fff' })); arrow(g, 610, 160, 680, 160, C.dark); show(chip(g, 795, 160, 'weight', { size: 36, fill: SKY })); await wait(2400); cap(g, 480, 340, 'arithmetic to spare', C.orange, 48); },
      async cache() { await clear(svg); g = G(svg); cap(g, 60, 80, '16 bits', C.mute, 36, LEFT); range(6).forEach(i => show(kv(g, 60 + i * 138, 105, 124))); await wait(1500); cap(g, 60, 310, '8 bits', C.green, 36, LEFT); for (const i of range(12)) { show(kv(g, 60 + i * 69, 335, 60)); await wait(80); } },
      async recap() { await clear(svg); g = G(svg); line(g, 'M50 230 H910', C.mute, 3); dots(g, 210); show(g); cap(g, 480, 320, '15 levels, or 255?', C.ink, 48); },
      async open() { await clear(svg); g = G(svg); for (const [i, t] of ['a', 'the', 'Paris', 'and'].entries()) { show(chip(g, 160 + i * 210, 200, t, { size: 48, w: 180, fill: SKY })); await wait(300); } cap(g, 480, 390, 'which one?', C.orange, 56); },
    };
  });

  // ---- the viewer chooses the range ----
  picture('qp-yourself', (p, svg) => {
    const g = G(svg), M = [.1, .25, .5, 1]; let m = 3, b = 4;
    const paint = () => {
      g.replaceChildren(); const n = b === 4 ? 7 : 127, s = M[m] / n, q = v => Math.max(-n, Math.min(n, Math.round(v / s))) * s, small = W.slice(0, 26), lost = small.filter(v => !q(v)).length, cut = W.slice(26).filter(v => Math.abs(v) > M[m]).length;
      T(g, 40, 50, b + ' bits, range up to ' + M[m], 36, C.ink, LEFT); T(g, 100, 100, 'the weights', 28, C.mute, LEFT); line(g, 'M50 185 H910', C.mute, 3); dots(g, 165); T(g, 40, 245, 'after rounding', 28, C.mute, LEFT); line(g, 'M50 340 H910', C.mute, 3); const c = {}; W.forEach((v, i) => { const k = q(v).toFixed(4); c[k] = (c[k] || 0) + 1; S('circle', { cx: at(q(v)), cy: 330 - Math.min(9, c[k]) * 9, r: 9, fill: Math.abs(v) > .5 ? RED : C.blue }, g); });
      T(g, 40, 410, 'ordinary weights that became 0: ' + lost + ' of 26', 34, lost > 8 ? RED : C.green, LEFT); T(g, 40, 460, 'far ones cut down: ' + cut + ' of 3', 34, cut ? RED : C.green, LEFT);
      p.caption.innerHTML = '<p>' + (b === 8 && !cut ? 'With 255 levels there is room for both.' : lost > 8 && cut ? 'This range is bad for both.' : cut ? 'The ordinary weights are kept, and the far ones are cut down.' : 'The far ones are kept, and the ordinary weights round to zero.') + ' <span class="mute">The 29 weights are drawn for this picture.</span></p>';
    };
    buttons(p, ['Narrower range', 'Wider range', '4 bits', '8 bits'], i => { if (i < 2) m = Math.max(0, Math.min(3, m + (i ? 1 : -1))); else b = i === 2 ? 4 : 8; paint(); });
    paint(); return { play: stay(p) };
  });
})();
