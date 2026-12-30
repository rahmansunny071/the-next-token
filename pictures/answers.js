// Pictures for "One method, five models". The five models and the places of the input and the answer are from chapter 6, section 6.
(function () {
  const { C, S, G, T, put, fly, fade, pop, chip, wait, tween, picture } = PLAY.film, { LEFT, RIGHT, BOLD, RED, clear, show, box, wide, card, buttons, stay, arrow, line, range, pulse, model, person } = PLAY.film.post;
  const TRACK = '#e9dcc0', PINK = '#f0c2b8', MINT = '#a9d3c3', SKY = '#dbe5f3', SAND = '#f3d9a0', GREY = '#8d97ab', PLUM = '#7a4fa3';
  const cap = (g, x, y, t, c = C.ink, s = 34, a = BOLD) => { const h = G(g); T(h, x, y, t, s, c, a); return show(h); };
  const MODELS = [['BERT-base', C.orange], ['T5-base', PLUM], ['GPT-2 small', C.blue], ['Llama 3.2 1B', C.green], ['Qwen3-4B', C.dark]];
  const part = (g, x, y, w, h, t, c) => { const b = G(g); box(b, x, y, w, h, c, { rx: 12 }); T(b, x + w / 2, y + h / 2 + 12, t, 34, '#fff', BOLD); return b; };
  // Tokens in a row: input tokens in one colour, answer tokens in another.
  const row = (g, x, y, n, f, w = 62) => { const h = G(g); range(n).forEach(i => box(h, x + i * w, y, w - 8, 46, f, { rx: 6 })); return h; };
  const bert = (g, x) => { const h = G(g); row(h, x, 330, 5, SKY); T(h, x + 150, 415, 'input', 30, C.blue, BOLD); part(h, x - 5, 180, 312, 110, 'encoder', C.orange); return h; };
  const t5 = (g, x) => { const h = G(g); row(h, x, 330, 5, SKY); T(h, x + 150, 415, 'input', 30, C.blue, BOLD); part(h, x - 5, 180, 312, 110, 'encoder', PLUM); return h; };

  picture('tun-idea', (p, svg) => {
    let g = G(svg);
    return {
      async same() { for (const [i, [t, c]] of MODELS.entries()) { show(chip(g, 106 + i * 187, 80, t, { size: 26, w: 175, fill: c, ink: '#fff' })); await wait(230); } await wait(900); for (const [i, [t, f]] of [['pretrained weights', SKY], ['examples', SAND], ['low learning rate', MINT]].entries()) { show(chip(g, 170 + i * 310, 250, t, { size: 29, w: 295, fill: f })); await wait(1500); } cap(g, 790, 325, 'a few passes', C.green, 32); },
      async halves() { await clear(svg); g = G(svg); const a = chip(g, 370, 190, 'input', { size: 44, w: 220, fill: SKY }), b = chip(g, 590, 190, 'answer', { size: 44, w: 220, fill: MINT }); cap(g, 480, 90, 'one example', C.mute, 36); show(a); show(b); await wait(1500); await Promise.all([fly(a, 210, 230, 900), fly(b, 750, 230, 900)]); cap(g, 210, 350, 'where?', C.orange, 44); cap(g, 750, 350, 'where?', C.orange, 44); },
    };
  });

  picture('tun-bert', (p, svg) => {
    const g = G(svg);
    return {
      async in() { show(row(g, 60, 330, 5, SKY)); cap(g, 215, 415, 'input', C.blue, 32); await wait(700); show(part(g, 55, 180, 312, 110, 'encoder', C.orange)); await wait(1500); cap(g, 385, 247, 'BERT-base', C.orange, 36, LEFT); },
      async head() { arrow(g, 87, 175, 87, 128, C.dark, 6); const h = part(g, 45, 55, 130, 66, 'layer', C.green); show(h); await wait(1200); pulse(h); cap(g, 195, 82, 'new and untrained', C.green, 32, LEFT); await wait(700); cap(g, 195, 122, 'for two classes: 1,538 parameters', C.mute, 26, LEFT); },
      async one() { cap(g, 800, 250, '?', C.orange, 110); },
      async label() { g.lastChild.remove(); show(chip(g, 800, 100, 'positive', { size: 40, w: 230, fill: C.gold })); cap(g, 800, 170, 'one label', C.ink, 36); await wait(2400); for (const i of range(24)) { show(box(g, 660 + (i % 6) * 48, 225 + Math.floor(i / 6) * 48, 40, 40, SAND, { rx: 5 }), 150); await wait(50); } cap(g, 795, 450, 'thousands of examples', C.mute, 27); },
    };
  });

  picture('tun-sides', (p, svg) => {
    const g = G(svg);
    return {
      async in() { show(t5(g, 60)); cap(g, 215, 80, 'T5-base', PLUM, 40); await wait(1500); arrow(g, 375, 235, 520, 235, C.dark, 7); show(part(g, 535, 180, 380, 110, 'decoder', C.green)); await wait(700); for (const i of range(5)) { show(box(g, 545 + i * 75, 105, 64, 46, MINT, { rx: 6 })); await wait(280); } cap(g, 725, 75, 'answer', C.green, 32); },
      async every() { for (const i of range(5)) { show(S('path', { d: `M${565 + i * 75} 128 l10 11 l18 -24`, stroke: C.green, 'stroke-width': 7, fill: 'none' }, g)); await wait(260); } await wait(700); cap(g, 725, 380, 'every token graded', C.green, 34); },
    };
  });

  picture('tun-one', (p, svg) => {
    let g = G(svg);
    return {
      async seq() { cap(g, 480, 50, 'one sequence', C.mute, 36); show(row(g, 60, 90, 8, SKY, 70)); cap(g, 335, 185, 'input', C.blue, 32); await wait(1500); show(row(g, 620, 90, 4, MINT, 70)); cap(g, 755, 185, 'answer', C.green, 32); await wait(1800); MODELS.slice(2).forEach(([t, c], i) => show(chip(g, 175 + i * 305, 400, t, { size: 32, w: 280, fill: c, ink: '#fff' }))); },
      async mask() { cap(g, 60, 240, 'mask', C.mute, 32, LEFT); for (const i of range(12)) { show(chip(g, 91 + i * 70, 285, i < 8 ? '0' : '1', { size: 34, w: 58, fill: i < 8 ? TRACK : C.gold, ink: i < 8 ? '#a59c86' : C.ink })); await wait(60); } },
      async shape() { await clear(svg); g = G(svg); for (const [i, [t, c, a]] of [['BERT-base', C.orange, 'a label'], ['T5-base', PLUM, 'the decoder']].entries()) { const y = 60 + i * 190; cap(g, 60, y + 60, t, c, 36, LEFT); show(chip(g, 440, y + 48, 'read', { size: 36, w: 220, fill: SKY })); await wait(500); line(g, `M590 ${y - 10} V${y + 105}`, C.ink, 6); show(chip(g, 770, y + 48, 'graded: ' + a, { size: 31, w: 335, fill: MINT })); await wait(1100); } },
      async recap() { await clear(svg); g = G(svg); show(row(g, 60, 90, 8, SKY, 70)); show(row(g, 620, 90, 4, MINT, 70)); cap(g, 60, 65, 'GPT-2 small', C.blue, 32, LEFT); cap(g, 60, 250, 'T5-base', PLUM, 32, LEFT); show(row(g, 60, 275, 5, SKY, 70)); show(row(g, 620, 275, 4, MINT, 70)); line(g, 'M515 255 V340', C.ink, 6); cap(g, 480, 430, '?', C.orange, 80); },
      async open() { await clear(svg); g = G(svg); for (const [i, [t, c]] of MODELS.entries()) { const x = 40 + i * 180, s = [50, 70, 54, 140, 230][i]; show(box(g, x + 80 - s * .36, 330 - s, s * .72, s, c, { rx: 6 })); cap(g, x + 80, 375, t, c, 24); await wait(180); } cap(g, 300, 130, 'memory?', C.orange, 60); },
    };
  });

  // ---- the viewer places an example in a model ----
  const PUT = [['through the encoder', 'from a new small layer', 'one label'], ['through the encoder', 'from the decoder', 'every token of the answer'], ...range(3).map(() => ['the first part of the sequence', 'the rest of the sequence', 'the answer, by a mask'])];
  picture('tun-yourself', (p, svg) => {
    const g = G(svg);
    const paint = k => {
      g.replaceChildren(); const [t, c] = MODELS[k]; T(g, 40, 60, t, 44, c, LEFT);
      if (k < 2) { box(g, 40, 100, 400, 80, c, { rx: 10 }); T(g, 240, 153, 'encoder', 34, '#fff', BOLD); box(g, 520, 100, 400, 80, k ? C.green : MINT, { rx: 10 }); T(g, 720, 153, k ? 'decoder' : 'new small layer', 34, k ? '#fff' : C.ink, BOLD); line(g, 'M445 140 H512', C.dark, 7); row(g, 65, 200, 5, SKY, 70); if (k) row(g, 545, 200, 5, MINT, 70); else chip(g, 720, 225, 'label', { size: 30, w: 150, fill: C.gold }); }
      else { box(g, 40, 100, 880, 80, c, { rx: 10 }); T(g, 480, 153, 'one decoder', 34, '#fff', BOLD); row(g, 45, 200, 8, SKY, 73); row(g, 629, 200, 4, MINT, 73); }
      [['input', C.blue], ['answer', C.green], ['graded', C.ink]].forEach(([n, f], i) => { T(g, 40, 305 + i * 46, n, 32, f, LEFT); T(g, 200, 305 + i * 46, PUT[k][i], 32, C.ink, LEFT); });
      p.caption.innerHTML = '<p>' + ['BERT learns one thing from each example. A decoder learns one thing from each token of the answer.', 'The shape separates what is read from what is graded, so there is no mask.', ...range(3).map(() => 'Input and answer share one sequence, so a mask picks out what is graded.')][k] + '</p>';
    };
    buttons(p, MODELS.map(m => m[0]), paint); paint(0); return { play: stay(p) };
  });
})();
