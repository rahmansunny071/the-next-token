// Pictures for "What the run bought, and why it stopped". The scores are from chapter 5b, sections 5.5 to 5.8.
(function () {
  const { C, S, G, T, put, fly, fade, pop, chip, wait, tween, picture } = PLAY.film, { LEFT, RIGHT, BOLD, RED, clear, show, box, wide, card, buttons, stay, arrow, line, range, pulse, model, person, text } = PLAY.film.post;
  const { TRACK, GOLD, PLUM, PINK, MINT, SKY, SAND, GREY, policy, store, tool, mark, grader, group } = PLAY.film.env;
  const cap = (g, x, y, t, c = C.ink, s = 34, a = BOLD) => { const h = G(g); T(h, x, y, t, s, c, a); return show(h); };
  // The headline score at the saved checkpoints, on a scale from 50 to 60.
  const RUN = [[0, 52.9], [50, 54.5], [100, 56.1], [150, 56.4], [300, 57.7]], X = s => 150 + s * 2.35, Y = v => 380 - (v - 50) * 33;
  const axes = g => { line(g, 'M110 40 V380 H900', C.mute, 4); [50, 55, 60].forEach(v => T(g, 95, Y(v) + 10, v, 28, C.mute, RIGHT)); [0, 150, 300].forEach(s => T(g, X(s), 420, 'step ' + s, 28, C.mute, BOLD)); };
  const point = (g, i) => { const [s, v] = RUN[i]; show(S('circle', { cx: X(s), cy: Y(v), r: 13, fill: C.orange }, g)); cap(g, X(s) + (i ? 0 : 60), Y(v) + (i ? -28 : 30), v, C.ink, 36); };
  const from = (g, y, t, a, b, c) => { cap(g, 40, y + 12, t, c, 36, LEFT); const x = v => 300 + (v - 50) * 13; line(g, `M300 ${y} H920`, TRACK, 14); show(S('circle', { cx: x(a), cy: y, r: 13, fill: '#fff', stroke: c, 'stroke-width': 6 }, g)); show(S('circle', { cx: x(b), cy: y, r: 16, fill: c }, g)); const up = b > a; T(g, x(a), y - 32, a.toFixed(1), 30, C.mute, up ? BOLD : LEFT); T(g, x(b), y - 32, b.toFixed(1), 34, c, up ? BOLD : RIGHT); };

  picture('bot-score', (p, svg) => {
    let g = G(svg);
    return {
      async start() { axes(g); await wait(1200); point(g, 0); },
      async rise() { const l = i => line(g, `M${X(RUN[i][0])} ${Y(RUN[i][1])} L${X(RUN[i + 1][0])} ${Y(RUN[i + 1][1])}`, C.orange, 7); l(0); point(g, 1); await wait(2300); l(1); show(S('circle', { cx: X(100), cy: Y(56.1), r: 13, fill: C.orange }, g)); l(2); point(g, 3); await wait(2300); l(3); point(g, 4); },
      async where() { await clear(svg); g = G(svg); show(chip(g, 260, 210, 'recall', { size: 44, w: 300, fill: SKY })); show(chip(g, 690, 210, 'forgetting', { size: 44, w: 300, fill: PINK })); cap(g, 475, 330, '?', C.orange, 80); },
      async forget() { await clear(svg); g = G(svg); from(g, 120, 'forgetting', 61.8, 79.7, C.green); await wait(1300); cap(g, 610, 215, '+18 points', C.green, 40); await wait(3800); from(g, 340, 'recall', 64.7, 62.0, C.blue); },
    };
  });

  const PARTS = [['recall, updating, abstaining', 74, SKY, 25], ['forgetting', 15, PINK, 22], ['volunteering', 11, MINT, 0]];
  picture('bot-weigh', (p, svg) => {
    let g = G(svg);
    const x = v => 120 + (v - 55) * 240;
    return {
      async all() { cap(g, 40, 60, 'in the reward', C.mute, 34, LEFT); let a = 40; for (const [t, w, f, s] of PARTS) { const h = G(g); box(h, a, 80, w * 8.8, 90, f, { rx: 4 }); if (s) T(h, a + w * 4.4, w > 70 ? 136 : 120, t, s, C.ink, BOLD); else T(h, 924, 205, t, 28, C.green, RIGHT); if (w < 70) T(h, a + w * 4.4, s ? 154 : 136, w + '%', 28, C.ink, BOLD); show(h); a += w * 8.8; await wait(900); } },
      async fifth() { cap(g, 40, 265, 'in the headline score', C.mute, 34, LEFT); for (const [i, [t, f]] of [['recall', SKY], ['updating', SKY], ['abstaining', SKY], ['forgetting', PINK], ['volunteering', MINT]].entries()) { const h = G(g); box(h, 40 + i * 176, 285, 172, 90, f, { rx: 4 }); T(h, 126 + i * 176, 325, t, 25, C.ink, BOLD); T(h, 126 + i * 176, 360, '20%', 28, C.ink, BOLD); show(h); await wait(250); } },
      async both() { await clear(svg); g = G(svg); line(g, 'M100 250 H880', C.mute, 5); [55, 56, 57, 58].forEach(v => { line(g, `M${x(v)} 240 V260`, C.mute, 4); T(g, x(v), 295, v, 28, C.mute, BOLD); }); await wait(1800); show(S('circle', { cx: x(56.7), cy: 250, r: 15, fill: C.blue }, g)); cap(g, x(56.7) - 15, 215, '56.7', C.blue, 38, RIGHT); cap(g, x(56.7) - 15, 170, 'all questions', C.blue, 28, RIGHT); await wait(1000); show(S('circle', { cx: x(57.2), cy: 250, r: 15, fill: C.green }, g)); cap(g, x(57.2) + 5, 215, '57.2', C.green, 38, LEFT); cap(g, x(57.2) + 5, 170, 'five categories', C.green, 28, LEFT); },
      async noise() { await wait(1500); const a = x(56.95) - 180; show(box(g, a, 325, 360, 40, SAND, { rx: 6 })); cap(g, x(56.95), 410, 'chance alone: about 1.5', GOLD, 34); },
    };
  });

  picture('bot-stopped', (p, svg) => {
    let g = G(svg);
    return {
      async half() { axes(g); RUN.slice(0, 4).forEach(([s, v], i) => { const [t, w] = i < 3 ? RUN[i + 1] : [200, 57.2]; line(g, `M${X(s)} ${Y(v)} L${X(t)} ${Y(w)}`, '#e6b48f', 7); }); await wait(900); line(g, `M${X(200)} ${Y(57.2)} L${X(300)} ${Y(57.7)}`, C.orange, 11); cap(g, X(250), Y(57.7) - 40, 'half a point', C.orange, 36); },
      async miss() { await clear(svg); g = G(svg); show(store(g, 50, 55, ['lives in Leeds'], { w: 300, h: 130 })); show(chip(g, 630, 120, 'search: home town', { size: 32, w: 350, fill: C.dark, ink: '#fff' })); arrow(g, 445, 120, 365, 120, C.dark, 6); await wait(900); show(mark(g, 405, 120, false, 1.2)); await wait(2800); cap(g, 50, 290, '8 attempts', C.mute, 32, LEFT); show(group(g, 50, 310, 0, 8, 62)); await wait(700); cap(g, 660, 355, 'a flat group', RED, 40, LEFT); },
      async careful() { await clear(svg); g = G(svg); for (const [i, q] of ['Where do I live?', 'What am I allergic to?', 'When is my birthday?'].entries()) { const y = 40 + i * 125; show(card(g, 40, y, [q], { size: 32, fill: SKY })); await wait(300); show(card(g, 560, y + 25, ['I don\'t know.'], { size: 32, fill: TRACK })); await wait(700); } },
    };
  });

  picture('bot-tool', (p, svg) => {
    let g = G(svg);
    const gain = (y, t, v, c) => { cap(g, 420, y + 45, t, c, 32, RIGHT); wide(box(g, 440, y, 1, 66, c), v * 60, 900); cap(g, 460 + v * 60, y + 46, '+' + v, c, 40, LEFT); };
    return {
      async tool() { for (const [i, [t, v, c]] of [['the first tools', 51.8, GREY], ['tools that find more', 57.9, C.green]].entries()) { const y = 90 + i * 150; cap(g, 380, y + 48, t, c, 32, RIGHT); wide(box(g, 400, y, 1, 70, c), v * 6.6, 1100); await wait(900); cap(g, 415 + v * 6.6, y + 50, v, c, 42, LEFT); await wait(900); } cap(g, 480, 420, 'no training', C.mute, 36); },
      async more() { await clear(svg); g = G(svg); gain(90, 'better search tools', 6.1, C.green); await wait(900); gain(230, '300 steps of training', 4.8, C.orange); },
      async look() { await clear(svg); g = G(svg); show(tool(g, 260, 210, 'the tools', 300)); cap(g, 260, 320, 'first', C.green, 38); await wait(1200); arrow(g, 430, 210, 590, 210, C.dark, 8); show(model(g, 620, 120, 180, C.blue, 'policy', 40)); cap(g, 710, 370, 'then', C.mute, 38); },
      async recap() { await clear(svg); g = G(svg); show(group(g, 200, 150, 0, 8, 62)); cap(g, 480, 340, '?', C.orange, 90); },
      async open() { await clear(svg); g = G(svg); show(box(g, 60, 200, 60, 60, C.blue)); arrow(g, 150, 230, 250, 230, C.dark, 7); range(60).forEach(i => { const b = box(g, 290 + (i % 12) * 53, 85 + Math.floor(i / 12) * 60, 45, 50, i % 3 ? C.blue : C.green, { rx: 4 }); b.setAttribute('opacity', 0); setTimeout(() => fade(b, 1, 250), i * 25); }); },
    };
  });

  // ---- the viewer reads the run ----
  const READ = [['Forgetting', 61.8, 79.7, 'This is where the largest number in the reward was: 1.0 for each leak.'], ['Recall', 64.7, 62.0, 'Only the objective paid for it. It did not rise.'], ['Abstaining', 96.8, 97.3, 'It was high from the start, and it kept rising. Saying "I don\'t know" is safe under this reward.'], ['Leaks', 72, 30, 'About 72 leaks per evaluation run before, and about 30 at step 150.']];
  picture('bot-yourself', (p, svg) => {
    const g = G(svg);
    const paint = k => {
      g.replaceChildren();
      if (k === undefined || k === 0) { axes(g); RUN.forEach(([s, v], i) => { if (i) S('path', { d: `M${X(RUN[i - 1][0])} ${Y(RUN[i - 1][1])} L${X(s)} ${Y(v)}`, stroke: C.orange, 'stroke-width': 7, fill: 'none' }, g); }); RUN.forEach(([s, v], i) => { S('circle', { cx: X(s), cy: Y(v), r: 12, fill: C.orange }, g); T(g, X(s) + (i ? 0 : 55), Y(v) + (i === 2 ? 48 : i ? -26 : 30), v, 32, C.ink, BOLD); }); p.caption.innerHTML = '<p>The headline score on 300 tasks that were set aside. The scale starts at 50.</p>'; return; }
      const [t, a, b, say] = READ[k - 1]; T(g, 40, 60, t, 44, C.ink, LEFT);
      [['before', a, GREY], ['step 150', b, k === 2 ? C.blue : C.green]].forEach(([n, v, c], i) => { const y = 110 + i * 110; T(g, 210, y + 48, n, 32, C.mute, RIGHT); box(g, 235, y, 560, 70, TRACK); box(g, 235, y, v * 5.6, 70, c); T(g, 815, y + 50, k === 4 ? v : v.toFixed(1), 40, C.ink, LEFT); });
      p.caption.innerHTML = '<p>' + say + '</p>';
    };
    buttons(p, ['Headline score', ...READ.map(r => r[0])], paint);
    paint(); return { play: stay(p) };
  });
})();
