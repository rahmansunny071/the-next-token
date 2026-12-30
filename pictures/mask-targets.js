// Pictures for "What the mask does, and what it does not". The rows and the losses are from chapter 4, section 2.
(function () {
  const { C, S, G, T, put, fly, fade, hide, pop, chip, tween, wait, picture } = PLAY.film, { LEFT, RIGHT, BOLD, RED, PALE, clear, show, box, wide, card, buttons, stay, arrow, range, pulse, tokens, line, ROW, WHO, row, rowX: X } = PLAY.film.post;
  const arc = (par, i, j, y, c, w) => { const a = X[i], b = X[j], h = y - 34 - Math.abs(a - b) * .42; return line(par, `M${a} ${y - 34} C${a} ${h} ${b} ${h} ${b} ${y - 34}`, c, w || 6); }, ring = (c, col, w) => { c.rect.setAttribute('stroke', col); c.rect.setAttribute('stroke-width', w || 6); };
  // A dot that travels along a path drawn with line.
  const run = async (par, path, c, ms) => { const n = path.getTotalLength(), d = S('circle', { r: 11, fill: c, stroke: C.dark, 'stroke-width': 2 }, par); await tween(ms || 900, k => { const q = path.getPointAtLength(n * k); d.setAttribute('cx', q.x); d.setAttribute('cy', q.y); }); d.remove(); };

  picture('still-read', (p, svg) => {
    const g = G(svg), L = row(g, 300); let A = [];
    return {
      async targets() { T(g, 480, 490, 'the model reads all of it', 38, C.ink, BOLD); for (const c of L) { pulse(c, 350).catch(() => {}); await wait(170); } },
      async back() { ring(L[4], C.orange); for (const j of [1, 2, 3]) { const a = arc(g, 4, j, 300, C.orange); A.push(a); await wait(350); } await wait(900); const c = chip(g, X[4], 385, 'Paris', { size: 32, w: 130, fill: '#a9d3c3', stroke: C.orange }); arrow(g, X[4], 333, X[4], 352, C.orange, 5); await pop(hide(c), 350); g.said = c; },
      async without() { A.forEach(a => fade(a, 0, 300).catch(() => {})); [1, 2, 3].forEach(i => fade(L[i], .12, 400).catch(() => {})); const c = chip(g, X[4], 385, '?', { size: 40, w: 130, fill: RED, ink: '#fff' }); fade(g.said, 0, 200).catch(() => {}); await pop(hide(c), 350); },
    };
  });

  picture('two-masks', (p, svg) => {
    const g = G(svg), n = 8, D = 44, grid = (x, y, f) => range(n).map(i => range(n).map(j => box(g, x + j * D, y + i * D, D - 4, D - 4, f(i, j), { rx: 5 })));
    return {
      async causal() { T(g, 246, 65, 'causal mask', 36, C.blue, BOLD); const m = grid(70, 95, () => PALE); for (const i of range(n)) { range(i + 1).forEach(j => m[i][j].setAttribute('fill', C.blue)); await wait(160); } show(T(g, 246, 500, 'what may it look at?', 32, C.blue, BOLD)); },
      async target() { T(g, 710, 65, 'target mask', 36, C.orange, BOLD); for (const i of range(n)) { const on = i > 4; const c = chip(g, 640, 118 + i * D, ROW[i], { size: 24, w: 130, fill: WHO[i] }); c.rect.setAttribute('height', 38); c.rect.setAttribute('y', -19); T(g, 740, 127 + i * D, on ? 'graded' : 'no', 30, on ? C.orange : C.mute, LEFT); await wait(120); } show(T(g, 710, 500, 'is it graded?', 32, C.orange, BOLD)); },
      async through() { await clear(svg); const L = row(svg, 320); ring(L[5], C.orange); T(svg, X[5], 400, 'loss', 36, C.orange, BOLD); const P = [3, 2, 1].map(j => arc(svg, 5, j, 320, '#e6b48f')); for (const r of range(2)) { P.forEach(a => run(svg, a, C.orange, 1300).catch(() => {})); await wait(1500); [1, 2, 3].forEach(i => pulse(L[i], 400).catch(() => {})); await wait(500); } T(svg, 480, 490, 'it learns to read the question', 38, C.ink, BOLD); },
    };
  });

  const A1 = ['Capital', 'of', 'France?'], A2 = ['And', 'of', 'Italy?'];
  const talk = (par, y1, y2, s) => { const f = { size: s || 30, gap: 7, fill: t => (/:$/.test(t) ? C.gold : /Paris|Rome|^\.$|end/.test(t) ? '#a9d3c3' : '#bcd0ea') }; return [tokens(par, 60, y1, ['Question:', ...A1], f), tokens(par, 60, y1 + 75, ['Answer:', 'Paris', '.', '<end>'], f), tokens(par, 60, y2, ['Question:', ...A2], f), tokens(par, 60, y2 + 75, ['Answer:', 'Rome', '.', '<end>'], f)]; };
  picture('six-graded', (p, svg) => {
    const g = G(svg); let L, n = 0;
    return {
      async two() { L = talk(g, 90, 270, 34); await show(g, 400); await wait(1400); for (const r of [L[1], L[3]]) for (const c of r.slice(1)) { ring(c, C.orange); n++; await wait(260); } show(T(g, 860, 240, '6', 90, C.orange, BOLD)); show(T(g, 860, 290, 'graded', 34, C.orange, BOLD)); },
      async context() { line(g, 'M592 345 C740 330 765 130 690 98', C.blue, 7); line(g, 'M714 92 L685 95 L697 121', C.blue, 7); await wait(400); pulse(L[0][3], 500).catch(() => {}); await pulse(L[3][1], 500); },
      async rows() { await clear(svg); for (const [i, t] of ['the first row', 'the second row'].entries()) { const y = 70 + i * 210; T(svg, 60, y, t, 32, C.mute, LEFT); const l = [['Capital of France?', '#bcd0ea'], ['Paris.', '#a9d3c3']]; if (i) l.push(['And of Italy?', '#bcd0ea'], ['Rome.', '#a9d3c3']); let x = 60; for (const [s, f] of l) { const c = card(svg, x, y + 22, [s], { size: 30, pad: 12, fill: f }); x += c.w + 8; show(c); } if (i) S('path', { d: `M60 ${y + 95} v16 H475 v-16`, fill: 'none', stroke: RED, 'stroke-width': 5 }, svg); await wait(900); } show(T(svg, 268, 440, 'read twice', 36, RED, BOLD)); },
    };
  });

  picture('tool-row', (p, svg) => {
    const R = [['user', 'Weather in Paris?', '#bcd0ea', 0], ['assistant', 'get_weather, city: Paris', '#a9d3c3', 1], ['tool', '18 degrees, cloudy', '#d6d0c0', 0], ['assistant', 'It is 18 degrees and cloudy in Paris.', '#a9d3c3', 1]], g = G(svg); let L = [];
    return {
      async row() { for (const [i, [w, t, f, on]] of R.entries()) { const y = 35 + i * 105; T(g, 40, y + 38, w, 28, C.mute, LEFT); const c = card(g, 190, y, [t], { size: 30, pad: 14, fill: f }); show(c); if (on) { c.end = chip(g, 190 + c.w + 55, y + 31, 'end', { size: 28, w: 88, fill: RED, ink: '#fff' }); show(c.end); } L.push(c); await wait(450); } },
      async result() { ring(L[2], C.mute); await pulse(L[2], 500); show(T(g, 190 + L[2].w + 30, 283, 'a program writes this', 32, C.mute, LEFT)); },
      async call() { for (const c of [L[1], L[3]]) { ring(c, C.orange); pulse(c, 400).catch(() => {}); await wait(1600); ring(c.end, C.orange); if (c === L[1]) { await pulse(c.end, 500); show(T(g, 190 + c.w + 115, 180, 'stop and wait', 32, C.orange, LEFT)); } } },
      async rule() { show(T(g, 480, 490, 'grade what the model writes itself', 38, C.orange, BOLD)); await wait(300); },
    };
  });

  const NEXT = ['Capital', 'of', 'France?', 'Answer:', 'Paris', '.', '<end>'], LOSS = [9.1, 4, 2.2, 6.5, 0.51, 0.11, 3], x7 = i => 105 + i * 125, H = 34;
  const lossBar = (par, i, on, k) => { const h = LOSS[i] * (k || H), g = G(par), y = 430; g.bar = box(g, x7(i) - 42, y - h, 84, h, on ? C.orange : '#cfc6b0', { rx: 5 }); g.txt = T(g, x7(i), y - h - 12, LOSS[i].toFixed(2), 30, on ? C.orange : C.mute, BOLD); Object.entries({ stroke: '#fff3da', 'stroke-width': 9, 'paint-order': 'stroke' }).forEach(a => g.txt.setAttribute(...a)); g.on = v => { g.bar.setAttribute('fill', v ? C.orange : '#cfc6b0'); g.txt.setAttribute('fill', v ? C.orange : C.mute); }; return g; };
  const names = (par, y) => NEXT.map((t, i) => chip(par, x7(i), y || 465, t, { size: 24, w: 112, fill: WHO[i + 1] }));
  picture('masked-loss', (p, svg) => {
    const g = G(svg), K = 100, M = []; names(g);
    return {
      async costs() { T(g, 480, 520, 'the next token at each position', 26, C.mute, BOLD); range(7).forEach(i => M.push(T(g, x7(i), 425, i > 3 ? 'graded' : 'not graded', i > 3 ? 26 : 21, i > 3 ? C.orange : C.mute, BOLD))); },
      async paris() { const b = i => { M[i].remove(); return show(lossBar(g, i, 1, K), 400); }; await b(4); await wait(700); await b(5); await wait(4200); await b(6); },
      async mean() { S('path', { d: `M${x7(4) - 55} ${430 - 1.21 * K} H${x7(6) + 55}`, stroke: C.ink, 'stroke-width': 5, 'stroke-dasharray': '14 9' }, g); show(T(g, x7(5) - 40, 285, 'loss 1.21', 44, C.ink, BOLD)); await wait(2700); show(T(g, 270, 270, 'most of it: "stop"', 38, C.orange, BOLD)); },
    };
  });
  picture('unmasked-loss', (p, svg) => {
    const g = G(svg); names(g); let L;
    return {
      async all() { L = []; for (const i of range(7)) { L.push(lossBar(g, i, i > 3)); show(L[i]); await wait(i ? 150 : 900); } },
      async mean() { L.forEach(l => l.on(1)); S('path', { d: `M${x7(0) - 55} ${430 - 3.63 * H} H${x7(6) + 55}`, stroke: C.ink, 'stroke-width': 5, 'stroke-dasharray': '14 9' }, g); L.forEach(l => g.appendChild(l.txt)); show(T(g, 720, 130, 'loss 3.63', 48, C.ink, BOLD)); },
      async next() { await clear(svg); for (const [i, [w, t, f]] of [['user', 'Capital of France?', '#bcd0ea'], ['assistant', 'Paris.', '#a9d3c3'], ['assistant', 'What is the capital of Germany?', '#f0c2b8']].entries()) { T(svg, 60, 110 + i * 110, w, 30, C.mute, LEFT); const c = card(svg, 230, 72 + i * 110, [t], { size: 34, pad: 13, fill: f }); show(c); await wait(600); } show(T(svg, 480, 460, "the user's next question, invented", 38, RED, BOLD)); },
    };
  });

  picture('switched-off', (p, svg) => {
    const g = G(svg); names(g, 70); let Z;
    return {
      async forward() { for (const i of range(7)) { show(T(g, x7(i), 150, LOSS[i].toFixed(2), 32, C.ink, BOLD)); await wait(140); } await wait(3300); for (const i of range(7)) { show(T(g, x7(i), 220, '× ' + (i > 3 ? 1 : 0), 34, i > 3 ? C.orange : C.mute, BOLD)); await wait(140); } Z = range(7).map(i => T(g, x7(i), 300, i > 3 ? LOSS[i].toFixed(2) : '0', 36, i > 3 ? C.orange : C.mute, BOLD)); Z.forEach(z => show(z, 500)); },
      async backward() { box(g, 60, 420, 840, 70, C.dark); T(g, 480, 466, 'the weights', 34, '#fff', BOLD); for (const i of [4, 5, 6]) { arrow(g, x7(i), 320, x7(i), 405, C.orange, 8); await wait(350); } for (const i of range(4)) T(g, x7(i), 375, '0', 40, C.mute, BOLD); },
      async update() { const b = [...g.children].filter(e => e.tagName === 'rect').pop(); for (const k of range(3)) { b.setAttribute('fill', C.orange); await wait(350); b.setAttribute('fill', C.dark); await wait(300); } b.setAttribute('fill', C.orange); },
      async recap() { await clear(svg); const c = card(svg, 220, 90, ['18 degrees, cloudy'], { size: 44, fill: '#d6d0c0' }); show(c); arrow(svg, 300, 270, 300, 205, C.green); T(svg, 300, 320, 'a program', 36, C.green, BOLD); arrow(svg, 640, 270, 640, 205, RED); T(svg, 640, 320, 'the model', 36, RED, BOLD); T(svg, 640, 370, 'would make it up', 32, RED, BOLD); S('path', { d: 'M610 215 L670 262 M670 215 L610 262', stroke: RED, 'stroke-width': 7 }, svg); },
      async open() { await clear(svg); for (const i of range(30)) { const r = G(svg, 90 + (i % 6) * 135, 60 + Math.floor(i / 6) * 75); [0, 1, 2, 3, 4].forEach(k => box(r, k * 22, 0, 20, 42, k > 2 ? '#a9d3c3' : '#bcd0ea', { rx: 4 })); show(r, 250).catch(() => {}); await wait(45); } show(T(svg, 480, 485, 'thousands of rows', 42, C.orange, BOLD)); },
    };
  });

  // ---- the viewer switches the grading of each position on and off ----
  picture('grading-yourself', (p, svg) => {
    const g = put(G(svg), 65, 15, .86), on = [0, 0, 0, 0, 1, 1, 1]; names(g); const L = NEXT.map((t, i) => { const l = lossBar(g, i, on[i]); const hit = box(g, x7(i) - 60, 90, 120, 400, '#fff', { 'fill-opacity': 0 }); hit.style.cursor = 'pointer'; hit.addEventListener('click', () => { on[i] = 1 - on[i]; paint(); }); return l; });
    const t = T(g, 640, 65, '', 44, C.ink, BOLD), ln = S('path', { stroke: C.ink, 'stroke-width': 5, 'stroke-dasharray': '14 9' }, g), top = L.forEach(l => { l.txt.style.pointerEvents = 'none'; g.appendChild(l.txt); }), set = v => { v.forEach((x, i) => { on[i] = x; }); paint(); }; const B = buttons(p, ['The mask of SFT', 'No mask', 'The end marker only'], i => set([[0, 0, 0, 0, 1, 1, 1], [1, 1, 1, 1, 1, 1, 1], [0, 0, 0, 0, 0, 0, 1]][i]));
    function paint() { const n = on.reduce((a, b) => a + b, 0), s = LOSS.reduce((a, l, i) => a + l * on[i], 0), m = n ? s / n : 0, q = LOSS.reduce((a, l, i) => a + (i < 4 ? l * on[i] : 0), 0); L.forEach((l, i) => l.on(on[i])); ln.setAttribute('d', n ? `M45 ${430 - m * H} H915` : 'M0 0'); t.textContent = n ? 'loss ' + m.toFixed(2) : 'nothing to grade'; B.on([0, 1, 2].find(i => [[0, 0, 0, 0, 1, 1, 1], [1, 1, 1, 1, 1, 1, 1], [0, 0, 0, 0, 0, 0, 1]][i].every((v, k) => v === on[k]))); p.caption.innerHTML = '<p>' + (!n ? 'Zero divided by zero is not a number. Such a row is filtered out.' : q ? Math.round(q / s * 100) + '% of the training signal is about words that the model will never have to write.' : 'All of the training signal is about the answer, and most of it about stopping.') + ' Click a position to switch it.</p>'; }
    paint(); return { play: stay(p) };
  });
})();
