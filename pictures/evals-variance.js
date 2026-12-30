// Pictures for "A score is an estimate". The numbers are from chapter 8, section 8.
(function () {
  const { C, S, G, T, fade, hide, pop, chip, wait, tween, picture } = PLAY.film, { LEFT, RIGHT, BOLD, RED, clear, show, box, wide, stay, arrow, line, range } = PLAY.film.post, { MINT, PINK, SKY, SAND, TRACK, GREY } = PLAY.film.run, { cap, person, grid, span, scale, mark, sheet, curve, say } = PLAY.film.eval, { el } = PLAY;

  picture('va-runs', (p, svg) => {
    const g = G(svg), X = v => 130 + (v - 68) * 88;
    return {
      async five() { scale(g, 400, 68, 76, 1, X); await wait(2300); for (const v of [71, 73, 70, 74, 72]) { const c = S('circle', { cx: X(v), cy: 100, r: 19, fill: C.blue }, g); cap(g, X(v), 315, String(v), C.blue, 36); await tween(320, k => c.setAttribute('cy', 100 + 260 * k)); await wait(330); } },
      async new() { await wait(1600); const h = G(g); S('circle', { cx: X(73), cy: 210, r: 24, fill: C.orange }, h); T(h, X(73), 165, '73, the new one', 34, C.orange, BOLD); await show(h); },
      async repeat() { show(box(g, X(70) - 25, 262, X(74) - X(70) + 50, 125, C.blue, { 'fill-opacity': .15 })); cap(g, X(72), 500, 'run to run', C.blue, 38); },
    };
  });

  picture('va-sample', (p, svg) => {
    let g = G(svg); const paint = i => (i * 53 + 7) % 100 < 85 ? C.green : '#e3a598';
    return {
      async draw() { cap(g, 260, 50, 'the pool', C.mute, 32); const Q = grid(g, 60, 75, 260, 20, 20, paint); await wait(1200); for (const [k, s] of [3, 11, 17].entries()) { const y = 85 + k * 125, pick = range(24).map(i => (i * (s * 2 + 9) + s * 13) % 260); pick.forEach(i => Q[i].setAttribute('stroke', C.ink)); pick.forEach(i => Q[i].setAttribute('stroke-width', 3)); await wait(400); grid(g, 540, y, 24, 12, 21, i => paint(pick[i])); arrow(g, 475, y + 21, 525, y + 21, C.dark, 5); cap(g, 805, y + 32, pick.filter(i => paint(i) === C.green).length + ' right', C.ink, 30, LEFT); await wait(500); pick.forEach(i => Q[i].removeAttribute('stroke')); } },
      async wobble() { await clear(svg); g = G(svg); line(g, 'M80 390 H880', C.mute, 4); await curve(g, 'M100 388 C300 385 360 90 480 90 C600 90 660 385 860 388', C.blue, 1300); arrow(g, 480, 240, 590, 240, C.orange, 7); arrow(g, 480, 240, 370, 240, C.orange, 7); cap(g, 480, 450, 'standard error', C.orange, 42); },
    };
  });

  picture('va-interval', (p, svg) => {
    const g = G(svg), X = v => 110 + (v - 75) * 37;
    return {
      async right() { grid(g, 60, 45, 300, 50, 16.8, i => (i * 53) % 300 < 255 ? C.green : '#e3a598'); await wait(700); cap(g, 480, 210, '255 of 300: 85%', C.ink, 48); },
      async range() { scale(g, 420, 75, 95, 5, X, '%'); const s = span(g, 350, 81, 85, 89, X, C.blue, 11); await show(s); await wait(400); cap(g, X(81), 310, '81', C.blue, 44); cap(g, X(89), 310, '89', C.blue, 44); cap(g, X(85), 310, '85', C.ink, 44); },
    };
  });

  picture('va-many', (p, svg) => {
    let g = G(svg); const X = v => 545 + v * 16, R = [[20, 16, RED], [100, 7, C.orange], [300, 4, C.blue], [1000, 2.2, C.green]];
    return {
      async twenty() { cap(g, 60, 60, '20 questions', C.ink, 38, LEFT); grid(g, 60, 85, 20, 10, 34, i => i % 7 === 3 ? '#e3a598' : C.green); cap(g, 480, 290, '85% ± ?', C.orange, 96); },
      async widths() { await clear(svg); g = G(svg); line(g, `M${X(0)} 40 V430`, C.mute, 4); for (const [i, [n, w, c]] of R.entries()) { const y = 85 + i * 100; cap(g, 230, y + 14, n.toLocaleString('en'), C.ink, 44, RIGHT); if (i < 1) cap(g, 230, 40, 'questions', C.mute, 28, RIGHT); show(span(g, y, -w, 0, w, X, c, 11)); cap(g, 835, y + 14, '± ' + w, c, 38, LEFT); await wait(i ? 1150 : 2500); } },
      async four() { await clear(svg); g = G(svg); const Z = v => 690 + v * 26; for (const [i, [t, w, c]] of [['', 6, C.orange], ['', 3, C.green]].entries()) { const y = 150 + i * 210; grid(g, 60, y - (i ? 74 : 37), i ? 64 : 16, i ? 16 : 8, i ? 22 : 22, () => c); cap(g, 60, y + (i ? 60 : 50), i ? 'four times the questions' : 'some questions', C.mute, 30, LEFT); show(span(g, y - 10, -w, 0, w, Z, c, 12)); await wait(900); } cap(g, 690, 440, 'half the range', C.green, 38); },
    };
  });

  picture('va-noise', (p, svg) => {
    let g = G(svg); const V = [0, 60, -40, 20, 90, 10, -70, 50, -20, 75, -55, 30];
    return {
      async moves() { line(g, 'M80 400 H880', C.mute, 4); cap(g, 90, 460, 'every change you make', C.mute, 32, LEFT); const P = V.map((v, i) => [100 + i * 69, 230 - v * 1.6]); for (const i of range(11)) { line(g, `M${P[i].join(' ')} L${P[i + 1].join(' ')}`, C.orange, 7); S('circle', { cx: P[i + 1][0], cy: P[i + 1][1], r: 12, fill: C.orange }, g); await wait(260); } },
      async team() { line(g, 'M90 230 H880', C.green, 7); cap(g, 885, 384, 'the real score', C.green, 30, RIGHT); await wait(700); range(3).forEach(i => show(person(g, 640 + i * 100, 465, .7, [C.blue, C.purple, C.orange][i]))); },
      async recap() { await clear(svg); g = G(svg); const X = v => 110 + (v - 60) * 32; scale(g, 420, 60, 84, 4, X); show(span(g, 150, 64, 71, 78, X, C.blue)); cap(g, X(71), 115, '71', C.blue, 44); show(span(g, 300, 67, 74, 81, X, C.green)); cap(g, X(74), 265, '74', C.green, 44); },
      async next() { await clear(svg); g = G(svg); for (const [i, [t, ok]] of [['a proportion', 1], ['a median', 0], ['a ratio', 0]].entries()) { const y = 110 + i * 130; show(chip(g, 330, y, t, { size: 42, w: 380, fill: ok ? MINT : SAND })); cap(g, 640, y + 20, ok ? '±' : '?', ok ? C.green : C.orange, 72); await wait(450); } },
    };
  });

  picture('va-yourself', (p, svg) => {
    const g = G(svg), X = v => 80 + (v - 40) * 13.4; let H = [], n = 20, last = 0;
    const b = p.frame.appendChild(el('div', 'play', '<label>Questions <select><option>20</option><option>100</option><option>300</option><option>1000</option></select></label> <button>Draw a set</button> <button>Draw 50</button>')); b.style.cssText = 'left:3%;right:3%;top:87%;font:17px system-ui,sans-serif;align-items:center'; const s = b.querySelector('select'), [one, many] = b.querySelectorAll('button'); [s, one, many].forEach(e => (e.style.cssText = 'font:600 16px system-ui,sans-serif;min-height:42px;padding:0 12px'));
    const draw = k => { for (const _ of range(k)) { last = range(n).filter(() => Math.random() < .85).length / n * 100; H.push(last); } paint(); }; s.onchange = () => { n = +s.value; H = []; paint(); }; one.onclick = () => { one.blur(); draw(1); }; many.onclick = () => { many.blur(); draw(50); };
    function paint() { g.textContent = ''; scale(g, 400, 40, 100, 10, X, '%'); line(g, `M${X(85)} 60 V400`, C.green, 5); T(g, X(85), 45, 'the truth: 85%', 28, C.green, BOLD); const c = {}; H.forEach(v => { const k = Math.round(v); c[k] = (c[k] || 0) + 1; S('circle', { cx: X(k), cy: 390 - Math.min(c[k], 40) * (H.length > 120 ? 6 : 9), r: 6, fill: C.blue, 'fill-opacity': .7 }, g); }); say(p, H.length ? (H.length === 1 ? 'This set gave ' + last.toFixed(0) + '%. Draw more.' : 'The same model every time. The scores run from ' + Math.min(...H).toFixed(0) + '% to ' + Math.max(...H).toFixed(0) + '%.') : 'The model is truly right 85% of the time. What score does a set of ' + n + ' questions give?'); }
    paint(); return { play: stay(p) };
  });
})();
