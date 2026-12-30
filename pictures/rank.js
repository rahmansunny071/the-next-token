// Pictures for "What a low-rank change is". The matrices, the inputs and the counts are from chapter 4, section 3, steps 1 to 3.
(function () {
  const { C, S, G, T, put, fly, fade, hide, pop, chip, tween, wait, picture } = PLAY.film, { LEFT, RIGHT, BOLD, RED, PALE, clear, show, box, wide, card, buttons, stay, arrow, range, pulse, line } = PLAY.film.post;
  const A = '#a9d3c3', Q = '#bcd0ea';
  const text = (par, x, y, t, s, c, at) => show(T(par, x, y, t, s, c || C.ink, at || BOLD));
  // A matrix of numbers, drawn from its top left corner. rows[i] is a row that can be moved.
  const mat = (par, x, y, M, o) => { o = Object.assign({ w: 84, h: 66, size: 34, fill: () => C.paper }, o); const g = G(par, x, y); g.w = M[0].length * o.w; g.h = M.length * o.h; g.rows = M.map((r, i) => { const h = G(g, 0, i * o.h); h.cells = r.map((v, j) => { const b = box(h, j * o.w + 3, 3, o.w - 6, o.h - 6, o.fill(i, j), { stroke: '#cbbf9f', 'stroke-width': 2, rx: 6 }), t = T(h, j * o.w + o.w / 2, o.h / 2 + o.size * .35, String(v).replace('-', '−'), o.size, C.ink, BOLD); return { b, t }; }); return h; }); return g; };
  const R1 = [[4, 5, 6], [8, 10, 12], [12, 15, 18]], R2 = [[1, 0, 2], [0, 1, 3], [1, 1, 5]], R3 = [[1, 0, 0], [0, 1, 0], [0, 0, 1]];
  // A large matrix, too fine to count, with its two sizes.
  const sheet = (par, x, y, s, c, n) => { const g = G(par, x, y); box(g, 0, 0, s, s, c, { rx: 4 }); for (const i of range((n || 16) - 1)) S('path', { d: `M${(i + 1) * s / (n || 16)} 0 V${s} M0 ${(i + 1) * s / (n || 16)} H${s}`, stroke: '#fff', 'stroke-width': 1.5, opacity: .35 }, g); return g; };
  Object.assign(PLAY.film.post, { mat, sheet });

  picture('rank-costs', (p, svg) => {
    const g = G(svg);
    return {
      async memory() { for (const [i, [t, c]] of [['weight', C.dark], ['gradient', C.orange], ['Adam: average', C.blue], ['Adam: average', C.purple]].entries()) { const b = G(g, 70 + i * 208, 130); box(b, 0, 0, 196, 110, c); T(b, 98, 65, t, 24, '#fff', BOLD); T(b, 98, 155, '4 bytes', 32, C.mute, BOLD); show(b); await wait(i ? 1100 : 1500); } text(g, 480, 400, '16 bytes for each weight', 46, C.ink); },
      async sizes() { await clear(svg); for (const [i, [n, a, b, la, lb]] of [['GPT-2 small', .25, 2, '0.25', '2.0'], ['a model of 4 billion', 8, 64, '8', '64']].entries()) { const y = 80 + i * 235, h = G(svg); T(h, 60, y, n, 34, C.ink, LEFT); box(h, 200, y + 22, Math.max(a * 9, 5), 56, A, { rx: 4 }); T(h, 185, y + 62, 'run', 30, C.mute, RIGHT); T(h, 215 + Math.max(a * 9, 5), y + 62, la + ' GB', 32, C.green, LEFT); show(h); await wait(i ? 2000 : 1500); T(h, 185, y + 132, 'train', 30, C.mute, RIGHT); const r = box(h, 200, y + 92, 1, 56, C.orange, { rx: 4 }); await wide(r, b * 9, 700); text(h, 215 + b * 9, y + 132, lb + ' GB', 32, C.orange, LEFT); await wait(1200); } },
      async copies() { await clear(svg); for (const i of range(10)) { const s = sheet(svg, 70 + (i % 5) * 170, 80 + Math.floor(i / 5) * 190, 140, C.blue, 8); T(s, 70, 84, 'task ' + (i + 1), 30, '#fff', BOLD); show(s, 200); await wait(180); } },
      async frozen() { await clear(svg); const s = sheet(svg, 250, 80, 330, '#8d97ab', 14); T(s, 165, 178, 'frozen', 50, '#fff', BOLD); show(s); await wait(2100); const a = box(svg, 620, 80, 26, 330, C.orange), b = box(svg, 660, 80, 26, 330, C.orange); show(a); show(b); text(svg, 705, 250, 'trained', 38, C.orange, LEFT); },
    };
  });

  picture('rank-delta', (p, svg) => {
    const g = G(svg); let s;
    return {
      async before() { s = sheet(g, 110, 90, 300, C.blue); show(s); T(g, 260, 65, '768', 34, C.blue, BOLD); T(g, 98, 250, '768', 34, C.blue, RIGHT); text(g, 260, 440, 'the query matrix', 32, C.mute); await wait(2600); text(g, 260, 490, '589,824 numbers', 36, C.ink); },
      async change() { T(g, 495, 255, '+', 70, C.ink, BOLD); const c = G(g, 580, 90), n = 16, L = []; for (const i of range(n * n)) L.push(box(c, (i % n) * 300 / n, Math.floor(i / n) * 300 / n, 300 / n - 1, 300 / n - 1, C.orange, { rx: 2, 'fill-opacity': .25 + .75 * Math.abs(Math.sin(i * 12.9898)) % 1 })); show(c); for (const k of range(5)) { L.forEach((b, i) => b.setAttribute('fill-opacity', .2 + .8 * Math.abs(Math.sin(i * 12.9 + k * 1.7)))); await wait(260); } text(g, 730, 440, 'the change', 32, C.orange); },
      async need() { text(g, 730, 490, '589,824 numbers?', 36, C.orange); },
    };
  });

  picture('rank-three', (p, svg) => {
    let g = G(svg), m; const word = (t, c) => text(g, 480, 470, t, 48, c);
    return {
      async one() { m = mat(g, 140, 100, R1); show(m); for (const [i, t] of [[1, 'the first × 2'], [2, 'the first × 3']]) { await wait(1300); m.rows[i].cells.forEach(c => c.b.setAttribute('fill', '#d6d0c0')); text(g, 440, 145 + i * 66, t, 38, C.mute, LEFT); } await wait(1700); m.rows[0].cells.forEach(c => c.b.setAttribute('fill', A)); text(g, 440, 145, 'really there', 38, C.green, LEFT); word('rank 1', C.green); },
      async two() { await clear(svg); g = G(svg); m = mat(g, 140, 100, R2); show(m); },
      async built() { m.rows[2].cells.forEach(c => c.b.setAttribute('fill', '#d6d0c0')); [0, 1].forEach(i => { m.rows[i].cells.forEach(c => c.b.setAttribute('fill', A)); text(g, 440, 145 + i * 66, 'really there', 38, C.green, LEFT); }); text(g, 440, 277, 'the first + the second', 38, C.mute, LEFT); await word('rank 2', C.green); },
      async three() { await clear(svg); g = G(svg); m = mat(g, 140, 100, R3); show(m); await wait(500); for (const i of range(3)) { m.rows[i].cells.forEach(c => c.b.setAttribute('fill', A)); text(g, 440, 145 + i * 66, 'really there', 38, C.green, LEFT); await wait(350); } await word('rank 3: full rank', C.green); },
    };
  });

  picture('rank-store', (p, svg) => {
    let g = G(svg);
    return {
      async pair() { const m = mat(g, 60, 130, R1); show(m); T(g, 186, 380, '9 numbers', 36, C.mute, BOLD); await wait(3300); T(g, 370, 240, '=', 60, C.ink, BOLD); const v = mat(g, 640, 196, [R1[0]], { fill: () => A }); show(v); text(g, 766, 300, 'the real row', 30, C.green); await wait(1900); const u = mat(g, 430, 130, [[1], [2], [3]], { fill: () => '#f6d3bd' }); show(u); T(g, 575, 245, '×', 54, C.ink, BOLD); text(g, 472, 375, 'multipliers', 30, C.orange); await wait(1200); text(g, 620, 460, '6 numbers', 46, C.ink); },
      async two() { await clear(svg); g = G(svg); show(mat(g, 60, 130, R2)); T(g, 355, 245, '=', 60, C.ink, BOLD); await wait(900); show(mat(g, 670, 163, R2.slice(0, 2), { fill: () => A })); text(g, 796, 340, 'the real rows', 30, C.green); await wait(1500); show(mat(g, 410, 130, [[1, 0], [0, 1], [1, 1]], { fill: () => '#f6d3bd' })); T(g, 620, 245, '×', 54, C.ink, BOLD); text(g, 494, 375, 'multipliers', 30, C.orange); },
      async large() { await clear(svg); g = G(svg); const s = sheet(g, 80, 80, 330, C.blue); show(s); await wait(2300); text(g, 245, 465, '589,824', 44, C.blue); await wait(2400); T(g, 490, 260, '=', 60, C.ink, BOLD); show(box(g, 565, 80, 7, 330, C.orange, { rx: 2 })); show(box(g, 600, 80, 330, 7, C.green, { rx: 2 })); text(g, 750, 260, 'rank 8', 46, C.ink); text(g, 750, 465, '12,288', 44, C.orange); },
    };
  });

  // An input of three numbers, its match with the pattern, and the change to the output.
  const U = [1, 2, 3], V = [4, 5, 6], dot = x => x.reduce((a, v, i) => a + v * U[i], 0);
  const job = (par, y, x, o) => { const g = G(par, 0, y), s = dot(x), h = { w: 62, h: 58, size: 30 }; mat(g, 50, 0, [x], h); arrow(g, 250, 29, 330, 29, C.dark, 5); g.m = T(g, 385, 44, s, 46, C.orange, BOLD); arrow(g, 440, 29, 520, 29, C.dark, 5); mat(g, 545, 0, [V.map(v => v * s)], Object.assign({}, h, { fill: () => s ? A : '#d6d0c0' })); if (!o) for (const [i, v] of V.entries()) box(g, 750 + i * 0, 6 + i * 17, Math.abs(v * s) * 7, 12, s < 0 ? RED : C.green, { rx: 3 }); return g; };
  picture('rank-job', (p, svg) => {
    const g = G(svg);
    return {
      async check() { show(mat(g, 60, 100, [[2, 1, 0]])); T(g, 186, 210, 'the input', 32, C.mute, BOLD); await wait(1500); arrow(g, 325, 133, 400, 133, C.dark); const u = mat(g, 420, 34, [[1], [2], [3]], { fill: () => '#f6d3bd' }); show(u); T(g, 462, 275, 'the pattern', 32, C.orange, BOLD); await wait(1700); arrow(g, 520, 133, 590, 133, C.dark); text(g, 640, 155, '4', 64, C.orange); text(g, 640, 210, 'the match', 32, C.orange); await wait(1500); arrow(g, 640, 235, 640, 300, C.dark); show(mat(g, 514, 320, [V], { fill: () => A })); T(g, 640, 425, 'one fixed vector', 32, C.green, BOLD); await wait(900); T(g, 490, 372, '×', 44, C.ink, BOLD); text(g, 430, 370, '4', 54, C.orange); text(g, 480, 500, 'the output moves by 16, 20, 24', 38, C.ink); },
      async inputs() { await clear(svg); T(svg, 143, 45, 'input', 28, C.mute, BOLD); T(svg, 385, 45, 'match', 28, C.mute, BOLD); T(svg, 640, 45, 'change to the output', 28, C.mute, BOLD); for (const [i, x] of [[1, 0, 0], [0, 0, 1], [2, 1, 0]].entries()) { show(job(svg, 75 + i * 105, x)); await wait(950); } },
      async none() { const j = job(svg, 390, [3, 0, -1]); show(j); await wait(700); await pulse(j, 500); text(svg, 835, 430, 'unchanged', 30, C.mute); },
    };
  });

  picture('rank-bet', (p, svg) => {
    const g = G(svg), pat = (par, x, y, i, s) => { const h = G(par, x, y); box(h, 0, 0, s, s, ['#f6d3bd', '#f2b632', '#e6b48f', '#d9682b'][i % 4], { rx: 4 }); arrow(h, s + 5, s / 2, s + 30, s / 2, C.dark, 4); box(h, s + 36, 0, s, s, [A, '#1f6f5c', '#8fbfae', '#bcd0ea'][i % 4], { rx: 4 }); return h; };
    return {
      async many() { for (const i of range(6)) { show(pat(g, 90 + (i % 3) * 290, 80 + Math.floor(i / 3) * 130, i, 70)); await wait(330); } T(g, 480, 370, 'one pattern, one vector to add', 36, C.mute, BOLD); await wait(3700); text(g, 480, 460, 'a full change: up to 768', 46, C.ink); },
      async few() { await clear(svg); const L = range(24 * 32).map(i => box(svg, 80 + (i % 48) * 17, 60 + Math.floor(i / 48) * 17, 14, 14, '#cfc6b0', { rx: 2 })); await wait(1300); for (const i of range(16)) { L[i].setAttribute('fill', C.orange); await wait(i < 8 ? 60 : 90); } text(svg, 480, 410, '8 or 16 of 768', 50, C.orange); },
      async weaker() { await clear(svg); for (const [i, [t, v, c, w]] of [['a format, a habit', 'usually holds', C.green, 1500], ['a large body of new facts', 'weaker', RED, 0]].entries()) { const y = 170 + i * 170; card(svg, 60, y - 45, [t], { size: 36, fill: i ? '#f0c2b8' : A }); await wait(700); text(svg, 620, y + 5, v, 44, c, LEFT); await wait(w); } },
      async recap() { await clear(svg); T(svg, 143, 145, 'input', 28, C.mute, BOLD); T(svg, 385, 145, 'match', 28, C.mute, BOLD); T(svg, 640, 145, 'change to the output', 28, C.mute, BOLD); show(job(svg, 185, [2, 1, 0])); await wait(500); text(svg, 480, 390, 'one pattern, one fixed vector', 44, C.ink); },
      async open() { await clear(svg); const s = sheet(svg, 230, 70, 330, '#8d97ab', 14); T(s, 165, 178, 'frozen', 50, '#fff', BOLD); show(s); await wait(700); show(box(svg, 600, 70, 26, 330, C.orange)); show(box(svg, 640, 70, 26, 330, C.orange)); text(svg, 700, 260, '?', 90, C.orange, LEFT); },
    };
  });

  // ---- the viewer sends an input through a rank 1 change ----
  picture('rank-yourself', (p, svg) => {
    const g = G(svg), x = [1, 0, 0]; let d = G(svg);
    T(g, 60, 60, 'the input', 30, C.mute, LEFT); T(g, 420, 60, 'the pattern', 30, C.orange, BOLD); T(g, 560, 60, 'match', 30, C.orange, BOLD); T(g, 790, 60, 'the output moves by', 30, C.green, BOLD);
    const btn = (i, s) => { const b = G(g, s < 0 ? 85 : 245, 135 + i * 110); S('circle', { r: 30, fill: C.blue }, b); T(b, 0, 14, s < 0 ? '−' : '+', 44, '#fff', BOLD); b.style.cursor = 'pointer'; b.addEventListener('click', () => { x[i] = Math.max(-3, Math.min(3, x[i] + s)); paint(); }); }; range(3).forEach(i => { btn(i, -1); btn(i, 1); });
    const L = [[1, 0, 0], [0, 0, 1], [2, 1, 0], [3, 0, -1]], B = buttons(p, ['1, 0, 0', '0, 0, 1', '2, 1, 0', '3, 0, −1'], i => { L[i].forEach((v, k) => { x[k] = v; }); paint(); });
    function paint() {
      d.remove(); d = G(svg); d.style.pointerEvents = 'none'; const s = dot(x), N = v => String(v).replace('-', '−'); x.forEach((v, i) => { T(d, 165, 152 + i * 110, N(v), 50, C.ink, BOLD); T(d, 330, 150 + i * 110, '×', 34, C.mute, BOLD); });
      put(mat(d, 0, 0, [[1], [2], [3]], { h: 110, fill: () => '#f6d3bd' }), 378, 80); T(d, 560, 262, N(s), 64, C.orange, BOLD); V.forEach((v, i) => { const w = v * s, y = 105 + i * 110, l = Math.abs(w) * 1.9; T(d, 700, y + 45, N(w), 38, s ? C.green : C.mute, RIGHT); box(d, 715, y + 12, Math.max(l, 3), 40, s < 0 ? RED : s ? C.green : '#cfc6b0', { rx: 5 }); });
      B.on(L.findIndex(l => l.every((v, i) => v === x[i]))); p.caption.innerHTML = '<p>' + (!s ? 'The input does not match the pattern, so the output is left unchanged.' : s < 0 ? 'A match below zero: the same direction, turned round.' : 'Always the same fixed vector, 4, 5, 6. Only the size varies.') + '</p>';
    }
    paint(); return { play: stay(p) };
  });
})();
