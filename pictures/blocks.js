// Pictures for "Memory in small blocks". The 8,192 and 300 tokens, the gaps and the blocks of 16 are from chapter 7, section 6.
(function () {
  const { C, S, G, T, put, fly, fade, hide, pop, chip, wait, tween, picture } = PLAY.film, { LEFT, RIGHT, BOLD, RED, clear, show, box, wide, card, buttons, stay, arrow, line, range, pulse } = PLAY.film.post;
  const { TRACK, PINK, MINT, SKY, SAND, GREY, PLUM, cap, kv, row, pile, climb, block, person } = PLAY.film.run;

  const CO = [C.blue, C.green, PLUM, C.orange];
  picture('pg-reserve', (p, svg) => {
    const g = G(svg); let b;
    return {
      async grow() { cap(g, 60, 80, 'the cache of one request', C.mute, 34, LEFT); const l = range(20); for (const i of l) { kv(g, 60 + i * 42, 110, 36); await wait(230); } },
      async book() { g.replaceChildren(); cap(g, 60, 80, 'reserved: 8,192 tokens', C.ink, 38, LEFT); await wide(box(g, 60, 110, 1, 130, TRACK, { stroke: C.dark, 'stroke-width': 4 }), 840, 900); b = box(g, 62, 112, 1, 126, C.gold, { rx: 5 }); },
      async stop() { await wide(b, 32, 900); cap(g, 60, 300, '300 used', '#a87a16', 38, LEFT); await wait(1700); cap(g, 500, 192, '96% never used', RED, 48); },
      async name() { cap(g, 480, 410, 'internal fragmentation', RED, 52); },
    };
  });
  picture('pg-gaps', (p, svg) => {
    const g = G(svg), X = i => 40 + i * 88; let r;
    return {
      async holes() { range(10).forEach(i => { box(g, X(i), 90, 44, 130, CO[i % 4], { rx: 4 }); box(g, X(i) + 44, 90, 44, 130, TRACK, { rx: 0 }); }); show(g); await wait(1900); range(10).forEach(i => cap(g, X(i) + 66, 165, '1', C.ink, 32)); cap(g, 40, 60, '10 gaps of 1 GB', C.ink, 36, LEFT); },
      async fit() { r = block(g, 0, 0, 119, 100, '2.7 GB', C.orange, 32); put(r, 40, 300); show(r); },
      async no() { for (const x of [84, 350, 610]) { await fly(r, x, 235, 380); } await fly(r, 420, 280, 300); cap(g, 480, 470, 'external fragmentation', RED, 52); },
    };
  });
  picture('pg-blocks', (p, svg) => {
    let g = G(svg); const at = i => [60 + (i % 10) * 85, 90 + Math.floor(i / 10) * 85], use = [3, 17, 8, 22, 11], other = [0, 1, 5, 9, 12, 14, 19, 25, 26]; const cell = i => { const [x, y] = at(i); return box(g, x, y, 77, 77, other.includes(i) ? '#c6bda3' : TRACK); };
    return {
      async cut() { await show(box(g, 60, 90, 842, 247, TRACK)); await wait(3600); g.replaceChildren(); range(30).forEach(cell); cap(g, 60, 60, 'blocks of 16 tokens', C.ink, 38, LEFT); },
      async take() { await wait(500); for (const [n, i] of use.entries()) { const [x, y] = at(i); show(block(g, x, y, 77, 77, String(n + 1), C.orange, 40)); await wait(600); } },
      async table() { cap(g, 60, 410, 'block table', C.orange, 34, LEFT); use.forEach((i, n) => show(chip(g, 330 + n * 118, 400, (n + 1) + ': ' + i, { size: 30, w: 106, fill: SAND }))); },
      async waste() { await clear(svg); g = G(svg); cap(g, 60, 60, '300 tokens: 19 blocks', C.orange, 40, LEFT); range(19).forEach(i => { const x = 60 + (i % 10) * 85, y = 90 + Math.floor(i / 10) * 85; box(g, x, y, 77, 77, C.orange); if (i === 18) box(g, x + 58, y, 19, 77, RED, { rx: 3 }); }); await wait(1300); cap(g, 60, 330, '4 places wasted', RED, 42, LEFT); await wait(1500); cap(g, 60, 400, 'before: 7,892', C.mute, 38, LEFT); },
      async more() { await clear(svg); g = G(svg); for (const i of range(40)) { box(g, 60 + (i % 10) * 85, 60 + Math.floor(i / 10) * 85, 77, 77, CO[(i * 7 + (i >> 2)) % 4]); await wait(35); } cap(g, 480, 460, 'a larger batch', C.green, 48); },
    };
  });
  picture('pg-prefix', (p, svg) => {
    let g = G(svg); const Y = [90, 330], own = [[C.blue, 2], [C.green, 3]];
    return {
      async two() { for (const y of Y) { show(block(g, 60, y - 40, 560, 80, 'long system prompt', C.dark, 36)); } own.forEach(([c, n], k) => show(block(g, 632, Y[k] - 40, 130 + k * 60, 80, 'new', c, 34))); },
      async never() { await wait(700); for (const y of Y) range(12).forEach(i => kv(g, 62 + i * 46, y + 50, 40)); await wait(1500); cap(g, 635, 240, 'the same', '#a87a16', 42, LEFT); },
      async point() { await clear(svg); g = G(svg); range(6).forEach(i => show(box(g, 300 + i * 82, 200, 76, 76, C.gold))); cap(g, 540, 330, 'shared blocks', '#a87a16', 34); for (const [k, y] of [70, 420].entries()) { show(block(g, 40, y - 35, 190, 74, 'table ' + (k + 1), own[k][0], 32)); arrow(g, 240, y, 300, k ? 290 : 186, own[k][0]); await wait(500); } await wait(1200); own.forEach(([c, n], k) => range(n).forEach(i => show(box(g, 560 + i * 82, k ? 390 : 30, 76, 76, c)))); await wait(900); cap(g, 815, 250, 'prefix', C.ink, 34, LEFT); cap(g, 815, 290, 'caching', C.ink, 34, LEFT); },
      async skip() { await clear(svg); g = G(svg); show(block(g, 60, 130, 740, 120, '4,000: read back', C.gold, 44, C.ink)); await wait(1300); show(box(g, 812, 130, 14, 120, C.orange, { rx: 2 })); cap(g, 826, 320, '50: prefilled', C.orange, 42, RIGHT); },
    };
  });
  picture('pg-start', (p, svg) => {
    let g = G(svg); const base = () => { for (const [k, y] of [90, 220].entries()) range(9).forEach(i => box(g, 60 + i * 94, y, 86, 86, k && i > 5 ? C.green : i > 5 ? C.blue : C.dark)); };
    return {
      async match() { base(); show(g); await wait(900); for (const i of range(7)) { show(T(g, 103 + i * 94, 370, i < 6 ? '=' : '≠', 60, i < 6 ? C.green : RED, BOLD), 150); await wait(480); } },
      async date() { await clear(svg); g = G(svg); base(); await show(g); await wait(500); box(g, 60, 90, 86, 86, C.orange); box(g, 60, 220, 86, 86, RED); T(g, 103, 142, 'date', 30, '#fff', BOLD); T(g, 103, 272, 'date', 30, '#fff', BOLD); },
      async none() { T(g, 103, 370, '≠', 60, RED, BOLD); for (const i of range(8)) { box(g, 154 + i * 94, 90, 86, 86, PINK); box(g, 154 + i * 94, 220, 86, 86, PINK); await wait(140); } },
      async end() { await clear(svg); g = G(svg); show(block(g, 60, 170, 640, 110, 'the same for everyone', C.dark, 42)); await wait(500); show(block(g, 712, 170, 190, 110, 'date', C.orange, 42)); },
      async recap() { await clear(svg); g = G(svg); range(40).forEach(i => box(g, 60 + (i % 10) * 85, 60 + Math.floor(i / 10) * 85, 77, 77, CO[(i * 7 + (i >> 2)) % 4])); show(g); },
      async open() { for (const r of g.querySelectorAll('rect')) { r.setAttribute('fill', C.orange); await wait(35); } cap(g, 480, 470, 'no free block', RED, 50); },
    };
  });

  // ---- the viewer gives out blocks ----
  picture('pg-yourself', (p, svg) => {
    const g = G(svg), CL = [C.blue, C.green, PLUM, C.orange, '#2a8c9c', RED], N = 60; let L = [40], paged = true;
    const paint = () => {
      g.replaceChildren(); T(g, 40, 50, paged ? 'blocks, given out when needed' : 'room reserved for the longest answer', 34, C.ink, LEFT); let used = 0, k = 0, ok = 0; const own = Array(N).fill(-1);
      for (const [i, t] of L.entries()) { const need = paged ? Math.ceil(t / 16) : 20; if (k + need > N) break; range(need).forEach(j => { own[k++] = i; }); used += t; ok++; }
      const seen = {}; own.forEach((o, i) => { const x = 40 + (i % 15) * 59, y = 80 + Math.floor(i / 15) * 78; box(g, x, y, 53, 70, TRACK, { rx: 5 }); if (o < 0) return; const n = seen[o] = (seen[o] == null ? 0 : seen[o] + 1), f = Math.max(0, Math.min(1, (L[o] - n * 16) / 16)); box(g, x, y, 53, 70, PINK, { rx: 5 }); if (f) box(g, x, y, 53 * f, 70, CL[o % 6], { rx: 5 }); });
      T(g, 40, 450, ok + (ok === 1 ? ' request fits' : ' requests fit') + (ok < L.length ? ', ' + (L.length - ok) + ' must wait' : ''), 38, ok < L.length ? RED : C.green, LEFT);
      p.caption.innerHTML = '<p>' + (paged ? 'Each request has at most one block that is partly filled.' : 'The pink room is reserved, and never used.') + ' <span class="mute">Each square is 16 tokens. The memory and the lengths are made small enough to draw.</span></p>';
    };
    buttons(p, ['Add a request', 'Reserve', 'Blocks', 'Start again'], i => { if (!i) L.push([90, 25, 150, 60, 33, 110][L.length % 6]); else if (i === 3) L = [40]; else paged = i === 2; paint(); });
    paint(); return { play: stay(p) };
  });
})();
