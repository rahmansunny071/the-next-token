// Pictures for "Does it know when it is right?". The numbers are from chapter 8, sections 11 and 12.
(function () {
  const { C, S, G, T, fly, fade, hide, pop, chip, machine, wait, tween, picture } = PLAY.film, { LEFT, RIGHT, BOLD, RED, clear, show, box, wide, stay, arrow, line, range } = PLAY.film.post, { MINT, PINK, SKY, SAND, TRACK, GREY } = PLAY.film.run, { cap, person, grid, mark, sheet, curve, sliders, say } = PLAY.film.eval;
  const day = (g, x, y, wet, s = 1) => { const h = G(g, x, y, s); box(h, -36, -44, 72, 88, wet ? SKY : '#fff3cf', { stroke: '#cbbf9f', 'stroke-width': 2, rx: 10 }); if (wet) { S('path', { d: 'M-22 0 a11 11 0 0 1 6 -20 a15 15 0 0 1 28 2 a10 10 0 0 1 6 18 z', fill: '#8ba5bd' }, h); range(3).forEach(i => line(h, `M${-14 + i * 14} 10 l-5 18`, C.blue, 4)); } else S('circle', { r: 17, fill: C.gold }, h); return h; };

  picture('ca-rain', (p, svg) => {
    const g = G(svg), WET = n => i => (i * 37) % 100 < n ? '#7fa3cf' : '#f6dc8f'; let Q;
    return {
      async days() { show(chip(g, 730, 110, '80% chance of rain', { size: 34, w: 370, fill: SKY })); Q = grid(g, 60, 45, 100, 10, 43, () => '#fff'); await wait(700); cap(g, 730, 200, '100 days', C.mute, 36); },
      async calibrated() { Q.forEach((q, i) => q.setAttribute('fill', WET(80)(i))); cap(g, 730, 290, 'rain on 80', C.blue, 46); cap(g, 730, 360, 'calibrated', C.green, 46); },
      async over() { g.textContent = ''; show(chip(g, 730, 110, '80% chance of rain', { size: 34, w: 370, fill: SKY })); grid(g, 60, 45, 100, 10, 43, WET(55)); cap(g, 730, 290, 'rain on 55', C.blue, 46); cap(g, 730, 360, 'overconfident', RED, 46); },
    };
  });

  picture('ca-model', (p, svg) => {
    const g = G(svg);
    return {
      async answer() { const m = machine(g, 200, 230, 1.15); m.work(1); arrow(g, 370, 230, 450, 230, C.dark, 7); show(box(g, 480, 100, 400, 260, '#fff', { stroke: '#cbbf9f', 'stroke-width': 4 })); cap(g, 680, 185, 'the answer', C.ink, 42); cap(g, 510, 318, 'confidence', C.mute, 30, LEFT); cap(g, 850, 330, '80%', C.blue, 72, RIGHT); },
      async level() { await wait(700); show(box(g, 520, 215, 320, 32, TRACK)); wide(box(g, 520, 215, 1, 32, C.blue), 256, 700); cap(g, 680, 415, 'right 80% of the time', C.green, 38); },
    };
  });

  picture('ca-inflate', (p, svg) => {
    const g = G(svg);
    return {
      async keeps() { cap(g, 60, 60, 'the right one already wins', C.ink, 32, LEFT); const b = [[230, C.green], [70, GREY], [45, GREY], [30, GREY]].map(([h, c], i) => box(g, 80 + i * 90, 390 - h, 70, h, c)); await wait(1900); arrow(g, 115, 150, 115, 85, C.orange, 7); await wait(1500); cap(g, 170, 170, '0.99', C.mute, 36, LEFT); await wait(700); cap(g, 275, 170, '0.999', C.green, 36, LEFT); cap(g, 80, 445, 'the loss still falls', C.orange, 34, LEFT); },
      async grows() { cap(g, 700, 75, 'confidence', C.orange, 38); line(g, 'M520 390 H880', C.mute, 4); curve(g, 'M530 300 C620 270 700 180 870 105', C.orange, 1500); await curve(g, 'M530 300 L870 300', C.green, 1500); cap(g, 875, 350, 'accuracy', C.green, 34, RIGHT); },
    };
  });

  // The two bins of the example: how sure the model was, how often it was right, how many predictions, and how many of them right.
  const BINS = [[.65, .5, 4, 2], [.95, 4 / 6, 6, 4]], X = v => 120 + (v - .5) * 900, Y = v => 410 - (v - .4) * 580, ALONG = [.55, .65, .75, .85, .95];
  const axes = (g, y = 460) => { line(g, 'M120 50 V410 H580', C.mute, 4); T(g, 350, y, 'how sure it was', 30, C.mute, BOLD); const t = T(G(g, 90, 230), 0, 0, 'how often it was right', 30, C.mute, BOLD); t.setAttribute('transform', 'rotate(-90)'); line(g, `M${X(.5)} ${Y(.5)} L${X(1)} ${Y(1)}`, C.green, 5).setAttribute('stroke-dasharray', '14 10'); };
  const bin = async (g, y, [c, , n, r]) => { cap(g, 60, y + 16, String(c), C.blue, 56, LEFT); for (const i of range(n)) { show(box(g, 250 + i * 72, y - 40, 60, 80, SKY, { stroke: C.blue, 'stroke-width': 3 }), 150); await wait(90); } await wait(900); const q = range(n).map(i => mark(g, 280 + i * 72, y, i < r, 1.1)); cap(g, 885, y + 14, r + ' of ' + n, r / n > .5 ? C.ink : RED, 40, RIGHT); return q; };
  picture('ca-bins', (p, svg) => {
    let g = G(svg);
    return {
      async low() { cap(g, 60, 65, 'how sure', C.mute, 30, LEFT); cap(g, 885, 65, 'right', C.mute, 30, RIGHT); await bin(g, 165, BINS[0]); },
      async high() { await bin(g, 330, BINS[1]); },
      async diagram() { await clear(svg); g = G(svg); axes(g); for (const [c, a] of BINS) { show(S('circle', { cx: X(c), cy: Y(a), r: 17, fill: C.orange }, g)); await wait(300); } cap(g, 630, 95, 'calibrated', C.green, 36, LEFT); await wait(900); cap(g, 630, 235, 'below the line:', C.orange, 36, LEFT); cap(g, 630, 280, 'overconfident', C.orange, 36, LEFT); },
    };
  });

  picture('ca-gap', (p, svg) => {
    let g = G(svg);
    return {
      async gaps() { axes(g); for (const [c, a, n] of BINS) { line(g, `M${X(c)} ${Y(a)} V${Y(c)}`, RED, 10); S('circle', { cx: X(c), cy: Y(a), r: 17, fill: C.orange }, g); await wait(700); } cap(g, 630, 120, 'the gaps', RED, 40, LEFT); await wait(1200); BINS.forEach(([, , n], k) => { cap(g, 630, 215 + k * 100, n + ' of 10', C.ink, 32, LEFT); range(n).forEach(i => box(g, 630 + i * 40, 230 + k * 100, 33, 33, C.blue, { rx: 5 })); }); },
      async value() { await clear(svg); g = G(svg); cap(g, 480, 170, '0.23', RED, 130); cap(g, 480, 235, 'expected calibration error', C.mute, 36); await wait(1200); const U = v => 90 + v * 2600; [[.23, RED, 290], [.03, C.green, 380]].forEach(([v, c, y]) => { box(g, 90, y, 780, 60, TRACK); wide(box(g, 90, y, 1, 60, c), v * 2600, 700); }); cap(g, 190, 423, 'well-calibrated: below about 0.03', C.green, 34, LEFT); },
    };
  });

  picture('ca-brier', (p, svg) => {
    let g = G(svg); const OK = i => i % 3 !== 1 && i !== 9 || i === 4, row = () => range(10).forEach(i => mark(g, 84 + i * 88, 390, OK(i), 1.6)), bars = f => range(10).forEach(i => box(g, 60 + i * 88, 330 - f(i) * 190, 48, f(i) * 190, f(i) > .5 ? C.blue : C.orange, { rx: 5 }));
    return {
      async always() { bars(() => .7); cap(g, 895, 480, 'right 7 of 10', C.mute, 32, RIGHT); cap(g, 60, 480, 'always 70%', C.blue, 32, LEFT); row(); await wait(2600); cap(g, 300, 90, 'calibrated', C.green, 46); mark(g, 465, 75, true, 1.4); cap(g, 690, 90, 'useful', C.ink, 46); mark(g, 805, 75, false, 1.4); },
      async sharp() { await clear(svg); g = G(svg); bars(i => OK(i) ? .95 : .12); row(); cap(g, 480, 90, 'Brier score: better', C.green, 46); cap(g, 480, 480, 'sure when it is right', C.blue, 34); },
      async recap() { await clear(svg); g = G(svg); axes(g); BINS.forEach(([c, a]) => { line(g, `M${X(c)} ${Y(a)} V${Y(c)}`, RED, 10); S('circle', { cx: X(c), cy: Y(a), r: 17, fill: C.orange }, g); }); cap(g, 630, 235, '?', C.orange, 110, LEFT); },
      async next() { await clear(svg); g = G(svg); const m = machine(g, 230, 220, 1.2); m.work(1); arrow(g, 400, 220, 500, 220, C.dark, 7); show(chip(g, 690, 220, 'confidence', { size: 44, w: 330, fill: SKY })); await wait(500); cap(g, 690, 350, 'repair it?', C.orange, 46); },
    };
  });

  picture('cal-yourself', (p, svg) => {
    const g = G(svg);
    sliders(p, [['Too sure by, in points', -20, 30, 1, 12]], ([d]) => {
      g.textContent = ''; axes(g, 445); let sum = 0; for (const c of ALONG) { const a = Math.max(.42, Math.min(1, c - d / 100)); sum += Math.abs(c - a) / 5; line(g, `M${X(c)} ${Y(c)} V${Y(a)}`, RED, 9); S('circle', { cx: X(c), cy: Y(a), r: 15, fill: d > 0 ? C.orange : d < 0 ? C.blue : C.green }, g); }
      T(g, 760, 215, sum.toFixed(2), 92, C.ink, BOLD); T(g, 760, 260, 'expected', 30, C.mute, BOLD); T(g, 760, 296, 'calibration error', 30, C.mute, BOLD); say(p, d > 0 ? 'Below the line: surer than it is right. Overconfident.' : d < 0 ? 'Above the line: right more often than it says.' : 'On the line: as often right as it is sure.'); return [d];
    }, '88%'); return { play: stay(p) };
  });
})();
