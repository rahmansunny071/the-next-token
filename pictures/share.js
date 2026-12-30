// Pictures for "LoRA saves memory, and much less compute". The times, the shares and the rough count of a step are from chapter 6, section 6.
(function () {
  const { C, S, G, T, put, fly, fade, pop, chip, wait, tween, picture } = PLAY.film, { LEFT, RIGHT, BOLD, RED, clear, show, box, wide, card, buttons, stay, arrow, line, range, pulse, model, person } = PLAY.film.post;
  const TRACK = '#e9dcc0', PINK = '#f0c2b8', MINT = '#a9d3c3', SKY = '#dbe5f3', SAND = '#f3d9a0', GREY = '#8d97ab', PLUM = '#7a4fa3';
  const cap = (g, x, y, t, c = C.ink, s = 34, a = BOLD) => { const h = G(g); T(h, x, y, t, s, c, a); return show(h); };
  // Model, colour, seconds with all weights, seconds with LoRA, LoRA's share of the compute.
  const M = [['BERT-base', C.orange, 10, 7, 70], ['T5-base', PLUM, 11, 8, 73], ['GPT-2 small', C.blue, 14, 10, 69], ['Llama 3.2 1B', C.green, 138, 96, 68], ['Qwen3-4B', C.dark, 450, 306, 67]];
  const say = s => s < 60 ? s + ' seconds' : (s / 60).toFixed(1) + ' minutes';
  const PASS = [['forward', C.blue], ['error down', PLUM], ['gradients', C.orange]];
  const pass = (g, i, x, y, w = 270, h = 110) => { const b = G(g); box(b, x, y, w, h, PASS[i][1], { rx: 10 }); T(b, x + w / 2, y + h / 2 + 12, PASS[i][0], 34, '#fff', BOLD); return b; };

  picture('lcp-job', (p, svg) => {
    let g = G(svg);
    return {
      async job() { cap(g, 480, 55, '10,000 examples', C.ink, 38); range(3).forEach(k => setTimeout(() => { const h = G(g); range(40).forEach(i => box(h, 50 + k * 300 + (i % 8) * 33, 90 + Math.floor(i / 8) * 42, 27, 34, [SKY, SAND, MINT][k], { rx: 4 })); T(h, 180 + k * 300, 345, 'pass ' + (k + 1), 30, C.mute, BOLD); show(h); }, 1400 + k * 800)); await wait(4600); cap(g, 480, 420, '3 million tokens', C.orange, 46); },
      async times() { await clear(svg); g = G(svg); cap(g, 40, 90, 'GPT-2 small', C.blue, 36, LEFT); await wait(700); wide(box(g, 40, 110, 1, 80, C.blue, { rx: 3 }), 22, 300); cap(g, 80, 165, '14 seconds', C.blue, 40, LEFT); await wait(1700); cap(g, 40, 270, 'Qwen3-4B', C.dark, 36, LEFT); await wide(box(g, 40, 290, 1, 80, C.dark, { rx: 3 }), 640, 1500); cap(g, 700, 345, '7.5 minutes', C.dark, 40, LEFT); },
      async small() { await clear(svg); g = G(svg); show(box(g, 90, 240, 36, 36, C.green)); cap(g, 108, 330, 'fine-tuning', C.green, 32); cap(g, 108, 372, 'minutes', C.mute, 30); await wait(1200); show(box(g, 420, 50, 420, 226, C.dark)); cap(g, 630, 330, 'pretraining', C.dark, 32); cap(g, 630, 372, 'hours and months', C.mute, 30); },
      async cost() { await clear(svg); g = G(svg); for (const [i, [t, ok]] of [['arithmetic', 0], ['memory', 1], ['data', 1]].entries()) { show(chip(g, 170 + i * 310, 200, t, { size: 40, w: 280, fill: ok ? C.gold : TRACK, ink: ok ? C.ink : '#a59c86' })); await wait(i ? 700 : 2200); } },
    };
  });

  picture('lcp-step', (p, svg) => {
    let g = G(svg), L;
    return {
      async three() { L = []; for (const i of range(3)) { const b = pass(g, i, 45 + i * 300, 130); L.push(b); show(b); await wait(i ? 500 : 2300); } cap(g, 180, 300, 'forward pass', C.blue, 32); line(g, 'M345 265 V285 H915 V265', C.mute, 5); cap(g, 630, 330, 'backward pass', C.mute, 32); },
      async two() { await wait(1800); pulse(L[1]); await wait(3300); pulse(L[2]); },
      async skip() { await wait(900); await fade(L[2], .15, 700); show(box(g, 645, 130, 14, 110, C.orange, { rx: 3 })); cap(g, 675, 105, 'only the adapters', C.orange, 30, LEFT); },
      async stays() { await clear(svg); g = G(svg); cap(g, 400, 45, 'the error', PLUM, 36); for (const i of range(7)) { show(box(g, 250, 65 + i * 52, 300, 44, GREY), 150); show(box(g, 556, 65 + i * 52, 14, 44, C.orange, { rx: 3 }), 150); } for (const i of range(7)) { show(box(g, 250, 65 + i * 52, 300, 44, PLUM), 200); await wait(300); } cap(g, 600, 408, 'the lowest block', C.orange, 34, LEFT); },
    };
  });

  picture('lcp-saves', (p, svg) => {
    let g = G(svg);
    return {
      async ask() { for (const [i, [t, w, c]] of [['trained', .021, C.orange], ['compute saved', 0]].entries()) { const y = 80 + i * 170; cap(g, 300, y + 58, t, C.ink, 36, RIGHT); show(box(g, 330, y, 570, 90, TRACK)); await wait(300); if (w) show(box(g, 330, y, 14, 90, c, { rx: 3 })); else cap(g, 615, y + 72, '?', C.orange, 80); await wait(1200); } },
      async third() { await clear(svg); g = G(svg); for (const [i, [t, v, c]] of [['all weights', 100, GREY], ['GPT-2 small, LoRA', 69, C.blue], ['Qwen3-4B, LoRA', 67, C.dark]].entries()) { const y = 50 + i * 125; cap(g, 345, y + 55, t, c === GREY ? C.mute : c, 32, RIGHT); await wide(box(g, 365, y, 1, 80, c), v * 4.4, 600); cap(g, 380 + v * 4.4, y + 55, v + '%', c === GREY ? C.mute : c, 40, LEFT); await wait(400); } },
      async why() {
        await clear(svg); g = G(svg); const grid = (x, t) => { cap(g, x + 170, 55, t, C.ink, 38); range(5).forEach(i => { show(box(g, x, 85 + i * 58, 310, 48, GREY)); show(box(g, x + 316, 85 + i * 58, 14, 48, C.orange, { rx: 3 })); }); };
        grid(70, 'memory'); await wait(1300); range(5).forEach(i => show(S('rect', { x: 380, y: 80 + i * 58, width: 26, height: 58, rx: 5, fill: 'none', stroke: C.orange, 'stroke-width': 5 }, g))); cap(g, 240, 420, 'pays for what is trained', C.orange, 28); await wait(1800);
        grid(540, 'compute'); await wait(700); const d = S('circle', { cx: 695, cy: 75, r: 20, fill: C.gold, stroke: C.ink, 'stroke-width': 4 }, g); cap(g, 710, 420, 'pays for all it passes', C.ink, 28); for (const i of range(5)) { await tween(450, k => d.setAttribute('cy', 109 + (i - 1 + k) * 58)); }
      },
    };
  });

  picture('lcp-use', (p, svg) => {
    let g = G(svg);
    const bar = (y, k, t, c, s) => { const w = 560; cap(g, 270, y + 52, t, c, 32, RIGHT); show(box(g, 290, y, w, 78, c)); show(box(g, 290 + w + 3, y, Math.max(4, w * s / 100), 78, C.orange, { rx: 2 })); cap(g, 860, y - 14, '+ ' + s + '%', C.orange, 36); };
    return {
      async apart() { cap(g, 480, 60, 'for each token', C.mute, 32); await wait(1900); bar(130, 0, 'GPT-2 small', C.blue, 2.1); await wait(2800); bar(290, 0, 'Qwen3-4B', C.dark, .8); },
      async merged() { await clear(svg); g = G(svg); const m = box(g, 330, 110, 300, 230, GREY), a = box(g, 700, 110, 30, 230, C.orange, { rx: 4 }); show(m); show(a); await wait(900); tween(900, k => a.setAttribute('x', 700 - 215 * k)); await wait(900); a.remove(); m.setAttribute('fill', '#b39a86'); T(g, 480, 238, 'new values', 38, '#fff', BOLD); cap(g, 480, 410, 'the same size, the same cost', C.green, 36); },
      async recap() { await clear(svg); g = G(svg); for (const [i, [t, v]] of [['memory', 85], ['compute', 31]].entries()) { const y = 90 + i * 150; cap(g, 280, y + 58, t, C.ink, 38, RIGHT); show(box(g, 300, y, 600, 90, TRACK)); show(box(g, 300, y, v * 6, 90, C.green)); } cap(g, 480, 420, 'saved', C.green, 34); },
      async open() { await clear(svg); g = G(svg); show(card(g, 90, 110, ['an answer'], { size: 40, w: 330, pad: 40, fill: SKY })); show(card(g, 520, 110, ['another answer'], { size: 40, w: 370, pad: 40, fill: SAND })); cap(g, 480, 360, '?', C.orange, 100); },
    };
  });

  // ---- the viewer sets up the job ----
  picture('lcp-yourself', (p, svg) => {
    const g = G(svg); let k = 2, lora = false;
    const paint = () => {
      g.replaceChildren(); const [t, c, a, l, s] = M[k], v = lora ? l : a; T(g, 40, 60, t, 44, c, LEFT); T(g, 920, 60, lora ? 'LoRA, rank 16' : 'all weights', 36, C.mute, RIGHT);
      range(3).forEach(i => { const b = pass(g, i, 40 + i * 300, 95, 280, 90); if (lora && i === 2) { b.setAttribute('opacity', .15); box(g, 640, 95, 12, 90, C.orange, { rx: 3 }); } });
      T(g, 480, 285, (k === 3 ? (lora ? '1.6' : '2.3') + ' minutes' : say(v)), 64, lora ? C.green : C.orange, BOLD); T(g, 480, 340, '3 million tokens, on one accelerator', 28, C.mute, BOLD);
      p.caption.innerHTML = '<p>' + (lora ? 'LoRA still does ' + s + '% of the work. The gradients of the frozen matrices are skipped.' : 'Forward, the error down, and the gradient of every matrix.') + '</p>';
    };
    buttons(p, [...M.map(m => m[0]), 'All weights', 'LoRA'], i => { if (i < 5) k = i; else lora = i === 6; paint(); });
    paint(); return { play: stay(p) };
  });
})();
