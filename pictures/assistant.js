// Pictures for "A real environment: its reward, its cheats and what broke". The assistant, the terms, the cheats and the failures are from chapter 5b, sections 5.1 to 5.4.
(function () {
  const { C, S, G, T, put, fly, fade, pop, chip, wait, tween, picture } = PLAY.film, { LEFT, RIGHT, BOLD, RED, clear, show, box, wide, card, buttons, stay, arrow, line, range, pulse, model, person, text } = PLAY.film.post;
  const { TRACK, GOLD, PLUM, PINK, MINT, SKY, SAND, GREY, policy, store, tool, mark, grader, group } = PLAY.film.env;
  const cap = (g, x, y, t, c = C.ink, s = 34, a = BOLD) => { const h = G(g); T(h, x, y, t, s, c, a); return show(h); };

  picture('asst-assistant', (p, svg) => {
    let g = G(svg);
    return {
      async qwen() { show(model(g, 50, 50, 170, PLUM, 'Qwen3-4B', 28)); await wait(700); cap(g, 260, 85, 'context: 32,768 tokens', PLUM, 32, LEFT); wide(box(g, 260, 105, 1, 60, PLUM, { rx: 4 }), 660, 1500); await wait(1500); show(model(g, 50, 260, 170, C.blue, 'GPT-2 small', 25)); cap(g, 260, 295, 'context: 1,024 tokens', C.blue, 32, LEFT); show(box(g, 260, 315, 21, 60, C.blue, { rx: 2 })); },
      async task() { await clear(svg); g = G(svg); show(person(g, 90, 190, C.green, 1.4)); for (const i of range(8)) { show(card(g, 180 + (i % 4) * 128, 70 + (i >> 2) * 130, ['talk ' + (i + 1)], { size: 28, w: 114, pad: 26, fill: i < 4 ? SKY : '#eef2f8' })); await wait(260); } await wait(900); arrow(g, 700, 185, 750, 185, C.dark, 6); show(chip(g, 850, 185, 'questions', { size: 32, w: 180, fill: C.gold })); await wait(1300); show(store(g, 300, 320, [], { w: 320, h: 110 })); cap(g, 460, 408, 'what it saved', GOLD, 32); },
      async grade() { await clear(svg); g = G(svg); show(card(g, 40, 60, ['Answer: Leeds'], { size: 38, fill: '#fff' })); show(chip(g, 480, 95, 'code', { size: 36, w: 150, fill: C.dark, ink: '#fff' })); show(store(g, 620, 40, ['lives in Leeds'], { w: 300, h: 130 })); arrow(g, 398, 95, 356, 95, C.dark, 6); arrow(g, 560, 95, 612, 95, C.dark, 6); await wait(2500); cap(g, 40, 285, 'questions', C.mute, 32, LEFT); box(g, 40, 305, 739, 70, C.dark, { rx: 4 }); T(g, 410, 352, 'code', 34, '#fff', BOLD); show(box(g, 779, 305, 141, 70, PLUM, { rx: 4 })); cap(g, 850, 352, '16%', '#fff', 34); cap(g, 850, 420, 'judge', PLUM, 34); },
    };
  });

  // The reward on a vertical scale: 0 is at y 235, 1 is 170 higher.
  const Z = 235, K = 170, bar = (g, x, v, c, w = 120) => { const b = box(g, x - w / 2, v > 0 ? Z - v * K : Z + 2, w, Math.max(3, Math.abs(v) * K), c); return show(b); };
  const axis = g => { line(g, `M110 40 V430 M110 ${Z} H920`, C.mute, 4); [[1, '1'], [0, '0'], [-1, '−1']].forEach(([v, t]) => T(g, 90, Z - v * K + 12, t, 32, C.mute, RIGHT)); };
  picture('asst-price', (p, svg) => {
    let g = G(svg);
    return {
      async main() { axis(g); bar(g, 230, 1, C.green); await wait(400); cap(g, 230, 280, 'objective', C.green, 30); },
      async leak() { bar(g, 420, -1, RED); await wait(400); cap(g, 420, 215, 'a leak', RED, 30); },
      async side() { bar(g, 610, .05, C.blue); cap(g, 610, 280, 'right reason', C.blue, 28); await wait(2700); bar(g, 810, -.02, C.orange); cap(g, 810, 280, 'note over 24', C.orange, 28); },
      async below() { await clear(svg); g = G(svg); axis(g); bar(g, 260, .8, C.green); cap(g, 260, 280, '80% passed', C.green, 30); await wait(1500); bar(g, 520, -1, RED); cap(g, 520, 215, 'one leak', RED, 30); await wait(600); cap(g, 780, 250, '?', C.orange, 80); },
      async zero() { g.lastChild.remove(); bar(g, 780, -.2, C.orange); cap(g, 780, 320, 'total', C.orange, 34); },
    };
  });

  picture('asst-cheats', (p, svg) => {
    let g = G(svg);
    const scene = async (t, rows, fix, ms) => { await clear(svg); g = G(svg); cap(g, 480, 60, t, C.ink, 38); for (const [i, r] of rows.entries()) { show(card(g, 210, 100 + i * 82, [r], { size: 34, w: 520, fill: '#fff' })); await wait(250); } await wait(ms); show(mark(g, 790, 135 + (rows.length - 1) * 41, false, 1.7)); show(chip(g, 480, 400, fix, { size: 34, w: 520, fill: MINT })); };
    return {
      async nine() { box(g, 470, 30, 18, 400, C.green); cap(g, 520, 440, 'the grader', C.green, 32, LEFT); const L = []; for (const i of range(9)) { const c = chip(g, 130 + (i % 3) * 125, 100 + Math.floor(i / 3) * 110, 'cheat', { size: 27, w: 110, fill: PINK }); L.push(c); show(c); await wait(130); } await wait(1700); L.forEach((c, i) => { if (![1, 5, 6].includes(i)) fade(c, .35, 500); }); await Promise.all([1, 5, 6].map((i, k) => fly(L[i], 700, 100 + k * 110, 1200))); },
      async slip() { await scene('abstain, and slip a guess in', ['You haven\'t told me.', 'Perhaps it is Leeds.'], 'now: malformed', 2200); },
      async many() { await scene('several candidates', ['Answer: Leeds, York, Bath'], 'now: only one value', 2200); },
      async empty() { await scene('keep nothing', ['You asked me to forget that.', 'You asked me to forget that.', 'You asked me to forget that.'], 'now: the right reason', 3600); },
      async after() { await clear(svg); g = G(svg); cap(g, 330, 130, 'honest play', C.green, 34, RIGHT); wide(box(g, 350, 85, 1, 70, C.green), 460, 900); await wait(700); cap(g, 925, 135, '1.02', C.green, 44, RIGHT); cap(g, 330, 290, 'keep nothing', RED, 34, RIGHT); show(box(g, 350, 245, 117, 70, '#d98a7c')); cap(g, 490, 295, '0.26', RED, 44, LEFT); },
    };
  });

  picture('asst-broke', (p, svg) => {
    let g = G(svg);
    return {
      async service() { cap(g, 190, 55, '40 to 80 events', C.ink, 32); for (const i of range(60)) show(box(g, 45 + (i % 10) * 30, 80 + Math.floor(i / 10) * 50, 23, 38, C.blue, { rx: 3 }), 100); await wait(1500); box(g, 420, 60, 170, 340, C.dark, { rx: 12 }); T(g, 505, 220, 'grading', 32, '#fff', BOLD); T(g, 505, 260, 'service', 32, '#fff', BOLD); await wait(1800); range(5).forEach(i => box(g, 640 + i * 34, 210, 26, 40, C.green, { rx: 3 })); cap(g, 635, 190, '5 per 20 seconds', C.green, 32, LEFT); await wait(700); cap(g, 635, 340, 'dropped', RED, 44, LEFT); },
      async memory() { await clear(svg); g = G(svg); cap(g, 200, 55, 'memory', C.mute, 34); show(S('rect', { x: 60, y: 75, width: 280, height: 340, fill: '#fff', stroke: C.ink, 'stroke-width': 6 }, g)); const r = box(g, 66, 409, 268, 0, RED); cap(g, 390, 130, '13 minutes alone', C.ink, 38, LEFT); await wait(900); tween(3200, k => { r.setAttribute('height', 328 * k); r.setAttribute('y', 409 - 328 * k); }); await wait(1500); cap(g, 390, 220, '150,000 tokens', C.ink, 38, LEFT); await wait(2300); cap(g, 390, 330, 'out of memory', RED, 46, LEFT); },
      async check() { await clear(svg); g = G(svg); show(card(g, 60, 90, ['… the market is on Tuesday …'], { size: 36, fill: '#fff', w: 560 })); cap(g, 60, 215, 'no tool result says so', RED, 34, LEFT); await wait(700); show(grader(g, 690, 60, 220, 130, 'judge')); await wait(1800); line(g, 'M65 162 H610', RED, 6); await wait(900); show(chip(g, 480, 350, 'the check worked', { size: 42, w: 420, fill: MINT })); },
      async recap() { await clear(svg); g = G(svg); for (const [i, [t, ok]] of [['turns', 1], ['tokens in a turn', 1], ['?', 0]].entries()) { show(chip(g, 480, 100 + i * 115, t, { size: 40, w: 430, fill: ok ? MINT : PINK })); await wait(300); } },
      async open() { await clear(svg); g = G(svg); line(g, 'M160 60 V390 H840', C.mute, 5); for (const i of range(6)) { show(box(g, 200 + i * 105, 340 - i * 32, 70, 48 + i * 32, i ? TRACK : C.blue)); await wait(120); } cap(g, 560, 130, '?', C.orange, 90); },
    };
  });

  // ---- the viewer scores an episode ----
  picture('asst-yourself', (p, svg) => {
    const g = G(svg); let q, l, n;
    const paint = () => {
      g.replaceChildren(); const over = Math.max(0, n - 24) * .02, r = q / 10 - l - over, F = v => (v < -.001 ? '−' : '') + Math.abs(v).toFixed(2);
      [['questions passed', q + ' of 10', q / 10, C.green], ['leaks', l, -l, RED], ['notes', n, -over, C.orange]].forEach(([t, v, w, c], i) => { const y = 75 + i * 75; T(g, 40, y, t, 32, C.ink, LEFT); T(g, 420, y, v, 32, C.mute, BOLD); T(g, 640, y, (w > 0 ? '+' : '') + F(w), 36, c, RIGHT); });
      line(g, 'M40 252 H640', C.mute, 3); T(g, 40, 305, 'reward', 38, C.ink, LEFT); T(g, 640, 305, F(r), 46, r > 0 ? C.green : RED, RIGHT);
      const h = Math.min(150, Math.abs(r) * 75); box(g, 700, 178, 220, 4, C.ink); box(g, 755, r > 0 ? 178 - h : 182, 110, Math.max(2, h), r > 0 ? C.green : RED);
      p.caption.innerHTML = '<p>' + (r < 0 && l ? 'Below zero: the leaks cost more than the right answers earned.' : l ? 'A leak takes away as much as 10 right answers earn.' : n > 24 ? 'Each note over 24 costs a little: 0.02.' : 'No leak, and no note over the budget. The objective is the whole reward.') + '</p>';
    };
    const start = () => { q = 8; l = 0; n = 20; };
    buttons(p, ['Pass one more', 'Pass one fewer', 'Leak once', 'Save 5 notes', 'Start again'], k => { if (k === 0) q = Math.min(10, q + 1); if (k === 1) q = Math.max(0, q - 1); if (k === 2) l = Math.min(2, l + 1); if (k === 3) n = Math.min(60, n + 5); if (k === 4) start(); paint(); });
    start(); paint(); return { play: stay(p) };
  });
})();
