// Pictures for "What if the model does not fit on one device?". The numbers are from chapter 3, section 9, "Distributed training".
(function () {
  const { C, S, G, T, fly, fade, hide, pop, chip, tween, wait, picture } = PLAY.film, { el } = PLAY, { pulse, BOLD } = PLAY.film.net, { line, range } = PLAY.film.attention;
  const all = l => Promise.all(l), LEFT = Object.assign({}, BOLD, { 'text-anchor': 'start' }), RED = '#b3372a', PALE = '#e9dcc0';
  const clear = async svg => { const l = [...svg.children]; l.forEach(e => fade(e, 0, 250).catch(() => {})); await wait(270); l.forEach(e => e.remove()); };
  const show = (e, ms) => fade(hide(e), 1, ms || 350), box = (par, x, y, w, h, f, at) => S('rect', Object.assign({ x, y, width: w, height: h, rx: 9, fill: f }, at), par), arrow = (par, d, c, w) => line(par, d, c || C.mute, w || 5);
  // A device is an outlined box, centred on (x, y).
  const device = (par, x, y, w, h, t) => { const g = G(par, x, y); box(g, -w / 2, -h / 2, w, h, '#fffaf0', { stroke: C.mute, 'stroke-width': 4 }); if (t) T(g, 0, h / 2 + 32, t, 24, C.mute, BOLD); return g; };

  picture('too-large', (p, svg) => {
    const g = G(svg); T(g, 270, 60, '70 billion parameters', 32, C.mute, BOLD);
    return {
      async state() { const b = box(g, 90, 95, 360, 350, C.purple); await show(b); [[95, 90, 'weights', C.purple], [185, 88, 'gradients', C.orange], [273, 172, 'two averages', C.green]].forEach(([y, h, t, c], i) => { const q = G(g); box(q, 90, y, 360, h, c); T(q, 270, y + h / 2 + 11, t, 32, '#fff', BOLD); hide(q); wait(2600 + i * 650).then(() => fade(q, 1, 300)).catch(() => {}); }); T(g, 270, 495, '1.1 terabytes', 40, C.ink, BOLD); },
      async device() { const d = device(g, 720, 407, 96, 76, ''); T(g, 720, 495, '80 gigabytes', 34, C.ink, BOLD); T(g, 720, 335, 'one accelerator', 28, C.mute, BOLD); await pulse(d, 450); },
    };
  });

  picture('split-batch', (p, svg) => {
    const g = G(svg), X = i => 110 + i * 106, B = range(64).map(i => box(g, 128 + (i % 32) * 22, 50 + Math.floor(i / 32) * 22, 18, 18, C.blue, { rx: 3 })); T(g, 480, 32, 'a batch of 64 sequences', 25, C.blue, BOLD); let D = [];
    return {
      async share() { await wait(1300); D = range(8).map(i => { const d = device(g, X(i), 270, 92, 190); box(d, -36, 0, 72, 80, C.purple); T(d, 0, 48, 'model', 22, '#fff', BOLD); return d; }); await all(D.map(d => show(d))); D.forEach(d => d.parentNode.insertBefore(d, B[0])); const at = B.map((b, i) => { const k = i % 8, q = Math.floor(i / 8); return [+b.getAttribute('x'), +b.getAttribute('y'), X(k) - 34 + (q % 4) * 18, 192 + Math.floor(q / 4) * 22]; }); await tween(1300, k => B.forEach((b, i) => { const [a, c, d, e] = at[i]; b.setAttribute('x', a + (d - a) * k); b.setAttribute('y', c + (e - c) * k); b.setAttribute('width', 18 - 3 * k); })); T(g, 480, 125, '8 sequences on each device', 28, C.ink, BOLD); },
      async average() { const m = G(g); range(8).forEach(i => arrow(m, 'M' + X(i) + ' 375 L480 440', C.orange, 4)); await show(m); const h = chip(g, 480, 460, 'the average gradient', { size: 30, w: 360, fill: C.orange, ink: '#fff' }); await pop(hide(h), 300); await wait(700); all(D.map(d => pulse(d, 350))).catch(() => {}); }, async limit() { D.forEach(d => d.children[1].setAttribute('fill', RED)); await all(D.map(d => pulse(d, 400))); T(g, 480, 527, 'every device holds the whole model', 28, RED, BOLD); },
    };
  });

  picture('split-state', (p, svg) => {
    const g = G(svg), big = box(g, 90, 80, 780, 60, C.purple); T(g, 480, 121, '1.1 terabytes of training state', 32, '#fff', BOLD); let D;
    return {
      async slices() { await wait(2300); D = range(64).map(i => { const d = G(g, 108 + (i % 16) * 49.6, 205 + Math.floor(i / 16) * 62); box(d, -21, -25, 42, 50, '#fffaf0', { stroke: C.mute, 'stroke-width': 3 }); box(d, -15, 4, 30, 16, C.purple, { rx: 3 }); return d; }); for (const r of range(4)) { all(D.slice(r * 16, r * 16 + 16).map(d => show(d, 250))).catch(() => {}); await wait(160); } T(g, 480, 480, '64 devices, about 17 gigabytes each', 34, C.ink, BOLD); },
      async gather() { await clear(svg); T(svg, 480, 60, 'one layer, in slices on 4 devices', 30, C.mute, BOLD); const X = i => 140 + i * 226, E = range(4).map(i => { const d = device(svg, X(i), 260, 190, 200, 'device ' + (i + 1)); box(d, -76 + i * 39, -60, 34, 120, C.purple, { rx: 5 }); return d; }), copies = []; await wait(1500); for (const i of range(4)) for (const j of range(4)) if (i !== j) { const c = G(svg, X(i) - 76 + i * 39, 200); box(c, 0, 0, 34, 120, C.orange, { rx: 5 }); copies.push(c); fly(c, X(j) - 76 + i * 39, 200, 900, 60).catch(() => {}); } await wait(1700); await all(E.map(d => pulse(d, 350))); T(svg, 480, 450, 'run the layer', 32, C.green, BOLD); await wait(1100); await all(copies.map(c => fade(c, 0, 500))); },
      async price() { T(svg, 480, 500, 'communication at every layer', 32, RED, BOLD); },
    };
  });

  picture('split-matrix', (p, svg) => {
    const g = G(svg), P = range(4).map(i => { const h = G(g, 330 + i * 76, 60); box(h, 0, 0, 76, 230, [C.purple, C.blue, C.green, C.orange][i], { rx: 0 }); return h; }); T(g, 482, 40, 'one weight matrix, 4,096 columns', 27, C.mute, BOLD); const X = i => 150 + i * 220;
    return {
      async cut() { await wait(1900); const D = range(4).map(i => device(g, X(i), 335, 170, 270, 'device ' + (i + 1))); D.forEach(d => { g.insertBefore(d, P[0]); show(d); }); await all(P.map((h, i) => fly(h, X(i) - 38, 215, 900, 0))); P.forEach((h, i) => T(g, X(i), 150, '1,024 columns', 24, C.ink, BOLD)); },
      async links() { const m = G(g); range(3).forEach(i => arrow(m, 'M' + (X(i) + 92) + ' 335 H' + (X(i) + 128), RED, 9)); await show(m); await wait(3000); box(g, 45, 95, 870, 425, 'none', { stroke: C.green, 'stroke-width': 5, 'stroke-dasharray': '14 10' }); T(g, 480, 85, 'one machine, with very fast links', 29, C.green, BOLD); g.querySelector('text').remove(); },
    };
  });

  // A pipeline as a chart of time: stage i works on micro-batch j in slot i + j, and the rest of its row is idle.
  const chart = (par, p, M, x, y, w, h) => { const n = p + M - 1, c = w / n; return range(p).map(i => { const R = G(par); box(R, x, y + i * h, w, h - 8, PALE, { rx: 5 }); return { R, cells: range(M).map(j => box(R, x + (i + j) * c + 1, y + i * h, c - 2, h - 8, [C.purple, C.blue, C.green, C.orange][i % 4], { rx: 4 })) }; }); };
  picture('split-layers', (p, svg) => {
    const g = G(svg), X = i => 150 + i * 220; T(g, 480, 50, '36 blocks', 30, C.mute, BOLD); const B = range(36).map(i => box(g, 122 + i * 20, 80, 16, 90, C.purple, { rx: 4 })); let old;
    return {
      async blocks() { await wait(2000); const D = range(4).map(i => device(g, X(i), 280, 195, 150, ['blocks 1 to 9', '10 to 18', '19 to 27', '28 to 36'][i])); D.forEach(d => { g.insertBefore(d, B[0]); show(d); }); const at = B.map((b, i) => [+b.getAttribute('x'), X(Math.floor(i / 9)) - 89 + (i % 9) * 20]); await tween(1000, k => B.forEach((b, i) => { b.setAttribute('x', at[i][0] + (at[i][1] - at[i][0]) * k); b.setAttribute('y', 80 + 155 * k); })); range(3).forEach(i => arrow(g, 'M' + (X(i) + 101) + ' 280 H' + (X(i) + 119) + ' m-9 -10 l9 10 l-9 10', C.orange, 6)); },
      async idle() { await clear(svg); old = G(svg); T(old, 480, 50, 'one batch flows through 4 stages', 30, C.mute, BOLD); T(old, 480, 470, 'time', 27, C.mute, BOLD); const q = chart(old, 4, 1, 190, 90, 680, 85); range(4).forEach(i => T(old, 175, 90 + i * 85 + 48, 'stage ' + (i + 1), 25, C.ink, Object.assign({}, BOLD, { 'text-anchor': 'end' }))); q.forEach(r => hide(r.cells[0])); for (const r of q) { await fade(r.cells[0], 1, 250); await wait(450); } T(old, 620, 138, 'waiting', 27, C.mute, BOLD); T(old, 340, 393, 'waiting', 27, C.mute, BOLD); },
      async micro() { await clear(svg); const h = G(svg); T(h, 480, 50, '16 micro-batches follow each other', 30, C.mute, BOLD); T(h, 480, 470, 'time', 27, C.mute, BOLD); const q = chart(h, 4, 16, 190, 90, 680, 85); range(4).forEach(i => T(h, 175, 90 + i * 85 + 48, 'stage ' + (i + 1), 25, C.ink, Object.assign({}, BOLD, { 'text-anchor': 'end' }))); q.forEach(r => r.cells.forEach(hide)); for (const t of range(19)) { q.forEach((r, i) => { if (r.cells[t - i]) fade(r.cells[t - i], 1, 120).catch(() => {}); }); await wait(170); } await wait(1300); T(h, 480, 520, 'the pale squares are the pipeline bubble', 29, RED, BOLD); },
    };
  });

  picture('split-sequence', (p, svg) => {
    const g = G(svg), s = box(g, 90, 95, 780, 56, C.blue); T(g, 480, 65, 'one sequence of 1 million tokens', 30, C.mute, BOLD); const X = i => 138 + i * 97.7; let D;
    return {
      async chunks() { await wait(2600); s.remove(); D = range(8).map(i => { const d = G(g, X(i), 123); box(d, -46, -28, 92, 56, C.blue); return d; }); await wait(500); const E = range(8).map(i => device(g, X(i), 280, 88, 130)); E.forEach(d => { g.insertBefore(d, D[0]); show(d); }); await all(D.map((d, i) => { const r = d.firstChild; r.setAttribute('x', -36); r.setAttribute('width', 72); return fly(d, X(i), 260, 800, 0); })); T(g, 480, 400, '125,000 positions on each device', 32, C.ink, BOLD); },
      async ring() { await clear(svg); const R = 165, P = i => [480 + 1.75 * R * Math.cos(i * Math.PI / 4 - Math.PI / 2), 265 + R * Math.sin(i * Math.PI / 4 - Math.PI / 2)]; S('ellipse', { cx: 480, cy: 265, rx: 1.75 * R, ry: R, fill: 'none', stroke: PALE, 'stroke-width': 10 }, svg); range(8).forEach(i => { const d = G(svg, ...P(i)); box(d, -44, -38, 88, 76, '#fffaf0', { stroke: C.mute, 'stroke-width': 4 }); }); const K = range(8).map(i => { const c = G(svg, ...P(i)); box(c, -28, -20, 56, 40, [C.orange, C.blue][i % 2]); return c; }); T(svg, 480, 262, 'keys and values', 32, C.orange, BOLD); T(svg, 480, 298, 'around in a ring', 27, C.mute, BOLD); for (const t of range(5)) { await tween(700, k => K.forEach((c, i) => PLAY.film.put(c, ...P(i + t + k)))); await wait(420); } },
    };
  });

  picture('combine-splits', (p, svg) => {
    const g = G(svg);
    return {
      async machine() { const M = range(3).map(m => { const h = G(g, 190 + m * 290, 235); box(h, -125, -120, 250, 240, '#fffaf0', { stroke: C.mute, 'stroke-width': 4 }); range(8).forEach(i => box(h, -106 + (i % 4) * 55, -70 + Math.floor(i / 4) * 80, 46, 60, C.purple, { rx: 5 })); T(h, 0, -140, 'machine ' + (m + 1), 26, C.mute, BOLD); return h; }); show(M[0]).catch(() => {}); hide(M[1]); hide(M[2]); T(g, 190, 395, 'split each matrix', 28, C.purple, BOLD); await wait(3300); all([fade(M[1], 1, 350), fade(M[2], 1, 350)]).catch(() => {}); T(g, 625, 395, 'split the layers, or the state', 28, C.green, BOLD); [335, 625].forEach(x => arrow(g, 'M' + (x - 14) + ' 235 H' + (x + 14), C.green, 9)); await wait(3300); T(g, 480, 475, 'split the batch over the whole cluster', 32, C.blue, BOLD); },
      async gpt() { await clear(svg); T(svg, 480, 60, 'GPT-2 small', 32, C.mute, BOLD); const d = device(svg, 480, 250, 360, 280, ''); T(svg, 480, 440, 'one device is enough', 34, C.green, BOLD); await wait(1600); const s = G(svg, 480, 345); box(s, -160, -20, 320, 40, C.purple); T(s, 0, 9, 'state: 2.0 gigabytes', 24, '#fff', BOLD); await pop(hide(s), 300); await wait(2500); T(svg, 480, 500, 'more devices only for speed', 30, C.blue, BOLD); },
      async recap() { await clear(svg); for (const [i, [t, c]] of [['the batch', C.blue], ['the training state', C.green], ['each matrix', C.purple], ['the layers', C.orange], ['the sequence', C.dark]].entries()) { const h = chip(svg, 480, 80 + i * 90, t, { size: 34, w: 380, fill: c, ink: '#fff' }); await pop(hide(h), 260); await wait(620); } },
      async next() { await clear(svg); const s = box(svg, 90, 210, 1, 60, C.blue); await tween(1500, k => s.setAttribute('width', 780 * k)); T(svg, 480, 150, 'one sequence', 34, C.ink, BOLD); T(svg, 480, 360, 'how long may it be?', 42, C.orange, BOLD); },
    };
  });

  // ---- the viewer sets the stages and the micro-batches, and sees the bubble ----
  picture('run-a-pipeline', (p, svg) => {
    const g = G(svg), bx = p.frame.appendChild(el('div', 'play', '<label>Stages <input type="range" min="2" max="8" step="1" value="4"></label> <label>Micro-batches <input type="range" min="1" max="32" step="1" value="4"></label> <button>Run it</button>')), [a, b] = bx.querySelectorAll('input'), B = bx.querySelector('button'); let run = 0;
    bx.style.cssText = 'left:3%;right:3%;top:88%;font:18px system-ui,sans-serif'; [a, b].forEach(i => { i.style.cssText = 'vertical-align:middle;width:170px;min-height:28px'; i.oninput = () => { run++; paint(); }; }); B.style.cssText = 'font:600 17px system-ui,sans-serif;min-height:42px;margin-left:8px';
    function paint() {
      const n = +a.value, M = +b.value, h = 300 / n, f = (n - 1) / M; g.textContent = ''; const q = chart(g, n, M, 170, 40, 700, h); range(n).forEach(i => T(g, 155, 40 + i * h + (h - 8) / 2 + 8, 'stage ' + (i + 1), 22, C.ink, Object.assign({}, BOLD, { 'text-anchor': 'end' }))); T(g, 520, 368, 'time', 24, C.mute, BOLD);
      T(g, 480, 418, 'pipeline bubble: (' + n + ' − 1) ÷ ' + M + ' = ' + Math.round(f * 100) + '% of the useful work', 32, f > 0.3 ? RED : C.green, BOLD);
      p.caption.innerHTML = '<p>' + (M === 1 ? 'The whole batch in one piece: while one stage works, all the others wait.' : f > 0.3 ? 'The pale squares are waiting time. Use more micro-batches to shrink them.' : 'The stages are busy most of the time. Only the start and the end are left.') + '</p>'; return q;
    }
    B.onclick = async () => { B.blur(); const me = ++run, q = paint(), slots = +a.value + +b.value - 1; q.forEach(r => r.cells.forEach(hide)); for (const t of range(slots)) { if (me !== run) return; q.forEach((r, i) => { if (r.cells[t - i]) fade(r.cells[t - i], 1, 90).catch(() => {}); }); await wait(Math.min(260, 3500 / slots)); } };
    paint(); return { async play() { p.caption.parentNode.style.marginBottom = p.caption.style.minHeight = '0'; PLAY.follow(); await wait(4000); } };
  });
})();
