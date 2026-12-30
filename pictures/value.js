// Pictures for "The value model: what is usual for this prompt". The scores 0.9 and 0.3, the predictions 0.6, 0.7 and 0.8 and the example 0.5, 0.6, 0.9, 1 are from chapter 5, section 3.5.
(function () {
  const { C, S, G, T, put, fly, fade, pop, chip, wait, tween, picture } = PLAY.film, { LEFT, RIGHT, BOLD, RED, clear, show, box, wide, card, buttons, stay, arrow, line, range, pulse, model, reward, text } = PLAY.film.post;
  const GREY = '#8d97ab', TRACK = '#e9dcc0', GOLD = '#a87a16', PLUM = '#7a4fa3', W = ['Use', 'a', 'mutex'], EX = [.5, .6, .9, 1];
  const value = (g, x, y, s) => { const h = model(g, x, y, s, PLUM, ''); T(h, s / 2, s / 2 - 6, 'value', s * .17, '#fff', BOLD); T(h, s / 2, s / 2 + s * .17, 'model', s * .17, '#fff', BOLD); return h; };
  const credit = l => { const d = range(3).map(i => EX[i + 1] - EX[i]); return range(3).map(t => range(3 - t).reduce((a, k) => a + l ** k * d[t + k], 0)); };

  picture('value-unfair', (p, svg) => {
    const g = G(svg), Y = v => 400 - v * 330; let L;
    return {
      async two() { S('path', { d: 'M90 400 H880', stroke: C.ink, 'stroke-width': 4 }, g); for (const [j, [t, v]] of [['an easy prompt', .9], ['a hard prompt', .3]].entries()) { text(g, 290 + j * 390, 450, t, 34, j ? RED : C.green); for (const i of range(4)) { const b = box(g, 155 + j * 390 + i * 70, Y(v), 56, v * 330, j ? '#d98a7a' : '#69a890'); show(b); await wait(130); } text(g, 290 + j * 390, Y(v) - 18, v.toFixed(1), 38, C.ink); await wait(900); } await wait(900); L = line(g, `M90 ${Y(.6)} H880`, GOLD, 7, { 'stroke-dasharray': '18 12' }); text(g, 895, Y(.6) - 16, '0.6', 36, GOLD, RIGHT); },
      async judge() { await wait(700); text(g, 290, 498, 'all look good', 34, C.green); await wait(1500); text(g, 680, 498, "all look bad", 34, RED); },
      async own() { await clear(svg); const h = G(svg); show(value(h, 380, 110, 200)); for (const [i, [t, v]] of [['an easy prompt', '0.9'], ['a hard prompt', '0.3']].entries()) { const y = 140 + i * 140; show(card(h, 50, y - 38, [t], { size: 32, fill: '#dbe5f3', w: 270 })); arrow(h, 325, y, 372, y, C.dark); await wait(400); arrow(h, 590, y, 650, y, C.dark); pop(chip(h, 730, y, v, { size: 44, w: 130, fill: '#d9c8ea' })); await wait(500); } text(h, 480, 430, 'a baseline for each prompt', 38, PLUM); },
    };
  });

  picture('value-two', (p, svg) => {
    let g = G(svg);
    const pair = async (usual, word, col) => { await clear(svg); g = G(svg); for (const [i, [t, v, c]] of [['it scored', .9, C.gold], ['usually', usual, PLUM]].entries()) { const y = 90 + i * 120; text(g, 60, y + 48, t, 36, C.ink, LEFT); box(g, 260, y, 560, 70, TRACK); const b = box(g, 260, y, 1, 70, c); await tween(400, k => b.setAttribute('width', Math.max(1, v * 560 * k))); text(g, 840, y + 48, v.toFixed(1), 40, C.ink, LEFT); } await wait(500); text(g, 480, 410, word, 46, col); };
    return {
      async rm() { show(reward(g, 60, 90, 190)); text(g, 290, 150, 'how good is this', 38, GOLD, LEFT); text(g, 290, 200, 'finished answer?', 38, GOLD, LEFT); await wait(1800); text(g, 720, 175, 'frozen', 36, C.mute, LEFT); },
      async vm() { show(value(g, 60, 295, 175)); text(g, 290, 350, 'what does this policy', 38, PLUM, LEFT); text(g, 290, 400, 'usually score here?', 38, PLUM, LEFT); await wait(2600); text(g, 720, 375, 'learning', 36, C.green, LEFT); },
      async easy() { await pair(.9, 'ordinary', C.mute); },
      async hard() { await pair(.3, 'a real improvement', C.green); },
    };
  });

  picture('value-learn', (p, svg) => {
    let g = G(svg); const X = i => 330 + i * 210, V = [.6, .7, .8], Y = v => 300 - v * 230;
    return {
      async predict() { box(g, 60, 340, 830, 62, PLUM); T(g, 475, 381, 'the value model', 34, '#fff', BOLD); chip(g, 145, 445, 'prompt', { size: 32, w: 170, fill: '#dbe5f3' }); W.forEach((t, i) => chip(g, X(i), 445, t, { size: 32, w: 180, fill: C.blue, ink: '#fff' })); show(g); for (const [i, v] of V.entries()) { const x = X(i) - 105; show(box(g, x - 40, Y(v), 80, v * 230 + 38, '#c4a9dd')); text(g, x, Y(v) + 42, v.toFixed(1), 36, C.ink); await wait(1300); } },
      async target() { await wait(500); line(g, `M160 ${Y(.9)} H720`, C.gold, 8); text(g, 740, Y(.9) + 14, '0.9', 44, GOLD, LEFT); },
      async loss() { for (const [i, v] of V.entries()) { const x = X(i) - 105; line(g, `M${x + 54} ${Y(v)} V${Y(.9)}`, RED, 9); await wait(300); } text(g, 740, 215, 'error', 36, RED, LEFT); },
      async policy() { await clear(svg); g = G(svg); const m = [[model, C.blue, 'policy', 1], [null, 0, 0, 1], [reward, 0, 0, 0], [model, C.green, 'reference', 0]]; for (const i of range(4)) { const x = 55 + i * 225; const q = i === 1 ? value(g, x, 130, 180) : i === 2 ? reward(g, x, 130, 180) : model(g, x, 130, 180, m[i][1], m[i][2], i === 3 ? 30 : 36); show(q); await wait(200); } await wait(1700); for (const i of range(4)) { text(g, 145 + i * 225, 370, m[i][3] ? 'learning' : 'frozen', 34, m[i][3] ? C.orange : C.mute); await wait(200); } },
    };
  });

  picture('value-end', (p, svg) => {
    let g = G(svg); const X = i => 190 + i * 290, V = [.6, .7, .8]; let R;
    return {
      async late() { W.forEach((t, i) => chip(g, X(i), 380, t, { size: 40, w: 220, fill: C.blue, ink: '#fff' })); show(g); await wait(600); R = chip(g, X(2), 270, '0.9', { size: 42, w: 140, fill: C.gold }); pop(R); text(g, X(2), 215, 'the reward', 32, GOLD); await wait(1300); for (const i of [0, 1]) { text(g, X(i), 285, '0', 46, C.mute); await wait(500); } },
      async earned() { await wait(300); for (const i of [1, 0]) { line(g, `M${X(2) - 80} 190 C${X(2) - 160} ${i ? 110 : 40} ${X(i) + 60} ${i ? 110 : 40} ${X(i) + 10} 205`, C.orange, 6); S('path', { d: `M${X(i) - 8} 200 L${X(i) + 4} 228 L${X(i) + 28} 206 Z`, fill: C.orange }, g); await wait(500); } },
      async own() { await clear(svg); g = G(svg); W.forEach((t, i) => chip(g, X(i), 380, t, { size: 40, w: 220, fill: C.blue, ink: '#fff' })); show(g); for (const i of range(3)) { text(g, X(i), 130, '0.9 − ' + V[i].toFixed(1), 38, PLUM); await wait(250); pop(chip(g, X(i), 240, '+' + (.9 - V[i]).toFixed(1), { size: 48, w: 160, fill: C.gold })); await wait(500); } },
    };
  });

  picture('value-credit', (p, svg) => {
    let g = G(svg), h; const X = i => 130 + i * 230, Y = v => 420 - v * 340;
    const steps = async (fn, col) => { if (h) fade(h, 0, 200); h = G(g); show(h); for (const i of range(3)) { const [a, b] = fn(i); S('path', { d: `M${X(i) + 115} ${Y(a)} V${Y(b)}`, stroke: col, 'stroke-width': 14 }, h); T(h, X(i) + 115, 395, '+' + (b - a).toFixed(1), 46, col, BOLD); await wait(250); } };
    return {
      async rise() { S('path', { d: 'M90 420 H880', stroke: C.ink, 'stroke-width': 4 }, g); for (const i of range(3)) T(g, X(i) + 115, 465, 'token ' + (i + 1), 32, C.mute, BOLD); show(g); for (const [i, v] of EX.entries()) { if (i) line(g, `M${X(i - 1)} ${Y(EX[i - 1])} L${X(i)} ${Y(v)}`, PLUM, 6); show(S('circle', { cx: X(i), cy: Y(v), r: 17, fill: i === 3 ? C.gold : PLUM }, g)); text(g, X(i), Y(v) - 32, i === 3 ? '1' : v.toFixed(1), 36, i === 3 ? GOLD : PLUM); await wait(i === 2 ? 2200 : 1100); } },
      async ask() {},
      async one() { await steps(i => [EX[i], EX[i + 1]], C.orange); },
      async all() { await steps(i => [EX[i], 1], C.green); },
      async blend() { await clear(svg); g = G(svg); T(g, 230, 60, 'one token ahead', 34, C.orange, BOLD); T(g, 720, 60, 'the real outcome', 34, C.green, BOLD); for (const [j, l] of [0, 1].entries()) credit(l).forEach((v, i) => { const x = 100 + j * 490 + i * 100; box(g, x, 330 - v * 420, 70, v * 420, j ? C.green : C.orange); T(g, x + 35, 318 - v * 420, v.toFixed(1), 28, C.ink, BOLD); }); show(g); await wait(900); S('path', { d: 'M230 420 H720', stroke: C.ink, 'stroke-width': 6 }, g); const d = S('circle', { cx: 230, cy: 420, r: 20, fill: PLUM }, g); show(d); await tween(1200, k => d.setAttribute('cx', 230 + 466 * k)); text(g, 480, 478, 'GAE', 40, PLUM); },
      async recap() { await clear(svg); g = G(svg); show(reward(g, 110, 110, 180)); text(g, 200, 345, 'what it got', 36, GOLD); text(g, 480, 225, '−', 80, C.ink); await wait(500); show(value(g, 670, 110, 180)); text(g, 760, 345, '?', 60, PLUM); },
      async open() { await clear(svg); g = G(svg); const Z = [[C.orange, 'the ratio and the clip'], [PLUM, 'the value model'], [RED, 'reward hacking: ?']]; for (const [i, [c, t]] of Z.entries()) { const b = G(g); box(b, 180, 70 + i * 125, 600, 95, c); T(b, 480, 131 + i * 125, t, 40, '#fff', BOLD); show(b); await wait(300); } },
    };
  });

  // ---- the viewer blends the credit ----
  picture('value-yourself', (p, svg) => {
    const g = G(svg), L = [0, .25, .5, .75, .95, 1]; let k = 0;
    buttons(p, ['Trust the value model more', 'Trust the real outcome more'], i => { k = Math.max(0, Math.min(5, k + (i ? 1 : -1))); paint(); });
    function paint() {
      g.replaceChildren(); const A = credit(L[k]), Y = 345; S('path', { d: `M90 ${Y} H880`, stroke: C.ink, 'stroke-width': 4 }, g);
      A.forEach((v, i) => { const x = 200 + i * 230; box(g, x, Y - v * 440, 130, v * 440, [C.orange, C.green, C.blue][i]); T(g, x + 65, Y - v * 440 - 14, v.toFixed(2), 36, C.ink, BOLD); T(g, x + 65, Y + 40, 'token ' + (i + 1), 30, C.mute, BOLD); });
      T(g, 60, 55, 'the credit', 34, C.mute, LEFT); S('path', { d: 'M260 430 H700', stroke: C.ink, 'stroke-width': 5 }, g); S('circle', { cx: 260 + L[k] * 440, cy: 430, r: 17, fill: PLUM }, g); T(g, 240, 441, 'next prediction', 28, C.mute, RIGHT); T(g, 720, 441, 'real outcome', 28, C.mute, LEFT);
      p.caption.innerHTML = '<p>' + (k === 0 ? 'Each token gets only the move it made in the prediction. The second token made the jump, so it gets the most.' : k === 5 ? 'Each token gets everything that followed it. Now the first token gets the most.' : k === 4 ? 'The usual setting: mostly the real outcome, and a little of the prediction.' : 'A blend. The first token now also gets part of what came after it.') + '</p>';
    }
    paint(); return { play: stay(p) };
  });
})();
