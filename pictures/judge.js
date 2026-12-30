// Pictures for "A model in place of the raters, and a constitution". The bridge, 1887 and 0.8 against 0.2 are from chapter 5, section 5. The scores of the judge in the last topic are drawn.
(function () {
  const { C, S, G, T, put, fly, fade, pop, chip, wait, tween, picture } = PLAY.film, { LEFT, RIGHT, BOLD, RED, clear, show, box, wide, card, buttons, stay, arrow, line, range, pulse, model, reward, person, text } = PLAY.film.post;
  const GREY = '#8d97ab', TRACK = '#e9dcc0', GOLD = '#a87a16', PLUM = '#7a4fa3', PINK = '#f0c2b8', MINT = '#a9d3c3', SKY = '#dbe5f3', SAND = '#f3d9a0';
  const judge = (g, x, y, s) => model(g, x, y, s, PLUM, 'judge', s * .19);

  picture('judge-swap', (p, svg) => {
    let g = G(svg), P, J;
    return {
      async slow() { P = G(g); for (const i of range(3)) person(P, 110 + i * 110, 220, C.green, 1.5); T(P, 220, 335, 'slow, expensive', 32, C.mute, BOLD); show(P); await wait(2700); arrow(g, 420, 220, 520, 220, C.dark); J = judge(g, 560, 120, 200); show(J); text(g, 660, 380, 'which is better?', 36, PLUM); },
      async same() { await clear(svg); g = G(svg); show(judge(g, 50, 60, 140)); show(person(g, 120, 340, C.green, 1.5)); arrow(g, 205, 130, 300, 210, C.dark); const x = arrow(g, 205, 320, 300, 250, GREY); show(card(g, 315, 190, ['picks'], { size: 40, fill: SAND, w: 170 })); await wait(2100); arrow(g, 495, 230, 590, 230, C.dark); show(chip(g, 730, 180, 'PPO', { size: 40, w: 230, fill: C.blue, ink: '#fff' })); show(chip(g, 730, 285, 'DPO', { size: 40, w: 230, fill: C.blue, ink: '#fff' })); text(g, 730, 400, 'as before', 36, C.mute); },
      async ceiling() { await clear(svg); g = G(svg); show(S('path', { d: 'M120 130 H860', stroke: PLUM, 'stroke-width': 12 }, g)); text(g, 490, 95, 'what the judge can recognise', 36, PLUM); const b = box(g, 400, 420, 180, 1, C.blue); show(b); text(g, 490, 470, 'the policy', 34, C.blue); await tween(2200, k => { const h = 282 * (1 - (1 - k) ** 3); b.setAttribute('y', 420 - h); b.setAttribute('height', h + 1); }); },
      async circle() { await clear(svg); g = G(svg); show(judge(g, 80, 130, 190)); const c = card(g, 370, 110, ['I am certain that …'], { size: 34, fill: PINK }); show(c); arrow(g, 285, 200, 360, 160, C.dark); await wait(500); show(S('path', { d: 'M520 215 l22 26 l44 -56', stroke: C.green, 'stroke-width': 11, fill: 'none' }, g)); await wait(1200); show(model(g, 720, 260, 170, C.blue, 'policy')); arrow(g, 600, 250, 705, 320, C.dark); text(g, 400, 420, 'sounds confident', 36, RED); },
    };
  });

  picture('judge-list', (p, svg) => {
    let g = G(svg), A;
    return {
      async list() { const c = G(g); box(c, 250, 50, 460, 380, '#fff', { stroke: '#cbbf9f', 'stroke-width': 4 }); T(c, 480, 105, 'the constitution', 38, PLUM, BOLD); T(c, 285, 180, '1. Say when you are not sure.', 28, C.ink, LEFT); for (const i of range(3)) { T(c, 285, 245 + i * 58, (i + 2) + '.', 28, C.mute, LEFT); box(c, 325, 228 + i * 58, [330, 280, 310][i], 16, '#cfc7b4'); } show(c); },
      async first() { await clear(svg); g = G(svg); text(g, 60, 60, 'its first answer', 32, C.mute, LEFT); A = card(g, 60, 80, ['The bridge was completed in 1887.'], { size: 34, fill: '#fff' }); await wait(1200); show(A); },
      async critique() { text(g, 60, 225, 'its critique', 32, RED, LEFT); await wait(2400); show(card(g, 60, 245, ['It is not certain of the year.'], { size: 34, fill: PINK })); },
      async revise() { text(g, 60, 385, 'its revision', 32, C.green, LEFT); await wait(500); show(card(g, 60, 402, ['… in the late 1880s. I am not certain of the exact year.'], { size: 29, fill: MINT })); },
      async sft() { await clear(svg); g = G(svg); const a = card(g, 60, 80, ['1887'], { size: 40, fill: '#fff', w: 330 }), b = card(g, 60, 280, ['late 1880s, not certain'], { size: 28, fill: MINT, w: 380 }); show(a); show(b); await wait(300); arrow(g, 460, 315, 600, 270, C.green); show(model(g, 630, 160, 200, C.blue, 'policy')); await wait(2000); fade(a, .15, 600); },
    };
  });

  picture('judge-compare', (p, svg) => {
    let g = G(svg);
    return {
      async two() { show(card(g, 60, 180, ['a new prompt'], { size: 32, fill: SKY })); await wait(500); for (const [i, t] of ['answer A', 'answer B'].entries()) { arrow(g, 320, 215, 400, 130 + i * 170, C.dark, 5); show(card(g, 415, 95 + i * 170, [t], { size: 34, fill: '#fff', w: 210 })); await wait(300); } await wait(900); show(judge(g, 730, 130, 180)); arrow(g, 640, 130, 715, 190, C.dark, 5); arrow(g, 640, 300, 715, 250, C.dark, 5); await wait(700); show(S('rect', { x: 405, y: 85, width: 230, height: 84, rx: 12, fill: 'none', stroke: C.green, 'stroke-width': 7 }, g)); },
      async people() { await clear(svg); g = G(svg); show(person(g, 480, 270, C.green, 1.9)); await wait(1900); show(card(g, 60, 190, ['write the', 'constitution'], { size: 36, fill: '#fff', w: 270 })); arrow(g, 410, 240, 345, 240, C.dark); await wait(900); show(card(g, 630, 190, ['check the', 'result'], { size: 36, fill: '#fff', w: 250 })); arrow(g, 550, 240, 615, 240, C.dark); },
      async plain() { await clear(svg); g = G(svg); const c = G(g); box(c, 80, 60, 400, 370, '#fff', { stroke: '#cbbf9f', 'stroke-width': 4 }); T(c, 110, 130, '1. Say when you', 32, C.ink, LEFT); T(c, 150, 172, 'are not sure.', 32, C.ink, LEFT); for (const i of range(4)) box(c, 110, 220 + i * 50, [320, 270, 310, 200][i], 16, '#cfc7b4'); show(c); await wait(1700); for (const [i, t] of ['read', 'argued about', 'changed'].entries()) { show(chip(g, 710, 130 + i * 115, t, { size: 36, w: 300, fill: [SKY, SAND, MINT][i] })); await wait(600); } },
    };
  });

  picture('judge-ask', (p, svg) => {
    let g = G(svg); const two = (h, x, a, b, n) => { [[a, n[0], C.blue], [b, n[1], C.orange]].forEach(([v, t, c], i) => { const X = x + i * 130; box(h, X, 330 - v * 250, 100, v * 250, c); T(h, X + 50, 318 - v * 250, v.toFixed(1), 32, C.ink, BOLD); T(h, X + 50, 370, t, 38, c, BOLD); }); };
    return {
      async soft() { show(judge(g, 80, 130, 190)); await wait(300); const h = G(g); two(h, 430, .8, .2, ['A', 'B']); show(h); await wait(1700); text(g, 800, 240, 'not just: A', 34, C.mute); },
      async ask() { await clear(svg); g = G(svg); text(g, 480, 60, 'shown first', 34, C.mute); for (const i of [0, 1]) show(card(g, 220 + i * 290, 100, ['answer ' + 'AB'[i]], { size: 38, fill: '#fff', w: 240 })); await wait(300); show(S('rect', { x: 206, y: 86, width: 268, height: 92, rx: 12, fill: 'none', stroke: RED, 'stroke-width': 8 }, g)); show(judge(g, 390, 270, 180)); arrow(g, 430, 262, 360, 190, C.dark); },
      async swap() { await clear(svg); g = G(svg); const h = G(g); two(h, 60, .8, .2, ['A', 'B']); T(h, 175, 430, 'A first', 32, C.mute, BOLD); show(h); await wait(700); const k = G(g); two(k, 370, .6, .4, ['A', 'B']); T(k, 485, 430, 'B first', 32, C.mute, BOLD); show(k); await wait(900); const q = G(g); two(q, 680, .7, .3, ['A', 'B']); T(q, 795, 430, 'the average', 32, PLUM, BOLD); show(q); },
      async check() { await clear(svg); g = G(svg); const row = (y, t, c, miss) => { T(g, 60, y + 12, t, 34, c, LEFT); for (const i of range(6)) show(chip(g, 390 + i * 92, y, miss.includes(i) ? 'B' : 'A', { size: 32, w: 76, fill: miss.includes(i) ? PINK : MINT })); }; row(120, 'a person', C.green, [1]); row(210, 'another person', C.green, [1, 4]); await wait(1800); row(330, 'the judge', PLUM, [1, 2]); await wait(500); text(g, 480, 440, 'does it agree as often as they do?', 36, C.ink); },
      async recap() { await clear(svg); g = G(svg); show(judge(g, 60, 130, 170)); arrow(g, 245, 215, 330, 215, C.dark); show(card(g, 345, 175, ['picks'], { size: 40, fill: SAND, w: 170 })); arrow(g, 525, 215, 610, 215, C.dark); show(chip(g, 760, 215, 'training', { size: 40, w: 260, fill: C.blue, ink: '#fff' })); await wait(300); text(g, 145, 360, '?', 60, RED); text(g, 760, 360, '?', 60, RED); },
      async open() { await clear(svg); g = G(svg); const c = G(g); box(c, 330, 110, 300, 200, C.dark); T(c, 480, 200, '17 + 26 = 43', 34, '#fff', BOLD); T(c, 480, 265, '✓', 60, '#8fe0b8', BOLD); show(c); text(g, 480, 400, 'a program checks', 40, C.ink); },
    };
  });

  // ---- the viewer catches a judge that prefers the first answer ----
  // the true preference is drawn; the judge adds .2 to whichever answer is shown first
  picture('judge-yourself', (p, svg) => {
    const g = G(svg), Q = [.5, .65, .4, .45]; let k = 0, n = 0;
    buttons(p, ['Ask again, swapped', 'Next pair'], i => { if (i) { k = (k + 1) % 4; n = 0; } else n = n ? 0 : 1; paint(); });
    function paint() {
      g.replaceChildren(); const t = Q[k], a = t + .2, b = t - .2, rows = [['A shown first', a]]; if (n) rows.push(['B shown first', b], ['the average', t]);
      T(g, 60, 50, 'pair ' + (k + 1), 36, C.ink, LEFT); T(g, 885, 50, 'the probability of A', 30, C.mute, RIGHT);
      rows.forEach(([l, v], i) => { const y = 95 + i * 105, last = i === 2; T(g, 60, y + 44, l, 32, last ? PLUM : C.ink, LEFT); box(g, 330, y, 480, 66, C.orange, { rx: 0 }); box(g, 330, y, 480 * v, 66, C.blue, { rx: 0 }); T(g, 345, y + 45, 'A', 32, '#fff', LEFT); T(g, 795, y + 45, 'B', 32, '#fff', RIGHT); S('path', { d: `M570 ${y - 8} V${y + 74}`, stroke: C.ink, 'stroke-width': 4 }, g); T(g, 830, y + 46, v.toFixed(2), 34, C.ink, LEFT); });
      p.caption.innerHTML = '<p>' + (!n ? 'The judge prefers A. But A was shown first. Ask again with the two swapped.' : Math.abs(t - .5) < .06 ? 'The average is close to 0.5. The judge only liked the first place. Drop this pair.' : t > .5 ? 'A is still ahead after the swap. This pair can be used, with A as the winner.' : 'After the swap B is ahead. The first place had hidden it.') + '</p>';
    }
    paint(); return { play: stay(p) };
  });
})();
