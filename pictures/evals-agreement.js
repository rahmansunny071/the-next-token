// Pictures for "Do two graders agree?". The numbers are from chapter 8, section 5.
(function () {
  const { C, S, G, T, fade, hide, pop, chip, wait, tween, picture } = PLAY.film, { LEFT, RIGHT, BOLD, RED, clear, show, box, wide, stay, arrow, line, range } = PLAY.film.post, { MINT, PINK, SKY, SAND, TRACK, GREY } = PLAY.film.run, { cap, person, grid, judge, mark, sheet, sliders, say } = PLAY.film.eval;

  picture('ag-sounds', (p, svg) => {
    let g = G(svg);
    return {
      async agree() { show(person(g, 100, 170, 1.2)); show(person(g, 100, 370, 1.2, C.blue)); for (const i of range(20)) { const bad = i % 7 === 5 || i === 16; [120, 320].forEach((y, k) => box(g, 190 + i * 36, y, 30, 80, bad && k ? '#e3a598' : C.green, { rx: 5 })); if (!bad) line(g, `M${205 + i * 36} 210 V310`, C.mute, 4); await wait(50); } cap(g, 480, 478, '85% the same', C.ink, 44); },
      async pass() { await clear(svg); g = G(svg); for (const [i, c] of [C.orange, C.blue].entries()) { const y = 140 + i * 190; show(person(g, 110, y, 1.3, c)); box(g, 210, y - 45, 670, 90, '#e3a598'); await wide(box(g, 210, y - 45, 1, 90, C.green), 603, 700); cap(g, 500, y + 15, 'passes 90%', '#fff', 40); } },
    };
  });

  picture('ag-chance', (p, svg) => {
    const g = G(svg), X = 90, Y = 60, W = 360; let a, b;
    return {
      async bothpass() { S('rect', { x: X, y: Y, width: W, height: W, fill: TRACK }, g); cap(g, X + W * .45, Y + W + 45, 'one passes', C.orange, 30); const t = T(G(g, X - 25, Y + W * .45), 0, 0, 'the other passes', 30, C.blue, BOLD); t.setAttribute('transform', 'rotate(-90)'); await wait(700); a = box(g, X, Y, 1, W * .9, C.green, { rx: 0 }); await wide(a, W * .9, 800); cap(g, X + W * .45, Y + W * .48, '81%', '#fff', 64); cap(g, 520, 130, 'both pass', C.green, 38, LEFT); cap(g, 890, 130, '81%', C.green, 44, RIGHT); },
      async bothfail() { b = box(g, X + W * .9, Y + W * .9, W * .1, W * .1, C.dark, { rx: 0 }); await show(b); cap(g, 520, 215, 'both fail', C.dark, 38, LEFT); cap(g, 890, 215, '1%', C.dark, 44, RIGHT); },
      async floor() { line(g, 'M520 250 H890', C.ink, 5); cap(g, 890, 345, '82%', C.ink, 90, RIGHT); cap(g, 890, 400, 'from nothing', C.orange, 38, RIGHT); },
    };
  });

  picture('ag-kappa', (p, svg) => {
    let g = G(svg); const X = v => 90 + v * 7.8;
    return {
      async scale() { box(g, X(0), 190, 780, 110, '#fff', { stroke: C.ink, 'stroke-width': 5 }); await wide(box(g, X(0), 190, 1, 110, GREY), 82 * 7.8, 900); cap(g, X(41), 260, 'chance: 82%', '#fff', 42); await wait(400); cap(g, X(82), 360, '0', C.ink, 50); cap(g, X(100), 360, '1', C.ink, 50); cap(g, X(91), 400, 'kappa', C.green, 34); },
      async won() { await wait(2600); show(box(g, X(82), 190, 3 * 7.8, 110, C.green, { rx: 0 })); line(g, `M${X(83.5)} 180 V120`, C.green, 6); cap(g, X(83.5), 100, '85%', C.green, 46); },
      async value() { await clear(svg); g = G(svg); cap(g, 260, 110, 'agreement', C.mute, 34); cap(g, 260, 250, '85%', C.ink, 110); cap(g, 700, 110, 'kappa', C.mute, 34); cap(g, 700, 250, '0.17', C.orange, 110); await wait(1300); box(g, 140, 350, 680, 40, TRACK); wide(box(g, 140, 350, 1, 40, C.orange), 116, 700); cap(g, 140, 440, 'ignoring each other', C.mute, 30, LEFT); cap(g, 820, 440, 'perfect', C.mute, 30, RIGHT); },
    };
  });

  picture('ag-reading', (p, svg) => {
    let g = G(svg); const X = v => 90 + v * 780, zone = (a, b, c, t) => { show(box(g, X(a), 170, X(b) - X(a), 110, c, { rx: 0 })); cap(g, X((a + b) / 2), 238, t, '#fff', 34); [a, b].forEach(v => cap(g, X(v), 330, String(v), C.mute, 30)); };
    return {
      async strong() { box(g, X(0), 170, 780, 110, TRACK, { rx: 0 }); zone(.8, 1, C.green, 'strong'); await wait(1500); zone(.6, .8, C.blue, 'usable'); },
      async low() { zone(0, .4, RED, 'ambiguous rubric'); },
      async rubric() { await clear(svg); g = G(svg); show(sheet(g, 370, 60, 220, 270, 0)); cap(g, 480, 215, 'rubric', RED, 42); show(person(g, 150, 210, 1.5)); show(person(g, 810, 210, 1.5, C.blue)); arrow(g, 360, 190, 245, 190, C.dark, 6); arrow(g, 600, 190, 715, 190, C.dark, 6); await wait(500); mark(g, 150, 340, true, 2); mark(g, 810, 340, false, 2); await wait(1800); cap(g, 480, 460, 'the rubric is the problem', RED, 40); },
    };
  });

  picture('ag-yardstick', (p, svg) => {
    let g = G(svg);
    const row = async (y, a, b, v, c) => { show(a === 'judge' ? judge(g, 110, y, .8) : person(g, 110, y, 1.1)); show(person(g, 240, y, 1.1, C.blue)); box(g, 340, y - 38, 440, 76, TRACK); await wide(box(g, 340, y - 38, 1, 76, c), v * 4.4, 800); cap(g, 800, y + 20, v + '%', c, 52, LEFT); };
    return {
      async judge() { await row(150, 'judge', 'p', 82, C.purple); cap(g, 560, 240, 'is that good?', C.mute, 32); },
      async people() { await wait(500); await row(350, 'p', 'p', 84, C.green); cap(g, 560, 440, 'the yardstick', C.green, 36); },
      async recap() { await clear(svg); g = G(svg); range(2).forEach(k => { show(person(g, 110, 150 + k * 190, 1.2, k ? C.blue : C.orange)); range(10).forEach(i => box(g, 210 + i * 68, 105 + k * 190, 58, 90, i === (k ? 7 : 3) ? '#e3a598' : C.green, { rx: 8 })); }); },
      async next() { await clear(svg); g = G(svg); show(chip(g, 220, 220, 'a question', { size: 38, w: 280, fill: SKY })); for (const i of range(4)) { const y = 85 + i * 95; arrow(g, 380, 220, 600, y, C.dark, 5); mark(g, 670, y, i !== 2, 1.8); await wait(400); } },
    };
  });

  picture('ag-yourself', (p, svg) => {
    const g = G(svg);
    sliders(p, [['One passes', 0, 100, 5, 90], ['The other passes', 0, 100, 5, 90], ['They agree', 0, 100, 1, 85]], ([a, b, o]) => {
      g.textContent = ''; const x = a / 100, y = b / 100, lo = Math.abs(x + y - 1) * 100, hi = 100 - Math.abs(a - b), ob = Math.min(hi, Math.max(lo, o)), e = (x * y + (1 - x) * (1 - y)) * 100, k = e > 99.999 ? 1 : (ob - e) / (100 - e), X = v => 90 + v * 7.8;
      box(g, 90, 80, 780, 90, '#fff', { stroke: C.ink, 'stroke-width': 4 }); box(g, 90, 80, Math.max(1, e * 7.8), 90, GREY, { rx: 0 }); if (ob > e) box(g, X(e), 80, (ob - e) * 7.8, 90, C.green, { rx: 0 }); line(g, `M${X(ob)} 65 V185`, C.ink, 7); T(g, 90, 230, 'agreement by chance: ' + e.toFixed(0) + '%', 32, C.mute, LEFT); T(g, 480, 355, k.toFixed(2), 100, k > .8 ? C.green : k > .4 ? C.blue : RED, BOLD); T(g, 480, 400, 'kappa', 32, C.mute, BOLD);
      say(p, k <= 0.005 ? 'No better than chance.' : k > .8 ? 'Strong agreement.' : k >= .6 ? 'Usable.' : k < .4 ? 'Hardly above chance. Look at the rubric first.' : 'Between ambiguous and usable.'); return [a + '%', b + '%', ob.toFixed(0) + '%'];
    }, '80%'); return { play: stay(p) };
  });
})();
