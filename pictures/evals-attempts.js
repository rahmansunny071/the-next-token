// Pictures for "At least once, or every time?". The numbers are from chapter 8, section 6.
(function () {
  const { C, S, G, T, fly, fade, hide, pop, chip, machine, wait, tween, picture } = PLAY.film, { LEFT, RIGHT, BOLD, RED, clear, show, box, wide, stay, arrow, line, range, buttons } = PLAY.film.post, { MINT, PINK, SKY, SAND, TRACK, GREY } = PLAY.film.run, { cap, person, mark, sheet, curve, sliders, say } = PLAY.film.eval;
  const ball = (g, x, y, ok, r = 34) => { const b = G(g, x, y); S('circle', { r, fill: ok ? C.green : '#e3a598' }, b); line(b, ok ? `M${-r * .4} 0 L${-r * .1} ${r * .32} L${r * .45} ${-r * .35}` : `M${-r * .3} ${-r * .3} L${r * .3} ${r * .3} M${r * .3} ${-r * .3} L${-r * .3} ${r * .3}`, '#fff', r / 5); return b; }, OK = [1, 0, 1, 1, 0, 1, 0, 1, 1, 0];
  // Out of 10 attempts with c successes, k drawn without putting back: none of them right, or all right.
  const choose = (n, k) => { let r = 1; for (let i = 0; i < k; i++) r = r * (n - i) / (k - i); return n < k ? 0 : r; }, any = (c, k) => 1 - choose(10 - c, k) / choose(10, k), every = (c, k) => choose(c, k) / choose(10, k);

  picture('at-two', (p, svg) => {
    let g = G(svg); const three = async (y, L) => { for (const [i, o] of L.entries()) { show(ball(g, 420 + i * 100, y, o, 40)); await wait(260); } };
    return {
      async tries() { const m = machine(g, 200, 240, 1.1); m.work(1); for (const [i, o] of [0, 1, 0, 1].entries()) { arrow(g, 350, 240, 520, 90 + i * 100, C.dark, 5); show(ball(g, 590, 90 + i * 100, o, 38)); await wait(420); } },
      async any() { await clear(svg); g = G(svg); cap(g, 60, 165, 'pass@k', C.blue, 56, LEFT); await three(145, [0, 1, 0]); await wait(300); cap(g, 740, 165, 'success', C.green, 42, LEFT); cap(g, 60, 220, 'at least one', C.mute, 32, LEFT); },
      async every() { cap(g, 60, 365, 'pass^k', C.orange, 56, LEFT); cap(g, 60, 420, 'all of them', C.mute, 32, LEFT); await three(345, [1, 1, 0]); await wait(300); cap(g, 740, 365, 'failure', RED, 42, LEFT); },
    };
  });

  picture('at-ten', (p, svg) => {
    let g = G(svg), B = [];
    return {
      async ten() { for (const [i, o] of OK.entries()) { const b = ball(g, 80 + i * 89, 110, o); B.push(b); show(b, 180); await wait(90); } cap(g, 480, 210, '6 of 10', C.green, 46); },
      async three() { for (const [k, i] of [1, 4, 7].entries()) { const b = ball(g, 80 + i * 89, 110, OK[i]); await fly(b, 380 + k * 100, 340, 450, { arc: 30 }); } cap(g, 480, 440, 'at least one?', C.blue, 40); },
      async capable() { await clear(svg); g = G(svg); for (const [i, [t, v, c]] of [['at least one', 97, C.blue], ['all three', 17, C.orange]].entries()) { const y = 100 + i * 190; if (i) await wait(1300); cap(g, 60, y - 18, t, c, 36, LEFT); box(g, 60, y, 700, 100, TRACK); await wide(box(g, 60, y, 1, 100, c), v * 7, 800); cap(g, 785, y + 72, v + '%', c, 64, LEFT); } },
      async same() { cap(g, 80, 165, 'capable', '#fff', 44, LEFT); await wait(900); cap(g, 195, 355, 'reliable', C.ink, 44, LEFT); },
    };
  });

  picture('at-curves', (p, svg) => {
    const g = G(svg), X = k => 80 + k * 100, Y = v => 400 - v * 320, path = f => 'M' + range(6).map(i => X(i + 1) + ' ' + Y(f(6, i + 1))).join(' L');
    return {
      async grow() { line(g, 'M80 60 V400 H800', C.mute, 4); line(g, 'M80 80 H800', TRACK, 4); range(6).forEach(i => T(g, X(i + 1), 440, String(i + 1), 28, C.mute, BOLD)); cap(g, 440, 485, 'attempts', C.mute, 30); await wait(700); curve(g, path(any), C.blue, 1800); await curve(g, path(every), C.orange, 1800); cap(g, 710, 100, 'pass@k', C.blue, 38, LEFT); cap(g, 710, 368, 'pass^k', C.orange, 38, LEFT); },
      async honest() { await wait(3200); show(person(g, 785, 235, 1.2)); show(S('rect', { x: 700, y: 328, width: 150, height: 58, rx: 14, fill: 'none', stroke: C.green, 'stroke-width': 7 }, g)); },
    };
  });

  picture('at-verifier', (p, svg) => {
    let g = G(svg);
    return {
      async tests() { range(6).forEach(i => show(sheet(g, 60 + (i % 3) * 125, 90 + Math.floor(i / 3) * 170, 100, 135, 5))); arrow(g, 450, 230, 530, 230, C.dark, 7); show(chip(g, 650, 230, 'unit tests', { size: 36, w: 220, fill: C.green, ink: '#fff' })); await wait(1100); arrow(g, 770, 230, 820, 230, C.dark, 7); const s = sheet(g, 835, 165, 100, 135, 5, MINT); show(s); mark(g, 885, 345, true, 1.8); show(S('rect', { x: 177, y: 252, width: 116, height: 150, rx: 10, fill: 'none', stroke: C.green, 'stroke-width': 7 }, g)); },
      async without() { await clear(svg); g = G(svg); range(6).forEach(i => { show(sheet(g, 150 + i * 115, 130, 95, 150, 5)); }); await wait(900); for (const i of range(6)) { cap(g, 197 + i * 115, 350, '?', C.orange, 60); await wait(150); } cap(g, 480, 445, 'one of them is right', C.ink, 40); },
    };
  });

  picture('at-price', (p, svg) => {
    let g = G(svg);
    return {
      async dial() { for (const [i, t] of ['tokens', 'time', 'money'].entries()) { const y = 100 + i * 125; cap(g, 60, y + 14, t, C.ink, 40, LEFT); wide(box(g, 250, y - 32, 40, 64, C.orange), 620, 2200); await wait(250); } },
      async fifteen() { await clear(svg); g = G(svg); cap(g, 250, 60, 'accuracy', C.mute, 34); cap(g, 700, 60, 'cost', C.mute, 34); [[110, 250, C.blue], [270, 262, C.green]].forEach(([x, h, c]) => show(box(g, x, 400 - h, 120, h, c))); cap(g, 330, 120, '+3', C.green, 44); await wait(1100); show(box(g, 580, 380, 90, 20, C.blue, { rx: 4 })); const b = box(g, 730, 399, 90, 1, C.green); await tween(900, k => { b.setAttribute('height', 300 * k + 1); b.setAttribute('y', 399 - 300 * k); }); cap(g, 775, 440, '15 times', C.green, 38); },
      async frontier() { await clear(svg); g = G(svg); line(g, 'M100 50 V410 H880', C.mute, 4); cap(g, 490, 460, 'cost', C.mute, 32); cap(g, 115, 45, 'accuracy', C.mute, 32, LEFT); const F = [[170, 340], [270, 240], [430, 160], [690, 115]], O = [[350, 310], [480, 270], [600, 220], [780, 190], [560, 340], [740, 300]]; O.forEach(([x, y]) => show(S('circle', { cx: x, cy: y, r: 15, fill: GREY }, g))); F.forEach(([x, y]) => show(S('circle', { cx: x, cy: y, r: 19, fill: C.green }, g))); await wait(1200); await curve(g, 'M' + F.map(f => f.join(' ')).join(' L'), C.green, 1200); cap(g, 700, 85, 'Pareto frontier', C.green, 34); },
      async recap() { await clear(svg); g = G(svg); [1, 1, 1].forEach((o, i) => show(ball(g, 330 + i * 150, 230, o, 60))); cap(g, 480, 390, 'every time', C.orange, 50); },
      async next() { await clear(svg); g = G(svg); show(sheet(g, 130, 110, 200, 250, 8)); arrow(g, 370, 235, 520, 235, C.dark, 8); range(5).forEach(i => show(person(g, 600 + (i % 3) * 120, 190 + Math.floor(i / 3) * 140, 1, [C.orange, C.blue, C.green][i % 3]))); },
    };
  });

  picture('at-yourself', (p, svg) => {
    const g = G(svg);
    sliders(p, [['Successes of ten', 0, 10, 1, 6], ['Attempts picked', 1, 10, 1, 3]], ([c, k]) => {
      g.textContent = ''; range(10).forEach(i => ball(g, 80 + i * 89, 70, i < c, 32)); [['pass@k', any(c, k), C.blue], ['pass^k', every(c, k), C.orange]].forEach(([t, v, col], i) => { const y = 155 + i * 125; T(g, 60, y + 56, t, 36, col, LEFT); box(g, 240, y, 500, 86, TRACK); if (v > .002) box(g, 240, y, 500 * v, 86, col); T(g, 765, y + 60, Math.round(v * 100) + '%', 54, col, LEFT); });
      say(p, k === 1 ? 'With a single attempt the two are the same.' : c === 10 ? 'Only a model that never fails has both at 100%.' : 'The same model, asked two different questions.'); return [c, k];
    }, '80%'); return { play: stay(p) };
  });
})();
