// Pictures for "What is a benchmark number worth?". The numbers are from chapter 8, sections 1 and 2.
(function () {
  const { C, S, G, T, fade, hide, pop, chip, wait, tween, picture } = PLAY.film, { LEFT, RIGHT, BOLD, RED, clear, show, box, wide, stay, arrow, line, range } = PLAY.film.post, { MINT, PINK, SKY, SAND, TRACK, GREY } = PLAY.film.run, { cap, grid, span, scale, mark, sheet, curve, sliders, say } = PLAY.film.eval;

  picture('bm-averages', (p, svg) => {
    let g = G(svg);
    const both = h => { cap(h, 60, 60, '1,000 easy lookups', C.blue, 34, LEFT); grid(h, 60, 85, 1000, 50, 10.4, i => i % 20 === 7 ? PINK : C.blue); cap(h, 925, 60, '20 hard questions', C.orange, 34, PLAY.film.post.RIGHT); grid(h, 700, 85, 20, 5, 42, i => i % 10 < 3 ? C.orange : '#f0c9b4'); cap(h, 320, 345, '95%', C.blue, 60); cap(h, 805, 345, '30%', C.orange, 60); };
    return {
      async groups() { both(g); },
      async micro() { await clear(svg); g = G(svg); cap(g, 60, 70, 'every question counts the same', C.mute, 32, LEFT); show(box(g, 60, 110, 823, 90, C.blue)); show(box(g, 885, 110, 17, 90, C.orange, { rx: 3 })); cap(g, 460, 168, '1,000', '#fff', 40); cap(g, 893, 240, '20', C.orange, 34); await wait(1200); cap(g, 480, 390, '94%', C.ink, 120); cap(g, 480, 455, 'micro-average', C.mute, 34); },
      async macro() { await clear(svg); g = G(svg); cap(g, 60, 70, 'every category counts the same', C.mute, 32, LEFT); for (const [i, [t, c]] of [['95%', C.blue], ['30%', C.orange]].entries()) { show(box(g, 60 + i * 425, 110, 415, 90, c)); cap(g, 267 + i * 425, 172, t, '#fff', 48); await wait(400); } await wait(600); cap(g, 480, 390, '62.5%', C.ink, 120); cap(g, 480, 455, 'macro-average', C.mute, 34); },
    };
  });

  picture('bm-says', (p, svg) => {
    let g = G(svg);
    return {
      async mix() { cap(g, 480, 70, '94%', C.blue, 64); const q = grid(g, 90, 110, 156, 26, 30, i => i % 17 === 4 ? RED : C.blue); q.forEach(hide); for (const [i, r] of q.entries()) { r.op = 0; fade(r, 1, 120).catch(() => {}); if (i % 4 === 0) await wait(38); } cap(g, 480, 390, 'on this mix of traffic', C.mute, 36); },
      async kinds() { await clear(svg); g = G(svg); cap(g, 480, 70, '62.5%', C.green, 64); const b = []; for (const [i, [t, h, c]] of [['easy', 285, C.blue], ['hard', 90, C.orange]].entries()) { show(box(g, 250 + i * 270, 400 - h, 190, h, c)); cap(g, 345 + i * 270, 445, t, c, 36); } await wait(1900); const n = G(g); for (const i of range(5)) { show(chip(n, 110, 380 - i * 58, '+ easy', { size: 27, w: 140, fill: SKY })); await wait(230); } cap(g, 850, 300, 'the same', C.green, 36); },
      async hides() { await clear(svg); g = G(svg); const V = [92, 95, 94, 21, 96, 93]; show(box(g, 100, 110, 760, 290, C.dark)); cap(g, 480, 285, 'one average', '#fff', 60); await wait(1700); g.textContent = ''; for (const [i, v] of V.entries()) { show(box(g, 105 + i * 128, 400 - v * 3, 108, v * 3, v < 50 ? RED : C.green)); cap(g, 159 + i * 128, 445, 'ABCDEF'[i], v < 50 ? RED : C.ink, 38); } },
    };
  });

  picture('bm-validity', (p, svg) => {
    let g = G(svg);
    return {
      async options() { const O = range(4).map(i => { const h = chip(g, 270 + (i % 2) * 420, 160 + Math.floor(i / 2) * 170, 'option ' + 'ABCD'[i], { size: 40, w: 330, fill: '#fff', stroke: C.blue }); show(h); return h; }); await wait(1400); for (const i of [1, 3, 0]) { O[i].rect.setAttribute('fill', PINK); line(g, `M${O[i].pos.x - 150} ${O[i].pos.y} h300`, RED, 7); await wait(450); } O[2].rect.setAttribute('fill', MINT); },
      async puzzle() { await clear(svg); g = G(svg); for (const [i, t] of ['a familiar puzzle', 'this question'].entries()) { const x = 110 + i * 420; show(box(g, x, 90, 320, 250, '#fff', { stroke: '#cbbf9f', 'stroke-width': 3 })); range(9).forEach(k => S('circle', { cx: x + 80 + (k % 3) * 80, cy: 145 + Math.floor(k / 3) * 70, r: 23, fill: (k * 5) % 3 ? C.gold : C.purple }, g)); cap(g, x + 160, 390, t, C.mute, 34); await wait(700); } cap(g, 480, 225, '=', C.ink, 66); await wait(400); cap(g, 480, 480, 'recognised, not reasoned', C.orange, 38); },
      async use() { await clear(svg); g = G(svg); cap(g, 250, 70, 'on the benchmark', C.mute, 34); cap(g, 710, 70, 'in use', C.mute, 34); line(g, 'M70 420 H430 M530 420 H890', C.mute, 4); await wait(2600); await curve(g, 'M90 380 L200 320 L310 210 L410 130', C.green, 900); await curve(g, 'M550 330 L660 335 L770 328 L870 332', RED, 900); },
    };
  });

  picture('bm-ceiling', (p, svg) => {
    let g = G(svg); const X = v => 100 + (v - 94) * 125, V = [[97, 'A', C.blue], [98, 'B', C.orange], [98.4, 'C', C.green]];
    return {
      async three() { scale(g, 420, 94, 100, 1, X, '%'); line(g, `M${X(100)} 60 V420`, C.ink, 6); for (const [i, [v, n, c]] of V.entries()) { const y = 120 + i * 100; cap(g, 60, y + 12, n, c, 44); show(S('circle', { cx: X(v), cy: y, r: 17, fill: c }, g)); cap(g, X(v), y - 28, v + '%', c, 32); await wait(500); } },
      async ranges() { for (const [i, [v, , c]] of V.entries()) { show(span(g, 120 + i * 100, v - 1.2, v, v + 1.2, X, c)); await wait(400); } await wait(900); const b = box(g, X(97.2), 65, X(98.2) - X(97.2), 350, C.gold, { 'fill-opacity': .28, rx: 0 }); show(b); },
      async shuffle() { await clear(svg); g = G(svg); scale(g, 420, 94, 100, 1, X, '%'); const W = [[98.3, 97.6], [97.4, 98.5], [97.9, 97.1]], D = V.map(([v, n, c], i) => { cap(g, 60, 132 + i * 100, n, c, 44); return [v, S('circle', { cx: X(v), cy: 120 + i * 100, r: 19, fill: c }, g)]; }); let at = D.map(d => d[0]); for (const k of [0, 1]) { const from = at.slice(); await tween(800, t => D.forEach(([, e], i) => e.setAttribute('cx', X(from[i] + (W[i][k] - from[i]) * t)))); at = W.map(w => w[k]); await wait(700); } },
      async flat() { await clear(svg); g = G(svg); line(g, 'M90 90 H870', C.ink, 6); cap(g, 480, 65, '100%', C.mute, 30); await curve(g, 'M90 430 C200 300 300 130 480 112 C600 103 740 101 870 100', C.blue, 1400); cap(g, 680, 200, 'saturated', C.orange, 48); },
    };
  });

  picture('bm-causes', (p, svg) => {
    let g = G(svg);
    const pair = (a, b, ca, cb, da, db) => Promise.all([curve(g, da, ca, 900), curve(g, db, cb, 900)]).then(() => { cap(g, 250, 460, a, ca, 34); cap(g, 710, 460, b, cb, 34); }), axes = () => line(g, 'M70 400 H430 M530 400 H890', C.mute, 4);
    return {
      async cause(n) {
        if (+n) { await clear(svg); g = G(svg); } cap(g, 480, 60, ['1. the models got better', '2. the labels are noisy', '3. the test leaked'][+n], C.ink, 40);
        if (+n === 1) { line(g, 'M70 120 H480', C.ink, 5); cap(g, 530, 130, '100%', C.mute, 28); await curve(g, 'M70 380 C160 260 240 180 480 172', C.blue, 900); await wait(900); show(sheet(g, 620, 150, 250, 220, 0)); cap(g, 745, 215, 'answer: right', C.green, 32); cap(g, 745, 275, 'key: wrong', RED, 32); mark(g, 745, 325, false, 1.3); return; }
        axes(); await pair('this benchmark', 'new tasks', C.blue, +n ? RED : C.green, 'M90 360 L200 290 L310 200 L410 130', +n ? 'M550 330 L660 333 L770 327 L870 331' : 'M550 370 L660 300 L770 220 L870 150');
      },
      async recap() { await clear(svg); g = G(svg); const X = v => 100 + (v - 94) * 125; line(g, `M${X(100)} 60 V420`, C.ink, 6); [[97, C.blue], [98, C.orange], [98.4, C.green]].forEach(([v, c], i) => span(g, 130 + i * 110, v - 1.2, v, v + 1.2, X, c)); },
      async next() { await clear(svg); g = G(svg); show(sheet(g, 200, 120, 210, 260, 7)); cap(g, 305, 435, 'the test', C.ink, 36); for (const i of range(5)) { const d = S('circle', { cx: 430, cy: 190 + i * 35, r: 10, fill: C.blue }, g); tween(900, k => { d.setAttribute('cx', 430 + 230 * k); }).catch(() => {}); await wait(260); } cap(g, 760, 290, '?', C.orange, 120); },
    };
  });

  picture('bm-yourself', (p, svg) => {
    const g = G(svg);
    sliders(p, [['Easy questions', 0, 1000, 10, 1000], ['Hard questions', 10, 500, 10, 20], ['Easy, right', 0, 100, 5, 95], ['Hard, right', 0, 100, 5, 30]], ([a, b, x, y]) => {
      g.textContent = ''; const mi = (a * x + b * y) / (a + b), ma = (x + y) / 2, W = 840 * a / (a + b); if (W > 2) box(g, 60, 60, W, 80, C.blue, { rx: 4 }); box(g, 60 + W, 60, 840 - W, 80, C.orange, { rx: 4 }); T(g, 60, 180, 'easy', 28, C.blue, LEFT); T(g, 900, 180, 'hard', 28, C.orange, RIGHT);
      [['micro-average', mi, 270, C.ink], ['macro-average', ma, 690, C.green]].forEach(([t, v, at, c]) => { T(g, at, 320, v.toFixed(1) + '%', 86, c, BOLD); T(g, at, 370, t, 32, C.mute, BOLD); });
      say(p, 'Add easy questions: the micro-average moves, and the macro-average stays where it is.'); return [a, b, x + '%', y + '%'];
    }); return { play: stay(p) };
  });
})();
