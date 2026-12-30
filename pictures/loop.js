// Pictures for "The loop: write, score, compare, update". The scores 4, 7 and 5 are from chapter 5, "The whole chapter in one story".
(function () {
  const { C, S, G, T, put, fly, fade, pop, chip, wait, picture } = PLAY.film, { LEFT, RIGHT, BOLD, RED, clear, show, box, wide, card, buttons, stay, arrow, line, range, pulse, sheet, write } = PLAY.film.post;
  const GREY = '#8d97ab', PINK = '#f0c2b8', MINT = '#a9d3c3', sign = v => Math.abs(v) < .05 ? '0' : (v < 0 ? '−' : '+') + Math.abs(v).toFixed(1);
  const text = (par, x, y, t, s, c, at) => show(T(par, x, y, t, s, c || C.ink, at || BOLD));
  const model = (par, x, y, s, c, t, z) => { const h = sheet(par, x, y, s, c, Math.round(s / 26)); T(h, s / 2, s / 2 + 12, t, z || 36, '#fff', BOLD); return h; };
  const POL = C.blue, REW = C.gold, reward = (par, x, y, s) => { const h = sheet(par, x, y, s, '#a87a16', Math.round(s / 26)); T(h, s / 2, s / 2 - 6, 'reward', s / 6, '#fff', BOLD); T(h, s / 2, s / 2 + s / 6, 'model', s / 6, '#fff', BOLD); return h; };
  Object.assign(PLAY.film.post, { model, reward, text }); // the other pictures of this chapter use them

  picture('loop-nokey', (p, svg) => {
    const g = G(svg);
    return {
      async twice() { show(card(g, 60, 60, ['Explain what a mutex is.'], { size: 34, fill: '#dbe5f3' })); await wait(1500); for (const [i, [t, c, s]] of [[['A mutex is a lock that lets only one', 'thread at a time into a section of code.'], MINT, 'careful'], [['A mutex is a kind of variable', 'used in programs.'], PINK, 'careless']].entries()) { const y = 160 + i * 150; show(card(g, 60, y, t, { size: 30, fill: c, w: 640 })); await wait(500); text(g, 725, y + 62, s, 34, i ? RED : C.green, LEFT); await wait(900); } },
      async nobody() { await clear(svg); show(card(svg, 60, 60, ['Explain what a mutex is.'], { size: 34, fill: '#dbe5f3' })); await wait(700); show(box(svg, 60, 170, 800, 190, 'none', { stroke: C.mute, 'stroke-width': 4, 'stroke-dasharray': '14 10' })); text(svg, 460, 280, 'the one correct reply?', 42, C.mute); },
      async pick() { await clear(svg); const L = [0, 1].map(i => { const c = card(svg, 90 + i * 220, 90, ['answer ' + 'AB'[i]], { size: 34, fill: '#fff', w: 195 }); show(c); return c; }); await wait(1200); L[0].rect.setAttribute('fill', MINT); text(svg, 188, 230, 'better', 38, C.green); text(svg, 300, 330, 'a person', 34, C.mute); await wait(1700); show(card(svg, 600, 90, ['17 + 26 = 43'], { size: 36, fill: '#fff' })); await wait(600); text(svg, 720, 230, 'right', 38, C.green); text(svg, 720, 330, 'a program', 34, C.mute); },
      async turn() { await clear(svg); pop(chip(svg, 230, 220, 'a judgement', { size: 40, w: 290, fill: C.gold })); await wait(400); arrow(svg, 395, 220, 545, 220, C.dark); text(svg, 470, 180, '?', 56, RED); show(model(svg, 580, 105, 230, POL, 'weights')); },
    };
  });

  picture('loop-models', (p, svg) => {
    const g = G(svg);
    return {
      async policy() { show(model(g, 300, 50, 170, POL, 'policy')); await wait(700); show(card(g, 60, 105, ['prompt'], { size: 32, fill: '#dbe5f3' })); arrow(g, 225, 137, 285, 137, C.dark); await wait(600); arrow(g, 485, 137, 545, 137, C.dark); show(card(g, 560, 105, ['an answer'], { size: 32, fill: '#fff' })); await wait(900); text(g, 385, 262, 'improved', 32, POL); },
      async reward() { show(reward(g, 300, 290, 170)); await wait(1100); show(card(g, 60, 325, ['prompt', '+ answer'], { size: 30, fill: '#dbe5f3' })); arrow(g, 240, 375, 285, 375, C.dark); await wait(1500); arrow(g, 485, 375, 545, 375, C.dark); pop(chip(g, 600, 375, '7', { size: 46, w: 90, fill: C.gold })); await wait(500); text(g, 670, 388, 'the reward', 34, '#a87a16', LEFT); },
      async product() { show(S('rect', { x: 285, y: 32, width: 200, height: 245, rx: 16, fill: 'none', stroke: C.green, 'stroke-width': 7 }, g)); text(g, 770, 235, 'the product', 40, C.green); },
    };
  });

  const V = [4, 7, 5], avg = 16 / 3;
  picture('loop-score', (p, svg) => {
    const g = G(svg), X = i => 420 + i * 175, Y = v => 420 - v * 42; let B, D;
    return {
      async write() { show(model(g, 60, 160, 190, POL, 'policy')); D = []; for (const i of range(3)) { arrow(g, 265, 255, 330, 140 + i * 115, C.dark); const c = card(g, 345, 108 + i * 115, ['answer ' + (i + 1)], { size: 32, fill: '#fff', w: 210 }); show(c); D.push(c); await wait(550); } },
      async score() { show(reward(g, 620, 170, 170)); await wait(900); for (const i of range(3)) { pop(chip(g, 860, 140 + i * 115, V[i], { size: 40, w: 90, fill: C.gold })); await wait(600); } },
      async usual() { await clear(svg); B = G(svg); S('path', { d: 'M330 420 H880', stroke: C.ink, 'stroke-width': 5 }, B); for (const i of range(3)) { box(B, X(i) - 50, Y(V[i]), 100, V[i] * 42, GREY); T(B, X(i), 402, V[i], 42, '#fff', BOLD); T(B, X(i), 462, 'answer ' + (i + 1), 28, C.mute, BOLD); } show(B); await wait(1400); show(line(B, `M330 ${Y(avg)} H880`, C.orange, 6)); text(B, 300, Y(avg) - 4, 'the usual', 34, C.orange, RIGHT); text(B, 300, Y(avg) + 40, '5.3', 40, C.orange, RIGHT); },
      async compare() { for (const i of range(3)) { const up = V[i] > avg, t = Math.min(Y(V[i]), Y(avg)), r = box(B, X(i) - 50, t, 100, Math.abs(Y(V[i]) - Y(avg)), up ? C.green : RED, { opacity: .8, rx: 3 }); show(r); T(B, X(i) + 58, Y((V[i] + avg) / 2) + (i === 2 ? 34 : 12), sign(V[i] - avg), 32, up ? C.green : RED, LEFT); await wait(500); } },
    };
  });

  picture('loop-update', (p, svg) => {
    const g = G(svg), A = [-1.3, 1.7, -.3]; let R;
    const bar = i => { const y = 110 + i * 130, c = i === 1 ? C.green : RED, w = Math.abs(A[i]) * 125; return [y, c, w]; };
    return {
      async sft() { R = range(3).map(i => { const h = G(g); show(card(h, 40, 78 + i * 130, ['answer ' + (i + 1)], { size: 32, fill: '#fff', w: 200 })); return h; }); S('path', { d: 'M580 50 V450', stroke: C.ink, 'stroke-width': 4 }, g); T(g, 560, 40, 'less likely', 30, C.mute, RIGHT); T(g, 600, 40, 'more likely', 30, C.mute, LEFT); await wait(2600); for (const i of range(3)) { text(g, 260, 122 + i * 130, '× ' + sign(A[i]), 38, i === 1 ? C.green : RED, LEFT); await wait(400); } },
      async up() { const [y, c, w] = bar(1); await wide(box(g, 582, y - 32, 1, 64, c), w, 800); },
      async down() { const [y, c, w] = bar(0); const b = box(g, 578, y - 32, 1, 64, c); for (const k of range(12)) { b.setAttribute('width', w * (k + 1) / 12); b.setAttribute('x', 578 - w * (k + 1) / 12); await wait(55); } },
      async still() { const [y, c, w] = bar(2); show(box(g, 578 - w, y - 32, w, 64, c)); },
      async who() { await clear(svg); show(model(svg, 150, 110, 220, POL, 'policy')); show(reward(svg, 570, 110, 220)); await wait(500); text(svg, 260, 400, 'changes', 40, C.green); await wait(1000); text(svg, 680, 400, 'does not change', 40, C.mute); },
    };
  });

  picture('loop-wrong', (p, svg) => {
    let g = G(svg);
    return {
      async thrown() { T(g, 60, 80, 'writing', 34, C.mute, LEFT); const b = box(g, 60, 100, 1, 74, GREY); wide(b, 760, 2000); await wait(2100); T(g, 60, 250, 'one update', 34, C.mute, LEFT); show(box(g, 60, 270, 60, 74, C.green)); await wait(1200); for (const i of range(3)) { const c = card(g, 330 + i * 190, 270, ['answer ' + (i + 1)], { size: 28, fill: '#fff', w: 170 }); show(c); (async () => { await wait(1300); await fly(c, 330 + i * 190, 430, 500); fade(c, .2, 300); })(); } },
      async guess() { await clear(svg); g = G(svg); for (const [i, [w, v]] of [[260, 5], [520, 6]].entries()) { box(g, 80, 110 + i * 150, w, 80, '#fff', { stroke: '#cbbf9f', 'stroke-width': 3 }); range(3).forEach(k => box(g, 100, 125 + i * 150 + k * 19, (w - 40) * [1, .85, .6][k], 9, '#cfc7b4')); pop(chip(g, 80 + w + 80, 150 + i * 150, v, { size: 40, w: 90, fill: C.gold })); } show(g); },
      async hack() { await clear(svg); for (const i of range(4)) { const h = G(svg, 70 + i * 215, 0), n = [3, 6, 10, 15][i]; box(h, 0, 60, 150, 30 + n * 17, '#fff', { stroke: '#cbbf9f', 'stroke-width': 3 }); range(n).forEach(k => box(h, 14, 76 + k * 17, 122 * [1, .8, .92][k % 3], 8, k > 2 ? PINK : '#cfc7b4')); show(h); pop(chip(svg, 145 + i * 215, 425, 5 + i, { size: 38, w: 80, fill: C.gold })); await wait(900); } text(svg, 480, 505, 'the scores keep rising', 36, RED); },
      async rough() { await clear(svg); g = G(svg); S('path', { d: 'M120 250 H840', stroke: C.ink, 'stroke-width': 5 }, g); V.forEach(v => { S('circle', { cx: 120 + v * 72, cy: 250, r: 20, fill: GREY }, g); T(g, 120 + v * 72, 205, v, 34, C.mute, BOLD); }); show(g); await wait(500); show(box(g, 120 + 4.2 * 72, 290, 2.3 * 72, 30, C.orange, { opacity: .5 })); text(g, 120 + avg * 72, 380, 'the usual is somewhere here', 36, C.orange); },
      async recap() { await clear(svg); g = G(svg); const P = [[480, 80, 'write', POL], [760, 230, 'score', '#a87a16'], [480, 380, 'compare', C.orange], [200, 230, 'update', C.green]]; for (const [i, [x, y, t, c]] of P.entries()) { pop(chip(g, x, y, t, { size: 40, w: 210, fill: c, ink: '#fff' })); await wait(420); const [a, b] = P[(i + 1) % 4], u = Math.sign(a - x), v = Math.sign(b - y); arrow(g, x + u * (y === 230 ? 0 : 115), y + v * (y === 230 ? 45 : 10), a - u * (y === 230 ? 115 : 0), b - v * (y === 230 ? 10 : 45), C.dark); } },
      async open() { await clear(svg); show(reward(svg, 130, 110, 230)); await wait(400); arrow(svg, 385, 225, 480, 225, C.dark); text(svg, 510, 240, 'better?', 60, C.orange, LEFT); },
    };
  });

  // ---- the viewer scores three answers ----
  picture('loop-yourself', (p, svg) => {
    const A = [['A mutex is a kind of variable', 'used in programs.'], ['A mutex is a lock that lets only one', 'thread at a time into a section of code.'], ['Certainly! Great question. A mutex is', 'a very important kind of variable ...']], v = [4, 7, 5], g = G(svg);
    const B = buttons(p, ['First −', '+', 'Second −', '+', 'Third −', '+'], i => { const k = i >> 1; v[k] = Math.max(0, Math.min(10, v[k] + (i % 2 ? 1 : -1))); paint(); });
    function paint() {
      g.replaceChildren(); const m = (v[0] + v[1] + v[2]) / 3; T(g, 565, 40, 'reward', 28, C.mute, BOLD); T(g, 780, 40, `the usual: ${m.toFixed(1)}`, 28, C.orange, BOLD); S('path', { d: 'M780 60 V440', stroke: C.orange, 'stroke-width': 5 }, g);
      A.forEach((t, i) => { const y = 65 + i * 128, a = v[i] - m, w = Math.min(130, Math.abs(a) * 24); card(g, 20, y, t, { size: 23, fill: '#fff', w: 495 }); T(g, 565, y + 55, v[i], 46, C.ink, BOLD); if (w > 1) box(g, a > 0 ? 783 : 777 - w, y + 14, w, 48, a > 0 ? C.green : RED, { rx: 4 }); T(g, a > 0 ? 795 : 765, y + 90, sign(a), 26, a > 0 ? C.green : RED, a > 0 ? LEFT : RIGHT); });
      const top = Math.max(...v), W = v.filter(q => q === top).length > 1 ? -1 : v.indexOf(top), all = v.every(q => q === v[0]); p.caption.innerHTML = '<p>' + (all ? 'All three are usual. No answer is pushed, so the policy learns nothing.' : W === 2 ? 'The padded answer becomes more likely. The policy learns to please the judge.' : W === 1 ? 'The careful answer becomes more likely.' : W === 0 ? 'The careless answer becomes more likely. The policy goes where the scores point.' : 'Answers above the usual become more likely, and answers below it less likely.') + '</p>';
    }
    paint(); return { play: stay(p) };
  });
})();
