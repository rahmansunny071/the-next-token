// Pictures for "More ways to do less work". Each number is from chapter 7, section 10, for Qwen3-4B on the reference accelerator.
(function () {
  const { C, S, G, T, put, fly, fade, hide, pop, chip, wait, tween, picture } = PLAY.film, { LEFT, RIGHT, BOLD, RED, clear, show, box, wide, card, buttons, stay, arrow, line, range, pulse } = PLAY.film.post;
  const { TRACK, PINK, MINT, SKY, SAND, GREY, PLUM, cap, kv, row, pile, climb, block, person } = PLAY.film.run;

  // Two bars, before and after. k is the pixels for each unit.
  const two = async (g, y, t, a, b, A, B, W = 620) => { cap(g, 60, y, t, C.mute, 32, LEFT); show(box(g, 60, y + 16, W, 62, C.dark)); cap(g, 75 + W, y + 60, A, C.ink, 36, LEFT); await wait(900); await wide(box(g, 60, y + 86, 1, 62, C.green), Math.max(5, W * b / a), 700); cap(g, 75 + W * b / a, y + 130, B, C.green, 36, LEFT); };
  picture('le-hybrid', (p, svg) => {
    let g = G(svg);
    return {
      async state() { cap(g, 60, 80, 'a cache', '#a87a16', 36, LEFT); cap(g, 60, 290, 'a state', PLUM, 36, LEFT); const s = box(g, 60, 315, 130, 100, PLUM); show(s); for (const i of range(14)) { show(kv(g, 60 + i * 59, 105, 52)); s.setAttribute('fill', i % 2 ? '#9468bb' : PLUM); await wait(330); } },
      async kinds() { await clear(svg); g = G(svg); range(12).forEach(i => { const f = i % 4 === 3; box(g, 330, 440 - i * 34, 300, 29, f ? C.gold : PLUM); }); show(g); cap(g, 310, 240, 'Mamba', PLUM, 38, RIGHT); cap(g, 310, 295, 'linear attention', PLUM, 32, RIGHT); await wait(2600); cap(g, 650, 265, 'attention', '#a87a16', 38, LEFT); await wait(1500); cap(g, 480, 515, 'a hybrid', C.ink, 40); },
      async falls() { await clear(svg); g = G(svg); await wait(1200); await two(g, 90, 'the growing cache at 32,000 tokens', 4.7, 1.2, '4.7 GB', '1.2 GB'); },
      async price() { cap(g, 60, 400, 'something far back: harder to recall', RED, 38, LEFT); },
    };
  });
  picture('le-small', (p, svg) => {
    let g = G(svg);
    return {
      async student() { show(pile(g, 90, 80, 300, 360, 12, C.dark)); cap(g, 240, 490, 'large', C.dark, 36); await wait(900); arrow(g, 420, 260, 560, 260, C.green, 8); cap(g, 490, 225, 'copy', C.green, 34); show(pile(g, 610, 250, 170, 190, 6, C.green)); cap(g, 695, 490, 'small', C.green, 36); },
      async quick() { await clear(svg); g = G(svg); await two(g, 110, 'time for one token', 2.7, .7, '2.7 ms', '0.7 ms'); },
      async price() { cap(g, 60, 380, '+ a training run', RED, 38, LEFT); await wait(1900); cap(g, 60, 440, '− quality, outside what it copied', RED, 38, LEFT); },
    };
  });
  picture('le-prune', (p, svg) => {
    let g = G(svg), q, z; const M = (g, x) => { const h = G(g); h.c = range(64).map(i => box(h, x + (i % 8) * 44, 90 + (i >> 3) * 44, 39, 39, C.blue, { rx: 4 })); return h; };
    return {
      async layers() { q = pile(g, 60, 60, 320, 400, 12, C.dark); show(q); await wait(2300); for (const i of [3, 6, 9]) { fly(put(q.rows[i].parentNode, 0, 0), 0, 0, 1).catch(() => {}); await fade(q.rows[i], .08, 350); } cap(g, 220, 510, 'structured', C.dark, 38); },
      async zeros() { z = M(g, 520); show(z); cap(g, 695, 510, 'unstructured', C.blue, 38); await wait(1800); for (const i of range(64)) if ((i * 7 + (i >> 3)) % 5 < 2) { z.c[i].setAttribute('fill', '#e9e2cf'); T(z, 539 + (i % 8) * 44, 120 + (i >> 3) * 44, '0', 28, C.mute, BOLD); await wait(35); } },
      async save() { cap(g, 695, 55, 'saved?', C.orange, 40); },
      async no() { box(g, 511, 81, 362, 362, 'none', { stroke: RED, 'stroke-width': 7 }); await wait(1500); for (const c of z.c) { const f = c.getAttribute('fill'); c.setAttribute('fill', C.gold); await wait(40); c.setAttribute('fill', f); } },
    };
  });
  picture('le-prompt', (p, svg) => {
    let g = G(svg); const W = 'please could you now summarise the long report from last week for the whole team'.split(' '), K = [3, 4, 6, 7, 9, 10, 14];
    return {
      async words() { let x = 60, y = 110; const E = W.map((w, i) => { const c = chip(g, 0, 0, w, { size: 34, fill: K.includes(i) ? MINT : SKY }); if (x + c.w > 910) { x = 60; y += 90; } put(c, x + c.w / 2, y); x += c.w + 10; return c; }); show(g); await wait(3200); for (const [i, e] of E.entries()) if (!K.includes(i)) { fade(e, .13, 300).catch(() => {}); await wait(180); } },
      async cut() { await clear(svg); g = G(svg); await two(g, 60, 'prefill', 80, 32, '80 ms', '32 ms'); await wait(500); await two(g, 290, 'its cache', .29, .12, '0.29 GB', '0.12 GB'); },
      async risk() { await clear(svg); g = G(svg); show(chip(g, 290, 200, 'do', { size: 48, w: 130, fill: MINT })); const n = chip(g, 450, 200, 'not', { size: 48, w: 150, fill: PINK }); show(n); show(chip(g, 650, 200, 'delete', { size: 48, w: 220, fill: MINT })); await wait(1000); fade(n, .12, 700).catch(() => {}); },
    };
  });
  picture('le-semantic', (p, svg) => {
    let g = G(svg);
    return {
      async vector() { show(chip(g, 210, 100, 'a question', { size: 36, fill: SKY })); await wait(900); arrow(g, 330, 100, 420, 100, C.dark); const o = [560, 420]; line(g, `M${o[0]} ${o[1]} L800 150`, C.blue, 9); show(g); await wait(1500); line(g, `M${o[0]} ${o[1]} L835 185`, C.green, 9); line(g, `M${o[0]} ${o[1]} L330 300`, GREY, 6); cap(g, 725, 340, 'an earlier one', C.green, 30, LEFT); await wait(2200); show(chip(g, 230, 455, 'its saved answer', { size: 36, fill: C.green, ink: '#fff' })); },
      async paris() { await clear(svg); g = G(svg); show(chip(g, 480, 120, 'flights to Paris', { size: 46, w: 560, fill: SKY })); await wait(1500); show(chip(g, 480, 240, 'flights from Paris', { size: 46, w: 560, fill: SAND })); },
      async wrong() { line(g, 'M200 470 L720 350', C.blue, 9); line(g, 'M200 470 L735 380', C.orange, 9); cap(g, 750, 340, 'very close', C.ink, 34, LEFT); await wait(2300); cap(g, 750, 440, 'the wrong', RED, 34, LEFT); cap(g, 750, 482, 'answer', RED, 34, LEFT); },
    };
  });
  picture('le-wait', (p, svg) => {
    let g = G(svg);
    return {
      async away() { box(g, 60, 90, 360, 230, SKY, { stroke: C.blue, 'stroke-width': 4 }); T(g, 240, 70, "the chip's memory", 32, C.blue, BOLD); box(g, 560, 90, 340, 230, TRACK, { stroke: C.mute, 'stroke-width': 4 }); T(g, 730, 70, 'ordinary memory', 32, C.mute, BOLD); const k = kv(g, 180, 145, 120); show(g); person(g, 240, 435, 1.1); await wait(2700); await fly(k, 670, 145, 1200); await wait(1500); await fly(k, 180, 145, 1200); },
      async back() { await clear(svg); g = G(svg); await two(g, 100, '1.2 GB: computed again, or copied back', 330, 38, '330 ms', '38 ms'); },
      async base() { await clear(svg); g = G(svg); show(block(g, 60, 90, 330, 330, 'base model', C.dark, 42)); await wait(1500); for (const i of range(12)) { show(box(g, 410 + (i % 4) * 58, 90 + (i >> 2) * 115, 48, 100, [C.orange, C.green, PLUM][i % 3])); await wait(110); } await wait(1700); cap(g, 680, 220, '8.8 GB', C.green, 54, LEFT); await wait(900); cap(g, 680, 300, 'not 96', C.mute, 42, LEFT); },
      async recap() { await clear(svg); g = G(svg); const q = pile(g, 90, 70, 300, 360, 12, C.dark); [3, 6, 9].forEach(i => q.rows[i].setAttribute('opacity', .08)); const h = M2(g); show(g); void h; },
      async open() { await clear(svg); g = G(svg); show(block(g, 330, 120, 300, 170, 'a machine', C.dark, 46)); await wait(1500); cap(g, 480, 410, 'what will it manage?', C.orange, 50); },
    };
  });
  const M2 = g => { const h = G(g); range(64).forEach(i => { const o = (i * 7 + (i >> 3)) % 5 < 2; box(h, 540 + (i % 8) * 44, 75 + (i >> 3) * 44, 39, 39, o ? '#e9e2cf' : C.blue, { rx: 4 }); }); return h; };

  // ---- the viewer applies the techniques ----
  picture('le-yourself', (p, svg) => {
    const g = G(svg), W = [['27 fixed-state layers', 'growing cache at 32,000 tokens', 4.7, 1.2, 'GB', 'Exact recall of something far back becomes harder. It is decided before training.'], ['1-billion student', 'time for one token', 2.7, .7, 'ms', 'It costs a training run, and quality outside what it copied.'], ['9 layers out', 'time for one token', 2.7, 2.1, 'ms', 'Some quality is lost, and some more training usually follows.'], ['Prompt to 800', 'prefill', 80, 32, 'ms', 'Something needed may be cut.'], ['Cache copied back', 'a conversation of 8,192 tokens', 330, 38, 'ms', 'Only for caches that are waiting.']]; let k = 0;
    const paint = () => { g.replaceChildren(); const [n, t, a, b, u, c] = W[k]; T(g, 40, 65, n, 44, C.ink, LEFT); T(g, 40, 120, t, 32, C.mute, LEFT); box(g, 40, 150, 700, 90, C.dark); T(g, 760, 210, a + ' ' + u, 42, C.ink, LEFT); box(g, 40, 260, 700 * b / a, 90, C.green); T(g, 60 + 700 * b / a, 320, b + ' ' + u, 42, C.green, LEFT); T(g, 480, 440, 'saves ' + Math.round(100 * (1 - b / a)) + '%', 50, C.green, BOLD); p.caption.innerHTML = '<p>' + c + '</p>'; };
    buttons(p, W.map(w => w[0]), i => { k = i; paint(); });
    paint(); return { play: stay(p) };
  });
})();
