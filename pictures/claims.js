// Pictures for "A case to unravel, on a 16 GB laptop". The claims and what the arithmetic says about them are from chapter 7, section 11.
(function () {
  const { C, S, G, T, put, fly, fade, hide, pop, chip, wait, tween, picture } = PLAY.film, { LEFT, RIGHT, BOLD, RED, clear, show, box, wide, card, buttons, stay, arrow, line, range, pulse } = PLAY.film.post;
  const { TRACK, PINK, MINT, SKY, SAND, GREY, PLUM, cap, kv, row, pile, climb, block, person } = PLAY.film.run;

  const K = 6.6, wallLine = (g, y1, y2) => { line(g, `M${200 + 15.6 * K} ${y1} V${y2}`, C.dark, 7); };
  picture('ca-claims', (p, svg) => {
    let g = G(svg); const bar = async (y, t, a, b, c) => { cap(g, 185, y + 50, t, C.ink, 32, RIGHT); if (a) box(g, 200, y, a * K, 70, c); await wide(box(g, 200, y, a * K || 1, 70, c, { 'fill-opacity': .5 }), b * K, 700); };
    return {
      async post() { const c = card(g, 130, 70, ['Bonsai 2.5', '27 billion parameters', 'a laptop with 16 GB'], { size: 50, w: 700, pad: 34 }); show(c); },
      async wall() { await clear(svg); g = G(svg); cap(g, 60, 50, 'tokens a second', C.mute, 32, LEFT); await wait(900); await bar(90, 'the wall', 15.6, 15.6, C.dark); cap(g, 320, 140, '15.6', C.ink, 36, LEFT); wallLine(g, 80, 440); },
      async above() { await bar(210, 'new code', 29, 36, C.orange); cap(g, 215 + 36 * K, 260, '29 to 36', C.orange, 36, LEFT); await wait(1300); await bar(330, 'edits', 83, 104, C.green); cap(g, 220, 381, '83 to 112', '#fff', 38, LEFT); },
      async ask() { cap(g, 480, 500, 'does the arithmetic allow it?', C.ink, 44); },
    };
  });
  picture('ca-fit', (p, svg) => {
    let g = G(svg); const k = 15;
    return {
      async big() { cap(g, 60, 60, 'memory: 16 GB', C.dark, 34, LEFT); box(g, 60, 80, 16 * k, 330, TRACK, { stroke: C.dark, 'stroke-width': 4 }); show(g); await wait(500); wide(box(g, 60, 110, 1, 75, RED), 54 * k, 900); cap(g, 90, 160, '16 bits: 54 GB', '#fff', 36, LEFT); await wait(2100); show(box(g, 60, 215, 15 * k, 75, C.orange)); cap(g, 315, 265, '4 bits: about 15 GB', C.orange, 36, LEFT); },
      async three() { await clear(svg); g = G(svg); for (const [i, t] of ['−1', '0', '+1'].entries()) { await pop(hide(chip(g, 230 + i * 250, 190, t, { size: 74, w: 200, fill: [C.blue, GREY, C.orange][i], ink: '#fff' })), 300); await wait(750); } },
      async size() { await clear(svg); g = G(svg); cap(g, 60, 60, 'memory: 16 GB', C.dark, 34, LEFT); box(g, 60, 80, 640, 130, TRACK, { stroke: C.dark, 'stroke-width': 4 }); box(g, 63, 83, 308, 124, C.green); show(g); cap(g, 217, 160, '7.7 GB', '#fff', 46); await wait(2500); cap(g, 60, 320, 'trained for it, not rounded', C.ink, 44, LEFT); },
      async hybrid() { await clear(svg); g = G(svg); range(12).forEach(i => box(g, 90, 435 - i * 34, 420, 29, i % 4 === 3 ? C.gold : PLUM)); show(g); cap(g, 540, 200, 'memory of fixed size', PLUM, 36, LEFT); await wait(1600); cap(g, 540, 300, 'growing cache', '#a87a16', 36, LEFT); },
    };
  });
  picture('ca-prefill', (p, svg) => {
    let g = G(svg); const k = 21;
    return {
      async claim() { cap(g, 60, 80, '340 tokens a second', C.ink, 50, LEFT); await wait(1700); for (const [i, t] of ['CPU', 'GPU', 'neural engine'].entries()) { show(block(g, 60 + i * 290, 130, 260, 90, t, [C.dark, C.blue, PLUM][i], 34)); await wait(350); } },
      async gpu() { cap(g, 60, 300, 'needed', C.mute, 32, LEFT); show(box(g, 200, 268, 17 * k, 46, C.orange)); cap(g, 60, 365, 'GPU', C.blue, 32, LEFT); show(box(g, 200, 333, 4 * k, 46, C.blue)); await wait(2300); cap(g, 60, 430, 'engine', PLUM, 32, LEFT); await wide(box(g, 200, 398, 1, 46, PLUM), 33 * k, 800); },
      async add() { await clear(svg); g = G(svg); for (const [i, [a, b, c]] of [['× −1', 'subtract', C.blue], ['× 0', 'skip', GREY], ['× +1', 'add', C.orange]].entries()) { const y = 100 + i * 130; cap(g, 330, y + 18, a, C.ink, 54, RIGHT); arrow(g, 370, y, 470, y, C.dark); show(chip(g, 640, y, b, { size: 46, w: 270, fill: c, ink: '#fff' })); await wait(900); } },
      async doubt() { await clear(svg); g = G(svg); show(chip(g, 480, 180, '340 tokens a second', { size: 54, w: 660, fill: PINK })); await wait(700); cap(g, 480, 340, 'no independent measurement', RED, 44); },
    };
  });
  picture('ca-decode', (p, svg) => {
    let g = G(svg); const pass = (y, n, c) => { show(block(g, 60, y, 250, 90, 'one pass', C.dark, 38)); arrow(g, 325, y + 45, 385, y + 45, C.dark); return range(n).reduce(async (a, i) => { await a; show(box(g, 405 + i * 68, y + 12, 58, 66, c)); await wait(150); }, Promise.resolve()); };
    return {
      async how() { cap(g, 60, 70, 'the wall: 15.6 passes a second', C.dark, 38, LEFT); await wait(2500); await pass(110, 1, C.orange); },
      async passes() { await wait(300); await pass(110, 6, C.orange); },
      async two() { await clear(svg); g = G(svg); cap(g, 60, 65, 'new code', C.orange, 38, LEFT); await pass(85, 2, C.orange); await wait(1500); cap(g, 620, 143, 'a small extra layer', C.mute, 32, LEFT); },
      async copy() { await clear(svg); g = G(svg); const c = card(g, 60, 50, ['def add(a, b):', '    return a + b', 'def sub(a, b):'], { size: 38, w: 840 }); c.rows.forEach(t => { t.setAttribute('font-family', 'ui-monospace, Menlo, monospace'); t.setAttribute('xml:space', 'preserve'); }); show(c); await wait(2600); show(box(g, 66, 53, 330, 53, 'none', { stroke: C.blue, 'stroke-width': 6 })); cap(g, 430, 92, 'the last few tokens', C.blue, 32, LEFT); await wait(2000); show(box(g, 66, 107, 440, 53, 'none', { stroke: C.orange, 'stroke-width': 6 })); cap(g, 530, 146, 'the draft', C.orange, 32, LEFT); },
      async seven() { cap(g, 60, 330, 'edits', C.green, 38, LEFT); await pass(350, 7, C.green); },
    };
  });
  picture('ca-edit', (p, svg) => {
    const g = G(svg); let B;
    return {
      async change() { B = range(24).map(i => box(g, 60 + i * 35, 160, 29, 100, C.green, { rx: 4 })); show(g); cap(g, 60, 120, 'saved work', C.green, 36, LEFT); await wait(1300); B[9].setAttribute('fill', RED); cap(g, 390, 320, 'the change', RED, 36); await wait(2100); cap(g, 900, 120, '6.45 times sooner?', C.ink, 38, RIGHT); },
      async rule() { for (const i of range(14)) { B[10 + i].setAttribute('fill', PINK); await wait(140); } cap(g, 680, 320, 'looked at the old text', C.orange, 34); },
      async question() { cap(g, 60, 420, 'computed again?', C.blue, 44, LEFT); await wait(2200); cap(g, 900, 420, 'an approximation?', C.orange, 44, RIGHT); },
    };
  });
  picture('ca-verdict', (p, svg) => {
    let g = G(svg);
    return {
      async agents() { cap(g, 60, 65, 'eight agents, tokens a second', C.mute, 34, LEFT); await wait(700); await wide(box(g, 60, 90, 1, 100, C.green), 52.1 * 6.4, 800); cap(g, 80, 155, '52.1', '#fff', 46, LEFT); await wait(900); show(box(g, 60, 220, 800, 100, 'none', { stroke: C.mute, 'stroke-width': 5, 'stroke-dasharray': '14 10' })); cap(g, 80, 286, 'only bandwidth: 125', C.mute, 42, LEFT); },
      async yes() { await clear(svg); g = G(svg); for (const [i, [t, v, c]] of [['the wall', 'allowed', C.green], ['new code, edits', 'allowed', C.green], ['eight agents', 'allowed', C.green], ['prefill', 'needs a measurement', C.orange], ['change in the middle', 'needs an explanation', C.orange]].entries()) { const y = 60 + i * 95; cap(g, 60, y + 13, t, C.ink, 38, LEFT); show(chip(g, 700, y, v, { size: 34, w: 400, fill: c, ink: '#fff' })); await wait(550); } },
      async best() { await clear(svg); g = G(svg); line(g, 'M176 60 V430', C.dark, 7); cap(g, 176, 480, 'the wall', C.dark, 34); show(box(g, 60, 90, 750, 110, C.green)); cap(g, 435, 160, 'editing code', '#fff', 46); await wait(2600); show(box(g, 60, 270, 130, 110, C.orange)); cap(g, 215, 340, 'an ordinary chat', C.orange, 46, LEFT); },
      async recap() { await clear(svg); g = G(svg); show(block(g, 60, 150, 400, 130, 'passes', C.dark, 50)); show(block(g, 500, 150, 400, 130, 'tokens', C.orange, 50)); cap(g, 480, 390, 'which one has the wall?', C.ink, 46); },
      async open() { await clear(svg); g = G(svg); const N = ['quantisation', 'batching', 'paging', 'KV cache', 'chunks', 'guesses', 'tiles', 'pruning', 'top-p']; for (const [i, t] of N.entries()) { show(chip(g, 180 + (i % 3) * 300, 100 + Math.floor(i / 3) * 120, t, { size: 38, w: 270, fill: [C.blue, C.green, C.orange][i % 3], ink: '#fff' })); await wait(150); } cap(g, 480, 470, 'which one?', C.ink, 50); },
    };
  });

  // ---- the viewer checks a claim ----
  picture('ca-yourself', (p, svg) => {
    const g = G(svg), Q = [['New code', 36, 'About two tokens from each pass. The model’s makers report 1.1 to 2.1 times, so this is the top of that range.', C.green], ['Edits', 112, 'About seven from each pass. Possible when the text is mostly copied.', C.green], ['Large rewrites', 168, 'About eleven from each pass. Nearly every guess has to be right: 93 to 95 in 100.', C.orange], ['Ordinary chat', 15.6, 'One token from each pass. This is the wall itself.', C.dark]]; let k = 0;
    const paint = () => { g.replaceChildren(); const [t, v, w, c] = Q[k], n = Math.round(v / 15.6); T(g, 40, 65, t + ': ' + v + ' tokens a second', 40, C.ink, LEFT); T(g, 40, 145, v + ' ÷ 15.6 passes a second', 38, C.mute, LEFT); block(g, 40, 200, 190, 100, 'one pass', C.dark, 34); range(n).forEach(i => box(g, 250 + i * 60, 212, 52, 76, c)); T(g, 40, 400, (k === 3 ? '' : 'about ') + n + (n === 1 ? ' token' : ' tokens') + ' from each pass', 50, c, LEFT); p.caption.innerHTML = '<p>' + w + '</p>'; };
    buttons(p, Q.map(q => q[0]), i => { k = i; paint(); });
    paint(); return { play: stay(p) };
  });
})();
