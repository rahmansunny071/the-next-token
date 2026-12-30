// Pictures for "How big is the KV cache?". The bytes per token, the table by batch size and the limits by context are from chapter 7, section 3.
(function () {
  const { C, S, G, T, put, fly, fade, hide, pop, chip, wait, tween, picture } = PLAY.film, { LEFT, RIGHT, BOLD, RED, clear, show, box, wide, card, buttons, stay, arrow, line, range, pulse } = PLAY.film.post;
  const { TRACK, PINK, MINT, SKY, SAND, GREY, PLUM, cap, kv, row, pile, climb, block, person } = PLAY.film.run;

  picture('kv-without', (p, svg) => {
    let g = G(svg);
    return {
      async redo() { cap(g, 40, 55, 'without a cache', RED, 38, LEFT); for (const n of range(6)) { const y = 90 + n * 66; range(n + 3).forEach(i => box(g, 60 + i * 62, y, 54, 50, i === n + 2 ? C.orange : PINK)); await wait(650); } },
      async thousand() { await clear(svg); g = G(svg); cap(g, 60, 90, 'token 1,000', C.orange, 40, LEFT); await wait(500); range(120).forEach(i => box(g, 60 + (i % 30) * 27, 130 + Math.floor(i / 30) * 46, 22, 38, i === 119 ? C.orange : PINK, { rx: 3 })); cap(g, 60, 380, '999 processed again', RED, 40, LEFT); cap(g, 60, 440, '1 new', C.orange, 40, LEFT); },
      async half() { await clear(svg); g = G(svg); cap(g, 60, 110, 'necessary work', C.green, 34, LEFT); show(box(g, 60, 130, 3, 90, C.green, { rx: 1 })); await wait(900); cap(g, 60, 290, 'without a cache', RED, 34, LEFT); await wide(box(g, 60, 310, 1, 90, RED), 840, 1300); cap(g, 480, 470, '500 times', RED, 54); },
    };
  });

  picture('kv-token', (p, svg) => {
    const g = G(svg);
    return {
      async layer() { show(chip(g, 110, 265, 'token', { size: 34, fill: C.orange, ink: '#fff' })); await wait(300); for (const i of range(12)) { show(box(g, 210, 445 - i * 36, 320, 30, SKY)); await wait(130); } cap(g, 370, 520, '12 layers', C.blue, 32); },
      async heads() { for (const i of range(12)) { range(12).forEach(k => kv(g, 216 + k * 26, 448 - i * 36, 23)); await wait(170); } cap(g, 370, 40, '12 heads', C.ink, 30); },
      async sum() { await wait(900); arrow(g, 560, 262, 640, 262, C.dark, 7); cap(g, 785, 255, '36 KiB', C.orange, 68); cap(g, 785, 320, 'for one token', C.mute, 34); },
    };
  });

  picture('kv-full', (p, svg) => {
    let g = G(svg); const K = 3.2, bars = async (w, s, c, ms) => { show(box(g, 40, 130, w * K, 90, C.blue)); T(g, 60, 187, 'weights', 34, '#fff', LEFT); await wait(400); for (const i of range(7)) { const b = box(g, 40 + i * s * K, 250, s * K - 4, 90, C.gold); show(b); await wait(ms); } };
    return {
      async one() { cap(g, 40, 60, 'GPT-2 small', C.blue, 40, LEFT); const w = await range(40).reduce(async (a, i) => { await a; box(g, 40 + (i % 20) * 27, 110 + (i > 19) * 50, 22, 42, C.gold, { rx: 3 }); await wait(35); }, Promise.resolve()); cap(g, 40, 260, '1,024 tokens', C.mute, 34, LEFT); await wait(700); cap(g, 40, 340, '38 MB', C.orange, 56, LEFT); },
      async seven() { await clear(svg); g = G(svg); cap(g, 40, 60, 'GPT-2 small', C.blue, 40, LEFT); show(box(g, 40, 130, 249 * K, 90, C.blue)); T(g, 60, 187, 'weights, 249 MB', 34, '#fff', LEFT); show(box(g, 40, 250, 38 * K - 4, 90, C.gold)); cap(g, 175, 308, '38 MB', C.ink, 34, LEFT); },
      async bars() { [...g.children].slice(3).forEach(e => e.remove()); for (const i of range(7)) { show(box(g, 40 + i * 38 * K, 250, 38 * K - 4, 90, C.gold)); await wait(260); } cap(g, 480, 420, 'more cache than weights', C.orange, 42); },
      async qwen() { await clear(svg); g = G(svg); cap(g, 40, 60, 'Qwen3-4B', C.dark, 40, LEFT); cap(g, 920, 60, 'one token: 144 KiB', C.orange, 34, RIGHT); await wait(1500); const k = 98; show(box(g, 40, 130, 8 * k, 90, C.dark)); T(g, 60, 187, 'weights, 8.0 GB', 34, '#fff', LEFT); for (const i of range(7)) { show(box(g, 40 + i * 1.2 * k, 250, 1.2 * k - 4, 90, C.gold)); await wait(280); } cap(g, 480, 420, '7 sequences, 1.2 GB each', C.orange, 40); },
    };
  });

  picture('kv-stops', (p, svg) => {
    let g = G(svg); const R = [[1, 249, 38, .87, '87%'], [8, 249, 304, 3.6, '45%'], [48, 249, 1824, 5.8, '12%'], [200, 249, 7600, 6.3, '3.2%']];
    const col = async (i) => { const [r, w, c] = R[i], y = 75 + i * 115, k = 640 / (w + c); T(g, 225, y + 52, r + (r > 1 ? ' requests' : ' request'), 28, C.ink, RIGHT); const a = box(g, 245, y, 1, 80, C.blue), b = box(g, 245 + w * k, y, 1, 80, C.gold); await wide(a, w * k, 350); await wide(b, c * k, 500); if (w * k > 130) T(g, 261, y + 52, 'weights', 28, '#fff', LEFT); T(g, 245 + w * k + c * k / 2, y + 52, 'cache', 28, C.ink, BOLD); };
    return {
      async shared() { show(block(g, 330, 60, 300, 110, 'weights', C.blue, 42)); cap(g, 660, 125, 'read once', C.blue, 32, LEFT); await wait(1400); for (const i of range(8)) { pop(hide(kv(g, 70 + i * 106, 300, 76)), 250).catch(() => {}); await wait(260); } cap(g, 480, 450, 'one cache for each request', '#a87a16', 36); },
      async grow() { await clear(svg); g = G(svg); cap(g, 245, 50, 'what one step reads', C.mute, 30, LEFT); await col(0); await col(1); },
      async flat() { await col(2); await wait(400); await col(3); await wait(900); await clear(svg); g = G(svg); cap(g, 60, 60, 'arithmetic for each byte', C.mute, 34, LEFT); for (const [i, [r, , , v]] of R.entries()) { const x = 110 + i * 210; const h = v * 48; show(box(g, x, 420 - h, 130, h, i > 1 ? C.orange : C.blue)); cap(g, x + 65, 405 - h, String(v), C.ink, 32); cap(g, x + 65, 465, 'batch ' + r, C.mute, 28); await wait(200); } },
      async why() { await clear(svg); g = G(svg); for (const i of range(5)) { const x = 60 + i * 175; show(block(g, x, 110, 150, 90, 'work', C.orange, 34)); show(kv(g, x + 25, 230, 100)); await wait(500); } cap(g, 480, 430, 'each brings its own', C.ink, 42); },
    };
  });

  picture('kv-long', (p, svg) => {
    let g = G(svg); const L = [['2,000 tokens', 17, 27], ['8,192 tokens', 5.8, 6.7], ['32,000 tokens', 1.6, 1.7]];
    const bar = async i => { const [t, , m] = L[i], y = 120 + i * 125; cap(g, 285, y + 55, t, C.ink, 34, RIGHT); const b = box(g, 310, y, 1, 80, [C.green, C.gold, RED][i]); await wide(b, m * 18, 800); cap(g, 325 + m * 18, y + 54, String(m), C.ink, 36, LEFT); };
    return {
      async short() { cap(g, 40, 50, 'Qwen3-4B: the most work for each byte read', C.mute, 32, LEFT); await wait(1600); await bar(0); },
      async far() { await bar(1); await wait(500); await bar(2); },
      async recap() { await clear(svg); g = G(svg); cap(g, 60, 90, 'tokens a second', C.mute, 34, LEFT); line(g, 'M80 130 V430 H880', C.dark, 5); await tween(1800, k => { if (g.ln) g.ln.remove(); g.ln = line(g, 'M90 160 ' + range(Math.max(2, Math.round(k * 40))).map(i => `L${90 + i * 19} ${420 - 260 / (1 + i * .13)}`).join(' '), RED, 8); }); cap(g, 480, 490, 'longer conversations', C.mute, 34); },
      async open() { await clear(svg); g = G(svg); const h = kv(g, 330, 90, 300); show(h); await wait(1300); cap(g, 480, 470, 'smaller?', C.orange, 54); },
    };
  });

  // ---- the viewer fills the cache ----
  picture('kv-yourself', (p, svg) => {
    const g = G(svg), T1 = [128, 256, 512, 1024], R1 = [1, 8, 48, 200]; let t = 3, r = 0; const f = n => n >= 1000 ? (n / 1000).toFixed(1) + ' GB' : n.toFixed(n < 100 ? 1 : 0) + ' MB';
    const paint = () => {
      g.replaceChildren(); const w = 249, c = T1[t] * R1[r] * 36864 / 1e6, k = 860 / Math.max(w + c, 520); T(g, 40, 60, 'GPT-2 small, one decode step', 34, C.mute, LEFT); box(g, 40, 110, w * k, 110, C.blue); box(g, 40 + w * k, 110, c * k, 110, C.gold); T(g, 40, 275, 'weights: 249 MB', 36, C.blue, LEFT); T(g, 920, 275, 'cache: ' + f(c), 36, '#a87a16', RIGHT);
      T(g, 480, 370, Math.round(100 * c / (w + c)) + '% of what is read is cache', 44, c > w ? RED : C.ink, BOLD); T(g, 480, 430, R1[r] + (r ? ' requests' : ' request') + ' of ' + T1[t].toLocaleString('en-US') + ' tokens', 32, C.mute, BOLD);
      p.caption.innerHTML = '<p>' + (c > w ? 'There is more cache than weights. Another request brings nearly as much reading as work.' : 'The weights are still most of the reading, so another request is cheap.') + '</p>';
    };
    buttons(p, ['Fewer tokens', 'More tokens', 'Fewer requests', 'More requests'], b => { if (b < 2) t = Math.max(0, Math.min(3, t + (b ? 1 : -1))); else r = Math.max(0, Math.min(3, r + (b === 3 ? 1 : -1))); paint(); });
    paint(); return { play: stay(p) };
  });
})();
