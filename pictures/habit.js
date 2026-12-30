// Pictures for "Four questions before you run anything". The bytes, times and prices are from chapter 7, section 10.
(function () {
  const { C, S, G, T, put, fly, fade, hide, pop, chip, wait, tween, picture } = PLAY.film, { LEFT, RIGHT, BOLD, RED, clear, show, box, wide, card, buttons, stay, arrow, line, range, pulse } = PLAY.film.post;
  const { TRACK, PINK, MINT, SKY, SAND, GREY, PLUM, cap, kv, row, pile, climb, block, person } = PLAY.film.run;

  picture('ha-fit', (p, svg) => {
    const g = G(svg), K = 10.5;
    return {
      async box() { show(box(g, 60, 150, 840, 150, TRACK, { stroke: C.dark, 'stroke-width': 4 })); cap(g, 900, 125, '80 GB', C.ink, 40, RIGHT); cap(g, 60, 125, 'GPT-2 small, 32 requests', C.blue, 36, LEFT); },
      async fill() { show(box(g, 63, 153, 3, 144, C.blue, { rx: 0 })); cap(g, 60, 365, 'weights 0.25', C.blue, 34, LEFT); await wait(2000); show(box(g, 66, 153, 1.21 * K, 144, C.gold, { rx: 0 })); cap(g, 330, 365, 'caches 1.21', '#a87a16', 34, LEFT); await wait(1800); wide(box(g, 79, 153, 1, 144, GREY, { rx: 0 }), 10 * K, 600); cap(g, 590, 365, 'overhead 10', C.mute, 34, LEFT); },
      async yes() { cap(g, 540, 240, 'free', C.green, 50); await wait(500); cap(g, 60, 460, '11.5 of 80 GB: it fits', C.green, 46, LEFT); },
    };
  });
  picture('ha-start', (p, svg) => {
    const g = G(svg);
    return {
      async work() { cap(g, 60, 60, 'the first token', C.mute, 32, LEFT); await wait(1500); show(block(g, 60, 90, 560, 110, "the prompt's arithmetic", C.orange, 38)); await wait(1600); line(g, 'M60 230 H620', C.ink, 5); show(box(g, 60, 260, 560, 110, TRACK)); cap(g, 480, 328, 'the peak', C.mute, 36); await wait(1200); const h = block(g, 60, 260, 280, 110, 'really achieved', C.blue, 32); show(h); },
      async ms() { cap(g, 660, 250, '= 1.3 ms', C.green, 54, LEFT); await wait(1800); cap(g, 660, 320, '+ the queue', RED, 40, LEFT); },
    };
  });
  picture('ha-flow', (p, svg) => {
    const g = G(svg); let b;
    return {
      async bytes() { cap(g, 60, 70, 'the bytes of one step', C.mute, 34, LEFT); await wait(1200); b = box(g, 60, 90, 840, 100, GREY); show(b); await wait(2300); cap(g, 60, 260, '0.49 ms', C.green, 54, LEFT); },
      async most() { cap(g, 480, 158, '?', '#fff', 64); },
      async cache() { g.lastChild.remove(); show(box(g, 60, 90, 144, 100, C.blue)); show(box(g, 206, 90, 694, 100, C.gold)); cap(g, 550, 152, 'caches', C.ink, 42); await wait(1500); cap(g, 60, 360, 'Qwen3-4B', C.dark, 34, LEFT); show(box(g, 60, 380, 527, 100, C.blue)); show(box(g, 589, 380, 311, 100, C.gold)); cap(g, 320, 443, 'weights', '#fff', 42); },
    };
  });
  picture('ha-serve', (p, svg) => {
    const g = G(svg);
    return {
      async per() { for (const s of range(4)) { range(32).forEach(i => box(g, 60 + s * 215 + (i % 8) * 24, 90 + (i >> 3) * 34, 20, 29, C.orange, { rx: 3 })); show(g); await wait(550); } cap(g, 60, 280, '32 tokens each step', C.mute, 36, LEFT); await wait(700); cap(g, 60, 370, '65,900 a second', C.green, 62, LEFT); },
      async target() { cap(g, 60, 460, 'while each gap meets the target', C.orange, 40, LEFT); },
    };
  });
  picture('ha-raise', (p, svg) => {
    let g = G(svg);
    return {
      async up() { const L = [['throughput', C.green, 640], ['memory', C.gold, 520], ['gap between tokens', RED, 420]]; for (const [i, [t, c, w]] of L.entries()) { const y = 70 + i * 145; cap(g, 60, y, t, C.ink, 36, LEFT); wide(box(g, 60, y + 18, 110, 74, c), w, 2600).catch(() => {}); await wait(i ? 1300 : 700); } },
      async full() { await clear(svg); g = G(svg); cap(g, 60, 80, 'Qwen3-4B', C.dark, 38, LEFT); box(g, 60, 105, 840, 110, TRACK, { stroke: C.dark, 'stroke-width': 4 }); await wide(box(g, 63, 108, 1, 104, C.gold), 834, 1400); cap(g, 480, 174, '410 requests: full', C.ink, 44); await wait(1300); cap(g, 60, 300, 'gap: 23 ms', C.orange, 46, LEFT); },
      async gpt() { await clear(svg); g = G(svg); cap(g, 60, 65, 'GPT-2 small', C.blue, 38, LEFT); for (const [i, [t, w, c, d]] of [['requests', 58, C.blue, 1500], ['throughput', 1.2, C.green, 2600], ['gap between tokens', 48, RED, 0]].entries()) { const y = 120 + i * 130; cap(g, 60, y, t, C.ink, 34, LEFT); box(g, 60, y + 14, 12, 66, TRACK); await wide(box(g, 60, y + 14, 1, 66, c), Math.max(4, w * 12), 600); cap(g, 78 + w * 12, y + 60, i === 1 ? '+ 20%' : w + ' times', i === 0 || i === 2 ? C.ink : C.green, 36, LEFT); await wait(d); } },
      async so() { await clear(svg); g = G(svg); box(g, 60, 120, 840, 140, TRACK, { stroke: C.dark, 'stroke-width': 4 }); box(g, 63, 123, 120, 134, C.gold); show(g); cap(g, 540, 208, 'free: leave it', C.green, 50); },
    };
  });
  picture('ha-cost', (p, svg) => {
    let g = G(svg);
    return {
      async price() { show(block(g, 180, 80, 600, 110, 'the price of the machine', C.dark, 42)); await wait(1400); line(g, 'M180 215 H780', C.ink, 6); show(block(g, 180, 240, 600, 110, 'the tokens it makes', C.green, 42)); await wait(1900); cap(g, 480, 440, '2 dollars an hour, assumed', C.mute, 38); },
      async big() { await clear(svg); g = G(svg); cap(g, 60, 70, '70 billion parameters, a million tokens', C.ink, 36, LEFT); await wait(2300); cap(g, 60, 150, 'batch of 64', C.green, 34, LEFT); show(box(g, 60, 165, 28, 90, C.green)); cap(g, 110, 226, '91 cents', C.green, 48, LEFT); },
      async alone() { cap(g, 60, 330, 'one at a time', RED, 34, LEFT); await wide(box(g, 60, 345, 1, 90, RED), 800, 1300); cap(g, 460, 407, '26 dollars', '#fff', 48); },
      async recap() { await clear(svg); g = G(svg); range(4).forEach(i => { S('circle', { cx: 140, cy: 90 + i * 115, r: 42, fill: [C.blue, C.orange, C.green, PLUM][i] }, g); T(g, 140, 104 + i * 115, String(i + 1), 40, '#fff', BOLD); box(g, 220, 60 + i * 115, 620, 60, TRACK); }); show(g); },
      async open() { await clear(svg); g = G(svg); box(g, 270, 90, 420, 250, C.dark, { rx: 16 }); box(g, 290, 110, 380, 210, SKY, { rx: 6 }); box(g, 210, 345, 540, 26, C.mute, { rx: 13 }); show(g); cap(g, 480, 235, 'your laptop?', C.ink, 48); },
    };
  });

  // ---- the viewer works out a machine ----
  picture('ha-yourself', (p, svg) => {
    const g = G(svg), M = [['GPT-2 small', .123651840e9, 36864, [256, 1024]], ['Qwen3-4B', 4.02e9, 147456, [1024, 8192]]], R = [1, 8, 32, 64, 128, 256, 410, 1000, 1847]; let m = 0, r = 2, t = 1; const n = v => v >= 100 ? Math.round(v).toLocaleString('en-US') : v >= 10 ? v.toFixed(1) : v.toFixed(2);
    const paint = () => {
      g.replaceChildren(); const [name, N, kb, L] = M[m], q = L[t], w = 2 * N / 1e9, c = R[r] * q * kb / 1e9, all = w + c + 10, ttft = 2 * N * q / 2e14 * 1000, tp = Math.max((w + c) / 3000, 2 * N * R[r] / 4e14) * 1000, fits = all <= 80.05;
      T(g, 40, 50, name + ', ' + R[r].toLocaleString('en-US') + (r ? ' requests of ' : ' request of ') + q.toLocaleString('en-US') + ' tokens', 34, C.ink, LEFT);
      [['1. Does it fit?', n(all) + ' of 80 GB', all / 80, fits ? C.blue : RED], ['2. First token after', n(ttft) + ' ms', ttft / 400, C.orange], ['3. Gap between tokens', n(tp) + ' ms', tp / 60, C.green], ['4. Throughput', fits ? n(Math.round(R[r] / tp * 10) * 100) + ' a second' : 'it does not fit', R[r] / tp / 80, PLUM]].forEach(([a, b, f, col], i) => { const y = 75 + i * 98; T(g, 40, y + 48, a, 32, C.mute, LEFT); box(g, 405, y, 230, 70, TRACK); box(g, 405, y, Math.max(4, 230 * Math.min(1, f)), 70, col); T(g, 920, y + 48, b, 31, C.ink, RIGHT); });
      p.caption.innerHTML = '<p>' + (!fits ? 'The memory is full. Fewer requests, or shorter ones.' : c > w ? 'The caches are most of each step: more requests mostly add reading.' : 'The weights are most of each step: more requests are cheap.') + ' <span class="mute">On the reference accelerator, with 10 GB of overhead.</span></p>';
    };
    buttons(p, ['Change model', 'Fewer requests', 'More requests', 'Change length'], i => { if (!i) m = 1 - m; else if (i < 3) r = Math.max(0, Math.min(8, r + (i === 2 ? 1 : -1))); else t = 1 - t; paint(); });
    paint(); return { play: stay(p) };
  });
})();
