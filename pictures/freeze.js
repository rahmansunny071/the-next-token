// Pictures for "Someone else's long prompt". The step times and the chunk sizes are from chapter 7, section 5.
(function () {
  const { C, S, G, T, put, fly, fade, hide, pop, chip, wait, tween, picture } = PLAY.film, { LEFT, RIGHT, BOLD, RED, clear, show, box, wide, card, buttons, stay, arrow, line, range, pulse } = PLAY.film.post;
  const { TRACK, PINK, MINT, SKY, SAND, GREY, PLUM, cap, kv, row, pile, climb, block, person } = PLAY.film.run;

  const readers = g => range(32).map(i => person(g, 60 + (i % 8) * 56, 70 + (i >> 3) * 72, .5));
  // A row of decode steps, with the pieces of the prompt in some of them.
  const steps = (g, y, l) => { let x = 50; return l.map(([d, f]) => { const q = G(g); box(q, x, y, 14, 80, C.green, { rx: 2 }); if (f) box(q, x + 14, y, f, 80, C.blue, { rx: 2 }); x += 20 + f; return q; }); };
  picture('fz-freeze', (p, svg) => {
    const g = G(svg); let R, on = true;
    return {
      async flow() { R = readers(g); show(g); await wait(1200); cap(g, 530, 90, 'one step: 4.3 ms', C.green, 38, LEFT); for (const i of range(9)) { R.forEach((e, k) => { const c = box(g, e.pos.x + 14, e.pos.y - 34, 13, 13, C.green, { rx: 3 }); fade(c, 0, 420).then(() => c.remove()).catch(() => {}); }); await wait(430); } },
      async come() { const c = block(g, 0, 0, 360, 110, '8,000 tokens', C.blue, 44); put(c, 960, 200); await fly(c, 535, 200, 800); await wait(1700); cap(g, 535, 365, 'prefill: 322 ms', C.blue, 38, LEFT); },
      async stop() { await wait(300); for (const e of R) { e.querySelectorAll('*').forEach(x => x.setAttribute('fill', '#a9b4c6')); await wait(12); } cap(g, 60, 450, 'frozen for a third of a second', RED, 46, LEFT); },
    };
  });
  picture('fz-chunk', (p, svg) => {
    let g = G(svg);
    return {
      async cut() { cap(g, 60, 60, 'the prompt: 8,000 tokens', C.blue, 36, LEFT); const b = box(g, 60, 90, 838, 100, C.blue); show(b); await wait(1900); b.remove(); for (const i of range(16)) { box(g, 60 + i * 52.5, 90, 46, 100, C.blue, { rx: 5 }); await wait(60); } cap(g, 60, 255, '16 pieces of 512 tokens', C.ink, 36, LEFT); },
      async one() { cap(g, 60, 330, 'the steps', C.mute, 32, LEFT); const s = steps(g, 350, range(16).map(() => [1, 32])); s.forEach(e => hide(e)); for (const [i, e] of s.entries()) { show(e, 150); await wait(150); } cap(g, 60, 480, 'green: the readers’ tokens', C.green, 32, LEFT); },
      async smooth() { await clear(svg); g = G(svg); cap(g, 60, 70, 'a reader waits', C.ink, 38, LEFT); show(box(g, 60, 100, 800, 80, PINK)); cap(g, 80, 153, 'before: 326 ms', RED, 38, LEFT); await wait(500); show(box(g, 60, 200, 61, 80, C.green, { rx: 4 })); cap(g, 140, 253, 'now: 25 ms', C.green, 42, LEFT); await wait(2400); cap(g, 60, 370, '40 tokens a second', C.green, 44, LEFT); },
      async pay() { await clear(svg); g = G(svg); cap(g, 60, 70, 'the newcomer waits', C.ink, 38, LEFT); await wait(1400); show(box(g, 60, 100, 652, 80, C.blue)); cap(g, 80, 153, 'in one step: 326 ms', '#fff', 38, LEFT); await wait(700); show(box(g, 60, 200, 782, 80, C.orange)); cap(g, 80, 253, 'in 16 pieces: 391 ms', '#fff', 38, LEFT); },
    };
  });
  picture('fz-why', (p, svg) => {
    const g = G(svg), P = [['piece 1', C.blue], ['piece 2', PLUM], ['the last piece', C.dark]], Y = i => 60 + i * 150, C1 = async (i, n) => { show(block(g, 50, Y(i), 280, 90, P[i][0], P[i][1], 36)); await wait(700); arrow(g, 345, Y(i) + 45, 415, Y(i) + 45, C.dark); for (const k of range(n)) { show(kv(g, 440 + k * 44, Y(i) + 26, 38, k < n - 3 ? null : '#f7a35c')); await wait(60); } };
    return { first: () => C1(0, 3), next: () => C1(1, 6), async last() { await C1(2, 8); await pop(hide(chip(g, 875, Y(2) + 45, 'token', { size: 30, fill: C.orange, ink: '#fff' })), 300); } };
  });
  picture('fz-average', (p, svg) => {
    let g = G(svg);
    return {
      async same() { cap(g, 60, 75, 'one reader', C.ink, 36, LEFT); show(box(g, 60, 100, 600, 60, RED)); range(12).forEach(i => box(g, 668 + i * 19, 100, 12, 60, C.green, { rx: 2 })); await wait(2200); cap(g, 60, 255, 'the other', C.ink, 36, LEFT); range(16).forEach(i => show(box(g, 60 + i * 40, 280, 34, 60, C.orange, { rx: 3 }))); range(10).forEach(i => box(g, 704 + i * 19, 280, 12, 60, C.green, { rx: 2 })); },
      async both() { cap(g, 480, 430, 'both average 5.3 ms', C.ink, 48); await wait(3000); cap(g, 360, 143, 'frozen', '#fff', 36); },
      async look() { await wait(500); box(g, 50, 90, 620, 80, 'none', { stroke: C.dark, 'stroke-width': 7 }); cap(g, 480, 495, 'the slowest gap', RED, 42); },
    };
  });
  picture('fz-apart', (p, svg) => {
    let g = G(svg);
    return {
      async split() { show(block(g, 60, 90, 300, 170, 'prefill', C.blue, 48)); await wait(1300); show(block(g, 600, 90, 300, 170, 'decode', C.green, 48)); },
      async send() { arrow(g, 375, 175, 585, 175, C.dark, 7); const k = kv(g, 385, 60, 64); await fly(k, 515, 60, 1000); cap(g, 480, 310, '1.2 GB, about 24 ms', '#a87a16', 38); await wait(1700); range(8).forEach(i => person(g, 630 + (i % 4) * 78, 385 + (i >> 2) * 90, .6)); },
      async size() { await clear(svg); g = G(svg); show(block(g, 60, 80, 400, 110, 'prefill', C.blue, 46)); cap(g, 260, 260, 'arithmetic', C.blue, 40); await wait(2700); show(block(g, 500, 80, 400, 110, 'decode', C.green, 46)); cap(g, 700, 260, 'bandwidth', C.green, 40); cap(g, 700, 320, 'and memory', C.green, 40); },
      async cost() { await clear(svg); g = G(svg); cap(g, 60, 150, 'a trip for every cache', RED, 44, LEFT); await wait(1500); cap(g, 60, 240, 'two sides to balance', RED, 44, LEFT); await wait(1600); cap(g, 60, 370, 'a small system: chunks', C.green, 48, LEFT); },
      async recap() { await clear(svg); g = G(svg); steps(g, 100, range(26).map(() => [1, 12])); show(g); cap(g, 60, 280, 'smaller chunks', C.ink, 48, LEFT); },
      async open() { await clear(svg); g = G(svg); for (const i of range(6)) { const y = 60 + i * 66; const b = box(g, 60, y, 1, 50, C.gold); wide(b, 180 + (i * 137) % 500, 2200).catch(() => {}); } await wait(2300); cap(g, 800, 270, '?', C.orange, 120); },
    };
  });

  // ---- the viewer chooses the chunk ----
  picture('fz-yourself', (p, svg) => {
    const g = G(svg), K = [[128, 63, 593, 9], [512, 16, 391, 25], [2048, 4, 339, 87], [8000, 1, 326, 326]]; let k = 1;
    const paint = () => {
      g.replaceChildren(); const [c, n, t, o] = K[k]; T(g, 40, 60, n + (n > 1 ? ' pieces' : ' piece') + ' of ' + c.toLocaleString('en-US') + ' tokens', 40, C.blue, LEFT); const w = 880 / n; range(n).forEach(i => box(g, 40 + i * w, 85, Math.max(w - (n > 20 ? 3 : 6), 4), 60, C.blue, { rx: 3 }));
      T(g, 40, 210, 'the readers wait for a token', 30, C.mute, LEFT); box(g, 40, 225, 880, 66, TRACK); box(g, 40, 225, o * 1.4, 66, o > 200 ? RED : C.green, { rx: 4 }); T(g, 920, 272, o + ' ms', 40, C.ink, RIGHT);
      T(g, 40, 350, 'the newcomer waits for the first token', 30, C.mute, LEFT); box(g, 40, 365, 880, 66, TRACK); box(g, 40, 365, t * 1.2, 66, C.orange, { rx: 4 }); T(g, 920, 412, t + ' ms', 40, C.ink, RIGHT);
      p.caption.innerHTML = '<p>' + ['Very smooth for the readers. The newcomer waits longest.', 'The gap is short, and the newcomer waits a little longer.', 'Larger pieces: the readers begin to feel it.', 'No chunks: every reader sees the text freeze.'][k] + '</p>';
    };
    buttons(p, K.map(x => x[0].toLocaleString('en-US') + ' tokens'), i => { k = i; paint(); });
    paint(); return { play: stay(p) };
  });
})();
