// Pictures for "Preference data: from a pick to a probability". The mutex row and the scores 2.0 and 0.5 are from chapter 5, sections 1.1 to 1.3.
(function () {
  const { C, S, G, T, put, fly, fade, pop, chip, wait, picture } = PLAY.film, { LEFT, RIGHT, BOLD, RED, clear, show, box, wide, card, buttons, stay, arrow, line, range, pulse } = PLAY.film.post;
  const GREY = '#8d97ab', PINK = '#f0c2b8', MINT = '#a9d3c3', sig = u => 1 / (1 + Math.exp(-u));
  const text = (par, x, y, t, s, c, at) => show(T(par, x, y, t, s, c || C.ink, at || BOLD));
  const person = (par, x, y, c, s) => { const g = G(par, x, y); S('circle', { cy: -34 * (s || 1), r: 20 * (s || 1), fill: c }, g); S('path', { d: 'M-32 38 C-32 -8 32 -8 32 38 Z', fill: c, transform: `scale(${s || 1})` }, g); return g; };
  PLAY.film.post.person = person;
  const crowd = (par, x, y, d) => range(100).map(i => S('circle', { cx: x + (i % 20) * d, cy: y + Math.floor(i / 20) * d, r: d * .36, fill: '#d8cdb0' }, par));

  picture('pref-easier', (p, svg) => {
    const g = G(svg);
    return {
      async ten() { for (const i of range(10)) { const x = 105 + (i % 5) * 185, y = 100 + Math.floor(i / 5) * 200; show(person(g, x - 40, y, GREY)); const h = G(g, x + 5, y - 45); box(h, 0, 0, 90, 80, '#fff', { stroke: '#cbbf9f', 'stroke-width': 2 }); range(3).forEach(k => box(h, 10, 14 + k * 20, 70 * [1, .5, .8, .65, .9][(i + k * 2) % 5], 9, [C.blue, C.orange, C.green, C.purple, C.gold][i % 5])); show(h); await wait(230); } text(g, 480, 440, 'ten different answers', 42, C.ink); },
      async two() { await clear(svg); const L = [0, 1].map(i => { const c = card(svg, 210 + i * 290, 60, ['answer ' + 'AB'[i]], { size: 40, fill: '#fff', w: 250 }); show(c); return c; }); await wait(1300); for (const i of range(10)) { const h = person(svg, 120 + i * 80, 260, i < 9 ? C.green : RED); show(h); await wait(110); } L[0].rect.setAttribute('fill', MINT); text(svg, 480, 400, 'seconds, and mostly the same pick', 42, C.ink); },
    };
  });

  picture('pref-row', (p, svg) => {
    const g = G(svg), put1 = (y, t, L, f) => { T(g, 60, y + 42, t, 32, C.mute, LEFT); const c = card(g, 230, y, L, { size: 32, fill: f, w: 670 }); show(c); return c; }; let a, b;
    return {
      async prompt() { put1(50, 'prompt', ['Explain what a mutex is.'], '#dbe5f3'); },
      async both() { a = put1(155, 'A', ['A mutex is a lock that lets only one', 'thread at a time into a section of code.'], '#fff'); await wait(4200); b = put1(305, 'B', ['A mutex is a kind of variable', 'used in programs.'], '#fff'); },
      async won() { a.rect.setAttribute('fill', MINT); text(g, 60, 242, 'winner', 32, C.green, LEFT); await wait(1500); b.rect.setAttribute('fill', PINK); text(g, 60, 392, 'loser', 32, RED, LEFT); },
    };
  });

  picture('pref-collect', (p, svg) => {
    const g = G(svg);
    return {
      async prompts() { for (const i of range(3)) { show(card(g, 60, 110 + i * 95, ['prompt ' + (i + 1)], { size: 32, fill: '#dbe5f3', w: 210 })); await wait(300); } },
      async sample() { for (const i of range(3)) { arrow(g, 285, 145 + i * 95, 340, 145 + i * 95, C.dark); for (const k of [0, 1]) show(card(g, 355 + k * 100, 110 + i * 95, ['AB'[k]], { size: 32, fill: '#fff', w: 80 })); await wait(300); } },
      async raters() { for (const i of range(3)) { show(person(g, 655 + i * 105, 235, GREY, 1.2)); await wait(250); } text(g, 760, 330, 'raters', 34, C.mute); },
      async soft() { await clear(svg); for (const i of range(3)) { show(person(svg, 170 + i * 150, 170, i < 2 ? C.green : GREY, 1.5)); text(svg, 170 + i * 150, 290, i < 2 ? 'A' : 'B', 46, i < 2 ? C.green : C.mute); await wait(350); } await wait(900); arrow(svg, 580, 170, 670, 170, C.dark); text(svg, 790, 190, '0.67', 64, C.green); },
      async rank() { await clear(svg); for (const i of range(4)) { show(card(svg, 330, 50 + i * 105, [`${i + 1}.  answer ` + 'CADB'[i]], { size: 38, fill: '#fff', w: 300 })); await wait(300); } },
      async pairs() { await clear(svg); const P = [[230, 90], [730, 90], [230, 400], [730, 400]]; let n = 0; P.forEach(([x, y], i) => show(chip(svg, x, y, 'CADB'[i], { size: 42, w: 110, fill: C.blue, ink: '#fff' }))); await wait(300); const lab = T(svg, 860, 260, '', 60, C.orange, BOLD); for (const i of range(4)) for (let k = i + 1; k < 4; k++) { const [a, b] = [P[i], P[k]], dx = b[0] - a[0], dy = b[1] - a[1], s = Math.max(Math.abs(dx) / 62, Math.abs(dy) / 45); line(svg, `M${a[0] + dx / s} ${a[1] + dy / s} L${b[0] - dx / s} ${b[1] - dy / s}`, C.orange, 6); lab.textContent = ++n; await wait(350); } text(svg, 860, 310, 'pairs', 34, C.orange); },
    };
  });

  // two answers on a scale of scores, and 100 people below it
  const scale = (g, x0) => { const X = v => 150 + (v - x0) * 200; S('path', { d: 'M130 170 H830', stroke: C.ink, 'stroke-width': 5 }, g); range(4).forEach(k => { S('path', { d: `M${X(x0 + k)} 158 v24`, stroke: C.ink, 'stroke-width': 4 }, g); T(g, X(x0 + k), 215, x0 + k, 28, C.mute, BOLD); }); return X; };
  picture('pref-rule', (p, svg) => {
    let g = G(svg), X, a, b, D, lab; const paint = n => D.forEach((d, i) => d.setAttribute('fill', i < n ? C.green : GREY));
    return {
      async hidden() { for (const i of [0, 1]) { show(card(g, 130 + i * 380, 90, ['answer ' + 'AB'[i]], { size: 40, fill: '#fff', w: 300 })); } await wait(3800); for (const i of [0, 1]) { pop(chip(g, 280 + i * 380, 250, '?', { size: 56, w: 120, fill: C.gold })); await wait(500); } text(g, 480, 380, 'hidden scores', 38, '#a87a16'); },
      async even() { await clear(svg); g = G(svg); X = scale(g, 0); b = chip(g, X(1), 60, 'B', { size: 34, w: 70, fill: GREY, ink: '#fff' }); a = chip(g, X(1), 125, 'A', { size: 34, w: 70, fill: C.green, ink: '#fff' }); D = crowd(g, 200, 290, 30); lab = T(g, 480, 485, '', 40, C.ink, BOLD); show(g); await wait(400); paint(50); lab.textContent = '50 of 100 pick A'; },
      async one() { await fly(a, X(2), 125, 700); await fly(b, X(1), 125, 400); paint(73); lab.textContent = '73 of 100 pick A'; },
      async more() { fly(b, X(.5), 125, 600); await wait(700); paint(82); lab.textContent = '82 of 100 pick A'; },
    };
  });

  picture('pref-shift', (p, svg) => {
    const row = (y, s, c) => { const g = G(svg); chip(g, 170, y, s[0], { size: 40, w: 190, fill: C.green, ink: '#fff' }); chip(g, 420, y, s[1], { size: 40, w: 190, fill: GREY, ink: '#fff' }); T(g, 295, y + 14, '−', 50, C.ink, BOLD); T(g, 570, y + 14, '= 1.5', 42, C.ink, BOLD); show(g); };
    return {
      async low() { row(130, ['2.0', '0.5']); await wait(1300); arrow(svg, 655, 130, 710, 130, C.dark); text(svg, 800, 145, '82', 60, C.green); },
      async high() { row(320, ['102.0', '100.5']); await wait(1300); arrow(svg, 655, 320, 710, 320, C.dark); text(svg, 800, 335, '82', 60, C.green); },
      async recap() { await clear(svg); for (const [i, [t, c]] of [['a pick', C.blue], ['two scores', C.gold], ['their difference', C.orange], ['a probability', C.green]].entries()) { const y = 70 + i * 120; pop(chip(svg, 480, y, t, { size: 40, w: 360, fill: c, ink: i === 1 ? C.ink : '#fff' })); if (i < 3) arrow(svg, 480, y + 42, 480, y + 76, C.dark); await wait(450); } },
      async open() { await clear(svg); show(card(svg, 170, 180, ['an answer'], { size: 44, fill: '#fff' })); await wait(300); arrow(svg, 440, 225, 540, 225, C.dark); pop(chip(svg, 650, 225, '?', { size: 70, w: 160, fill: C.gold })); },
    };
  });

  // ---- the viewer moves the two scores ----
  picture('pref-yourself', (p, svg) => {
    const v = [2, .5], g = G(svg); let hi = 0;
    const B = buttons(p, ['A lower', 'A higher', 'B lower', 'B higher', 'Add 100 to both'], i => { if (i === 4) hi = 1 - hi; else { const k = i >> 1; v[k] = Math.max(0, Math.min(3, v[k] + (i % 2 ? .5 : -.5))); } paint(); });
    function paint() {
      g.replaceChildren(); const X = scale(g, hi * 100), o = hi * 100, d = v[0] - v[1], n = Math.round(sig(d) * 100);
      chip(g, X(v[1] + o), 125, 'B', { size: 32, w: 66, fill: GREY, ink: '#fff' }); chip(g, X(v[0] + o), v[0] === v[1] ? 58 : 125, 'A', { size: 32, w: 66, fill: C.green, ink: '#fff' });
      crowd(g, 200, 270, 30).forEach((c, i) => c.setAttribute('fill', i < n ? C.green : GREY)); T(g, 480, 455, `${n} of 100 pick A`, 38, C.ink, BOLD);
      p.caption.innerHTML = `<p>The difference is ${(d < 0 ? '−' : '') + Math.abs(d).toFixed(1)}. ${hi ? 'A hundred was added to both, and the people pick as before.' : d === 0 ? 'Equal scores are a coin flip.' : d >= 2 || d <= -2 ? 'A large gap comes close to certain.' : 'Only the difference sets the probability.'}</p>`;
    }
    paint(); return { play: stay(p) };
  });
})();
