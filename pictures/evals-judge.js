// Pictures for "When the grader is a model". The numbers are from chapter 8, section 4.
(function () {
  const { C, S, G, T, fly, fade, hide, pop, chip, machine, wait, tween, picture } = PLAY.film, { LEFT, RIGHT, BOLD, RED, clear, show, box, wide, stay, arrow, line, range } = PLAY.film.post, { MINT, PINK, SKY, SAND, TRACK, GREY } = PLAY.film.run, { cap, person, grid, judge, mark, sheet, sliders, say } = PLAY.film.eval;
  const answer = (g, x, y, t, c, w = 150, h = 110) => { const a = G(g, x, y); box(a, -w / 2, -h / 2, w, h, c); T(a, 0, 20, t, 60, '#fff', BOLD); return a; };

  picture('mj-forms', (p, svg) => {
    let g = G(svg);
    return {
      async gives() { for (const [i, [t, c]] of [['question', SKY], ['answer', MINT], ['rubric', SAND]].entries()) { const h = chip(g, 190, 120 + i * 120, t, { size: 38, w: 260, fill: c }); await show(h); arrow(g, 335, 120 + i * 120, 470, 200 + i * 40, C.dark, 6); await wait(300); } show(judge(g, 580, 240, 1.2)); await wait(1000); arrow(g, 700, 240, 780, 240, C.dark, 7); cap(g, 850, 258, 'grade', C.purple, 38); },
      async point() { await clear(svg); g = G(svg); cap(g, 240, 70, 'pointwise', C.ink, 42); show(answer(g, 130, 250, 'X', C.blue)); arrow(g, 220, 250, 270, 250, C.dark, 6); show(judge(g, 365, 250, .95)); await wait(700); mark(g, 365, 385, true, 2); },
      async pair() { cap(g, 725, 70, 'pairwise', C.ink, 42); line(g, 'M490 60 V430', TRACK, 6); show(answer(g, 585, 185, 'X', C.blue, 130, 100)); show(answer(g, 585, 315, 'Y', C.orange, 130, 100)); arrow(g, 665, 250, 715, 250, C.dark, 6); show(judge(g, 815, 250, .95)); await wait(900); show(S('rect', { x: 512, y: 257, width: 146, height: 116, rx: 16, fill: 'none', stroke: C.green, 'stroke-width': 9 }, g)); },
    };
  });

  picture('mj-position', (p, svg) => {
    let g = G(svg); const deal = async (y, a, b, ms) => { show(answer(g, 330, y, a[0], a[1], 180, 130)); show(answer(g, 560, y, b[0], b[1], 180, 130)); await wait(ms); show(S('rect', { x: 230, y: y - 75, width: 200, height: 150, rx: 18, fill: 'none', stroke: C.green, 'stroke-width': 10 }, g)); }, X = ['X', C.blue], Y = ['Y', C.orange];
    return {
      async first() { cap(g, 330, 60, 'first', C.mute, 34); cap(g, 560, 60, 'second', C.mute, 34); show(judge(g, 110, 235, .95)); await deal(150, X, Y, 900); cap(g, 790, 165, 'picks X', C.blue, 42); await wait(900); await deal(320, Y, X, 500); cap(g, 790, 335, 'picks Y', C.orange, 42); },
      async slot() { show(box(g, 215, 25, 230, 385, C.gold, { 'fill-opacity': .32, rx: 20 })); cap(g, 330, 460, 'the first one, both times', C.orange, 38); },
      async both() { await clear(svg); g = G(svg); for (const [i, [a, b, ok]] of [['X', 'X', 1], ['X', 'Y', 0], ['Y', 'Y', 1]].entries()) { const y = 130 + i * 125; if (!i) { cap(g, 230, 55, 'X first', C.mute, 32); cap(g, 480, 55, 'Y first', C.mute, 32); } [a, b].forEach((t, j) => show(answer(g, 230 + j * 250, y, t, t === 'X' ? C.blue : C.orange, 150, 95))); await wait(400); mark(g, 640, y, ok, 1.7); cap(g, 700, y + 13, ok ? 'keep' : 'drop', ok ? C.green : RED, 40, LEFT); await wait(400); } },
    };
  });

  picture('mj-biases', (p, svg) => {
    let g = G(svg);
    return {
      async long() { show(judge(g, 130, 230, 1)); show(sheet(g, 330, 200, 180, 90, 2)); show(sheet(g, 620, 70, 220, 330, 11)); cap(g, 420, 345, 'short', C.mute, 32); cap(g, 730, 450, 'long', C.mute, 32); await wait(900); show(S('rect', { x: 602, y: 52, width: 256, height: 366, rx: 18, fill: 'none', stroke: C.green, 'stroke-width': 10 }, g)); },
      async family() { await clear(svg); g = G(svg); show(judge(g, 170, 230, 1.1)); for (const [i, [t, c]] of [['its own family', C.purple], ['another family', C.blue]].entries()) { const y = 130 + i * 200; const h = sheet(g, 470, y - 65, 130, 130, 5, i ? SKY : '#dccbea'); show(h); cap(g, 630, y + 12, t, c, 38, LEFT); } await wait(700); show(S('rect', { x: 455, y: 50, width: 160, height: 160, rx: 18, fill: 'none', stroke: C.green, 'stroke-width': 9 }, g)); },
      async drift() { await clear(svg); g = G(svg); line(g, 'M90 400 H870', C.mute, 4); const v = [250, 255, 245, 252, 248, 330, 335, 328, 333]; for (const [i, y] of v.entries()) { S('circle', { cx: 130 + i * 85, cy: y, r: 16, fill: i < 5 ? C.green : RED }, g); if (i === 4) { line(g, 'M512 80 V400', C.purple, 6); cap(g, 512, 62, 'update', C.purple, 34); } await wait(200); } cap(g, 480, 460, 'the same answers, a stricter judge', C.ink, 36); },
    };
  });

  picture('mj-count', (p, svg) => {
    const g = G(svg), Q = grid(g, 70, 70, 100, 10, 37, i => i < 77 ? C.green : '#d9b9b2'); let n;
    const ring = (i, c) => S('rect', { x: 70 + (i % 10) * 37 - 2, y: 70 + Math.floor(i / 10) * 37 - 2, width: 35, height: 35, rx: 7, fill: 'none', stroke: c, 'stroke-width': 5 }, g);
    return {
      async truth() { cap(g, 500, 105, '77 good', C.green, 44, LEFT); await wait(500); cap(g, 765, 105, '23 bad', '#a86f63', 44, LEFT); },
      async good() { for (const i of range(69)) { ring(i, C.ink); if (i % 3 === 0) await wait(36); } cap(g, 500, 190, 'passed: 69', C.ink, 42, LEFT); await wait(500); range(8).forEach(i => Q[69 + i].setAttribute('fill', '#a9cfc0')); cap(g, 765, 190, 'failed: 8', C.mute, 38, LEFT); },
      async badones() { for (const i of range(5)) { ring(77 + i * 4, RED); await wait(160); } cap(g, 500, 265, 'passed: 5', RED, 42, LEFT); },
      async total() { line(g, 'M500 300 H880', C.ink, 5); cap(g, 500, 360, '74', C.ink, 76, LEFT); cap(g, 610, 355, 'the judge', C.mute, 32, LEFT); await wait(1200); cap(g, 500, 440, '77', C.green, 76, LEFT); cap(g, 610, 435, 'the truth', C.mute, 32, LEFT); },
    };
  });

  picture('mj-more', (p, svg) => {
    let g = G(svg); const Y = v => 330 - (v - 74) * 45;
    return {
      async more() { line(g, `M80 ${Y(77)} H900`, C.green, 6); cap(g, 895, Y(77) - 18, 'the truth: 77', C.green, 32, RIGHT); cap(g, 90, 460, 'few items', C.mute, 30, LEFT); cap(g, 895, 460, 'many items', C.mute, 30, RIGHT); line(g, 'M80 415 H900', C.mute, 4); let i = 0; for (const o of [2.1, -1.9, 1.6, -1.3, 1.1, -.9, .7, -.5, .4, -.3, .2, -.15, .1, -.05]) { show(S('circle', { cx: 110 + i++ * 58, cy: Y(74 + o), r: 13, fill: C.purple }, g), 150); await wait(130); } },
      async bias() { line(g, `M80 ${Y(74)} H900`, C.purple, 6).setAttribute('stroke-dasharray', '14 10'); cap(g, 895, Y(74) + 50, 'the judge: 74', C.purple, 32, RIGHT); arrow(g, 840, Y(74) - 8, 840, Y(77) + 14, RED, 6); arrow(g, 840, Y(77) + 14, 840, Y(74) - 8, RED, 6); cap(g, 815, Y(75.3), 'bias', RED, 34, RIGHT); },
      async back() { await clear(svg); g = G(svg); cap(g, 170, 200, '74', C.purple, 100); cap(g, 170, 255, 'counted', C.mute, 32); arrow(g, 270, 170, 640, 170, C.dark, 8); cap(g, 455, 90, 'passes 90% of the good', C.green, 30); cap(g, 455, 130, 'and 20% of the bad', RED, 30); await wait(1700); cap(g, 770, 200, '77', C.green, 100); cap(g, 770, 255, 'corrected', C.mute, 32); await wait(500); range(5).forEach(i => show(person(g, 300 + i * 90, 390, .7))); },
      async recap() { await clear(svg); g = G(svg); grid(g, 130, 170, 8, 4, 70, () => C.green); cap(g, 265, 130, 'good, and failed', C.green, 34); cap(g, 265, 370, '8', C.ink, 70); grid(g, 560, 170, 5, 4, 70, () => RED); cap(g, 695, 130, 'bad, and passed', RED, 34); cap(g, 695, 370, '5', C.ink, 70); },
      async next() { await clear(svg); g = G(svg); show(person(g, 280, 260, 1.8)); show(person(g, 680, 260, 1.8, C.blue)); cap(g, 480, 270, '=', C.mute, 90); cap(g, 480, 170, '?', C.orange, 90); },
    };
  });

  picture('mj-yourself', (p, svg) => {
    const g = G(svg);
    sliders(p, [['Truly good', 0, 100, 1, 77], ['Good ones it passes', 50, 100, 1, 90], ['Bad ones it passes', 0, 45, 1, 20]], ([t, a, b]) => {
      g.textContent = ''; const q = t * a / 100 + (100 - t) * b / 100, back = (q - b) / (a - b) * 100; [['the truth', t, C.green], ['the judge counts', q, C.purple], ['worked back', back, C.blue]].forEach(([n, v, c], i) => { const y = 55 + i * 118; T(g, 330, y + 52, n, 34, c, RIGHT); box(g, 355, y, 440, 76, TRACK); box(g, 355, y, Math.max(1, 4.4 * v), 76, c); T(g, 815, y + 54, v.toFixed(0), 48, c, LEFT); });
      const d = Math.round(q) - t; say(p, d ? 'The judge is ' + Math.abs(d) + (d < 0 ? ' below' : ' above') + ' the truth. With its two rates the truth can be worked out again.' : 'Here the two kinds of mistake happen to be equally many.'); return [t + ' of 100', a + '%', b + '%'];
    }, '80%'); return { play: stay(p) };
  });
})();
