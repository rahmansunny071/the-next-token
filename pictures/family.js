// Pictures for "The other ways to train something small". The counts are from chapter 4, section 3, "The rest of the PEFT family", on GPT-2 small.
(function () {
  const { C, S, G, T, put, fly, fade, pop, chip, wait, picture } = PLAY.film, { LEFT, RIGHT, BOLD, RED, PALE, clear, show, box, card, buttons, stay, arrow, line, range, pulse, sheet } = PLAY.film.post;
  const GREY = '#8d97ab';
  const text = (par, x, y, t, s, c, at) => show(T(par, x, y, t, s, c || C.ink, at || BOLD));
  // a frozen model as a stack of blocks, input below
  const stack = (par, x, y, n, w, h) => range(n).map(i => box(par, x, y + (n - 1 - i) * (h + 10), w, h, GREY));
  const cols = (par, x, y, n, c, h) => range(n).map(i => box(par, x + i * 26, y, 18, h || 60, c, { rx: 4 }));

  picture('family-where', (p, svg) => {
    const g = G(svg); let L;
    return {
      async freeze() { L = stack(g, 330, 70, 5, 300, 56); T(g, 480, 440, 'a frozen model', 38, C.mute, BOLD); show(g); },
      async places() { const h = G(svg); cols(h, 335, 412, 5, C.orange, 56); g.querySelector('text').textContent = ''; text(h, 300, 452, 'in the input', 34, C.orange, RIGHT); await wait(1100); box(h, 350, 193, 260, 16, C.green); show(line(h, 'M640 201 H680', C.green, 5)); text(h, 690, 212, 'in new layers', 34, C.green, LEFT); await wait(2400); L[4].setAttribute('fill', C.blue); text(h, 312, 110, 'in its own weights', 31, C.blue, RIGHT); await wait(2600); box(h, 640, 268, 16, 56, C.purple); box(h, 662, 268, 56, 16, C.purple); text(h, 735, 305, 'beside them', 34, C.purple, LEFT); },
    };
  });

  picture('family-input', (p, svg) => {
    let g = G(svg);
    return {
      async prompt() { g.words = card(g, 100, 110, ['Translate to French:'], { size: 40, fill: '#dbe5f3' }); show(g.words); await wait(1700); arrow(g, 300, 195, 300, 245, C.dark); cols(g, 220, 260, 6, C.blue, 90); text(g, 420, 318, 'vectors of real tokens', 36, C.blue, LEFT); },
      async soft() { await clear(svg); g = G(svg); T(g, 700, 330, 'the input', 34, C.blue, BOLD); cols(g, 570, 200, 10, C.blue, 90); show(g); await wait(1300); for (const i of range(20)) { box(g, 45 + i * 25, 200, 17, 90, C.orange, { rx: 4 }); await wait(40); } text(g, 290, 330, 'belong to no token', 34, C.orange); await wait(2300); text(g, 290, 160, 'only these are trained', 34, C.orange); },
      async count() { text(g, 480, 440, '20 × 768 = 15,360 numbers', 48, C.ink); },
      async prefix() { await clear(svg); g = G(svg); const L = stack(g, 380, 60, 6, 420, 48); T(g, 590, 440, 'every block', 34, C.mute, BOLD); show(g); await wait(700); for (const i of range(6)) { const h = G(g, 130, 60 + (5 - i) * 58); range(8).forEach(k => box(h, k * 28, 0, 19, 48, k < 4 ? C.orange : C.gold, { rx: 4 })); show(h); await wait(260); } text(g, 240, 440, 'keys and values', 34, C.orange); await wait(1500); text(g, 480, 500, '368,640 numbers', 40, C.ink); },
      async cost() { await clear(svg); for (const [i, t] of ['use up context', 'cost compute on every request', 'cannot be merged'].entries()) { show(card(svg, 90, 60 + i * 95, [t], { size: 36, fill: '#f0c2b8', w: 600 })); await wait(1300); } await wait(500); show(card(svg, 90, 385, ['many tasks in the same batch'], { size: 36, fill: '#a9d3c3', w: 600 })); },
    };
  });

  picture('family-inside', (p, svg) => {
    let g = G(svg), m;
    return {
      async adapter() { const a = box(g, 90, 120, 70, 250, C.blue); show(a); text(g, 125, 420, '768', 38, C.blue); await wait(1800); m = G(g); S('path', { d: 'M190 125 L390 215 V275 L190 365 Z', fill: C.green }, m); show(m); await wait(700); show(box(g, 420, 212, 70, 66, C.orange)); text(g, 455, 420, '64', 38, C.orange); await wait(1000); text(g, 455, 175, 'activation', 32, C.ink); const n = G(g); S('path', { d: 'M520 215 L720 125 V365 L520 275 Z', fill: C.green }, n); show(n); await wait(800); show(box(g, 750, 120, 70, 250, C.blue)); text(g, 785, 420, '768', 38, C.blue); },
      async two() { await clear(svg); g = G(svg); const Y = 210; for (const [i, [t, w, c]] of [['attention', 210, GREY], ['', 40, C.green], ['feed-forward', 250, GREY], ['', 40, C.green]].entries()) { const x = [70, 310, 400, 680][i]; const b = G(g, x, 0); box(b, 0, 150, w, 130, c); if (t) T(b, w / 2, 227, t, 34, '#fff', BOLD); show(b); if (i) arrow(g, x - 28, Y + 5, x - 4, Y + 5, C.dark); await wait(650); } text(g, 395, 110, 'in each of 12 blocks', 34, C.mute); await wait(900); text(g, 480, 400, '2.38 million numbers', 48, C.green); },
      async stuck() { await clear(svg); g = G(svg); const W = sheet(g, 130, 110, 220, GREY, 9); show(W); T(g, 240, 380, 'a weight matrix', 32, C.mute, BOLD); const h = G(g, 580, 110); S('path', { d: 'M0 0 L110 80 V140 L0 220 Z', fill: C.green }, h); box(h, 122, 78, 26, 64, C.orange); S('path', { d: 'M160 80 L270 0 V220 L160 140 Z', fill: C.green }, h); show(h); await wait(600); await fly(h, 400, 110, 600); await fly(h, 600, 110, 500); text(g, 480, 460, 'cannot be merged', 44, RED); },
    };
  });

  picture('family-own', (p, svg) => {
    let g = G(svg), L;
    return {
      async bias() { const W = sheet(g, 200, 90, 260, GREY, 10); show(W); T(W, 130, 142, 'frozen', 40, '#fff', BOLD); await wait(1500); const b = G(g, 490, 90); range(10).forEach(i => box(b, 0, i * 26, 24, 22, C.blue, { rx: 4 })); show(b); text(g, 540, 230, 'the bias terms', 38, C.blue, LEFT); await wait(1600); text(g, 480, 440, '102,144 numbers', 46, C.ink); },
      async last() { await clear(svg); g = G(svg); L = range(12).map(i => box(g, 70 + i * 69, 130, 56, 200, i > 9 ? C.blue : GREY)); T(g, 70, 95, 'the blocks', 34, C.mute, LEFT); show(g); await wait(500); text(g, 885, 95, 'trained', 34, C.blue, RIGHT); },
      async stop() { const a = G(g, 860, 385); S('path', { d: 'M0 0 H-90', stroke: C.orange, 'stroke-width': 9, 'stroke-linecap': 'round' }, a); S('path', { d: 'M-84 -16 L-106 0 L-84 16 Z', fill: C.orange }, a); show(a); await wait(500); show(box(g, 744, 345, 8, 80, RED)); text(g, 725, 397, 'the backward pass stops here', 34, RED, RIGHT); await wait(1800); text(g, 70, 480, 'nothing kept for these blocks', 34, C.mute, LEFT); },
    };
  });

  picture('family-beside', (p, svg) => {
    const g = G(svg);
    return {
      async lora() { const W = sheet(g, 230, 80, 270, GREY, 10); T(W, 135, 148, 'frozen', 40, '#fff', BOLD); show(W); await wait(1000); show(box(g, 520, 80, 24, 270, C.orange)); show(box(g, 556, 80, 270, 24, C.green)); await wait(2400); text(g, 480, 420, '294,912 numbers', 46, C.ink); },
      async kin() { await clear(svg); chip(svg, 480, 90, 'LoRA', { size: 44, w: 200, fill: C.purple, ink: '#fff' }); for (const [i, t] of ['QLoRA', 'rsLoRA', 'DoRA', 'AdaLoRA', 'VeRA'].entries()) { const x = 110 + i * 185; line(svg, `M480 122 L${x} 240`, C.purple, 4); const c = chip(svg, x, 275, t, { size: 32, w: 168, fill: i ? GREY : C.orange, ink: '#fff' }); pop(c); await wait(280); } await wait(600); text(svg, 110, 370, 'at 4 bits', 32, C.orange); },
    };
  });

  picture('family-why', (p, svg) => {
    const g = G(svg);
    return {
      async guess() { for (const [i, [t, c]] of [['an adapter', C.green], ['LoRA', C.purple]].entries()) { const h = G(g, 130, 120 + i * 150); show(chip(h, 100, 0, t, { size: 38, w: 230, fill: c, ink: '#fff' })); box(h, 260, -26, i ? 260 : 420, 52, c, { opacity: .45 }); await wait(400); } text(g, 390, 400, 'time for each token', 34, C.mute, LEFT); },
      async table() { await clear(svg); const X = [500, 680, 850], R = [['LoRA', 1, 1, 1], ['prompt tuning', 0, 0, 0], ['prefix tuning', 0, 0, 0], ['adapters', 0, 0, 1]]; ['merges', 'free in use', 'no context'].forEach((t, i) => T(svg, X[i], 70, t, 28, C.mute, BOLD)); for (const [r, [t, ...v]] of R.entries()) { const y = 145 + r * 90; if (!r) show(box(svg, 60, y - 50, 870, 76, '#e2d8ee')); text(svg, 80, y, t, 36, r ? C.ink : C.purple, LEFT); for (const [k, ok] of v.entries()) { text(svg, X[k], y, ok ? 'yes' : 'no', 38, ok ? C.green : RED); await wait(r ? 120 : 1100); } } },
      async dial() { await clear(svg); T(svg, 90, 100, 'rank', 36, C.mute, LEFT); S('path', { d: 'M90 240 H870', stroke: C.ink, 'stroke-width': 6 }, svg); const d = G(svg, 110, 240); S('circle', { r: 26, fill: C.purple, stroke: '#fff', 'stroke-width': 5 }, d); T(svg, 90, 320, 'low', 34, C.mute, LEFT); T(svg, 870, 320, 'like all the weights', 34, C.mute, RIGHT); show(d); await wait(700); await fly(d, 830, 240, 2600); },
      async recap() { await clear(svg); cols(svg, 200, 170, 5, C.orange, 110); cols(svg, 345, 170, 8, C.blue, 110); text(svg, 260, 330, 'no token', 34, C.orange); const W = sheet(svg, 640, 120, 210, GREY, 8); show(W); text(svg, 745, 380, 'unchanged', 34, C.mute); },
      async open() { await clear(svg); const t = sheet(svg, 90, 110, 260, C.purple, 10); T(t, 130, 142, 'larger', 44, '#fff', BOLD); show(t); for (const [i, w] of [300, 210, 130, 70].entries()) { const b = box(svg, 440, 120 + i * 66, w, 46, C.orange, { opacity: 1 - i * .18 }); show(b); await wait(250); } text(svg, 595, 430, 'every token it considered', 34, C.orange); },
    };
  });

  // ---- the viewer sorts the methods ----
  picture('family-yourself', (p, svg) => {
    const F = ['In the input', 'In new layers', 'In its own weights', 'Beside the matrices'], K = [C.orange, C.green, C.blue, C.purple];
    const M = [['20 learned vectors in front of the input', 0, 'Prompt tuning: 15,360 numbers. It uses up context, and it cannot be merged.'], ['Only the bias terms are trained', 2, 'BitFit: 102,144 numbers. It changes the model\'s own biases, so there is nothing to merge.'], ['Down to 64 numbers, an activation, back up', 1, 'Adapters: 2.38 million numbers. The activation inside keeps them from being merged.'], ['Two thin matrices added to an output', 3, 'LoRA: 294,912 numbers at rank 8 on query and value. It can be merged.'], ['Learned keys and values in every block', 0, 'Prefix tuning: 368,640 numbers. It is prompt tuning at every layer, and it cannot be merged.'], ['Only the last blocks are trained', 2, 'The backward pass can stop at the lowest trained block.'], ['The same as LoRA, with the model at 4 bits', 3, 'QLoRA: only the storage of the frozen model is different.']];
    const g = G(svg); let q = 0, a = -1, ok = 0; const B = buttons(p, [...F, 'Next'], i => { if (i === 4) { q = (q + 1) % M.length; a = -1; if (!q) ok = 0; } else if (a < 0) { a = i; if (i === M[q][1]) ok++; } paint(); });
    function paint() { g.replaceChildren(); const [t, r, why] = M[q], c = i => a >= 0 && i === r ? K[i] : GREY; T(g, 480, 50, `method ${q + 1} of ${M.length}`, 28, C.mute, BOLD); const d = card(g, 0, 0, [t], { size: 32, fill: '#fff' }); put(d, 480 - d.w / 2, 70); range(3).forEach(i => box(g, 370, 165 + i * 72, 220, 58, i || !(a >= 0 && r === 2) ? GREY : C.blue)); range(6).forEach(i => box(g, 378 + i * 35, 388, 24, 44, i < 3 ? c(0) : C.mute, { rx: 4 })); box(g, 384, 225, 192, 10, c(1)); box(g, 602, 237, 12, 58, c(3)); box(g, 620, 237, 60, 12, c(3)); if (a >= 0) { T(g, 330, 270, F[r].toLowerCase(), 32, a === r ? C.green : RED, RIGHT); T(g, 720, 270, `${ok} right`, 30, C.mute, LEFT); } B.on(a); p.caption.innerHTML = '<p>' + (a < 0 ? 'Where are the trainable numbers?' : why) + '</p>'; }
    paint(); return { play: stay(p) };
  });
})();
