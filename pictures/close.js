// Pictures for "Staying close: reward hacking and the KL penalty". Rounds 1, 500 and 5,000 and the probabilities 0.3 and 0.6 are from chapter 5, section 3.6. The curves are drawn to show the idea.
(function () {
  const { C, S, G, T, put, fly, fade, pop, chip, wait, tween, picture } = PLAY.film, { LEFT, RIGHT, BOLD, RED, clear, show, box, wide, card, buttons, stay, arrow, line, range, pulse, model, reward, person, text } = PLAY.film.post;
  const GREY = '#8d97ab', TRACK = '#e9dcc0', GOLD = '#a87a16';
  // a drawn answer: n lines, some of them the same word (padding) in red
  const paper = (par, x, y, n, bad = 0) => { const g = G(par); box(g, x, y, 200, 26 + n * 22, '#fff', { stroke: '#cbbf9f', 'stroke-width': 3 }); for (const i of range(n)) box(g, x + 18, y + 18 + i * 22, i % 4 === 3 ? 100 : 162, 10, i >= n - bad ? '#e8a598' : '#cfc7b4', { rx: 4 }); return g; };
  const meter = (par, x, y, v, t, c) => { const g = G(par); T(g, x, y - 14, t, 28, c, LEFT); box(g, x, y, 200, 34, TRACK); box(g, x, y, 200 * v, 34, c); return g; };

  picture('close-hack', (p, svg) => {
    let g = G(svg);
    const round = async (i, n, bad, v, t) => { const x = 60 + i * 300; text(g, x, 50, t, 34, C.ink, LEFT); show(paper(g, x, 70, n, bad)); await wait(700); show(meter(g, x, 440, v, 'the score', GOLD)); };
    return {
      async ask() { show(person(g, 210, 250, C.green, 2.4)); await wait(300); text(g, 210, 400, 'better for a person?', 34, C.green); await wait(1500); line(g, 'M110 130 L310 330 M310 130 L110 330', RED, 10); await wait(700); show(reward(g, 600, 130, 190)); text(g, 695, 400, 'did the score go up?', 34, GOLD); },
      async first() { await clear(svg); g = G(svg); await wait(500); await round(0, 4, 0, .4, 'round 1'); },
      async mid() { await round(1, 9, 1, .65, 'round 500'); },
      async last() { await round(2, 12, 9, 1, 'round 5,000'); },
      async please() { await clear(svg); g = G(svg); show(S('path', { d: 'M100 410 H880 M100 410 V70', stroke: C.ink, 'stroke-width': 5 }, g)); text(g, 490, 460, 'rounds', 32, C.mute); await wait(200); line(g, 'M110 330 C300 270 600 160 860 100', GOLD, 9); text(g, 800, 75, 'the score', 34, GOLD); await wait(600); line(g, 'M110 330 C300 250 420 260 860 385', C.green, 9); text(g, 600, 395, 'the answers', 34, C.green); },
    };
  });

  picture('close-distance', (p, svg) => {
    const g = G(svg); let d;
    return {
      async near() { show(S('circle', { cx: 250, cy: 250, r: 185, fill: '#cfe3d8' }, g)); show(S('circle', { cx: 250, cy: 250, r: 15, fill: C.green }, g)); text(g, 250, 305, 'the start', 32, C.green); await wait(300); d = G(g, 250, 250); S('circle', { r: 21, fill: C.blue }, d); show(d); await fly(d, 320, 175, 900); await wait(1200); text(g, 250, 475, 'scores can be trusted', 32, C.green); },
      async far() { await fly(d, 560, 190, 1200); await wait(200); await fly(d, 780, 250, 1400); text(g, 700, 475, 'scores mean nothing', 32, RED); },
      async charge() { const l = line(g, 'M272 250 H752', RED, 9); show(l); text(g, 620, 225, 'the charge', 38, RED); await wait(700); },
    };
  });

  picture('close-price', (p, svg) => {
    let g = G(svg);
    const bar = (x, v, t, c, val) => { const b = G(g); box(b, x - 60, 360 - v * 420, 120, v * 420, c); T(b, x, 360 - v * 420 - 16, val, 38, c, BOLD); T(b, x, 402, t, 30, C.mute, BOLD); show(b); };
    return {
      async ref() { show(model(g, 130, 110, 210, C.green, 'policy')); await wait(700); arrow(g, 370, 215, 520, 215, C.dark); text(g, 445, 185, 'copy', 32, C.mute); show(model(g, 550, 110, 210, C.green, 'reference')); await wait(300); show(box(g, 530, 90, 250, 250, 'none', { stroke: C.ink, 'stroke-width': 7 })); text(g, 655, 395, 'frozen', 36, C.mute); },
      async token() { await clear(svg); g = G(svg); await wait(500); bar(180, .3, 'reference', C.green, '0.3'); await wait(1500); bar(370, .6, 'current', C.blue, '0.6'); },
      async fee() { show(chip(g, 710, 150, 'the reward', { size: 38, w: 260, fill: C.gold })); await wait(500); text(g, 710, 280, '− 0.07', 64, RED); },
      async free() { await clear(svg); g = G(svg); await wait(300); bar(180, .6, 'reference', C.green, '0.6'); bar(370, .6, 'current', C.blue, '0.6'); await wait(900); show(chip(g, 710, 150, 'the reward', { size: 38, w: 260, fill: C.gold })); text(g, 710, 280, '− 0', 64, C.mute); },
      async strength() { await clear(svg); g = G(svg); for (const i of [0, 1]) { const y = 150 + i * 190; S('circle', { cx: 150, cy: y, r: 18, fill: C.green }, g); } show(g); text(g, 60, 75, 'strong', 38, RED, LEFT); const a = G(g, 150, 150); S('circle', { r: 22, fill: C.blue }, a); show(a); line(g, 'M172 150 H226', RED, 14); await fly(a, 230, 150, 900); await wait(1400); text(g, 60, 265, 'weak', 38, C.mute, LEFT); const b = G(g, 150, 340); S('circle', { r: 22, fill: C.blue }, b); show(b); line(g, 'M172 340 H820', RED, 3); await fly(b, 830, 340, 1300); text(g, 700, 420, 'exploits the reward model', 34, RED); },
    };
  });

  picture('close-two', (p, svg) => {
    let g = G(svg);
    const half = (x, a, ca, t, u, c) => { show(model(g, x, 60, 150, ca, a, 25)); show(model(g, x + 250, 60, 150, C.blue, 'current', 28)); line(g, `M${x + 165} 135 H${x + 235}`, c, 8); text(g, x + 200, 285, t, 34, c); };
    return {
      async clip() { half(50, 'old', GREY, 'the ratio of the clip', '', C.orange); await wait(2300); text(g, 250, 345, 'how stale is the batch?', 30, C.mute); },
      async kl() { half(510, 'reference', C.green, 'the ratio in the KL penalty', '', C.green); await wait(2800); text(g, 710, 345, 'how far has it drifted?', 30, C.mute); },
      async use() { show(chip(g, 250, 425, '× advantage', { size: 34, w: 270, fill: '#f6cfae' })); await wait(1900); show(chip(g, 710, 425, 'reward − charge', { size: 34, w: 300, fill: '#cfe3d8' })); },
      async recap() { await clear(svg); g = G(svg); show(S('circle', { cx: 250, cy: 230, r: 160, fill: '#cfe3d8' }, g)); show(S('circle', { cx: 250, cy: 230, r: 15, fill: C.green }, g)); const d = G(g, 780, 230); S('circle', { r: 22, fill: C.blue }, d); show(d); await wait(300); line(g, 'M272 230 H752', RED, 9); text(g, 610, 205, 'the charge', 38, RED); },
      async open() { await clear(svg); g = G(svg); show(chip(g, 480, 120, 'lock', { size: 54, w: 210, fill: C.blue, ink: '#fff' })); for (const [i, t] of ['ratio', 'clip', 'value model', 'KL penalty'].entries()) { const x = 140 + i * 228; show(chip(g, x, 370, t, { size: 32, w: 205, fill: [C.orange, C.orange, '#7a4fa3', C.green][i], ink: '#fff' })); arrow(g, x, 325, 480 + (x - 480) * .3, 175, C.dark, 5); await wait(200); } },
    };
  });

  // ---- the viewer sets the strength of the penalty ----
  // drawn curves: the score keeps rising with distance, the true quality rises first and then falls
  picture('close-yourself', (p, svg) => {
    const g = G(svg), names = ['none', 'weak', 'middle', 'strong', 'very strong'], pen = [0, 1.01, 1.24, 1.71, 2.47]; let k = 0;
    const score = d => 1.5 * d ** .6, good = d => 1.9 * d - 2.3 * d * d + .35 * d ** 3;
    const best = c => range(101).map(i => i / 100).reduce((a, d) => score(d) - c * d > score(a) - c * a ? d : a, 0);
    buttons(p, ['Weaker penalty', 'Stronger penalty'], i => { k = Math.max(0, Math.min(4, k + (i ? 1 : -1))); paint(); });
    function paint() {
      g.replaceChildren(); const X = d => 110 + d * 740, Y = v => 330 - v * 160, c = pen[k], d = best(c), curve = (f, col, w, dash) => S('path', { d: 'M' + range(75).map(i => X(i / 74).toFixed(0) + ' ' + Y(f(i / 74)).toFixed(0)).join(' L'), fill: 'none', stroke: col, 'stroke-width': w, ...(dash ? { 'stroke-dasharray': dash } : {}) }, g);
      S('path', { d: 'M110 330 H880', stroke: C.ink, 'stroke-width': 4 }, g); T(g, 880, 368, 'distance from the reference', 28, C.mute, RIGHT);
      curve(score, GOLD, 6); curve(good, C.green, 6); T(g, 800, 68, 'the score', 30, GOLD, RIGHT); T(g, 300, 300, 'better for people', 28, C.green, LEFT);
      S('path', { d: `M${X(d)} 80 V330`, stroke: C.blue, 'stroke-width': 4, 'stroke-dasharray': '10 8' }, g); S('circle', { cx: X(d), cy: 330, r: 19, fill: C.blue }, g); S('circle', { cx: X(d), cy: Y(good(d)), r: 14, fill: C.green }, g); S('circle', { cx: X(d), cy: Y(score(d)), r: 14, fill: GOLD }, g);
      T(g, 110, 425, 'the penalty: ' + names[k], 38, RED, LEFT);
      p.caption.innerHTML = '<p>' + ['The policy runs far away. Its score is high, and the answers are no better for people.', 'Still too far. The score climbs while the answers get worse.', 'The policy stops where the score can still be trusted, and the answers are better for people.', 'The policy stays close. It is safe, and it learns less.', 'The policy barely moves, so it hardly learns.'][k] + '</p>';
    }
    paint(); return { play: stay(p) };
  });
})();
