// Pictures for "Never write the table". The table, the trips and the two running totals are from chapter 7, section 10.
(function () {
  const { C, S, G, T, put, fly, fade, hide, pop, chip, wait, tween, picture } = PLAY.film, { LEFT, RIGHT, BOLD, RED, clear, show, box, wide, card, buttons, stay, arrow, line, range, pulse } = PLAY.film.post;
  const { TRACK, PINK, MINT, SKY, SAND, GREY, PLUM, cap, kv, row, pile, climb, block, person } = PLAY.film.run;

  const grid = (g, x, y, s, n, f) => { const h = G(g), d = s / n; range(n * n).forEach(i => box(h, x + (i % n) * d, y + Math.floor(i / n) * d, d - 2, d - 2, f(i % n, Math.floor(i / n)), { rx: 2 })); return h; }, shade = (c, r) => ['#f6d9a0', '#efbf6a', '#e9a441', '#dd8a2b'][(c * 7 + r * 5 + c * r) % 4];
  picture('fl-table', (p, svg) => {
    let g = G(svg);
    return {
      async pair() { cap(g, 640, 130, 'a row: a query', C.orange, 34, LEFT); cap(g, 640, 190, 'a column: a key', C.dark, 34, LEFT); const n = 12; for (const r of range(n)) { range(n).forEach(c => box(g, 180 + c * 34, 60 + r * 34, 31, 31, shade(c, r), { rx: 3 })); await wait(260); } },
      async big() { cap(g, 640, 310, '8,000 × 8,000', C.ink, 40, LEFT); await wait(1200); cap(g, 640, 370, '64 million', RED, 46, LEFT); },
      async layer() { await clear(svg); g = G(svg); cap(g, 60, 60, 'one layer of Qwen3-4B', C.dark, 34, LEFT); show(grid(g, 60, 90, 130, 5, shade)); cap(g, 60, 270, '4.1 GB', RED, 42, LEFT); await wait(3600); show(grid(g, 480, 90, 264, 10, shade)); cap(g, 612, 415, 'twice as long: 4 times', RED, 38); },
    };
  });
  picture('fl-trips', (p, svg) => {
    const g = G(svg); let n = 0;
    const base = () => { box(g, 50, 110, 330, 270, SKY, { stroke: C.blue, 'stroke-width': 4 }); T(g, 215, 90, 'memory', 34, C.blue, BOLD); box(g, 740, 180, 150, 130, SAND, { stroke: C.orange, 'stroke-width': 4 }); T(g, 815, 160, 'the chip', 34, C.orange, BOLD); };
    const trip = async (out, t, y) => { const h = G(g, out ? 700 : 150, y); grid(h, 0, 0, 80, 4, shade); await fly(h, out ? 150 : 700, y, 800); h.remove(); n++; arrow(g, out ? 720 : 400, y + 40, out ? 400 : 720, y + 40, out ? RED : C.blue, 6); T(g, 560, y + 28, t, 28, C.ink, BOLD); };
    return {
      async small() { base(); show(g); const h = G(g, 100, 130); grid(h, 0, 0, 230, 9, shade); await wait(900); await fly(h, 640, 130, 900); await wait(500); await fly(h, 100, 130, 700); h.remove(); },
      async out() { await trip(1, 'scores', 70); await trip(0, 'scores', 160); await trip(1, 'weights', 250); await trip(0, 'weights', 340); },
      async half() { cap(g, 60, 450, 'moving', RED, 34, LEFT); wide(box(g, 260, 420, 1, 40, RED), 605, 900); await wait(700); cap(g, 60, 505, 'computing', C.orange, 34, LEFT); wide(box(g, 260, 475, 1, 40, C.orange), 572, 900); },
    };
  });
  picture('fl-tiles', (p, svg) => {
    const g = G(svg); const at = i => [60 + (i % 4) * 95, 70 + (i >> 2) * 95]; let T1;
    const chipBox = () => { box(g, 620, 150, 210, 200, SAND, { stroke: C.orange, 'stroke-width': 4 }); T(g, 725, 130, 'the chip', 34, C.orange, BOLD); };
    return {
      async cut() { const a = grid(g, 60, 70, 380, 16, shade); show(a); await wait(2200); a.remove(); T1 = range(16).map(i => { const [x, y] = at(i), h = G(g, x, y); grid(h, 0, 0, 87, 4, shade); return h; }); chipBox(); },
      async use() { for (const i of range(9)) { await fly(T1[i], 680, 200, 260); const s = S('circle', { cx: 725, cy: 245, r: 58, fill: 'none', stroke: C.green, 'stroke-width': 8 }, g); await wait(170); s.remove(); await fade(T1[i], 0, 170); } },
      async need() { cap(g, 725, 430, 'the whole row?', C.ink, 38); },
      async no() { g.lastChild.remove(); cap(g, 725, 430, 'divide at the end', C.green, 38); for (const i of range(7)) { await fly(T1[9 + i], 680, 200, 200); await fade(T1[9 + i], 0, 130); } },
    };
  });
  picture('fl-totals', (p, svg) => {
    const g = G(svg), Q = [[7.39, 10], [2.72, 20], [1, 30], [20.09, 40]]; let A, B1, D;
    const tile = async (i, a, b) => { const l = D.slice(i, i + 2); l.forEach(d => d.rect.setAttribute('fill', C.gold)); await wait(500); await Promise.all(l.map((d, k) => fly(d, 250 + k * 130, 260, 500))); l.forEach(d => fade(d, 0, 300).catch(() => {})); A.textContent = a; B1.textContent = b; };
    return {
      async four() { T(g, 40, 70, 'scores', 32, C.mute, LEFT); D = [2, 1, 0, 3].map((v, i) => chip(g, 270 + i * 170, 60, String(v), { size: 42, w: 130, fill: SAND })); await wait(1900); box(g, 60, 320, 390, 120, SKY); box(g, 510, 320, 390, 120, MINT); A = T(g, 255, 398, '0', 58, C.blue, BOLD); B1 = T(g, 705, 398, '0', 58, C.green, BOLD); cap(g, 255, 485, 'the weights', C.blue, 32); await wait(900); cap(g, 705, 485, 'weights × values', C.green, 32); },
      one: () => tile(0, '10.11', '128.3'),
      two: () => tile(2, '31.19', '961.7'),
      async end() { await wait(700); cap(g, 480, 190, '961.7 ÷ 31.19 = 30.8', C.orange, 56); },
    };
  });
  picture('fl-not', (p, svg) => {
    let g = G(svg);
    return {
      async square() { cap(g, 60, 60, 'comparisons', C.mute, 32, LEFT); show(grid(g, 60, 80, 150, 8, shade)); cap(g, 240, 165, '=', C.ink, 60); show(grid(g, 275, 80, 150, 8, shade)); await wait(3000); cap(g, 60, 310, 'moved', C.mute, 32, LEFT); show(box(g, 60, 330, 700, 60, RED)); cap(g, 780, 373, '16.4 GB', RED, 36, LEFT); await wait(400); show(box(g, 60, 405, 51, 60, C.green)); cap(g, 130, 448, '1.2 GB', C.green, 36, LEFT); },
      async cache() { await clear(svg); g = G(svg); range(2).forEach(k => range(5).forEach(i => kv(g, 60 + k * 470 + i * 72, 150, 64))); show(g); cap(g, 480, 200, '=', C.ink, 60); cap(g, 480, 320, 'the KV cache: the same', '#a87a16', 42); },
      async row() { await clear(svg); g = G(svg); cap(g, 60, 90, 'one new token', C.orange, 38, LEFT); await wait(700); range(30).forEach(i => box(g, 60 + i * 28, 120, 24, 60, shade(i, 1), { rx: 3 })); cap(g, 60, 250, 'one row: it fits', C.green, 42, LEFT); },
      async train() { await clear(svg); g = G(svg); show(block(g, 60, 130, 400, 130, 'long prompts', C.blue, 46)); await wait(1200); show(block(g, 500, 130, 400, 130, 'training', C.dark, 46)); },
      async recap() { await clear(svg); g = G(svg); show(grid(g, 90, 90, 280, 12, shade)); cap(g, 480, 250, '=', C.ink, 80); range(9).forEach(i => grid(g, 570 + (i % 3) * 98, 90 + Math.floor(i / 3) * 98, 86, 4, shade)); },
      async open() { await clear(svg); g = G(svg); const q = pile(g, 330, 60, 300, 400, 12, C.dark); show(q); await wait(2300); for (const i of [2, 5, 8]) { fade(q.rows[i], .15, 400).catch(() => {}); await wait(350); } },
    };
  });

  // ---- the viewer runs the tiles ----
  picture('fl-yourself', (p, svg) => {
    const g = G(svg), Z = [2, 1, 0, 3], V = [10, 20, 30, 40]; let n = 0, d = false;
    const paint = () => {
      g.replaceChildren(); ['score', 'value', 'weight so far'].forEach((t, i) => T(g, 30, 75 + i * 85, t, 28, C.mute, LEFT)); Z.forEach((z, i) => { const c = Math.floor(i / 2), on = c === n - 1, x = 330 + i * 165; chip(g, x, 65, String(z), { size: 38, w: 140, fill: on ? C.gold : c < n ? '#eee6d2' : SAND, ink: c < n && !on ? '#b9ac8b' : C.ink }); chip(g, x, 150, String(V[i]), { size: 38, w: 140, fill: on ? C.gold : c < n ? '#eee6d2' : SKY, ink: c < n && !on ? '#b9ac8b' : C.ink }); if (on) T(g, x, 250, Math.exp(z).toFixed(2), 38, C.orange, BOLD); });
      const m = Z.slice(0, n * 2), a = m.reduce((s, z) => s + Math.exp(z), 0), b = m.reduce((s, z, i) => s + Math.exp(z) * V[i], 0); box(g, 30, 290, 430, 100, SKY); box(g, 480, 290, 430, 100, MINT); T(g, 245, 358, a.toFixed(2), 52, C.blue, BOLD); T(g, 695, 358, b.toFixed(1), 52, C.green, BOLD); if (d) T(g, 470, 450, 'result: ' + (b / a).toFixed(1), 48, C.orange, BOLD); else { T(g, 245, 430, 'total of the weights', 28, C.mute, BOLD); T(g, 695, 430, 'total of weight × value', 28, C.mute, BOLD); }
      p.caption.innerHTML = '<p>' + (d ? (n < 2 ? 'Too early: this is the result of the first tile alone.' : 'The same as with all four at once. The scores were never kept.') : ['Two totals, both at zero.', 'The first tile is added. Its scores are not needed again.', 'The second tile is added. Now divide.'][n]) + '</p>';
    };
    buttons(p, ['Next tile', 'Divide', 'Start again'], i => { if (!i) { n = Math.min(2, n + 1); d = false; } else if (i === 1) d = n > 0; else { n = 0; d = false; } paint(); });
    paint(); return { play: stay(p) };
  });
})();
