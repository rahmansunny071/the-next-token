// Pictures for "Is the new one really better?". The numbers are from chapter 8, section 10.
(function () {
  const { C, S, G, T, fly, fade, hide, pop, chip, wait, tween, picture } = PLAY.film, { LEFT, RIGHT, BOLD, RED, clear, show, box, wide, stay, arrow, line, range } = PLAY.film.post, { MINT, PINK, SKY, SAND, TRACK, GREY } = PLAY.film.run, { cap, grid, span, scale, mark, sheet, sliders, say } = PLAY.film.eval;
  const N = 24, EASY = i => i < 11, HARD = i => i > 17, A = i => EASY(i) || !HARD(i) && i % 5 !== 1, B = i => EASY(i) || !HARD(i) && i % 5 === 1, BAD = '#e3a598';

  picture('pa-overlap', (p, svg) => {
    const g = G(svg), X = v => 110 + (v - 60) * 30;
    return {
      async two() { scale(g, 410, 60, 85, 5, X); for (const [i, [v, n, c]] of [[74, 'A', C.blue], [71, 'B', C.orange]].entries()) { const y = 130 + i * 140; cap(g, 60, y + 16, n, c, 52); show(span(g, y, v - 5, v, v + 5, X, c, 11)); cap(g, X(v), y - 32, String(v), c, 46); await wait(800); } },
      async over() { show(box(g, X(69), 70, X(76) - X(69), 290, C.gold, { 'fill-opacity': .32, rx: 0 })); },
      async throws() { await wait(400); const b = box(g, 200, 215, 560, 90, RED); show(b); cap(g, 480, 275, 'not a conclusion', '#fff', 48); },
    };
  });

  const strips = (g, both) => { const R = [A, B].map((f, k) => { cap(g, 45, 160 + k * 130, 'AB'[k], k ? C.orange : C.blue, 48); return range(N).map(i => box(g, 90 + i * 35, 105 + k * 130, 30, 80, f(i) ? C.green : BAD, { rx: 5 })); }); return R; };
  picture('pa-shared', (p, svg) => {
    const g = G(svg); let R;
    return {
      async easy() { R = strips(g); R.flat().forEach(r => fade(r, .35, 10)); await wait(200); R.forEach(r => r.forEach((e, i) => EASY(i) && fade(e, 1, 300))); cap(g, 280, 385, 'easy', C.green, 42); },
      async hard() { R.forEach(r => r.forEach((e, i) => HARD(i) && fade(e, 1, 300))); cap(g, 825, 385, 'hard', RED, 42); },
      async nothing() { for (const f of [EASY, HARD]) R.forEach(r => r.forEach((e, i) => f(i) && e.setAttribute('fill', TRACK))); R.forEach(r => r.forEach((e, i) => !EASY(i) && !HARD(i) && fade(e, 1, 300))); await wait(500); cap(g, 600, 385, 'the rest', C.ink, 42); },
    };
  });

  picture('pa-diff', (p, svg) => {
    let g = G(svg);
    return {
      async cancel() { const R = strips(g); cap(g, 45, 425, '−', C.ink, 56); await wait(1500); for (const i of range(N)) { const d = A(i) - B(i); if (d) box(g, 90 + i * 35, 365, 30, 80, d > 0 ? C.blue : C.orange, { rx: 5 }); else cap(g, 105 + i * 35, 418, '0', C.mute, 34); if (!d) R.forEach(r => fade(r[i], .3, 200)); await wait(110); } },
      async left() { await clear(svg); g = G(svg); for (const [i, [n, t, c]] of [[24, 'A alone', C.blue], [15, 'B alone', C.orange]].entries()) { const y = 90 + i * 180; grid(g, 60, y, n, 24, 27, () => c).forEach(r => r.setAttribute('height', 90)); cap(g, 740, y + 40, t, c, 36, LEFT); cap(g, 740, y + 95, String(n), c, 56, LEFT); await wait(1400); } cap(g, 60, 460, '39 questions', C.ink, 42, LEFT); },
    };
  });

  picture('pa-narrow', (p, svg) => {
    const g = G(svg), X = v => 390 + v * 40;
    return {
      async wide() { scale(g, 390, -5, 10, 5, X); cap(g, 60, 80, 'as two separate scores', C.mute, 28, LEFT); show(span(g, 130, 3 - 7.1, 3, 3 + 7.1, X, C.orange, 11)); await wait(1500); cap(g, 890, 85, '± 7.1', C.orange, 44, RIGHT); },
      async narrow() { cap(g, 60, 230, 'question by question', C.mute, 28, LEFT); show(span(g, 280, 3 - 4.1, 3, 3 + 4.1, X, C.green, 11)); await wait(1200); cap(g, 890, 235, '± 4.1', C.green, 44, RIGHT); },
      async zero() { line(g, `M${X(0)} 45 V390`, RED, 7); cap(g, X(0), 480, 'no difference', RED, 36); },
    };
  });

  const toss = (g, y, n, k, c) => range(n).map(i => { const b = G(g, 75 + (i % 20) * 43, y + Math.floor(i / 20) * 48); S('circle', { r: 19, fill: i < k ? c : TRACK, stroke: i < k ? 'none' : '#cbbf9f', 'stroke-width': 3 }, b); return b; });
  picture('pa-coins', (p, svg) => {
    let g = G(svg);
    return {
      async forty() { const t = toss(g, 110, 40, 26, C.green); t.forEach(hide); for (const b of t) { show(b, 120); await wait(35); } cap(g, 60, 245, 'the new one wins 26 of 40', C.green, 40, LEFT); },
      async coin() { await wait(2600); cap(g, 60, 375, 'by chance:', C.mute, 40, LEFT); cap(g, 300, 385, '8%', C.orange, 84, LEFT); await wait(600); cap(g, 520, 375, 'not convincing', C.orange, 40, LEFT); },
      async strong() { await clear(svg); g = G(svg); toss(g, 110, 40, 34, C.green); cap(g, 60, 245, '34 of 40', C.green, 40, LEFT); await wait(700); cap(g, 60, 375, 'by chance:', C.mute, 40, LEFT); cap(g, 300, 385, '1 in 100,000', C.ink, 70, LEFT); },
      async size() { await clear(svg); g = G(svg); const Q = grid(g, 60, 70, 300, 30, 28, () => TRACK); await wait(300); range(40).forEach(i => Q[(i * 7 + 3) % 300].setAttribute('fill', C.green)); cap(g, 480, 420, '40 of the 300 questions', C.green, 42); },
      async recap() { await clear(svg); g = G(svg); const R = strips(g); await wait(500); R.forEach(r => r.forEach((e, i) => A(i) === B(i) && fade(e, .15, 400))); },
      async next() { await clear(svg); g = G(svg); show(chip(g, 480, 170, 'I am 99% sure', { size: 58, w: 560, fill: SKY })); await wait(700); mark(g, 480, 340, false, 3.2); },
    };
  });

  const tail = k => { let s = 0, c = 1; const L = [1]; for (let i = 1; i <= 40; i++) { c = c * (41 - i) / i; L.push(c); } for (let i = Math.max(k, 40 - k); i <= 40; i++) s += L[i]; return Math.min(1, (k === 20 ? 1 : 2 * s / 2 ** 40)); };
  picture('pa-yourself', (p, svg) => {
    const g = G(svg);
    sliders(p, [['Wins of the new one, of 40', 0, 40, 1, 26]], ([k]) => {
      g.textContent = ''; toss(g, 70, 40, k, C.green); const v = tail(k), s = v >= .01 ? (v * 100).toFixed(0) + '%' : '1 in ' + (+(1 / v).toPrecision(2)).toLocaleString('en'); T(g, 480, 275, s, s.length > 14 ? 60 : 92, v < .05 ? C.green : C.orange, BOLD); T(g, 480, 330, 'the chance of this or more, or the mirror image, if both are equally good', 26, C.mute, BOLD);
      say(p, v < .05 ? 'Two equally good models would hardly ever do this.' : 'Two equally good models do this often enough. It is not convincing.'); return [k];
    }, '80%'); return { play: stay(p) };
  });
})();
