// Pictures for "The reward model, and what it gets wrong". The scores 2.0 and 1.0 and their losses are from chapter 5, section 1.5.
(function () {
  const { C, S, G, T, put, fly, fade, pop, chip, wait, picture } = PLAY.film, { LEFT, RIGHT, BOLD, RED, clear, show, box, wide, card, buttons, stay, arrow, line, range, pulse, model, reward, text } = PLAY.film.post;
  const GREY = '#8d97ab', PINK = '#f0c2b8', MINT = '#a9d3c3', DARKGOLD = '#a87a16', sig = u => 1 / (1 + Math.exp(-u));

  picture('rew-build', (p, svg) => {
    const g = G(svg), X = i => 95 + i * 86; let top, V;
    return {
      async copy() { const m = model(g, 150, 110, 230, C.blue, 'policy'); show(m); await wait(900); arrow(g, 410, 225, 520, 225, C.dark); show(reward(g, 550, 110, 230)); text(g, 465, 195, 'copy', 32, C.mute); },
      async read() { await clear(svg); const h = G(svg); svg.g = h; for (const i of range(9)) { const c = i < 4 ? C.blue : C.green; box(h, X(i) - 34, 420, 68, 48, c, { opacity: .85 }); } T(h, X(1.5), 505, 'the prompt', 32, C.blue, BOLD); T(h, X(6), 505, 'the answer', 32, C.green, BOLD); show(h); await wait(1300); const t = G(h); box(t, 55, 270, 770, 120, DARKGOLD); svg.t = T(t, 440, 343, 'the transformer', 40, '#fff', BOLD); show(t); await wait(1300); V = range(9).map(i => { const v = box(h, X(i) - 11, 160, 22, 90, C.purple); show(v); return v; }); },
      async swap() { const h = svg.g; top = G(h); box(top, 55, 60, 770, 70, GREY); T(top, 440, 106, 'the output layer', 36, '#fff', BOLD); show(top); await wait(1300); await fly(top, 0, -160, 700); await wait(400); const n = G(h); box(n, X(8) - 60, 75, 120, 56, C.orange); T(n, X(8), 114, 'new', 32, '#fff', BOLD); show(n); await wait(500); arrow(h, X(8) - 68, 103, X(8) - 125, 103, C.dark); pop(chip(h, X(8) - 185, 103, '7', { size: 40, w: 90, fill: C.gold })); },
      async last() { V.forEach((v, i) => fade(v, i === 8 ? 1 : .18, 500)); await wait(900); for (const i of range(8)) { line(svg.g, `M${X(i)} 415 C${X(i)} 300 ${X(8) - 60} 330 ${X(8) - 4} 254`, C.purple, 3, { opacity: .6 }); await wait(110); } svg.g.appendChild(svg.t); },
    };
  });

  const pair = (g, a, b, L, c) => { for (const [i, [t, v, f]] of [['winner', a, C.green], ['loser', b, GREY]].entries()) { const y = 110 + i * 130; T(g, 80, y + 12, t, 36, f, LEFT); const w = box(g, 250, y - 30, 1, 60, f); wide(w, v * 170, 700); text(g, 270 + v * 170, y + 13, v.toFixed(1), 38, f, LEFT); } T(g, 80, 402, 'loss', 36, c, LEFT); const l = box(g, 250, 372, 1, 60, c); wide(l, L * 300, 900); text(g, 270 + L * 300, 415, L.toFixed(2), 38, c, LEFT); };
  picture('rew-pair', (p, svg) => {
    const g = G(svg);
    return {
      async twice() { show(reward(g, 380, 130, 200)); for (const [i, [t, f, n]] of [['winner', MINT, '2.0'], ['loser', PINK, '1.0']].entries()) { const y = 120 + i * 150; show(card(g, 50, y, ['prompt', '+ ' + t], { size: 32, fill: f, w: 210 })); arrow(g, 275, y + 55, 365, y + 55, C.dark); await wait(700); arrow(g, 595, y + 55, 685, y + 55, C.dark); pop(chip(g, 760, y + 55, n, { size: 42, w: 120, fill: C.gold })); await wait(700); } text(g, 480, 440, 'one model, run twice', 38, DARKGOLD); },
      async right() { await clear(svg); pair(G(svg), 2, 1, .31, C.green); },
      async wrong() { await clear(svg); pair(G(svg), 1, 2, 1.31, RED); },
    };
  });

  picture('rew-back', (p, svg) => {
    const X = i => 80 + i * 56, Y = [90, 330]; const g = G(svg); let A;
    return {
      async start() { A = Y.map((y, k) => { const h = G(g); range(4).forEach(b => range(9).forEach(i => S('circle', { cx: X(i), cy: y + b * 38, r: 11, fill: '#d8cdb0', class: 'd' }, h))); T(h, X(4), y - 32, k ? 'the loser' : 'the winner', 32, k ? C.mute : C.green, BOLD); show(h); return h; }); await wait(400); for (const [k, y] of Y.entries()) { line(g, `M${X(8) + 16} ${y} L690 ${k ? 285 : 235}`, C.orange, 6); } pop(chip(g, 780, 260, 'the loss', { size: 38, w: 190, fill: RED, ink: '#fff' })); A.forEach(h => h.querySelectorAll('.d')[8].setAttribute('fill', C.orange)); },
      async spread() { await wait(1200); for (const b of range(4)) { for (let i = 8; i >= 0; i--) { if (!b && i === 8) continue; A.forEach(h => h.querySelectorAll('.d')[b * 9 + i].setAttribute('fill', C.orange)); if (b < 2 || i % 3 === 0) await wait(120); } } },
      async add() { await clear(svg); for (const [i, t] of ['from the winner', 'from the loser'].entries()) { const h = G(svg, 60, 90 + i * 170); T(h, 0, 0, t, 32, C.mute, LEFT); range(8).forEach(k => { const v = [30, -14, 22, 8, -26, 18, -8, 28][(k + i * 3) % 8]; box(h, k * 34, v > 0 ? 60 - v : 60, 24, Math.abs(v), C.orange, { rx: 3 }); }); show(h); await wait(500); } text(svg, 400, 240, '+', 70, C.ink); arrow(svg, 450, 220, 550, 220, C.dark); show(reward(svg, 590, 110, 230)); await wait(900); text(svg, 705, 400, 'one update', 36, DARKGOLD); },
    };
  });

  picture('rew-good', (p, svg) => {
    const g = G(svg), Xp = v => 90 + v * 7.7; let b;
    return {
      async held() { T(g, 90, 110, 'ranked as people did', 34, C.mute, LEFT); show(box(g, 90, 140, 770, 90, '#e9dcc0')); b = box(g, 90, 140, 1, 90, GREY); T(g, 860, 270, '100%', 32, C.mute, RIGHT); await wait(2700); await wide(b, 385, 900); text(g, Xp(50), 270, '50%', 32, C.mute); },
      async guess() { for (const [k, t] of ['one rater', 'another rater'].entries()) { const y = 345 + k * 95; T(g, 90, y + 12, t, 34, C.mute, LEFT); for (const i of range(4)) { show(chip(g, 440 + i * 130, y, k && i === 3 ? 'B' : 'ABAA'[i], { size: 36, w: 90, fill: k && i === 3 ? RED : C.green, ink: '#fff' })); await wait(150); } } },
      async ceiling() { b.setAttribute('fill', C.green); await wide(b, 75 * 7.7, 900); text(g, Xp(75), 125, '75%', 38, C.green); },
    };
  });

  const page = (par, x, y, n, c) => { const h = G(par, x, y); box(h, 0, 0, 200, 34 + n * 20, '#fff', { stroke: '#cbbf9f', 'stroke-width': 3 }); range(n).forEach(k => box(h, 18, 20 + k * 20, 164 * [1, .85, .93, .6][k % 4], 10, c || '#cfc7b4')); return h; };
  picture('rew-flaws', (p, svg) => {
    return {
      async long() { for (const [i, n] of [4, 9, 16].entries()) { const x = 100 + i * 280; show(page(svg, x, 50, n)); await wait(300); pop(chip(svg, x + 100, 470, [4, 6, 8][i], { size: 40, w: 90, fill: C.gold })); await wait(700); } },
      async sure() { await clear(svg); for (const [i, [t, v]] of [['I am certain that ...', 8], ['What a great question!', 8], ['I am not sure.', 4]].entries()) { show(card(svg, 90, 70 + i * 130, [t], { size: 38, fill: i < 2 ? PINK : '#fff', w: 560 })); await wait(300); pop(chip(svg, 780, 107 + i * 130, v, { size: 42, w: 100, fill: C.gold })); await wait(700); } },
      async far() { await clear(svg); const g = G(svg); S('path', { d: 'M80 420 H880', stroke: C.ink, 'stroke-width': 5 }, g); box(g, 100, 100, 330, 316, MINT, { opacity: .5 }); T(g, 265, 465, 'answers it has seen', 32, C.green, BOLD); T(g, 690, 465, 'unusual answers', 32, RED, BOLD); show(g); const f = x => x < 430 ? 260 + 30 * Math.sin(x / 45) : 260 + (x - 430) * .33 * Math.sin((x - 430) / 28); let d = `M100 ${f(100)}`; const q = line(g, d, C.purple, 7); for (let x = 110; x <= 860; x += 10) { d += ` L${x} ${f(x)}`; q.setAttribute('d', d); if (x % 40 === 0) await wait(90); } },
      async recap() { await clear(svg); const g = G(svg), X = i => 100 + i * 95; range(9).forEach(i => box(g, X(i) - 36, 300, 72, 56, i < 4 ? C.blue : C.green, { opacity: i === 8 ? 1 : .75 })); show(g); await wait(500); for (const i of range(8)) line(g, `M${X(i)} 292 C${X(i)} 120 ${X(8)} 120 ${X(8)} 284`, C.orange, 5); text(g, X(1.5), 410, 'the prompt', 34, C.blue); text(g, X(6), 410, 'the answer', 34, C.green); },
      async open() { await clear(svg); show(reward(svg, 100, 120, 210)); await wait(300); pop(chip(svg, 420, 225, '7', { size: 50, w: 110, fill: C.gold })); await wait(300); arrow(svg, 490, 225, 610, 225, C.dark); text(svg, 548, 190, '?', 56, RED); show(model(svg, 640, 120, 210, C.blue, 'policy')); },
    };
  });

  // ---- the viewer picks, and a tiny reward model of two numbers learns from the picks ----
  picture('rew-yourself', (p, svg) => {
    // each pair: two answers with [length, correct]
    const P = [[[1, 1], [0, 0]], [[1, 0], [0, 1]], [[0, 1], [1, 0]], [[1, 1], [0, 1]], [[0, 0], [1, 1]], [[0, 1], [0, 0]]], g = G(svg); let n = 0, w = [0, 0], last = null;
    const B = buttons(p, ['Left is better', 'Right is better', 'Start again'], i => { if (i === 2) { n = 0; w = [0, 0]; last = null; } else { const [a, b] = P[n % 6], d = [a[0] - b[0], a[1] - b[1]], s = i ? -1 : 1, u = s * (w[0] * d[0] + w[1] * d[1]); last = Math.log(1 + Math.exp(-u)); const k = 1 - sig(u); w = w.map((v, j) => v + 1.2 * k * s * d[j]); n++; } paint(); });
    function paint() {
      g.replaceChildren(); P[n % 6].forEach(([l, c], i) => { const x = 60 + i * 235; page(g, x, 60, l ? 13 : 5, c ? '#8fc3b0' : '#e6a99c'); T(g, x + 100, 415, c ? 'right' : 'wrong', 32, c ? C.green : RED, BOLD); }); T(g, 275, 38, 'which is better?', 28, C.mute, BOLD);
      T(g, 560, 80, 'what the reward model rewards', 25, DARKGOLD, LEFT); w.forEach((v, j) => { const y = 135 + j * 130, L = Math.min(150, Math.abs(v) * 60); T(g, 560, y, j ? 'being right' : 'length', 30, C.ink, LEFT); S('path', { d: `M735 ${y + 12} v60`, stroke: C.ink, 'stroke-width': 4 }, g); if (L > 1) box(g, v > 0 ? 737 : 733 - L, y + 18, L, 48, v > 0 ? DARKGOLD : GREY, { rx: 4 }); }); if (last != null) T(g, 560, 400, 'last loss: ' + last.toFixed(2), 30, RED, LEFT);
      p.caption.innerHTML = '<p>' + (!n ? 'Pick the better answer. The reward model learns from your picks.' : Math.abs(w[0] - w[1]) < .05 && w[1] > .05 ? 'The better answer was long and right. It cannot tell which of the two you liked.' : w[0] > w[1] + .05 ? 'It has learned that long is good. Length was the easiest thing to see in your picks.' : w[1] > .05 ? 'It has learned that right is good. Keep picking, and the loss falls.' : 'It has not found out what you like.') + '</p>';
    }
    paint(); return { play: stay(p) };
  });
})();
