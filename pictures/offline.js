// Pictures for "DPO in use, and what it gives up". The memory and the first loss are from chapter 5, section 4.5. The curves of the run are drawn to show the idea.
(function () {
  const { C, S, G, T, put, fly, fade, pop, chip, wait, tween, picture } = PLAY.film, { LEFT, RIGHT, BOLD, RED, clear, show, box, wide, card, buttons, stay, arrow, line, range, pulse, model, reward, person, text } = PLAY.film.post;
  const GREY = '#8d97ab', TRACK = '#e9dcc0', GOLD = '#a87a16', PLUM = '#7a4fa3', PINK = '#f0c2b8', MINT = '#a9d3c3', SKY = '#dbe5f3', SAND = '#f3d9a0';
  const plot = (g, x, y, w, h, t, f, c, a, b) => { S('path', { d: `M${x} ${y} V${y + h} H${x + w}`, stroke: C.ink, 'stroke-width': 4, fill: 'none' }, g); T(g, x, y - 16, t, 28, c, LEFT); const l = S('path', { d: 'M' + range(31).map(i => `${(x + w * i / 30).toFixed(0)} ${(y + h - h * f(i / 30)).toFixed(0)}`).join(' L'), fill: 'none', stroke: c, 'stroke-width': 7, 'stroke-linejoin': 'round' }, g); if (a) T(g, x + 10, y + h - h * f(0) + (f(1) > f(0) ? 40 : -12), a, 26, c, LEFT); if (b) T(g, x + w, y + h - h * f(1) - 12, b, 26, c, RIGHT); return l; };
  const grow = async (g, fn) => { const h = G(g); fn(h); await show(h, 500); };

  picture('off-cost', (p, svg) => {
    let g = G(svg);
    return {
      async two() { show(box(g, 60, 90, 600, 110, C.blue, { rx: 0 })); text(g, 360, 158, 'the policy, 2.0 GB', 38, '#fff'); await wait(2300); show(box(g, 664, 90, 75, 110, C.green, { rx: 0 })); text(g, 760, 145, 'reference', 32, C.green, LEFT); text(g, 760, 185, '0.25 GB', 32, C.green, LEFT); },
      async store() { await wait(600); const c = chip(g, 700, 145, '', { size: 20, w: 74, fill: C.green }); fly(c, 560, 335, 700); show(card(g, 90, 300, ['pair 1: −40, −18', 'pair 2: …'], { size: 36, fill: '#fff', w: 380 })); await wait(700); fade(c, 0, 300); arrow(g, 690, 215, 485, 325, C.green); },
      async lora() { await clear(svg); g = G(svg); show(box(g, 100, 110, 290, 250, C.blue)); text(g, 245, 225, 'the starting', 34, '#fff'); text(g, 245, 270, 'weights', 34, '#fff'); await wait(700); const a = G(g); box(a, 420, 110, 46, 250, C.orange); box(a, 480, 110, 130, 46, C.orange); T(a, 545, 215, 'A and B', 34, C.orange, BOLD); show(a); text(g, 355, 440, 'the policy', 40, C.blue); await wait(1500); fade(a, .12, 700); await wait(500); const q = text(g, 760, 245, '= the reference', 40, C.green); await q; },
    };
  });

  picture('off-watch', (p, svg) => {
    let g = G(svg);
    return {
      async start() { await grow(g, h => plot(h, 70, 130, 370, 240, 'the loss', t => .85 - .5 * (1 - Math.exp(-3 * t)), C.purple, '0.693')); await wait(1900); await grow(g, h => plot(h, 530, 130, 370, 240, 'pairs with a positive gap', t => .45 + .42 * (1 - Math.exp(-3 * t)), C.orange, '50%')); },
      async apart() { await clear(svg); g = G(svg); show(g); await grow(g, h => plot(h, 70, 110, 370, 260, 'healthy: the winner', t => .5 + .3 * t, C.green)); await grow(g, h => { plot(h, 530, 110, 370, 260, 'getting worse: the winner', t => .5 - .15 * t, RED); }); await wait(200); for (const [x, f, c] of [[70, t => .5 - .25 * t, 0], [530, t => .5 - .42 * t, 1]]) { S('path', { d: 'M' + range(31).map(i => `${x + 370 * i / 30} ${370 - 260 * f(i / 30)}`).join(' L'), fill: 'none', stroke: GREY, 'stroke-width': 7 }, g); T(g, x + 130, 370 - 260 * f(.45) + 34, 'loser', 28, '#5d6880', RIGHT); } },
      async easy() { await clear(svg); g = G(svg); await grow(g, h => plot(h, 220, 110, 520, 250, 'the loss', t => .8 - .04 * t, C.purple, '0.693')); },
      async why() { await clear(svg); g = G(svg); for (const i of range(3)) { const y = 80 + i * 110; show(chip(g, 210, y + 35, 'a fine answer', { size: 32, w: 290, fill: MINT })); show(chip(g, 560, y + 35, 'a poor answer', { size: 28, w: 230, fill: PINK })); show(S('path', { d: `M700 ${y + 35} l18 20 l34 -44`, stroke: C.green, 'stroke-width': 9, fill: 'none' }, g)); await wait(250); } text(g, 480, 450, 'nothing left to push', 38, C.mute); },
    };
  });

  picture('off-wrong', (p, svg) => {
    let g = G(svg);
    const page = (x, y, n, c) => { const h = G(g); box(h, x, y, 150, 24 + n * 20, c, { stroke: '#cbbf9f', 'stroke-width': 2 }); for (const i of range(n)) box(h, x + 16, y + 16 + i * 20, i % 4 === 3 ? 70 : 118, 9, '#fff', { rx: 4 }); return show(h); };
    return {
      async length() { text(g, 330, 55, 'winners', 36, C.green); text(g, 680, 55, 'losers', 36, RED); for (const i of [0, 1]) { page(160 + i * 180, 80, 13 - i * 2, '#7db7a3'); page(520 + i * 180, 80, 4 + i, '#e3a598'); await wait(500); } await wait(500); text(g, 480, 455, 'so: long is good?', 40, RED); },
      async noise() { await clear(svg); g = G(svg); for (const i of range(4)) { const bad = i === 2; show(card(g, 70 + i * 215, 130, ['pair ' + (i + 1)], { size: 36, fill: bad ? PINK : '#fff', w: 180 })); } await wait(500); line(g, 'M545 120 L635 210 M635 120 L545 210', RED, 8); await wait(700); const l = line(g, 'M470 310 H710', C.orange, 10); S('path', { d: 'M480 290 L455 310 L480 330 Z M700 290 L725 310 L700 330 Z', fill: C.orange }, g); text(g, 590, 385, 'the gap, wider and wider', 36, C.orange); },
    };
  });

  picture('off-from', (p, svg) => {
    let g = G(svg); const bars = (h, x, V, c, t) => { V.forEach((v, i) => { box(h, x + i * 82, 330 - v * 230, 66, v * 230, c, { rx: 4 }); T(h, x + i * 82 + 33, 365, 'ABC'[i], 30, C.mute, BOLD); }); T(h, x + 115, 420, t, 34, c, BOLD); };
    return {
      async same() { await wait(200); show(chip(g, 270, 200, 'reward', { size: 48, w: 280, fill: C.gold })); await wait(1500); text(g, 475, 218, '−', 70, C.ink); show(chip(g, 690, 200, 'penalty', { size: 48, w: 280, fill: '#cfe3d8' })); await wait(300); text(g, 480, 360, 'as large as possible', 38, C.mute); },
      async best() { await clear(svg); g = G(svg); const h = G(g); bars(h, 70, [.5, .5, .5], C.green, 'the reference'); show(h); await wait(3300); const k = G(g); ['× more', '× 1', '× less'].forEach((t, i) => T(k, 420, 150 + i * 65, 'ABC'[i] + '  ' + t, 34, [C.green, C.mute, RED][i], BOLD)); show(k); await wait(900); const q = G(g); bars(q, 610, [.95, .5, .2], C.blue, 'the best policy'); show(q); },
      async turn() { await clear(svg); g = G(svg); const h = G(g); S('path', { d: 'M100 270 H560', stroke: C.green, 'stroke-width': 6, 'stroke-dasharray': '16 10' }, h); T(h, 100, 420, 'the reference', 32, C.green, LEFT); [[1, 140], [0, 60], [-1, 110]].forEach(([s, k], i) => { const x = 180 + i * 150; T(h, x, s < 0 ? 245 : 325 , 'ABC'[i], 34, C.mute, BOLD); if (s) S('path', { d: `M${x} 270 V${270 - s * k} M${x - 18} ${270 - s * (k - 24)} L${x} ${270 - s * k} L${x + 18} ${270 - s * (k - 24)}`, stroke: s > 0 ? C.green : RED, 'stroke-width': 9, fill: 'none' }, h); else S('circle', { cx: x, cy: 270, r: 12, fill: C.mute }, h); }); show(h); await wait(1700); arrow(g, 600, 270, 680, 270, C.dark); show(chip(g, 800, 270, 'the reward', { size: 38, w: 230, fill: C.gold })); },
      async none() { await clear(svg); g = G(svg); show(card(g, 50, 170, ['picks'], { size: 42, fill: SAND, w: 180 })); const r = reward(g, 340, 120, 190); show(r); show(model(g, 700, 120, 190, C.blue, 'policy')); await wait(700); fade(r, .1, 600); await wait(300); line(g, 'M245 205 H680', C.orange, 9); S('path', { d: 'M664 183 L696 205 L664 227 Z', fill: C.orange }, g); },
    };
  });

  picture('off-gives', (p, svg) => {
    let g = G(svg);
    return {
      async offline() { text(g, 230, 60, 'offline', 42, C.green); show(card(g, 60, 110, ['a fixed set'], { size: 34, fill: SAND, w: 340 })); await wait(300); arrow(g, 230, 200, 230, 260, C.dark); show(model(g, 150, 270, 160, C.blue, 'policy')); await wait(3000); text(g, 710, 60, 'on-policy', 42, C.orange); show(model(g, 630, 270, 160, C.blue, 'policy')); show(card(g, 570, 110, ['its own answers'], { size: 34, fill: '#fff', w: 290 })); line(g, 'M800 350 C880 350 890 250 830 190', C.orange, 7); S('path', { d: 'M812 200 L826 178 L848 194 Z M600 332 L626 353 L596 366 Z', fill: C.orange }, g); line(g, 'M610 190 C560 250 560 330 602 348', C.orange, 7); },
      async short() { await clear(svg); g = G(svg); show(g); S('path', { d: 'M90 330 H880', stroke: C.ink, 'stroke-width': 5 }, g); T(g, 110, 380, 'short', 32, C.mute, LEFT); T(g, 870, 380, 'long', 32, C.mute, RIGHT); for (const i of range(7)) { S('circle', { cx: 130 + i * 38, cy: 300 - (i % 3) * 38, r: 14, fill: C.green }, g); } text(g, 250, 180, 'the pairs', 34, C.green); await wait(2200); const d = G(g, 250, 270); S('circle', { r: 22, fill: C.blue }, d); show(d); await fly(d, 760, 270, 1300); text(g, 760, 215, '?', 70, RED); },
      async ppo() { for (const [i, [x, y]] of [[700, 0], [760, 1], [820, 2]].entries()) { show(chip(g, x + (i - 1) * 30, 130, ['3', '2', '4'][i], { size: 32, w: 70, fill: C.gold })); await wait(250); } text(g, 760, 70, 'scored', 34, GOLD); await wait(600); line(g, 'M735 295 H600', C.orange, 9); S('path', { d: 'M612 275 L584 295 L612 315 Z', fill: C.orange }, g); },
      async again() { await clear(svg); g = G(svg); const Q = [[480, 90, 'train with DPO', C.blue], [790, 250, 'write answers', '#4f86cc'], [480, 410, 'collect picks', GOLD]]; for (const [i, [x, y, t, c]] of Q.entries()) { show(chip(g, x, y, t, { size: 34, w: 300, fill: c, ink: '#fff' })); await wait(900); if (i < 2) arrow(g, i ? 760 : 640, i ? 300 : 110, i ? 640 : 760, i ? 385 : 200, C.dark, 7); } line(g, 'M320 400 C180 360 180 150 315 100', C.dark, 7); S('path', { d: 'M300 84 L332 94 L310 120 Z', fill: C.dark }, g); },
      async recap() { await clear(svg); g = G(svg); show(card(g, 90, 160, ['a fixed set'], { size: 40, fill: SAND })); arrow(g, 390, 200, 540, 200, C.dark); show(model(g, 570, 100, 200, C.blue, 'policy')); await wait(400); arrow(g, 785, 200, 850, 200, C.dark); text(g, 890, 220, '?', 60, RED); },
      async open() { await clear(svg); g = G(svg); show(person(g, 230, 230, C.green, 2.2)); text(g, 230, 390, 'slow', 38, C.green); await wait(500); arrow(g, 370, 240, 500, 240, C.dark); show(model(g, 560, 130, 210, PLUM, 'judge?', 38)); },
    };
  });

  // ---- the viewer reads three runs ----
  picture('off-yourself', (p, svg) => {
    const g = G(svg), R = [
      { l: t => .85 - .5 * (1 - Math.exp(-3 * t)), w: t => .5 + .28 * t, o: t => .5 - .25 * t, a: 0, s: 'Healthy. The loss falls, the winner goes up and the loser goes down.' },
      { l: t => .85 - .62 * (1 - Math.exp(-3 * t)), w: t => .5 - .17 * t, o: t => .5 - .45 * t, a: 1, s: 'The winner is falling too. The loss looks healthy, and the policy is getting worse.' },
      { l: t => .85 - .03 * t, w: t => .5 + .01 * t, o: t => .5 - .01 * t, a: 2, s: 'The pairs are too easy. The policy already ranks them, so nothing moves.' }];
    let k = 1, msg = 'What is happening in this run?';
    buttons(p, ['It is healthy', 'It is getting worse', 'The pairs are too easy', 'Another run'], i => { if (i === 3) { k = (k + 1) % 3; msg = 'And in this run?'; } else msg = (i === R[k].a ? 'Yes. ' : 'No. ') + R[k].s; paint(); });
    function paint() { g.replaceChildren(); plot(g, 70, 100, 370, 270, 'the loss', R[k].l, C.purple, '0.693'); plot(g, 530, 100, 370, 270, 'winner and loser', R[k].w, C.green); S('path', { d: 'M' + range(31).map(i => `${530 + 370 * i / 30} ${370 - 270 * R[k].o(i / 30)}`).join(' L'), fill: 'none', stroke: GREY, 'stroke-width': 7 }, g); T(g, 890, 370 - 270 * R[k].w(1) - 16, 'winner', 28, C.green, RIGHT); T(g, 890, 370 - 270 * R[k].o(1) + 36, 'loser', 28, '#5d6880', RIGHT); p.caption.innerHTML = '<p>' + msg + '</p>'; }
    paint(); return { play: stay(p) };
  });
})();
