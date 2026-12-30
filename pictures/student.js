// Pictures for "The student, and data that a model writes". The counts are from chapter 4, section 4; the pipeline's numbers are made up there, to show the shape.
(function () {
  const { C, S, G, T, put, fly, fade, pop, chip, wait, picture } = PLAY.film, { LEFT, RIGHT, BOLD, RED, clear, show, box, wide, card, buttons, stay, arrow, line, range, pulse, sheet, lit } = PLAY.film.post;
  const GREY = '#8d97ab', PINK = '#f0c2b8', MINT = '#a9d3c3', num = v => Math.round(v).toLocaleString('en-US');
  const text = (par, x, y, t, s, c, at) => show(T(par, x, y, t, s, c || C.ink, at || BOLD));
  const model = (par, x, y, s, c, t, z) => { const h = sheet(par, x, y, s, c, Math.round(s / 26)); T(h, s / 2, s / 2 + 12, t, z || 36, '#fff', BOLD); return h; };

  picture('student-step', (p, svg) => {
    const g = G(svg);
    return {
      async both() { show(card(g, 40, 195, ['a batch', 'of text'], { size: 34, fill: '#fff' })); await wait(500); arrow(g, 215, 220, 290, 160, C.dark); show(model(g, 300, 50, 190, C.purple, 'teacher')); await wait(1100); arrow(g, 500, 145, 570, 145, C.purple); text(g, 585, 157, 'its scores', 34, C.purple, LEFT); await wait(1300); arrow(g, 215, 280, 325, 340, C.dark); show(model(g, 335, 290, 130, C.orange, 'student', 28)); await wait(600); arrow(g, 475, 355, 570, 355, C.orange); text(g, 585, 367, 'its scores', 34, C.orange, LEFT); },
      async mix() { await clear(svg); chip(svg, 480, 90, 'the loss', { size: 42, w: 230, fill: RED, ink: '#fff' }); line(svg, 'M420 122 L270 200', RED, 6); line(svg, 'M540 122 L690 200', RED, 6); show(card(svg, 90, 205, ['match the', "teacher's distribution"], { size: 34, fill: '#e2d8ee', w: 390 })); await wait(3000); show(card(svg, 520, 205, ['match the', 'true next token'], { size: 34, fill: '#dbe5f3', w: 350 })); await wait(1600); text(svg, 695, 390, 'holds where the teacher is wrong', 30, C.blue); },
      async back() { await clear(svg); const h = G(svg); show(model(h, 110, 90, 240, GREY, 'teacher')); show(model(h, 540, 130, 170, C.orange, 'student')); text(h, 230, 400, 'unchanged', 36, C.mute); await wait(300); const a = G(h, 880, 215); S('path', { d: 'M0 0 H-120', stroke: RED, 'stroke-width': 12, 'stroke-linecap': 'round' }, a); S('path', { d: 'M-112 -20 L-140 0 L-112 20 Z', fill: RED }, a); show(a); text(h, 625, 400, 'updated', 36, C.orange); },
      async vocab() { await clear(svg); for (const [i, [t, c]] of [['teacher', C.purple], ['student', C.orange]].entries()) { const y = 160 + i * 170; T(svg, 80, y + 12, t, 34, c, LEFT); for (const [k, w] of ['cat', 'kitten', 'dog', 'mat'].entries()) { show(chip(svg, 330 + k * 160, y, w, { size: 32, w: 140, fill: c, ink: '#fff' })); if (i) line(svg, `M${330 + k * 160} ${y - 130} V${y - 40}`, C.mute, 4); } await wait(700); } text(svg, 480, 450, 'the same list of tokens', 40, C.ink); },
    };
  });

  picture('student-origin', (p, svg) => {
    let g = G(svg), L;
    return {
      async ways() { show(model(g, 130, 170, 150, C.orange, 'student', 32)); text(g, 205, 380, 'pretrained on its own', 32, C.orange); await wait(2600); L = range(12).map(i => { const b = box(g, 570, 60 + i * 27, 260, 21, C.purple); show(b); return b; }); await wait(1300); for (const i of range(6)) { fade(L[i * 2 + 1], .12, 250); await wait(150); } text(g, 700, 430, 'the teacher, fewer blocks', 32, C.purple); },
      async guess() { await clear(svg); g = G(svg); for (const [i, n] of [12, 6].entries()) { const x = 170 + i * 400; range(n).forEach(k => box(g, x, 60 + k * 26, 230, 20, i ? C.orange : C.purple)); box(g, x, 60 + n * 26 + 6, 230, 112, GREY); T(g, x + 115, 60 + n * 26 + 72, 'embeddings', 30, '#fff', BOLD); T(g, x + 115, i ? 420 : 540 - 20, i ? 'DistilGPT-2' : 'GPT-2 small', 32, C.ink, BOLD); } show(g); },
      async third() { await clear(svg); g = G(svg); const k = 6; for (const [i, [t, b, n]] of [['GPT-2 small', 85.1, '124.4 million'], ['DistilGPT-2', 42.5, '81.9 million']].entries()) { const y = 100 + i * 160; T(g, 80, y - 15, t, 34, C.mute, LEFT); const e = box(g, 80, y, 39.4 * k, 70, GREY); show(e); if (!i) T(g, 100, y + 45, 'embeddings', 30, '#fff', LEFT); const q = box(g, 80 + 39.4 * k, y, 1, 70, i ? C.orange : C.purple); await wide(q, b * k, 700); text(g, 860, y - 15, n, 34, C.ink, RIGHT); await wait(900); } show(box(g, 80 + 81.9 * k, 260, 42.5 * k, 70, 'none', { stroke: RED, 'stroke-width': 4, 'stroke-dasharray': '10 8' })); text(g, 480, 430, 'a third smaller', 46, C.orange); },
    };
  });

  picture('student-cost', (p, svg) => {
    const g = G(svg), bar = async (y, t, v) => { T(g, 80, y - 18, t, 32, C.mute, LEFT); show(box(g, 80, y, 800, 74, C.orange)); const q = box(g, 80, y, 1, 74, C.purple); await wide(q, 800 * v, 900); T(g, 100, y + 49, Math.round(v * 100) + '%', 40, '#fff', LEFT); };
    return {
      async small() { T(g, 80, 45, 'teacher', 34, C.purple, LEFT); T(g, 880, 45, 'student', 34, C.orange, RIGHT); await bar(120, 'GPT-2 small and its student', .34); },
      async large() { await bar(290, 'a teacher of 4 billion parameters', .92); },
      async store() { await clear(svg); show(model(svg, 90, 120, 230, C.purple, 'teacher')); text(svg, 205, 410, 'runs once', 36, C.purple); await wait(1500); arrow(svg, 345, 235, 435, 235, C.dark); const h = G(svg); range(48).forEach(i => box(h, 460 + i * 9.4, 350 - 230 * Math.pow(i + 1, -.7), 6.5, 230 * Math.pow(i + 1, -.7), i < 20 ? C.purple : '#d8cdb0', { rx: 2 })); show(h); await wait(1300); show(S('rect', { x: 452, y: 100, width: 194, height: 262, rx: 12, fill: 'none', stroke: C.orange, 'stroke-width': 5 }, svg)); text(svg, 550, 410, 'the 20 largest', 36, C.orange); },
    };
  });

  picture('student-text', (p, svg) => {
    const g = G(svg);
    return {
      async api() { show(model(g, 100, 110, 240, C.purple, 'teacher')); await wait(400); arrow(g, 365, 170, 455, 170, C.dark); show(card(g, 480, 130, ['its text'], { size: 40, fill: '#fff' })); await wait(900); arrow(g, 365, 300, 455, 300, '#cfc7b4'); const c = card(g, 480, 260, ['its scores'], { size: 40, fill: PINK }); show(c); await wait(500); show(line(g, 'M470 340 L740 260', RED, 8)); },
      async plain() { await clear(svg); for (const [i, [t, c]] of [['teacher', C.purple], ['its text', C.blue], ['SFT', C.green], ['student', C.orange]].entries()) { const x = 130 + i * 233; if (i) arrow(svg, x - 142, 220, x - 98, 220, C.dark); pop(chip(svg, x, 220, t, { size: 34, w: 180, fill: c, ink: '#fff' })); await wait(650); } text(svg, 480, 370, 'the most common form', 40, C.ink); },
      async more() { await clear(svg); const g = G(svg); box(g, 100, 100, 90, 230, C.purple); T(g, 145, 372, 'cat', 32, C.mute, BOLD); T(g, 145, 430, 'one choice', 34, C.purple, BOLD); show(g); await wait(2500); const w = ['cat', 'cat', 'kitten', 'cat', 'cat', 'dog', 'cat', 'cat', 'cat', 'kitten', 'cat', 'cat']; for (const [i, t] of w.entries()) { show(chip(svg, 440 + (i % 3) * 175, 110 + Math.floor(i / 3) * 72, t, { size: 32, w: 155, fill: t === 'cat' ? C.purple : C.gold, ink: t === 'cat' ? '#fff' : C.ink })); await wait(140); } text(svg, 615, 430, 'more text', 38, C.ink); },
    };
  });

  picture('student-filter', (p, svg) => {
    let g = G(svg);
    return {
      async self() { show(model(g, 90, 150, 180, C.orange, 'student')); arrow(g, 285, 240, 355, 240, C.dark); show(card(g, 370, 205, ['its text'], { size: 36, fill: '#fff' })); arrow(g, 560, 240, 620, 240, C.dark); await wait(1500); const f = chip(g, 740, 240, 'the filter', { size: 40, w: 220, fill: C.green, ink: '#fff' }); pop(f); await wait(700); show(line(g, 'M740 285 V420 H180 V350', C.green, 7)); S('path', { d: 'M160 366 L180 336 L200 366 Z', fill: C.green }, g); },
      async tries() { await clear(svg); g = G(svg); T(g, 90, 65, 'one problem, 100 attempts', 36, C.mute, LEFT); const D = range(100).map(i => box(g, 90 + (i % 20) * 39, 100 + Math.floor(i / 20) * 50, 31, 38, GREY, { rx: 5 })); show(g); await wait(4200); let n = 0; for (const [i, d] of D.entries()) { const ok = [3, 9, 17, 22, 31, 38, 44, 57, 63, 76, 88, 95].includes(i); d.setAttribute('fill', ok ? C.green : '#e3dccb'); if (i % 10 === 9) await wait(120); } text(g, 480, 440, '12 pass', 48, C.green); },
      async kept() { await clear(svg); g = G(svg); for (const [i, [t, v, c]] of [['attempts', 100000, GREY], ['verified', 12000, C.green]].entries()) { const y = 110 + i * 150; T(g, 80, y - 16, t, 34, C.mute, LEFT); const q = box(g, 80, y, 1, 70, c); await wide(q, v * .0062, 700); text(g, 95 + v * .0062, y + 48, num(v), 42, c, LEFT); await wait(500); } await wait(1300); text(g, 480, 440, 'found by trying', 44, C.ink); },
    };
  });

  picture('student-pipe', (p, svg) => {
    const g = G(svg), k = 640 / 24000, bar = async (i, t, v, c) => { const y = 40 + i * 88; T(g, 60, y + 40, t, 32, C.ink, LEFT); const b = box(g, 220, y, 1, 58, c); await wide(b, Math.max(8, v * k), 500); text(g, 235 + Math.max(8, v * k) - (v > 20000 ? 160 : 0), y + 41, num(v), 34, v > 20000 ? '#fff' : c, LEFT); };
    return {
      async seed() { await bar(0, 'seed', 300, C.blue); await wait(2200); await bar(1, 'expand', 6000, C.blue); },
      async answer() { await wait(900); await bar(2, 'answer', 24000, C.purple); await wait(1700); await bar(3, 'filter', 9000, C.orange); },
      async clean() { await bar(4, 'clean', 7500, C.green); },
      async measure() { await clear(svg); show(card(svg, 100, 110, ['train on', 'what is left'], { size: 40, fill: MINT, w: 330 })); arrow(svg, 445, 185, 510, 185, C.dark); await wait(900); show(card(svg, 525, 110, ['measure on', 'real data'], { size: 40, fill: '#dbe5f3', w: 330 })); },
    };
  });

  picture('student-wrong', (p, svg) => ({
    async copies() { for (const [i, [t, c]] of [['teacher', C.purple], ['student', C.orange]].entries()) { const y = 140 + i * 180; show(chip(svg, 190, y, t, { size: 38, w: 210, fill: c, ink: '#fff' })); await wait(300); arrow(svg, 315, y, 385, y, C.dark); show(card(svg, 400, y - 36, ['a mistake'], { size: 40, fill: PINK, w: 300 })); await wait(700); } },
    async habits() { await clear(svg); for (const i of range(5)) { show(card(svg, 200, 50 + i * 80, ['Certainly! ...'], { size: 36, fill: i ? PINK : '#fff', w: 520 })); await wait(500); } text(svg, 480, 495, 'the same start, again and again', 34, RED); },
    async rare() { await clear(svg); const K = [16, 12, 8, 5, 3, 2, 1]; for (const r of range(4)) { const h = G(svg, 60 + r * 222, 0); K.forEach((v, i) => { const q = Math.round(v * (1 + r * .12)) - 0; if (i < 7 - r * 1.6) box(h, i * 27, 330 - q * 13, 21, q * 13, i > 3 ? C.gold : C.purple, { rx: 3 }); }); T(h, 90, 375, r ? 'round ' + r : 'real', 30, C.mute, BOLD); show(h); await wait(1100); } text(svg, 480, 455, 'the rare cases are lost', 40, '#a87a16'); },
    async recap() { await clear(svg); for (const [i, [t, v, c, w]] of [['no filter', 'at best equal', GREY, 330], ['a filter', 'only the best outputs', C.green, 330]].entries()) { const y = 160 + i * 160; show(chip(svg, 220, y, t, { size: 40, w: 230, fill: c, ink: '#fff' })); await wait(600); arrow(svg, 350, y, 420, y, C.dark); text(svg, 440, y + 13, v, 40, C.ink, LEFT); await wait(500); } },
    async open() { await clear(svg); show(card(svg, 90, 190, ['an attempt'], { size: 42, fill: '#fff' })); arrow(svg, 345, 230, 425, 230, C.dark); await wait(400); pop(chip(svg, 530, 230, 'a score', { size: 42, w: 190, fill: C.gold })); await wait(700); arrow(svg, 640, 230, 715, 230, C.dark); show(model(svg, 730, 145, 170, C.orange, 'model')); },
  }));

  // ---- the viewer runs the pipeline ----
  picture('student-yourself', (p, svg) => {
    const g = G(svg); let v = 20, r = 4, f = 1, c = 1;
    const B = buttons(p, ['5 variations', '20', '1 reply', '4', 'Filter', 'Clean'], i => { if (i < 2) v = [5, 20][i]; else if (i < 4) r = [1, 4][i - 2]; else if (i === 4) f = 1 - f; else c = 1 - c; paint(); });
    function paint() { g.replaceChildren(); const a = 300 * v, b = a * r, d = b * (f ? 9 / 24 : 1), e = d * (c ? 75 / 90 : 1), k = 600 / 24000; [['seed', 300, C.blue], ['expand', a, C.blue], ['answer', b, C.purple], ['filter', d, f ? C.orange : GREY], ['clean', e, c ? C.green : GREY]].forEach(([t, n, col], i) => { const y = 28 + i * 82, w = Math.max(6, n * k); T(g, 60, y + 38, t, 32, C.ink, LEFT); box(g, 200, y, w, 54, col); T(g, 215 + w, y + 39, num(n), 32, col, LEFT); }); lit(B, [v === 5, v === 20, r === 1, r === 4, !!f, !!c]); p.caption.innerHTML = '<p>' + (!f ? 'Without a filter, the student can at best equal the model that wrote the data.' : !c ? 'This is the step most often skipped. The real run skipped it the first time, and found one reply repeated 152 times.' : `${num(e)} rows to train on. The numbers are made up, to show the shape.`) + '</p>'; }
    paint(); return { play: stay(p) };
  });
})();
