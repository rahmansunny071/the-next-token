// Pictures for "From a conversation to a training row". The row and the numbers are from chapter 4, section 2.
(function () {
  const { C, S, G, T, put, fly, fade, hide, pop, chip, tween, wait, picture } = PLAY.film, { LEFT, RIGHT, BOLD, RED, PALE, clear, show, box, wide, card, buttons, stay, arrow, range, pulse, tokens } = PLAY.film.post;
  const ROW = ['Question:', 'Capital', 'of', 'France?', 'Answer:', 'Paris', '.', '<end>'], WHO = [C.gold, '#bcd0ea', '#bcd0ea', '#bcd0ea', C.gold, '#a9d3c3', '#a9d3c3', '#a9d3c3'];
  // The row of eight tokens, each in a column of its own. pick: which of them.
  const X = [88, 209, 302, 404, 533, 652, 743, 838], W = [138, 104, 62, 122, 116, 102, 60, 110];
  const row = (par, y, o) => { o = Object.assign({ fill: i => WHO[i], from: 0, to: 8, text: i => ROW[i] }, o); return range(8).slice(o.from, o.to).map(i => chip(par, X[i] + 28, y, o.text(i), { size: 26, w: W[i], fill: o.fill(i), stroke: '#cbbf9f' })); };
  const key = (par, y) => [['the template', C.gold], ['the user', '#bcd0ea'], ['the assistant', '#a9d3c3']].forEach(([t, c], i) => { box(par, 110 + i * 270, y - 22, 30, 30, c, { rx: 6 }); T(par, 152 + i * 270, y + 3, t, 29, C.ink, LEFT); });
  Object.assign(PLAY.film.post, { ROW, WHO, row, rowX: X.map(x => x + 28) });

  picture('row-tokens', (p, svg) => {
    const g = G(svg);
    return {
      async string() { const c = card(g, 70, 70, ['Question: Capital of France?', 'Answer: Paris.<|endoftext|>'], { size: 38 }); await show(c, 500); },
      async cut() { arrow(g, 480, 215, 480, 270, C.dark); const L = row(g, 335, { fill: () => C.paper }); L.forEach(hide); for (const [i, c] of L.entries()) { fade(c, 1, 200).catch(() => {}); T(g, X[i] + 28, 410, i + 1, 32, C.orange, BOLD); await wait(330); } },
    };
  });

  picture('row-mask', (p, svg) => {
    const g = G(svg), L = row(g, 130, { fill: () => C.paper }); let M;
    return {
      async mask() { key(g, 465); M = range(8).map(i => T(g, X[i] + 28, 265, '?', 36, C.mute, BOLD)); T(g, 480, 362, 'did the assistant write it?', 32, C.mute, BOLD); for (const i of range(5)) { await wait(260); L[i].rect.setAttribute('fill', WHO[i]); M[i].textContent = 'no'; } },
      async guess() { for (const k of range(3)) { await pulse(L[7], 500); } },
      async three() { for (const i of [5, 6, 7]) { L[i].rect.setAttribute('fill', WHO[i]); M[i].textContent = 'yes'; M[i].setAttribute('fill', C.green); pulse(L[i], 400).catch(() => {}); await wait(450); } S('path', { d: `M${X[5] - 20} 292 v18 H${X[7] + 80} v-18`, fill: 'none', stroke: C.green, 'stroke-width': 5 }, g); },
    };
  });

  const NAMES = (g, ys) => [['input', 62, ys[0]], ['target', 810, ys[1]]].forEach(([t, x, y]) => T(g, x, y - 45, t, 30, C.mute, LEFT));
  picture('row-shift', (p, svg) => {
    const g = G(svg); let A, B;
    NAMES(g, [130, 330]); A = row(g, 130); B = range(8).map(i => chip(g, X[i] + 28, 330, ROW[i], { size: 23, w: Math.min(W[i], i ? 98 : 118), fill: WHO[i], stroke: '#cbbf9f' }));
    return {
      async shift() { fade(A[7], 0, 500).catch(() => {}); fade(B[0], 0, 500).catch(() => {}); await wait(500); await Promise.all(B.slice(1).map((c, i) => fly(c, X[i] + 28, 330, 1200))); for (const i of range(7)) { arrow(g, X[i] + 28, 165, X[i] + 28, 292, '#a58f63', 5); await wait(180); } },
      async target() { for (const i of range(7)) { T(g, X[i] + 28, 420, i > 3 ? 'yes' : 'no', 36, i > 3 ? C.green : C.mute, BOLD); await wait(200); } key(g, 500); },
    };
  });

  const pairs = svg => { const g = G(svg); NAMES(g, [130, 330]); const A = row(g, 130, { to: 7 }), B = range(7).map(i => chip(g, X[i] + 28, 330, ROW[i + 1], { size: 23, w: Math.min(W[i + 1], 98), fill: WHO[i + 1], stroke: '#cbbf9f' })); const L = range(7).map(i => arrow(g, X[i] + 28, 165, X[i] + 28, 292, '#cbbf9f', 5)); return { g, A, B, L }; };
  picture('row-blank', (p, svg) => {
    const { g, A, B, L } = pairs(svg), on = async i => { L[i].setAttribute('stroke', C.orange); L[i].setAttribute('stroke-width', 8); B[i].rect.setAttribute('stroke', C.orange); B[i].rect.setAttribute('stroke-width', 5); await pulse(B[i], 500); };
    return {
      async blank() { for (const i of range(4)) { hide(B[i]); fade(L[i], .3, 200).catch(() => {}); const c = chip(g, X[i] + 28, 330, '−100', { size: 27, w: 88, fill: '#d6d0c0', ink: C.mute }); pop(c, 300).catch(() => {}); await wait(300); } },
      async graded() { await on(4); await wait(2700); await on(5); },
      async stop() { await on(6); show(T(g, 860, 460, 'stop', 46, C.orange, BOLD)); arrow(g, X[6] + 70, 372, 830, 420, C.orange); },
      async never() { for (const i of range(4)) A[i].rect.setAttribute('stroke', C.mute); show(T(g, 270, 460, 'read, and not graded', 36, C.mute, BOLD)); },
    };
  });

  picture('row-padding', (p, svg) => {
    const g = G(svg), N = [16, 9, 12, 7], cell = (i, j, c, at) => box(g, 70 + j * 52, 70 + i * 92, 46, 66, c, Object.assign({ rx: 7 }, at)); let P = [];
    N.forEach((n, i) => range(n).forEach(j => cell(i, j, j < n - 3 - i % 2 ? '#bcd0ea' : '#a9d3c3')));
    return {
      async pad() { for (const [i, n] of N.entries()) for (const j of range(16).slice(n)) { P.push(cell(i, j, '#d6d0c0', { stroke: '#a29c8b', 'stroke-width': 2, 'stroke-dasharray': '6 5' })); await wait(90); } show(T(g, 480, 490, 'padding: never graded', 38, C.mute, BOLD)); },
      async reuse() { P.forEach(b => b.setAttribute('fill', '#e3a9a0')); g.lastChild.textContent = 'padding: the end-of-text token'; g.lastChild.setAttribute('fill', RED); await wait(200); },
    };
  });

  picture('row-long', (p, svg) => {
    const k = 840 / 1500, g = G(svg), bar = (par, y, a, b, s) => { box(par, 60 + a * k, y, (b - a) * k, 86, '#bcd0ea', { rx: 5 }); if (b === 1500 && s) box(par, 60 + 1300 * k, y, 200 * k, 86, C.green, { rx: 5 }); };
    const max = (par, x, y) => { S('path', { d: `M${x} ${y} v16 H${x + 1024 * k} v-16`, fill: 'none', stroke: C.ink, 'stroke-width': 4 }, par); T(par, x + 512 * k, y + 52, 'at most 1,024', 32, C.ink, BOLD); };
    return {
      async limit() { max(g, 60, 90); await wait(1700); bar(g, 230, 0, 1500, 1); T(g, 420, 285, '1,500 tokens', 34, C.blue, BOLD); T(g, 844, 285, '200', 34, '#fff', BOLD); T(g, 844, 360, 'the answer', 32, C.green, BOLD); },
      async guess() { await clear(svg); bar(svg, 200, 0, 1500, 1); T(svg, 844, 255, 'the answer', 21, '#fff', BOLD); T(svg, 60 + 238 * k, 150, 'cut here?', 34, C.orange, BOLD); T(svg, 60 + 1262 * k, 150, 'or here?', 34, C.orange, BOLD); for (const a of [476, 1024]) S('path', { d: `M${60 + a * k} 180 V306`, stroke: C.orange, 'stroke-width': 6, 'stroke-dasharray': '12 9' }, svg); },
      async start() { await clear(svg); box(svg, 60, 200, 476 * k, 86, PALE, { opacity: .6 }); bar(svg, 200, 476, 1500, 1); T(svg, 60 + 888 * k, 255, '824', 36, C.blue, BOLD); T(svg, 844, 255, '200', 36, '#fff', BOLD); max(svg, 60 + 476 * k, 305); show(T(svg, 480, 470, 'the answer stays', 42, C.green, BOLD)); },
      async end() { await clear(svg); bar(svg, 200, 0, 1024); box(svg, 60 + 1024 * k, 200, 476 * k, 86, PALE, { opacity: .6 }); T(svg, 844, 255, 'gone', 34, RED, BOLD); max(svg, 60, 305); await wait(2600); show(T(svg, 480, 470, 'nothing left to grade', 42, RED, BOLD)); },
      async whole() { await clear(svg); for (const [i, [a, b, t]] of [[0, 760, 'the question'], [760, 1500, '']].entries()) { const y = 90 + i * 190; box(svg, 60, y, (b - a) * k, 86, '#bcd0ea'); if (i) box(svg, 60 + 540 * k, y, 200 * k, 86, C.green); T(svg, i ? 418 : 130, y + 55, i ? 'answer' : 'question', i ? 28 : 28, i ? '#fff' : C.blue, BOLD); T(svg, 540, y + 55, 'row ' + (i + 1), 34, C.mute, LEFT); } await wait(1800); show(T(svg, 480, 470, 'an answer without its question', 40, RED, BOLD)); },
    };
  });

  picture('row-empty', (p, svg) => {
    const g = G(svg);
    return {
      async none() { const L = range(14).map(j => box(g, 70 + j * 59, 100, 52, 80, '#bcd0ea', { rx: 7 })); for (const j of range(14)) { T(g, 96 + j * 59, 230, 'no', 28, C.mute, BOLD); await wait(80); } await wait(2300); for (const [i, [t, v, c]] of [['cost', 'forward and backward', C.orange], ['added to the loss', 'nothing', RED]].entries()) { T(g, 400, 330 + i * 80, t, 34, C.mute, RIGHT); show(T(g, 430, 330 + i * 80, v, 36, c, LEFT)); await wait(1500); } await wait(900); L.forEach(l => fade(l, .15, 500).catch(() => {})); },
      async recap() { await clear(svg); const c = pairs(svg); range(6).forEach(i => { fade(c.A[i], .25, 200); fade(c.B[i], .25, 200); fade(c.L[i], .25, 200); }); c.L[6].setAttribute('stroke', C.orange); c.L[6].setAttribute('stroke-width', 8); await pulse(c.B[6], 600); T(c.g, 480, 480, 'having read the full stop: stop', 38, C.orange, BOLD); },
      async open() { await clear(svg); const L = row(svg, 200); range(3).forEach(i => { L[i + 1].rect.setAttribute('stroke', C.orange); L[i + 1].rect.setAttribute('stroke-width', 5); }); T(svg, X[2] + 28, 300, 'not graded', 36, C.mute, BOLD); await show(T(svg, 480, 430, 'does the model still read it?', 44, C.orange, BOLD)); },
    };
  });

  // ---- the viewer marks the tokens that are graded ----
  picture('row-yourself-mask', (p, svg) => {
    const RIGHTS = [0, 0, 0, 0, 0, 1, 1, 1], g = G(svg); let on = RIGHTS.map(() => 0), checked = 0; const L = row(g, 200);
    const tick = range(8).map(i => T(g, X[i] + 28, 300, '', 34, C.orange, BOLD)), B = buttons(p, ['Train on this', 'Start again'], i => { checked = !i; if (i) on = on.map(() => 0); paint(); }), t = T(g, 480, 75, '', 34, C.ink, BOLD);
    L.forEach((c, i) => { c.style.cursor = 'pointer'; c.addEventListener('click', () => { on[i] = 1 - on[i]; checked = 0; paint(); }); });
    function paint() {
      L.forEach((c, i) => { c.rect.setAttribute('stroke', on[i] ? C.orange : '#cbbf9f'); c.rect.setAttribute('stroke-width', on[i] ? 6 : 2); tick[i].textContent = on[i] ? 'graded' : ''; tick[i].setAttribute('font-size', 24); });
      const say = !on.some(v => v) ? 'Nothing is graded, so the row teaches nothing.' : on[1] || on[2] || on[3] ? 'The model learns to write the user\'s words.' : on[0] || on[4] ? 'The model learns to write the words that the template supplies.' : !on[7] ? 'The model never learns to stop.' : !on[5] || !on[6] ? 'Part of the answer is not taught.' : 'Right. The model learns the answer, and it learns to stop.', ok = on.every((v, i) => v === RIGHTS[i]);
      t.textContent = 'click the tokens to grade'; const old = g.querySelector('.res'); if (old) old.remove(); if (checked) { const r = T(g, 480, 410, ok ? 'the answer, and then stop' : on.some(v => v) ? 'something goes wrong' : 'nothing to grade', 44, ok ? C.green : RED, BOLD); r.setAttribute('class', 'res'); }
      p.caption.innerHTML = '<p>' + (checked ? say : 'Which tokens should the model learn to write?') + '</p>';
    }
    paint(); return { play: stay(p) };
  });
})();
