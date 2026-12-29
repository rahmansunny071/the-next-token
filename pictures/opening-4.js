// Pictures for opening scene 4: "the cat" as text, bytes, ids and vectors.
(function () {
  const { C, S, G, T, put, fly, fade, hide, pop, chip, machine, tween, loop, wait, picture, things } = PLAY.film, { page, screen, tick } = things;
  const all = l => Promise.all(l), LETTERS = [...'the cat'], BYTES = [116, 104, 101, 32, 99, 97, 116], X = i => 210 + i * 90;
  const HUES = [C.green, '#7fd3bd', C.blue, '#9db6d8', C.orange, C.gold, C.purple, '#c9b3dc'], colour = n => HUES[Math.floor(Math.abs(Math.sin(n * 12.9898) * 43758.5453)) % HUES.length];
  const pulse = (g, by) => { const s = g.pos.s; return tween(700, k => put(g, null, null, s * (1 + (by || 0.12) * Math.sin(k * Math.PI)))); };
  // One letter in its box. The space is an empty box with a dashed edge.
  function letter(par, x, y, i, s) { const g = G(par, x, y, s), space = LETTERS[i] === ' '; g.box = S('rect', { x: -34, y: -34, width: 68, height: 68, rx: 12, fill: space ? 'none' : C.paper, stroke: space ? C.mute : '#cbbf9f', 'stroke-width': 3, 'stroke-dasharray': space ? '7 6' : 'none' }, g); T(g, 0, 15, LETTERS[i], 44, C.ink, { 'font-weight': 600 }); return g; }
  const byte = (par, x, y, i, s) => { const g = chip(par, x, y, String(BYTES[i]), { fill: C.dark, ink: '#7fd3bd', size: 26, w: 76 }); put(g, null, null, s == null ? 1 : s); return g; };
  const idBox = (par, x, y, t, i) => chip(par, x, y, 'id for ' + t, { fill: [C.green, C.orange][i], ink: '#fff', size: 25, w: 170 });
  // A vector: a strip of coloured cells. The colours stand for numbers.
  function vector(par, x, y, seed, n, w) { const g = G(par, x, y); g.cells = Array.from({ length: n }, (_, i) => S('rect', { x: (i - n / 2) * w, y: -17, width: w - 1, height: 34, fill: colour(seed * 50 + i) }, g)); S('rect', { x: -n * w / 2 - 3, y: -20, width: n * w + 5, height: 40, rx: 5, fill: 'none', stroke: [C.green, C.orange][seed % 2], 'stroke-width': 4 }, g); return g; }
  function locker(par, x, y, t, i) {
    const g = G(par, x, y); S('rect', { x: -95, y: -80, width: 190, height: 160, rx: 8, fill: [C.green, C.orange][i] }, g); S('rect', { x: -83, y: -68, width: 166, height: 136, rx: 5, fill: 'none', stroke: '#fff', 'stroke-width': 2, opacity: 0.6 }, g);
    for (let k = 0; k < 3; k++) S('path', { d: 'M-30 ' + (-52 + k * 11) + ' H30', stroke: '#fff', 'stroke-width': 4, opacity: 0.6 }, g); S('circle', { cx: 64, cy: 34, r: 7, fill: '#fff' }, g); chip(g, 0, 8, 'id for ' + t, { fill: C.paper, size: 21 }); return g;
  }

  // ---- text goes in as numbers, and numbers come out as text ----
  picture('sides', (p, svg) => {
    const left = page(svg, 130, 270), m = screen(svg, 480, 280, 0.95), front = G(svg); put(left, null, null, 2.6);
    const trip = async (from, to, a, b, x0, x1) => { const c = chip(front, x0, 270, from, a); await fly(c, to, 270, 700, { arc: 40 }); await fade(c, 0, 150); c.remove(); const d = chip(front, to, 270, b.text, b); await fly(d, x1, 270, 800, { arc: 40 }); return d; };
    const TEXT = { fill: C.paper, stroke: '#cbbf9f', size: 28 }, NUM = { fill: C.gold, size: 24 };
    return {
      numbers: () => pulse(m, 0.05), people: () => pulse(left),
      async become() { for (const [t, n] of [['the', '116 104 101'], [' cat', '32 99 97 116']]) { const d = await trip(t.trim(), 275, TEXT, Object.assign({ text: n }, NUM), 150, 480); await fade(d, 0, 200); d.remove(); } },
      async back() { await wait(500); for (const [i, t, n] of [[0, 'the', '116 104 101'], [1, 'cat', '32 99 97 116']]) { const d = await trip(n, 690, NUM, Object.assign({ text: t }, TEXT), 480, 790); await fly(d, 830, 230 + i * 70, 300); } },
    };
  });

  // ---- each letter gets its byte ----
  picture('bytes', (p, svg) => {
    const back = G(svg), at = [-138, -88, -26, 24, 62, 118, 166], ls = LETTERS.map((_, i) => { const g = letter(back, 460 + at[i] * 1.3, 210, i, 1.9); g.box.setAttribute('opacity', 0); return g; }), front = G(svg), drop = async (i, ms) => { const b = byte(front, X(i), 230, i); b.setAttribute('opacity', 0); S('path', { d: 'M' + X(i) + ' 252 V300', stroke: '#cbbf9f', 'stroke-width': 4 }, back); await all([fade(hide(b), 1, 200), fly(b, X(i), 335, ms || 450)]); };
    return {
      apart: () => all(ls.map((g, i) => all([fly(g, X(i), 200, 900, { s: 1.12 }), fade(hide(g.box), 1, 900)]))),
      async range() { const g = hide(G(front)); S('rect', { x: X(0) - 38, y: 455, width: X(6) - X(0) + 76, height: 16, rx: 8, fill: C.dark }, g); T(g, X(0) - 26, 500, '0', 22, C.mute); T(g, X(6) + 18, 500, '255', 22, C.mute); const dot = S('circle', { cy: 463, r: 14, fill: C.gold }, g), w = X(6) - X(0) + 76, go = k => dot.setAttribute('cx', X(0) - 38 + w * k); go(0); await fade(g, 1, 300); await tween(1800, go); await fade(dot, 0, 300); },
      number: (n, i) => drop(+i),
      async rest() { for (const i of [4, 5, 6]) await drop(i, 300); const f = hide(S('rect', { x: X(0) - 56, y: 297, width: X(6) - X(0) + 112, height: 76, rx: 18, fill: 'none', stroke: C.gold, 'stroke-width': 5 }, front)); T(front, 480, 420, 'a list of bytes', 24, C.mute); await fade(f, 1, 400); await wait(500); },
    };
  });

  // ---- bytes that belong together close up into one token, and each token gets an id ----
  picture('pieces', (p, svg) => {
    const up = G(svg, 0, 130), back = G(up), cols = LETTERS.map((_, i) => { const g = G(back, X(i), 0); letter(g, 0, 90, i, 0.72); byte(g, 0, 150, i); return g; }), marks = G(up), front = G(svg), mid = [285, 625]; let boxes = [];
    const frame = i => hide(S('rect', { x: mid[i] - [130, 168][i], y: 52, width: [260, 336][i], height: 132, rx: 20, fill: 'none', stroke: [C.green, C.orange][i], 'stroke-width': 5 }, marks));
    return {
      long: () => all(cols.map((g, i) => fly(g, 480 + (i - 3) * 128, 0, 900))),
      async merge() { await all(cols.map((g, i) => fly(g, i < 3 ? mid[0] + (i - 1) * 80 : mid[1] + (i - 4.5) * 80, 0, 900))); await all([frame(0), frame(1)].map(f => fade(f, 1, 400))); },
      async tokens() { await fly(up, 0, 0, 500); for (const i of [0, 1]) { const c = chip(front, mid[i], 212, 'token', { fill: C.paper, stroke: [C.green, C.orange][i], size: 20 }); await pop(c, 300); } },
      async ids() { boxes = [idBox(front, mid[0], 390, 'the', 0), idBox(front, mid[1], 390, 'cat', 1)]; for (const [i, b] of boxes.entries()) { hide(b); } for (const [i, b] of boxes.entries()) { S('path', { d: 'M' + mid[i] + ' 240 V340 m-11 -13 l11 13 l11 -13', fill: 'none', stroke: [C.green, C.orange][i], 'stroke-width': 5 }, front); await pop(b); await wait(700); } },
      async name() { const c = chip(front, 455, 295, 'tokenization', { fill: C.gold, size: 27 }); await pop(c); },
      async lockers() { await all([['the', 0], ['cat', 1]].map(([t, i]) => { const g = locker(front, mid[i], 425, t, i); return pop(hide(g), 600); })); await wait(600); },
    };
  });

  // ---- the embedding table: an id selects a row, and the row is the token's vector ----
  picture('table', (p, svg) => {
    const TX = 380, TY = 78, N = 22, M = 18, W = 13, H = 18, grid = G(svg), front = G(svg), side = G(svg), ROW = [5, 15], cells = []; let busy = 0;
    const rows = Array.from({ length: N }, (_, r) => { const g = G(grid, 0, 0); for (let c = 0; c < M; c++) cells.push(S('rect', { x: TX + c * W, y: TY + r * H, width: W - 1, height: H - 1, fill: colour(ROW.includes(r) ? ROW.indexOf(r) * 50 + c : 900 + r * M + c) }, g)); return g; });
    T(grid, TX + M * W / 2, TY - 22, 'embedding table', 22, C.ink, { 'font-weight': 700 });
    const ids = [idBox(svg, 130, 190, 'the', 0), idBox(svg, 130, 370, 'cat', 1)], yOf = i => TY + ROW[i] * H + H / 2;
    loop(grid, t => { if (!busy) return; const n = Math.floor(t / 160); if (n !== busy) { busy = n || 1; cells.forEach((c, i) => c.setAttribute('fill', colour(n * 31 + i))); } });
    return {
      async select() { await all(ids.map((g, i) => fly(g, 250, yOf(i), 800))); await all(rows.map((g, r) => (ROW.includes(r) ? null : fade(g, 0.25, 400)))); for (const i of [0, 1]) { const f = S('rect', { x: TX - 4, y: TY + ROW[i] * H - 3, width: M * W + 7, height: H + 5, rx: 4, fill: 'none', stroke: [C.green, C.orange][i], 'stroke-width': 4 }, front); await fade(hide(f), 1, 300); } },
      async vector() { await all([0, 1].map(async i => { const v = vector(side, TX + M * W / 2, yOf(i), i, M, 15); await fly(v, 775, yOf(i), 1000); T(side, 775, yOf(i) + 48, 'vector of ' + ['the', 'cat'][i], 20, C.mute); })); },
      async size() { const g = hide(G(front)); T(g, TX + M * W / 2, TY + N * H + 30, '50,257 rows of 768 numbers', 23, C.ink, { 'font-weight': 700 }); await fade(g, 1, 400); },
      async flicker() { await fade(side, 0, 300); side.textContent = ''; side.op = 1; side.setAttribute('opacity', 1); all(rows.map(g => fade(g, 1, 300))).catch(() => {}); busy = 1; const q = T(G(side, 780, 300), 0, 0, '?', 120, C.orange, { 'font-weight': 700 }).parentNode; await pop(q); },
      async refuse(n) {
        if (+n === 0) { busy = 0; side.textContent = ''; } const y = [190, 370][n], g = G(side, 1040, y);
        if (+n === 0) { const q = G(g, 0, 0); S('path', { d: 'M-70 24 L30 -46 L54 -14 L-46 56 L-82 64 Z', fill: C.gold }, q); S('path', { d: 'M-70 24 L-82 64 L-46 56 Z', fill: '#e8b48c' }, q); } else ['c', 'a', 't'].forEach((t, i) => chip(g, (i - 1) * 56, 0, t, { size: 30, w: 48 }));
        await fly(g, 770, y, 500); const x = S('path', { d: 'M-70 -55 L70 55 M70 -55 L-70 55', stroke: C.orange, 'stroke-width': 9, 'stroke-linecap': 'round' }, G(side, 770, y)); await fade(hide(x), 1, 250); await wait(300); await fade(g, 0.35, 300);
      },
      async random() { const order = cells.map((c, i) => [Math.abs(Math.sin(i * 78.233) * 43758.5453) % 1, c, i]).sort((a, b) => a[0] - b[0]); let done = 0; await tween(1500, k => { for (; done < order.length * k; done++) order[done][1].setAttribute('fill', colour(5000 + order[done][2])); }); await wait(700); },
    };
  });

  // ---- all four forms of "the cat", one under the other ----
  picture('journey', (p, svg) => {
    const mid = [360, 700], at = i => (i < 3 ? mid[0] + (i - 1) * 72 : mid[1] + (i - 4.5) * 72), rows = [0, 1, 2, 3].map(() => { const g = G(svg); g.op = 0.3; g.setAttribute('opacity', 0.3); return g; }), front = G(svg), Y = [70, 190, 310, 430];
    ['text', 'bytes', 'token ids', 'vectors'].forEach((t, i) => T(rows[i], 40, Y[i] + 8, t, 24, C.mute, { 'text-anchor': 'start', 'font-weight': 700 }));
    LETTERS.forEach((_, i) => { letter(rows[0], at(i), Y[0], i, 0.9); byte(rows[1], at(i), Y[1], i, 0.88); });
    const vs = [0, 1].map(i => { idBox(rows[2], mid[i], Y[2], ['the', 'cat'][i], i); return vector(rows[3], mid[i], Y[3], i, 18, 13); });
    for (const r of [1, 2, 3]) for (const i of [0, 1]) S('path', { d: 'M' + mid[i] + ' ' + (Y[r] - 72) + ' v32 m-9 -11 l9 11 l9 -11', fill: 'none', stroke: [C.green, C.orange][i], 'stroke-width': 4 }, rows[r]);
    let doors = [];
    return {
      stage: i => fade(rows[i], 1, 450),
      async lockers() { doors = [0, 1].map(i => hide(locker(front, mid[i], Y[2], ['the', 'cat'][i], i))); await all([fade(rows[1], 0.15, 300), fade(rows[3], 0.15, 300), ...doors.map(d => pop(d, 600))]); },
      async enter() {
        await all([...doors.map(d => fade(d, 0, 300)), ...[0, 1, 2].map(i => fade(rows[i], 0, 400)), fade(rows[3], 1, 400)]); rows[3].querySelectorAll('text,g~path').forEach(e => e.setAttribute('opacity', 0));
        const m = hide(machine(front, 640, 270, 1.4)); await fade(m, 1, 400); await all(vs.map((v, i) => fly(v, 260, 215 + i * 110, 900))); await wait(500); await all(vs.map((v, i) => fly(v, 330, 215 + i * 110, 500)));
      },
      async wonder() { const q = T(G(front, 880, 190), 0, 0, '?', 110, C.orange, { 'font-weight': 700 }).parentNode; await pop(q); await wait(1500); },
    };
  });
})();
