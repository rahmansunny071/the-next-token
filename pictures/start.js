// Pictures for "All weights or LoRA: will it start?". The bytes, the adapters and the gigabytes are from chapter 6, section 6.
(function () {
  const { C, S, G, T, put, fly, fade, pop, chip, wait, tween, picture } = PLAY.film, { LEFT, RIGHT, BOLD, RED, clear, show, box, wide, card, buttons, stay, arrow, line, range, pulse, model, person } = PLAY.film.post;
  const TRACK = '#e9dcc0', PINK = '#f0c2b8', MINT = '#a9d3c3', SKY = '#dbe5f3', SAND = '#f3d9a0', GREY = '#8d97ab', PLUM = '#7a4fa3';
  const cap = (g, x, y, t, c = C.ink, s = 34, a = BOLD) => { const h = G(g); T(h, x, y, t, s, c, a); return show(h); };
  // Memory before activations: model, colour, all weights, frozen, adapter, adapter's parameters and share.
  const M = [['BERT-base', C.orange, 1.75, .22, .04, '2.65 million', '2.4%'], ['T5-base', PLUM, 3.57, .45, .10, '6.49 million', '2.9%'], ['GPT-2 small', C.blue, 1.99, .25, .04, '2.65 million', '2.1%'], ['Llama 3.2 1B', C.green, 19.8, 2.5, .18, '11.3 million', '0.91%'], ['Qwen3-4B', C.dark, 64.4, 8.0, .53, '33.0 million', '0.82%']], LO = [.26, .55, .29, 2.7, 8.6];
  const bytes = (g, x, y, n, c) => { const h = G(g); range(n).forEach(i => box(h, x + (i % 8) * 34, y + (i >> 3) * 34, 28, 28, c, { rx: 4 })); return h; };

  picture('mem-prices', (p, svg) => {
    let g = G(svg);
    return {
      async two() { await wait(1700); show(chip(g, 220, 110, 'trained', { size: 40, w: 260, fill: C.orange, ink: '#fff' })); show(bytes(g, 88, 180, 16, C.orange)); cap(g, 220, 310, '16 bytes', C.orange, 44); await wait(1700); show(chip(g, 720, 110, 'frozen', { size: 40, w: 260, fill: GREY, ink: '#fff' })); show(bytes(g, 689, 180, 2, GREY)); cap(g, 720, 310, '2 bytes', C.ink, 44); },
      async all() { await clear(svg); g = G(svg); cap(g, 215, 60, 'all weights', C.ink, 38); for (const i of range(6)) { show(box(g, 60, 90 + i * 48, 310, 40, C.orange, { rx: 5 })); await wait(130); } cap(g, 215, 430, '16 bytes each', C.orange, 36); },
      async lora() { cap(g, 710, 60, 'LoRA', C.ink, 38); for (const i of range(6)) { show(box(g, 540, 90 + i * 48, 310, 40, GREY, { rx: 5 })); await wait(80); } cap(g, 670, 430, '2 bytes each', C.ink, 36); await wait(1500); range(6).forEach(i => show(box(g, 860, 90 + i * 48, 14, 40, C.orange, { rx: 3 }))); cap(g, 885, 430, '16', C.orange, 36); },
    };
  });

  picture('mem-small', (p, svg) => {
    const g = G(svg), K = 340;
    return {
      async all() { cap(g, 40, 60, 'GPT-2 small', C.blue, 40, LEFT); await wait(700); cap(g, 40, 125, 'all weights trained', C.mute, 30, LEFT); wide(box(g, 40, 140, 1, 74, C.orange), 1.99 * K, 1200); await wait(1300); cap(g, 735, 192, '1.99 GB', C.orange, 46, LEFT); },
      async lora() { cap(g, 40, 270, 'LoRA', C.mute, 30, LEFT); await wide(box(g, 40, 285, 1, 74, GREY), .25 * K, 500); cap(g, 40, 400, '0.25 frozen', C.mute, 28, LEFT); await wait(1700); show(box(g, 40 + .25 * K + 2, 285, .04 * K, 74, C.orange, { rx: 2 })); cap(g, 215, 400, '+ 0.04 adapter', C.orange, 28, LEFT); await wait(2300); cap(g, 160, 337, '0.29 GB', C.ink, 46, LEFT); },
      async short() { const x = 40 + .29 * K; line(g, `M${x + 265} 322 H${40 + 1.99 * K} M${40 + 1.99 * K} 300 V344`, C.green, 6); cap(g, 732, 335, '1.7 GB saved', C.green, 31, LEFT); },
    };
  });

  picture('mem-adapter', (p, svg) => {
    let g = G(svg);
    const share = async (y, k, w) => { const [t, c, , , , n, s] = M[k]; cap(g, 40, y, t, c, 34, LEFT); show(box(g, 40, y + 16, w, 54, GREY)); await wait(500); show(box(g, 40, y + 16, Math.max(3, w * parseFloat(s) / 100), 54, C.orange, { rx: 2 })); cap(g, 920, y, n + ', ' + s, C.orange, 34, RIGHT); };
    return {
      async rank() { const m = box(g, 330, 130, 300, 260, GREY); show(m); T(g, 480, 270, 'frozen', 36, '#fff', BOLD); await wait(800); show(box(g, 650, 130, 24, 260, C.orange, { rx: 3 })); show(box(g, 330, 88, 300, 24, C.orange, { rx: 3 })); cap(g, 700, 270, 'rank 16', C.orange, 40, LEFT); },
      async gpt() { await clear(svg); g = G(svg); await share(60, 2, 860); },
      async cross() { const b = (x, n, t) => { const h = G(g); range(n).forEach(i => box(h, x + (i % 4) * 56, 230 + (i >> 2) * 40, 50, 34, i < 4 ? SKY : SAND, { rx: 4 })); range(2).forEach(i => box(h, x + i * 112, 230 + (n >> 2) * 40, 106, 34, MINT, { rx: 4 })); T(h, x + 110, 220, t, 26, C.ink, BOLD); return h; }; cap(g, 40, 200, 'T5-base', PLUM, 34, LEFT); show(b(215, 4, 'encoder block')); await wait(900); show(b(465, 8, 'decoder block')); await wait(1500); cap(g, 705, 298, '4 more', '#a87a16', 34, LEFT); cap(g, 920, 200, '6.49 million', C.orange, 34, RIGHT); },
      async qwen() { await share(400, 4, 860); },
    };
  });

  picture('mem-decides', (p, svg) => {
    let g = G(svg); const K = 8.6;
    const pair = (k, y, h = 34) => { const [t, c, a] = M[k], q = G(g); T(q, 235, y + h + 8, t, 28, c, RIGHT); box(q, 250, y, Math.max(3, a * K), h, C.orange, { rx: 3 }); box(q, 250, y + h + 4, Math.max(3, LO[k] * K), h, GREY, { rx: 3 }); T(q, 262 + a * K, y + h - 5, a + ' GB', 26, C.orange, LEFT); T(q, 262 + LO[k] * K, y + 2 * h - 1, LO[k] + ' GB', 26, C.mute, LEFT); return show(q); };
    return {
      async ask() { for (const k of range(5)) { pair(k, 20 + k * 82, 32); await wait(350); } },
      async llama() { await clear(svg); g = G(svg); cap(g, 480, 60, 'Llama 3.2 1B', C.green, 40); show(chip(g, 230, 190, '19.8 GB', { size: 46, w: 270, fill: C.orange, ink: '#fff' })); cap(g, 230, 290, 'a large accelerator', C.mute, 32); await wait(2200); arrow(g, 390, 190, 560, 190, C.dark, 8); show(chip(g, 720, 190, '2.7 GB', { size: 46, w: 270, fill: GREY, ink: '#fff' })); await wait(1500); cap(g, 720, 290, 'a laptop', C.green, 36); },
      async qwen() { await clear(svg); g = G(svg); cap(g, 480, 60, 'Qwen3-4B', C.dark, 40); wide(box(g, 40, 110, 1, 80, C.orange), 64.4 * 11, 1100); await wait(1200); cap(g, 770, 165, '64.4 GB', C.orange, 40, LEFT); await wait(500); wide(box(g, 40, 230, 1, 80, GREY), 8.6 * 11, 500); await wait(500); cap(g, 155, 285, '8.6 GB', C.ink, 40, LEFT); },
      async why() { await clear(svg); g = G(svg); show(box(g, 90, 285, 60, 60, C.orange)); cap(g, 120, 385, 'BERT-base', C.orange, 32); cap(g, 120, 430, '1.75 GB', C.mute, 30); await wait(1000); show(box(g, 420, 85, 260, 260, C.dark)); cap(g, 550, 385, 'Qwen3-4B', C.dark, 32); cap(g, 550, 430, '64.4 GB', C.mute, 30); await wait(400); range(5).forEach(i => show(box(g, 690, 85 + i * 53, 12, 46, C.orange, { rx: 3 }))); cap(g, 725, 220, 'LoRA', C.orange, 40, LEFT); },
      async acts() { await clear(svg); g = G(svg); range(6).forEach(i => { box(g, 260, 60 + i * 58, 300, 48, GREY); box(g, 566, 60 + i * 58, 14, 48, C.orange, { rx: 3 }); }); await wait(600); arrow(g, 190, 410, 190, 60, C.blue, 9); cap(g, 165, 245, 'forward', C.blue, 32, RIGHT); await wait(800); arrow(g, 650, 60, 650, 410, PLUM, 9); cap(g, 675, 245, 'backward', PLUM, 32, LEFT); },
      async recap() { await clear(svg); g = G(svg); show(box(g, 250, 180, 90, 90, C.orange)); cap(g, 295, 320, 'BERT-base', C.orange, 36); cap(g, 620, 250, 'LoRA?', C.ink, 70); },
      async open() { await clear(svg); g = G(svg); cap(g, 590, 50, 'with LoRA', C.mute, 32); for (const [i, [t, w]] of [['memory', .15], ['compute', 0]].entries()) { const y = 80 + i * 160; cap(g, 260, y + 58, t, C.ink, 40, RIGHT); show(box(g, 290, y, 600, 90, TRACK)); await wait(300); if (w) show(box(g, 290, y, 600 * w, 90, C.green)); else cap(g, 590, y + 72, '?', C.orange, 80); await wait(500); } },
    };
  });

  // ---- the viewer chooses the training ----
  picture('mem-yourself', (p, svg) => {
    const g = G(svg); let k = 2, lora = false;
    const paint = () => {
      g.replaceChildren(); const [t, c, a, f, d] = M[k], v = lora ? LO[k] : a; T(g, 40, 60, t, 44, c, LEFT); T(g, 920, 60, lora ? 'LoRA, rank 16' : 'all weights', 36, C.mute, RIGHT);
      T(g, 480, 165, v + ' GB', 84, lora ? C.green : C.orange, BOLD); const w = 880 * Math.sqrt(v / 64.4); box(g, 40, 205, 880, 80, TRACK); if (lora) { box(g, 40, 205, w, 80, GREY); box(g, 40 + w - Math.max(4, w * d / v), 205, Math.max(4, w * d / v), 80, C.orange, { rx: 2 }); } else box(g, 40, 205, w, 80, C.orange);
      T(g, 40, 325, 'before the activations', 28, C.mute, LEFT);
      p.caption.innerHTML = '<p>' + (lora ? 'The frozen model takes ' + f + ' GB, and the adapter ' + d + ' GB.' : 'Every parameter takes 16 bytes.') + ' ' + (k < 3 ? 'Either way, the memory is seldom what stops this run.' : lora ? 'This fits on a laptop.' : 'This needs a large accelerator.') + ' <span class="mute">The bar is not to scale: small numbers are drawn larger.</span></p>';
    };
    buttons(p, [...M.map(m => m[0]), 'All weights', 'LoRA'], i => { if (i < 5) k = i; else lora = i === 6; paint(); });
    paint(); return { play: stay(p) };
  });
})();
