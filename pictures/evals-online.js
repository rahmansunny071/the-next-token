// Pictures for "What happens with real users?". The numbers are from chapter 8, section 7.
(function () {
  const { C, S, G, T, fly, fade, hide, pop, chip, wait, tween, picture } = PLAY.film, { LEFT, RIGHT, BOLD, RED, clear, show, box, wide, stay, arrow, line, range, buttons } = PLAY.film.post, { MINT, PINK, SKY, SAND, TRACK, GREY } = PLAY.film.run, { cap, person, grid, mark, sheet, curve, say } = PLAY.film.eval;
  const sys = (g, x, y, t, c) => { const h = chip(g, x, y, t, { size: 40, w: 270, fill: c, ink: '#fff' }); show(h); return h; };

  picture('on-two', (p, svg) => {
    let g = G(svg);
    return {
      async offline() { show(sheet(g, 130, 90, 240, 280, 9)); cap(g, 250, 460, 'a fixed set', C.ink, 38); await wait(2400); arrow(g, 420, 225, 540, 225, C.mute, 7); arrow(g, 540, 225, 420, 225, C.mute, 7); cap(g, 480, 180, 'alike?', C.orange, 38); range(9).forEach(i => show(person(g, 620 + (i % 3) * 110, 140 + Math.floor(i / 3) * 110, .8, [C.orange, C.blue, C.green, C.purple][i % 4]))); cap(g, 730, 460, 'real traffic', C.ink, 38); },
      async online() { await clear(svg); g = G(svg); sys(g, 760, 130, 'current', C.blue); sys(g, 760, 340, 'new', C.green); for (const i of range(12)) { const u = person(g, 80, 245, .7), up = (i * 7) % 5 < 2 || i % 4 === 0; show(u, 120); fly(u, 540 - (Math.floor(i / 2) % 3) * 62, (up ? 130 : 340), 800).catch(() => {}); await wait(330); } },
    };
  });

  picture('on-unit', (p, svg) => {
    let g = G(svg); const msgs = async (cols, y0) => { for (const [i, c] of cols.entries()) { show(box(g, 330, y0 + i * 72, 480, 54, c, { rx: 14 })); await wait(320); } };
    return {
      async request() { show(person(g, 150, 220, 1.6)); await msgs([C.blue, C.green, C.green, C.blue, C.green], 60); cap(g, 570, 465, 'each request by itself', C.ink, 36); },
      async user() { await clear(svg); g = G(svg); for (const [k, c] of [C.blue, C.green].entries()) { const x = 100 + k * 455; show(person(g, x, 180, 1.3, k ? C.purple : C.orange)); for (const i of range(4)) { show(box(g, x + 90, 85 + i * 72, 250, 54, c, { rx: 14 })); await wait(200); } } cap(g, 480, 440, 'one user, one system', C.ink, 38); },
    };
  });

  picture('on-guardrail', (p, svg) => {
    let g = G(svg);
    return {
      async primary() { cap(g, 60, 90, 'primary metric', C.green, 38, LEFT); cap(g, 60, 180, 'tasks completed', C.ink, 34, LEFT); arrow(g, 420, 200, 540, 130, C.green, 9); },
      async guard() { line(g, 'M60 235 H900', TRACK, 5); cap(g, 60, 295, 'guardrail metric', C.orange, 38, LEFT); cap(g, 60, 385, 'time, 95th percentile', C.ink, 34, LEFT); await wait(2200); cap(g, 740, 185, '+2%', C.green, 78); await wait(900); arrow(g, 480, 400, 600, 330, RED, 9); cap(g, 750, 395, '+40%', RED, 78); },
      async novelty() { await clear(svg); g = G(svg); line(g, 'M90 400 H880', C.mute, 4); cap(g, 90, 60, 'clicks', C.mute, 34, LEFT); range(3).forEach(i => cap(g, 260 + i * 240, 445, 'week ' + (i + 1), C.ink, 32)); await curve(g, 'M90 310 L200 310 C240 110 330 110 380 180 C450 270 540 305 660 310 L880 310', C.orange, 2600); line(g, 'M90 310 H880', C.mute, 4).setAttribute('stroke-dasharray', '12 10'); },
    };
  });

  picture('on-peeking', (p, svg) => {
    let g = G(svg); const W = [0, 12, -8, 20, 34, 15, 48, 30, 62, 44, 78, 55, 40, 86, 60, 35, 52, 28, 10, 24, 14], X = i => 80 + i * 40, Y = v => 270 - v * 2.2;
    const base = () => { line(g, 'M80 270 H880', C.mute, 4); [-1, 1].forEach(s => line(g, `M80 ${270 - s * 165} H880`, RED, 4).setAttribute('stroke-dasharray', '14 10')); cap(g, 885, 92, 'looks significant', RED, 28, RIGHT); };
    return {
      async one() { base(); await curve(g, 'M' + W.map((v, i) => X(i) + ' ' + Y(v)).join(' L'), C.blue, 1900); show(S('circle', { cx: X(20), cy: Y(W[20]), r: 18, fill: C.green }, g)); cap(g, 780, 480, 'one look: 5%', C.green, 36); },
      async look() { await clear(svg); g = G(svg); base(); for (const i of range(20)) { line(g, `M${X(i)} ${Y(W[i])} L${X(i + 1)} ${Y(W[i + 1])}`, C.blue, 8); const hit = W[i + 1] > 75; S('circle', { cx: X(i + 1), cy: Y(W[i + 1]), r: hit ? 20 : 9, fill: hit ? RED : C.dark }, g); await wait(110); if (hit && i < 11) { cap(g, X(i + 1) + 30, 60, 'stop!', RED, 40, LEFT); break; } } cap(g, 480, 480, '20 looks', C.dark, 40); },
      async quarter() { await clear(svg); g = G(svg); for (const [i, [t, n, c]] of [['one look', 1, C.green], ['20 looks', 5, RED]].entries()) { const y = 90 + i * 200; cap(g, 60, y + 62, t, C.ink, 40, LEFT); grid(g, 300, y, 20, 10, 46, k => k < n ? c : TRACK); cap(g, 785, y + 62, i ? '25%' : '5%', c, 64, LEFT); await wait(700); } },
      async fix() { cap(g, 480, 480, 'fix the size in advance', C.blue, 40); },
    };
  });

  picture('on-sixty', (p, svg) => {
    let g = G(svg), Q; const BAD = [13, 31, 52];
    return {
      async grid() { cap(g, 480, 55, '10 systems', C.mute, 32); const t = T(G(g, 95, 245), 0, 0, '6 metrics', 32, C.mute, BOLD); t.setAttribute('transform', 'rotate(-90)'); Q = grid(g, 130, 80, 60, 10, 58, () => '#cfe0d8'); Q.forEach(hide); for (const q of Q) { show(q, 120); await wait(22); } cap(g, 830, 270, '60', C.ink, 100); },
      async alarms() { for (const i of BAD) { Q[i].setAttribute('fill', RED); await wait(350); } cap(g, 830, 380, '3 alarms', RED, 40); cap(g, 420, 480, 'nothing is wrong', C.green, 38); },
      async correct() { for (const i of BAD) Q[i].setAttribute('fill', '#cfe0d8'); await wait(300); g.textContent = ''; const L = [150, 130, 95, 88, 70, 62, 55, 48, 45, 40, 36, 33]; cap(g, 480, 60, 'a stricter line for many tests', C.blue, 40); line(g, 'M80 400 H880', C.mute, 4); L.forEach((h, i) => box(g, 95 + i * 65, 400 - h * 1.5, 48, h * 1.5, i < 4 ? '#e3a598' : TRACK)); line(g, 'M80 280 H880', RED, 5).setAttribute('stroke-dasharray', '14 10'); await wait(900); line(g, 'M80 150 H880', C.blue, 7); },
      async recap() { await clear(svg); g = G(svg); for (const i of range(20)) { const h = G(g, 90 + (i % 10) * 87, 170 + Math.floor(i / 10) * 150); S('ellipse', { rx: 34, ry: 21, fill: '#fff', stroke: C.dark, 'stroke-width': 5 }, h); S('circle', { r: 10, fill: i === 13 ? RED : C.dark }, h); show(h, 120); await wait(45); } cap(g, 480, 430, 'every look is a test', C.ink, 42); },
      async next() { await clear(svg); g = G(svg); cap(g, 480, 260, '74', C.ink, 150); range(9).forEach(i => S('circle', { cx: 270 + i * 53, cy: 350 + (i * 29) % 60, r: 11, fill: GREY }, g)); await wait(700); cap(g, 740, 230, '?', C.orange, 110); },
    };
  });

  picture('on-yourself', (p, svg) => {
    const g = G(svg); let looks = 0, nights = 0, alarms = 0, last = [], strict = false;
    const B = buttons(p, ['One night', '20 nights', 'Correct for 60 tests'], i => { if (i === 2) { strict = !strict; nights = alarms = 0; last = []; } else for (const _ of range(i ? 20 : 1)) { last = range(60).map(() => Math.random() < .05 / (strict ? 60 : 1)); nights++; alarms += last.filter(Boolean).length; } paint(); });
    function paint() { g.textContent = ''; B[2].style.background = strict ? C.green : ''; B[2].style.color = strict ? '#fff' : ''; grid(g, 90, 60, 60, 10, 58, i => last[i] ? RED : '#cfe0d8'); T(g, 800, 130, String(alarms), 92, RED, BOLD); T(g, 800, 175, 'false alarms', 30, C.mute, BOLD); T(g, 800, 270, String(nights), 64, C.ink, BOLD); T(g, 800, 312, nights === 1 ? 'night' : 'nights', 30, C.mute, BOLD); if (nights) T(g, 800, 385, (alarms / nights).toFixed(1) + ' a night', 34, C.ink, BOLD); say(p, nights ? 'Nothing is wrong with any of the ten systems. Every red square is chance.' : '60 tests, and nothing is wrong. How many alarms come?'); }
    paint(); return { play: stay(p) };
  });
})();
