// Pictures for "A range for any number". The small case is from chapter 8, section 9.
(function () {
  const { C, S, G, T, put, fly, fade, hide, pop, chip, wait, tween, picture } = PLAY.film, { LEFT, RIGHT, BOLD, RED, clear, show, box, wide, stay, arrow, line, range, buttons } = PLAY.film.post, { MINT, PINK, SKY, SAND, TRACK, GREY } = PLAY.film.run, { cap, grid, scale, mark, sheet, curve, say } = PLAY.film.eval;
  const SC = [1, 1, 0, 1, 0], card = (g, x, y, i, s = 1) => { const h = G(g, x, y, s); box(h, -45, -55, 90, 110, SC[i] ? C.green : '#d98a7c', { rx: 12 }); T(h, 0, -8, String(i + 1), 46, '#fff', BOLD); T(h, 0, 35, SC[i] ? 'right' : 'wrong', 24, '#fff', BOLD); return h; };

  picture('bo-standin', (p, svg) => {
    let g = G(svg);
    return {
      async cannot() { S('circle', { cx: 230, cy: 230, r: 180, fill: SKY }, g); range(60).forEach(i => S('circle', { cx: 230 + Math.cos(i * 2.4) * Math.sqrt(i) * 21, cy: 230 + Math.sin(i * 2.4) * Math.sqrt(i) * 21, r: 8, fill: (i * 7) % 10 < 7 ? C.green : '#d98a7c' }, g)); cap(g, 230, 465, 'the population', C.ink, 36); arrow(g, 430, 230, 580, 230, C.dark, 8); grid(g, 640, 160, 16, 4, 42, i => i % 4 === 2 ? '#d98a7c' : C.green); cap(g, 720, 400, 'our sample', C.ink, 36); await wait(5200); mark(g, 505, 230, false, 3); },
      async stand() { await clear(svg); g = G(svg); show(box(g, 75, 110, 260, 260, SAND)); grid(g, 122, 157, 16, 4, 42, i => i % 4 === 2 ? '#d98a7c' : C.green); cap(g, 205, 440, 'our sample', C.ink, 36); await wait(1500); for (const i of range(3)) { const y = 110 + i * 120; arrow(g, 365, 240, 530, y, C.dark, 5); grid(g, 560, y - 32, 16, 8, 38, k => (k * (i + 3) + i) % 4 === 2 ? '#d98a7c' : C.green); await wait(400); } cap(g, 710, 480, 'drawn from it', C.blue, 36); },
    };
  });

  picture('bo-draw', (p, svg) => {
    const g = G(svg); let R = G(g);
    const draw = async (ids, m, ms) => { R.remove(); R = G(g); for (const [k, i] of ids.entries()) { const h = card(R, 130 + i * 175, 110, i); await fly(h, 130 + k * 130, 330, ms); } cap(R, 830, 330, m, C.blue, 76); cap(R, 830, 372, 'mean', C.mute, 28); };
    return {
      async five() { for (const i of range(5)) { show(card(g, 130 + i * 175, 110, i)); await wait(160); } },
      async one() { await draw([0, 0, 2, 3, 1], '0.8', 560); },
      async means() { await wait(1900); await draw([4, 2, 2, 1, 4], '0.2', 200); await wait(700); await draw([1, 3, 4, 0, 2], '0.6', 200); },
    };
  });

  picture('bo-replace', (p, svg) => {
    const g = G(svg); let R = G(g);
    return {
      async none() { for (const i of range(5)) show(card(g, 130 + i * 175, 110, i)); await wait(600); for (const [k, i] of [3, 0, 4, 1, 2].entries()) { const h = card(R, 130 + i * 175, 110, i); show(box(g, 85 + i * 175, 55, 90, 110, TRACK, { rx: 12 }), 150); await fly(h, 130 + k * 175, 330, 420); } },
      async same() { R.textContent = ''; for (const o of [[2, 4, 0, 3, 1], [1, 0, 3, 2, 4], [4, 1, 2, 0, 3]]) { R.textContent = ''; o.forEach((i, k) => card(R, 130 + k * 175, 330, i)); cap(R, 480, 470, 'mean 0.6', C.orange, 48); await wait(800); } },
    };
  });

  const PILE = [1, 3, 9, 21, 38, 55, 66, 70, 64, 52, 36, 20, 8, 3, 1];
  picture('bo-pile', (p, svg) => {
    const g = G(svg), B = [];
    return {
      async pile() { line(g, 'M70 400 H890', C.mute, 4); for (const [i, h] of PILE.entries()) B.push(box(g, 80 + i * 54, 399, 46, 1, C.blue, { rx: 3 })); await tween(3000, k => PILE.forEach((h, i) => { const v = Math.max(1, h * 4.6 * Math.min(1, k * 1.05)); B[i].setAttribute('height', v); B[i].setAttribute('y', 400 - v); })); cap(g, 480, 455, 'the means of a few thousand resamples', C.mute, 32); },
      async cut() { [0, 1, 13, 14].forEach(i => B[i].setAttribute('fill', '#e3a598')); line(g, 'M185 60 V400 M779 60 V400', C.orange, 6); await wait(400); arrow(g, 480, 45, 195, 45, C.orange, 6); arrow(g, 480, 45, 769, 45, C.orange, 6); cap(g, 260, 110, '95%', C.orange, 56); },
    };
  });

  picture('bo-works', (p, svg) => {
    let g = G(svg);
    return {
      async any() { for (const [i, t] of ['a median', 'a ratio', 'a difference of two systems'].entries()) { const y = 110 + i * 125; show(chip(g, 390, y, t, { size: 40, w: 580, fill: MINT })); mark(g, 760, y, true, 2); await wait(650); } },
      async extremes() { await clear(svg); g = G(svg); line(g, 'M80 330 H880', C.mute, 4); range(13).forEach(i => S('circle', { cx: 130 + i * 36, cy: 300 - (i * 5 % 4) * 34, r: 14, fill: C.blue }, g)); const m = S('circle', { cx: 790, cy: 300, r: 17, fill: RED }, g); show(m); cap(g, 790, 250, 'maximum', RED, 36); await wait(600); cap(g, 480, 440, 'unreliable', RED, 44); },
      async clusters() { await clear(svg); g = G(svg); const D = range(4).map(i => { const h = G(g, 145 + i * 225, 150); sheetOf(h, i); return h; }); await wait(1900); for (const [k, i] of [1, 1, 3, 0].entries()) { const h = G(g, D[i].pos.x, 150); sheetOf(h, i); await fly(h, 145 + k * 225, 370, 420); } },
      async recap() { await clear(svg); g = G(svg); range(5).forEach(i => card(g, 200 + i * 140, 170, i)); range(5).forEach(k => card(g, 200 + k * 140, 370, [0, 0, 2, 3, 1][k], .8)); arrow(g, 90, 180, 90, 370, C.dark, 7); },
      async next() { await clear(svg); g = G(svg); show(sheet(g, 390, 70, 180, 220, 7)); show(chip(g, 180, 380, 'A', { size: 52, w: 150, fill: C.blue, ink: '#fff' })); show(chip(g, 780, 380, 'B', { size: 52, w: 150, fill: C.orange, ink: '#fff' })); arrow(g, 385, 300, 260, 350, C.dark, 6); arrow(g, 575, 300, 700, 350, C.dark, 6); cap(g, 480, 400, '?', C.orange, 80); },
    };
    function sheetOf(h, i) { box(h, -85, -75, 170, 150, [SKY, SAND, MINT, PINK][i], { stroke: '#cbbf9f', 'stroke-width': 3 }); range(4).forEach(k => S('circle', { cx: -36 + (k % 2) * 72, cy: -30 + Math.floor(k / 2) * 60, r: 21, fill: [C.blue, '#a07d35', C.green, RED][i] }, h)); }
  });

  picture('bo-yourself', (p, svg) => {
    const g = G(svg), D = range(40).map(i => i * 7 % 40 < 28 ? 1 : 0); let M = [], last = null; const X = v => 80 + (v - .4) * 1330;
    const B = buttons(p, ['One resample', '1,000 resamples', 'Start again'], i => { if (i === 2) { M = []; last = null; } else for (const _ of range(i ? 1000 : 1)) { last = range(40).map(() => Math.floor(Math.random() * 40)); M.push(last.reduce((a, k) => a + D[k], 0) / 40); } paint(); });
    function paint() {
      g.textContent = ''; const times = {}; (last || []).forEach(i => (times[i] = (times[i] || 0) + 1)); D.forEach((d, i) => { const x = 80 + (i % 20) * 41, y = 40 + Math.floor(i / 20) * 45; box(g, x, y, 36, 38, last && !times[i] ? TRACK : d ? C.green : '#d98a7c', { rx: 6 }); if (times[i] > 1) T(g, x + 18, y + 28, String(times[i]), 24, '#fff', BOLD); });
      scale(g, 405, .4, 1, .1, X); const c = {}; M.forEach(m => (c[m] = (c[m] || 0) + 1)); const top = Math.max(1, ...Object.values(c)); Object.entries(c).forEach(([m, n]) => { const h = Math.min(225, n * Math.max(225 / top, 1) * (M.length < 30 ? Math.min(1, top * 14 / 225) : 1)); box(g, X(+m) - 13, 400 - h, 26, h, C.blue, { rx: 2 }); });
      if (M.length > 99) { const s = M.slice().sort((a, b) => a - b), lo = s[Math.floor(s.length * .025)], hi = s[Math.floor(s.length * .975)]; line(g, `M${X(lo)} 160 V400 M${X(hi)} 160 V400`, C.orange, 6); say(p, M.length.toLocaleString('en') + ' resamples. The middle 95% runs from ' + lo.toFixed(2) + ' to ' + hi.toFixed(2) + '.'); } else say(p, M.length ? 'The number on a square says how often it was drawn. This resample has a mean of ' + M[M.length - 1].toFixed(2) + '.' : '40 questions, 28 right: a score of 0.70. Draw from them, with replacement.');
    }
    paint(); return { play: stay(p) };
  });
})();
