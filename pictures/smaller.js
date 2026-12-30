// Pictures for "Four ways to a smaller cache". The heads, groups, summary and window are from chapter 7, section 3.
(function () {
  const { C, S, G, T, put, fly, fade, hide, pop, chip, wait, tween, picture } = PLAY.film, { LEFT, RIGHT, BOLD, RED, clear, show, box, wide, card, buttons, stay, arrow, line, range, pulse } = PLAY.film.post;
  const { TRACK, PINK, MINT, SKY, SAND, GREY, PLUM, cap, kv, row, pile, climb, block, person } = PLAY.film.run;

  // Query heads above, the key/value heads they share below. n is the number of key/value heads.
  const heads = (g, n, o = {}) => { const q = G(g), x = i => 62 + i * 74, w = 12 / n; range(12).forEach(i => { const m = 62 + (Math.floor(i / w) + .5) * w * 74 - 37; line(q, `M${x(i)} 190 L${m} 290`, '#b9ac8b', 4); S('circle', { cx: x(i), cy: 165, r: 27, fill: C.orange }, q); T(q, x(i), 175, 'Q', 28, '#fff', BOLD); }); range(n).forEach(j => { const m = 62 + (j + .5) * w * 74 - 37; kv(q, m - 30, 290, 60); }); return q; };
  const size = async (g, s, t, c) => { box(g, 40, 430, 880, 44, TRACK); const b = box(g, 40, 430, 1, 44, c); await wide(b, 880 * s, 600); cap(g, 40, 515, t, c, 34, LEFT); };

  picture('sm-own', (p, svg) => {
    const g = G(svg);
    return {
      async twelve() { cap(g, 40, 60, 'GPT-2 small', C.blue, 38, LEFT); show(heads(g, 12)); await wait(2500); cap(g, 480, 400, 'a key and a value for every head', C.ink, 34); },
      async find() { await wait(1300); cap(g, 137, 115, 'grammar', C.orange, 30); await wait(2200); cap(g, 730, 115, 'what the word refers to', C.orange, 30); },
      async size() { [...g.children].slice(-3).forEach(e => e.remove()); await size(g, 1, '768 numbers of key, 768 of value', C.orange); },
    };
  });
  picture('sm-mqa', (p, svg) => {
    const g = G(svg);
    return {
      async share() { cap(g, 40, 60, 'multi-query attention', C.ink, 38, LEFT); await wait(1500); show(heads(g, 1)); cap(g, 560, 332, 'one key, one value', C.ink, 32, LEFT); },
      async small() { await size(g, 1 / 12, 'a twelfth', C.green); },
      async lose() { cap(g, 480, 115, '12 questions', C.orange, 34); await wait(1600); cap(g, 360, 332, '1 answer', RED, 32, RIGHT); },
    };
  });
  picture('sm-gqa', (p, svg) => {
    let g = G(svg);
    return {
      async groups() { cap(g, 40, 60, 'grouped-query attention', C.ink, 38, LEFT); range(4).forEach(i => box(g, 28 + i * 222, 128, 216, 240, i % 2 ? SKY : SAND)); show(heads(g, 4)); },
      async third() { await size(g, 1 / 3, 'a third', C.green); },
      async qwen() { await clear(svg); g = G(svg); cap(g, 40, 60, 'Qwen3-4B', C.dark, 38, LEFT); for (const j of range(8)) { const x = 40 + j * 111; box(g, x, 110, 104, 230, j % 2 ? SKY : SAND); range(4).forEach(i => S('circle', { cx: x + 28 + (i % 2) * 48, cy: 145 + (i >> 1) * 48, r: 20, fill: C.orange }, g)); kv(g, x + 24, 250, 56); await wait(230); } await size(g, 1 / 4, 'a quarter of the classical size', C.green); },
    };
  });
  picture('sm-mla', (p, svg) => {
    let g = G(svg);
    return {
      async squeeze() { cap(g, 40, 55, 'multi-head latent attention', C.ink, 38, LEFT); const l = range(12).map(i => kv(g, 60 + (i % 4) * 66, 130 + Math.floor(i / 4) * 66, 56)); l.forEach(e => show(e)); await wait(3400); arrow(g, 340, 225, 420, 225, C.dark); show(box(g, 445, 180, 90, 90, PLUM)); cap(g, 490, 320, 'a summary', PLUM, 34); await wait(1400); arrow(g, 555, 225, 635, 225, C.dark); range(12).forEach(i => show(kv(g, 660 + (i % 4) * 66, 130 + Math.floor(i / 4) * 66, 56))); },
      async deep() { await clear(svg); g = G(svg); cap(g, 40, 60, 'DeepSeek-V2', C.dark, 38, LEFT); cap(g, 40, 140, 'keys and values of all heads', C.mute, 30, LEFT); wide(box(g, 40, 160, 1, 90, C.gold), 880, 900); cap(g, 480, 218, '32,768', C.ink, 44); await wait(1300); cap(g, 40, 330, 'the summary', C.mute, 30, LEFT); show(box(g, 40, 350, 14, 90, PLUM, { rx: 2 })); cap(g, 75, 410, '512', PLUM, 48, LEFT); },
      async why() { await clear(svg); g = G(svg); range(4).forEach(i => { S('circle', { cx: 250, cy: 100 + i * 105, r: 38, fill: C.orange }, g); arrow(g, 300, 100 + i * 105, 590, 235 + i * 15, '#b9ac8b', 5); }); cap(g, 165, 270, 'heads', C.orange, 34, RIGHT); show(chip(g, 725, 258, 'same token', { size: 40, fill: SKY })); },
      async pays() { await clear(svg); g = G(svg); cap(g, 60, 130, 'cache', C.green, 40, LEFT); await wide(box(g, 60, 150, 800, 70, C.green), 90, 900); cap(g, 60, 300, 'arithmetic', C.orange, 40, LEFT); await wide(box(g, 60, 320, 420, 70, C.orange), 640, 900); await wait(700); cap(g, 60, 460, 'idle in decode', C.mute, 34, LEFT); },
    };
  });
  picture('sm-sparse', (p, svg) => {
    let g = G(svg), L; const X = i => 45 + (i % 12) * 73, Y = i => 130 + Math.floor(i / 12) * 78, keep = [2, 9, 14, 23];
    const lay = () => { g = G(svg); L = range(24).map(i => kv(g, X(i), Y(i), 58)); };
    return {
      async window() { lay(); cap(g, 45, 90, 'a window', C.ink, 38, LEFT); await wait(4600); for (const i of range(18)) { fade(L[i], .1, 350).catch(() => {}); await wait(90); } show(box(g, X(18) - 8, Y(18) - 8, 6 * 73 + 2, 74, 'none', { stroke: C.orange, 'stroke-width': 5 })); cap(g, 480, 360, 'the last tokens', C.orange, 36); },
      async mix() { await clear(svg); g = G(svg); for (const i of range(6)) { const f = i === 5, y = 425 - i * 72; show(box(g, 60, y, f ? 840 : 170, 56, f ? C.gold : MINT)); cap(g, f ? 80 : 250, y + 38, f ? 'a full layer: every token' : 'window layer', C.ink, 30, LEFT); await wait(230); } },
      async learned() { await clear(svg); lay(); cap(g, 45, 90, 'a scorer picks', C.ink, 38, LEFT); await wait(700); for (const i of keep) { show(box(g, X(i) - 7, Y(i) - 7, 72, 72, 'none', { stroke: C.orange, 'stroke-width': 6 })); await wait(350); } },
      async which() { cap(g, 480, 390, 'a smaller cache?', C.orange, 44); },
      async keep() { [...g.children].slice(-1)[0].remove(); cap(g, 60, 385, 'read: a few', C.orange, 38, LEFT); await wait(1700); cap(g, 60, 450, 'kept: every token', C.dark, 38, LEFT); },
      async built() { await clear(svg); g = G(svg); show(block(g, 60, 200, 330, 120, 'decided', C.dark, 44)); arrow(g, 410, 260, 520, 260, C.dark, 8); show(block(g, 545, 200, 350, 120, 'training', C.blue, 44)); },
      async recap() { await clear(svg); g = G(svg); cap(g, 40, 60, 'grouped-query attention', C.ink, 38, LEFT); show(heads(g, 4)); },
      async open() { await clear(svg); g = G(svg); show(person(g, 210, 260, 2)); await wait(500); cap(g, 600, 280, 'waiting . . .', C.mute, 56); },
    };
  });

  // ---- the viewer compares the ways ----
  picture('sm-yourself', (p, svg) => {
    const W = [['Every head its own', 576, 32, 'Each of 32 query heads has a key and a value of its own.'], ['Grouped', 144, 8, 'This is how Qwen3-4B is really built: 8 groups of 4 query heads.'], ['One for all', 18, 1, 'All query heads share one key and one value. The model loses some quality.']], N = [1024, 8192, 32000]; const g = G(svg); let w = 1, n = 1, win = false;
    const paint = () => {
      g.replaceChildren(); const t = N[n], b = W[w][1] * 1024, full = b * t / 1e9, gb = win ? full / 6 + 5 / 6 * b * Math.min(t, 1024) / 1e9 : full; T(g, 40, 60, 'Qwen3-4B, one conversation', 34, C.mute, LEFT); T(g, 920, 60, t.toLocaleString('en-US') + ' tokens', 34, C.ink, RIGHT);
      range(W[w][2]).forEach(i => kv(g, 42 + (i % 16) * 55, 95 + (i >> 4) * 55, 46)); T(g, 40, 245, W[w][2] + (w === 2 ? ' key/value head' : ' key/value heads'), 30, C.mute, LEFT);
      box(g, 40, 280, 880, 80, TRACK); box(g, 40, 280, Math.max(4, 880 * Math.sqrt(gb / 19)), 80, gb > 4 ? RED : gb > 1 ? C.orange : C.green); T(g, 480, 440, gb.toFixed(gb < 1 ? 2 : 1) + ' GB of cache', 52, C.ink, BOLD);
      p.caption.innerHTML = '<p>' + W[w][3] + (win ? ' Five of six layers see only the last 1,024 tokens.' : '') + ' <span class="mute">The bar is not to scale: small numbers are drawn larger.</span></p>';
    };
    buttons(p, [...W.map(x => x[0]), 'Longer', 'Window layers'], i => { if (i < 3) w = i; else if (i === 3) n = (n + 1) % 3; else win = !win; paint(); });
    paint(); return { play: stay(p) };
  });
})();
