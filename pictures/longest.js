// Pictures for "What it costs, and what to watch". The counts are from chapter 5b, sections 4.4 to 4.6.
(function () {
  const { C, S, G, T, put, fly, fade, pop, chip, wait, tween, picture } = PLAY.film, { LEFT, RIGHT, BOLD, RED, clear, show, box, wide, card, buttons, stay, arrow, line, range, pulse, model, person, text } = PLAY.film.post;
  const { TRACK, GOLD, PLUM, PINK, MINT, SKY, SAND, GREY, policy, store, tool, mark, grader, group } = PLAY.film.env;
  const cap = (g, x, y, t, c = C.ink, s = 34, a = BOLD) => { const h = G(g); T(h, x, y, t, s, c, a); return show(h); };

  picture('cst-time', (p, svg) => {
    let g = G(svg);
    return {
      async write() { cap(g, 40, 90, 'one episode', C.mute, 32, LEFT); let x = 40; for (const i of range(5)) { wide(box(g, x, 120, 1, 90, C.blue), 125, 450); x += 128; await wait(460); if (i < 4) { box(g, x, 120, 50, 90, C.orange); x += 53; } } cap(g, 40, 270, 'writing', C.blue, 34, LEFT); cap(g, 200, 270, 'tools', C.orange, 34, LEFT); },
      async tool() { await clear(svg); g = G(svg); show(chip(g, 480, 60, '64 episodes, 20 calls in each', { size: 36, w: 600, fill: SAND })); await wait(1500); for (const i of range(64)) { box(g, 32 + i * 14, 180, 11, 90, C.orange, { rx: 2 }); await wait(50); } await wait(900); cap(g, 480, 360, '43 minutes of waiting', C.orange, 52); },
      async par() { await clear(svg); g = G(svg); for (const i of range(8)) { const h = G(g); T(h, 40, 71 + i * 48, 'worker ' + (i + 1), 27, C.mute, LEFT); range(8).forEach(j => box(h, 210 + j * 14, 48 + i * 48, 11, 34, C.orange, { rx: 2 })); show(h); } await wait(800); cap(g, 620, 260, 'at the same time', C.green, 44); },
    };
  });

  picture('cst-memory', (p, svg) => {
    let g = G(svg);
    return {
      async keep() { box(g, 40, 220, 880, 170, '#fff', { stroke: GOLD, 'stroke-width': 4 }); cap(g, 480, 430, 'the cache', GOLD, 38); for (const [i, t] of ['save', ' a', ' note', ' about', ' peanuts', '.'].entries()) { const x = 115 + i * 146; show(chip(g, x, 110, t, { size: 28, w: 130, fill: SKY })); await wait(350); const h = G(g); chip(h, x, 262, 'key', { size: 26, w: 115, fill: SAND }); chip(h, x, 340, 'value', { size: 26, w: 115, fill: MINT }); show(h); await wait(450); } },
      async small() { await clear(svg); g = G(svg); cap(g, 480, 55, 'GPT-2 small', C.blue, 40); show(chip(g, 210, 190, 'one token', { size: 34, w: 230, fill: SKY })); arrow(g, 345, 190, 555, 190, C.dark, 6); cap(g, 740, 205, '37 KB', C.ink, 52); await wait(2400); show(chip(g, 210, 340, '1,024 tokens', { size: 34, w: 270, fill: SKY })); arrow(g, 365, 340, 555, 340, C.dark, 6); cap(g, 740, 355, '38 MB', C.ink, 52); },
      async room() { await clear(svg); g = G(svg); cap(g, 440, 70, 'context: 1,024 tokens', C.mute, 36); show(S('rect', { x: 40, y: 110, width: 800, height: 140, rx: 10, fill: '#fff', stroke: C.ink, 'stroke-width': 5 }, g)); let x = 46; for (const [i, w] of [90, 60, 210, 60, 230, 60, 200].entries()) { const over = i === 6; box(g, x, 120, w - 6, 120, i ? i % 2 ? C.blue : over ? '#e3a598' : MINT : GREY, { rx: 4 }); x += w; await wait(500); } line(g, 'M840 90 V275', RED, 7); cap(g, 230, 330, 'policy', C.blue, 32); cap(g, 480, 330, 'tool results', C.green, 32); cap(g, 830, 330, 'does not fit', RED, 32); },
      async big() { await clear(svg); g = G(svg); cap(g, 480, 55, 'Qwen3-4B', PLUM, 40); for (const i of range(8)) { wide(box(g, 60, 90 + i * 40, 1, 31, PLUM, { rx: 4 }), 520, 900); await wait(220); } await wait(1100); cap(g, 320, 440, '8 episodes of 32,768 tokens', C.mute, 30); await wait(900); cap(g, 760, 260, '39 GB', C.ink, 80); },
    };
  });

  picture('cst-longest', (p, svg) => {
    const g = G(svg);
    return {
      async avg() { for (const i of range(7)) { show(box(g, 40, 50 + i * 34, 14, 24, C.blue, { rx: 2 })); await wait(120); } cap(g, 80, 165, 'the average episode: 2,500 tokens', C.blue, 34, LEFT); },
      async long() { wide(box(g, 40, 310, 1, 50, RED, { rx: 4 }), 860, 2600); await wait(2000); cap(g, 40, 415, 'one episode: 150,000 tokens', RED, 34, LEFT); await wait(700); cap(g, 900, 415, '22 GB', RED, 48, RIGHT); },
      async bound() { line(g, 'M150 235 V380', C.ink, 7); cap(g, 170, 280, 'the bound', C.ink, 36, LEFT); await wait(800); show(box(g, 154, 305, 750, 60, '#fdf2da', { 'fill-opacity': .85, rx: 0 })); },
    };
  });

  picture('cst-watch', (p, svg) => {
    let g = G(svg);
    const axes = () => line(g, 'M70 50 V390 H920', C.mute, 4), draw = async (d, c, ms) => { const l = S('path', { d, stroke: c, 'stroke-width': 8, fill: 'none', 'stroke-linejoin': 'round' }, g), n = l.getTotalLength(); l.setAttribute('stroke-dasharray', n); await tween(ms, k => l.setAttribute('stroke-dashoffset', n * (1 - k))); };
    return {
      async terms() { axes(); await Promise.all([draw('M70 330 C300 310 500 170 700 110', C.orange, 2600), draw('M70 345 C300 335 500 340 700 335', C.blue, 2600)]); cap(g, 715, 105, 'total', C.orange, 34, LEFT); cap(g, 715, 345, 'objective', C.blue, 34, LEFT); },
      async flat() { await clear(svg); g = G(svg); cap(g, 240, 70, 'flat groups', C.ink, 36); range(8).forEach(i => box(g, 70 + i * 43, 170, 36, 150, C.green, { rx: 4 })); await wait(1900); cap(g, 715, 70, 'cut off', C.ink, 36); range(4).forEach(i => { const h = G(g); box(h, 530, 120 + i * 60, 300, 40, C.blue, { rx: 4 }); line(h, `M835 ${110 + i * 60} v60`, RED, 8); show(h); }); },
      async held() { await clear(svg); g = G(svg); axes(); const Y = [300, 210, 330, 240, 170, 310, 200, 280, 140, 260, 160, 290, 130, 230, 150]; await draw('M' + Y.map((y, i) => `${80 + i * 45} ${y}`).join(' L'), '#d9b48f', 2600); cap(g, 735, 215, 'training', '#a0703a', 32, LEFT); await wait(1500); [[180, 300], [350, 262], [520, 235], [690, 215]].forEach(([x, y], i) => setTimeout(() => show(S('circle', { cx: x, cy: y, r: 16, fill: C.green }, g)), i * 300)); await wait(1200); cap(g, 735, 265, 'set aside', C.green, 32, LEFT); },
      async read() { await clear(svg); g = G(svg); show(person(g, 110, 170, C.green, 1.8)); for (const i of range(20)) { show(box(g, 230 + (i % 5) * 80, 60 + Math.floor(i / 5) * 90, 66, 76, i === 12 ? PINK : '#fff', { stroke: C.mute, 'stroke-width': 2 }), 150); await wait(70); } await wait(1100); show(S('rect', { x: 384, y: 234, width: 78, height: 88, rx: 8, fill: 'none', stroke: RED, 'stroke-width': 7 }, g)); await wait(1200); show(chip(g, 785, 215, 'average: fine', { size: 32, w: 250, fill: MINT })); },
    };
  });

  picture('cst-evaluation', (p, svg) => {
    let g = G(svg);
    return {
      async eval() { show(chip(g, 160, 215, 'tasks set aside', { size: 32, w: 260, fill: SAND })); arrow(g, 300, 215, 375, 215, C.dark, 6); show(policy(g, 390, 140, 150)); arrow(g, 550, 215, 625, 215, C.dark, 6); show(chip(g, 770, 215, 'a score', { size: 38, w: 270, fill: C.gold })); await wait(2200); line(g, 'M770 260 C770 380 465 400 465 310', C.mute, 6); mark(g, 620, 375, false, 1.4); cap(g, 660, 435, 'no update', RED, 34); },
      async blind() { await clear(svg); g = G(svg); show(policy(g, 60, 150, 160)); show(grader(g, 360, 60, 230, 120)); show(chip(g, 770, 120, 'the reward', { size: 36, w: 270, fill: C.gold })); arrow(g, 235, 200, 345, 135, C.dark, 6); await wait(2600); const h = G(g); box(h, 360, 270, 230, 120, C.green, { rx: 12 }); T(h, 475, 342, 'grader', 34, '#fff', BOLD); show(h); arrow(g, 235, 260, 345, 320, C.dark, 6); show(chip(g, 770, 330, 'only to check', { size: 36, w: 270, fill: MINT })); },
      async recap() { await clear(svg); g = G(svg); range(4).forEach(i => box(g, 40, 80 + i * 40, 14, 28, C.blue, { rx: 2 })); box(g, 40, 250, 860, 50, RED, { rx: 4 }); cap(g, 480, 400, '?', C.orange, 80); },
      async open() { await clear(svg); g = G(svg); show(policy(g, 150, 120, 190)); show(store(g, 560, 95, ['allergic to peanuts', 'lives in Leeds'], { w: 320, h: 240 })); line(g, 'M350 215 H550', C.dark, 6); cap(g, 450, 185, '?', C.orange, 70); },
    };
  });

  // ---- the viewer fills the memory ----
  const PER = 147456, LEN = [2500, 32768, 150000];
  picture('cst-yourself', (p, svg) => {
    const g = G(svg); let n = 1, k = 0;
    const paint = () => {
      g.replaceChildren(); const gb = LEN[k] * PER / 1e9, s = n === 1 ? 60 : 30; T(g, 40, 50, 'Qwen3-4B, the cache', 32, C.mute, LEFT);
      range(n).forEach(i => box(g, 40, 75 + i * (s + 5), Math.max(4, gb / 22.2 * 600), s, k === 2 ? RED : PLUM, { rx: 4 }));
      T(g, 910, 200, (gb * n < 10 ? (gb * n).toFixed(1) : Math.round(gb * n)) + ' GB', 58, C.ink, RIGHT);
      p.caption.innerHTML = '<p>' + (n === 1 ? 'One episode' : 'A group of 8 episodes') + ' of ' + LEN[k].toLocaleString('en-US') + ' tokens. ' + ['This is the average episode.', 'This is the longest that fits the context.', n === 1 ? 'Nothing stopped this one: it had no bound.' : 'With no bound, all 8 could run this long.'][k] + '</p>';
    };
    buttons(p, ['2,500 tokens', '32,768 tokens', '150,000 tokens', '1 episode', '8 episodes'], i => { if (i < 3) k = i; else n = i === 3 ? 1 : 8; paint(); });
    paint(); return { play: stay(p) };
  });
})();
