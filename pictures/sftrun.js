// Pictures for "One run of supervised fine-tuning". The numbers are from chapter 4, section 2, "Over a batch" and "One step, and one run".
(function () {
  const { C, S, G, T, put, fly, fade, hide, pop, chip, tween, wait, picture } = PLAY.film, { LEFT, RIGHT, BOLD, RED, PALE, clear, show, box, wide, card, buttons, stay, arrow, range, pulse, line } = PLAY.film.post;
  const Q = '#bcd0ea', A = '#a9d3c3', N = v => Math.round(v).toLocaleString('en-US');
  // Marks several buttons at once, where a picture has more than one choice.
  const lit = (B, on) => { [...B].forEach((e, i) => { e.style.background = on[i] ? C.green : ''; e.style.color = on[i] ? '#fff' : ''; e.setAttribute('aria-pressed', !!on[i]); }); };
  PLAY.film.post.lit = lit;
  // One row of the data: n exchanges, each a question and a reply, u pixels for 100 tokens.
  const talk = (par, x, y, n, u, h) => { const g = G(par, x, y); g.ans = []; for (const i of range(n)) { box(g, i * u, 0, u * .7 - 2, h, Q, { rx: 4 }); g.ans.push(box(g, i * u + u * .7, 0, u * .3 - 3, h, A, { rx: 4 })); } return g; };
  const count = (t, a, b, ms, f) => tween(ms, k => { t.textContent = (f || N)(a + (b - a) * k); });

  picture('sft-batch-loss', (p, svg) => {
    const g = G(svg);
    return {
      async rows() { for (const [i, [q, a]] of [[90, 12], [110, 640]].entries()) { const y = 90 + i * 150, r = G(g, 60, y); box(r, 0, 0, q, 74, Q); box(r, q + 6, 0, a, 74, A); T(r, 0, -14, ['"Capital of France?"', 'a row with a long reply'][i], 30, C.mute, LEFT); show(r, 400); await wait(500); } },
      async sum() { show(T(g, 190, 140, '3 graded, average 1.21', 34, C.orange, LEFT)); await wait(3600); show(T(g, 496, 290, '200 graded, average 1.5', 34, C.dark, BOLD)); },
      async vote() { arrow(g, 480, 335, 480, 385, C.dark); show(T(g, 480, 450, 'loss of the batch: 1.50', 48, C.orange, BOLD)); await wait(2200); show(T(g, 480, 505, 'one graded token, one vote', 32, C.ink, BOLD)); },
    };
  });

  picture('sft-first-loss', (p, svg) => {
    const g = G(svg), X = v => 90 + v * 70; S('path', { d: 'M80 300 H890', stroke: C.ink, 'stroke-width': 5 }, g); for (const v of [0, 2, 4, 6, 8, 10]) { S('path', { d: `M${X(v)} 290 v20`, stroke: C.ink, 'stroke-width': 4 }, g); T(g, X(v), 348, v, 30, C.mute, BOLD); } T(g, 480, 400, 'the first loss of the run', 32, C.mute, BOLD); let last;
    const zone = async (a, b, c, t, x, y) => { if (last) fade(last, .3, 300).catch(() => {}); last = G(g); const r = box(last, X(a), 255, 1, 45, c, { rx: 4 }); wide(r, (b - a) * 70, 500); T(last, x, y || 215, t, 34, c, BOLD); await show(last); };
    return {
      async scale() { const d = G(g, X(10.82), 278); S('circle', { r: 16, fill: C.mute }, d); T(g, 830, 235, '10.82', 38, C.mute, BOLD); T(g, 830, 195, 'untrained', 30, C.mute, BOLD); await pulse(d, 500).catch(() => {}); },
      async normal() { await zone(1, 3, C.green, 'normal', X(2)); },
      async high() { await zone(10.3, 11.2, RED, 'weights not loaded', 740); [...g.children].forEach(e => { if (e.textContent === 'untrained' || e.textContent === '10.82') fade(e, 0, 200); }); },
      async low() { await zone(0, .5, RED, 'an answer that leaks', 250, 160); },
      async fall() { await clear(svg); const h = G(svg); S('path', { d: 'M120 70 V400 H860', fill: 'none', stroke: C.ink, 'stroke-width': 5 }, h); const Y = v => 400 - v * 28; const f = (t, a, b) => b + (a - b) * Math.exp(-4 * t), pts = (a, b) => range(41).map(i => `${i ? 'L' : 'M'}${120 + i * 18} ${Y(f(i / 40, a, b))}`).join(''); line(h, pts(10.82, 1.82), '#cfc6b0', 6); T(h, 330, 130, 'pretraining', 32, C.mute, LEFT); const l = line(h, pts(1.2, .8), C.orange, 9), n = l.getTotalLength(); l.setAttribute('stroke-dasharray', n); T(h, 490, 460, 'steps', 30, C.mute, BOLD); T(h, 660, 270, 'this run: 1.2 to 0.8', 36, C.orange, BOLD); await tween(1500, k => l.setAttribute('stroke-dashoffset', n * (1 - k))); },
    };
  });

  picture('sft-graded-share', (p, svg) => {
    const g = G(svg);
    return {
      async row() { const L = range(100).map(i => box(g, 90 + (i % 25) * 31, 70 + Math.floor(i / 25) * 62, 27, 54, i < 70 ? Q : A, { rx: 4 })); T(g, 480, 385, 'read: 100', 40, C.blue, BOLD); await wait(1700); L.slice(70).forEach(b => { b.setAttribute('stroke', C.orange); b.setAttribute('stroke-width', 4); }); show(T(g, 480, 440, 'graded: 30', 40, C.orange, BOLD)); await wait(3200); show(T(g, 480, 500, 'graded share 30%', 40, C.ink, BOLD)); },
      async five() { await clear(svg); const h = G(svg); T(h, 60, 50, 'as one row', 30, C.mute, LEFT); show(talk(h, 60, 65, 5, 130, 50)); show(T(h, 722, 102, '500 tokens', 36, C.green, LEFT)); await wait(3300); T(h, 60, 175, 'as five rows', 30, C.mute, LEFT); for (const i of range(5)) { const r = talk(h, 60, 190 + i * 52, i + 1, 130, 42); r.ans.slice(0, i).forEach(a => a.setAttribute('fill', '#d6d0c0')); show(r); await wait(260); } show(T(h, 722, 325, '1,500 tokens', 36, RED, LEFT)); await wait(1500); show(T(h, 480, 505, 'graded in both: 150', 38, C.orange, BOLD)); },
      async cut() { await clear(svg); const r = talk(svg, 95, 130, 5, 154, 90); show(r); await wait(700); const f = box(svg, 90, 120, 460, 110, C.cream || '#fff3da', { opacity: .82 }); await show(f, 500); f.setAttribute('opacity', .82); T(svg, 320, 190, 'cut away', 42, RED, BOLD); show(T(svg, 785, 290, '?', 80, RED, BOLD)); show(T(svg, 480, 420, 'trained to guess', 46, RED, BOLD)); },
    };
  });

  picture('sft-step', (p, svg) => {
    const g = G(svg), L = ['take a batch', 'set the learning rate', 'forward pass, loss', 'backward pass', 'clip the gradient', 'update with AdamW'], B = [];
    return {
      async step() { for (const [i, t] of L.entries()) { const c = chip(g, 270 + (i % 2) * 430, 110 + (i >> 1) * 130, t, { size: 34, w: 400, fill: C.blue, ink: '#fff' }); B.push(c); pop(hide(c), 300).catch(() => {}); await wait(1150); } },
      async only() { B.forEach((c, i) => { if (i !== 2) fade(c, .25, 300).catch(() => {}); }); await pulse(B[2], 500); range(7).forEach(i => chip(g, 165 + i * 105, 480, i < 4 ? '−100' : ['Paris', '.', '<end>'][i - 4], { size: 27, w: 96, fill: i < 4 ? '#d6d0c0' : A, ink: i < 4 ? C.mute : C.dark })); },
    };
  });

  // Sixteen rows of n exchanges make the block of one batch.
  const block = (par, x, y, n, u) => range(16).map(i => talk(par, x, y + i * 14, n, u, 12));
  const fact = (par, y, k, v, c) => { const g = G(par); T(g, 730, y, k, 30, C.mute, RIGHT); g.v = T(g, 750, y, v, 36, c || C.ink, LEFT); show(g); return g; };
  picture('sft-run-single', (p, svg) => {
    const g = G(svg);
    return {
      async data() { const r = talk(g, 60, 80, 1, 300, 70); show(r); T(g, 165, 124, '70', 34, C.blue, BOLD); T(g, 314, 124, '30', 34, C.green, BOLD); T(g, 210, 195, 'one row: 100 tokens', 32, C.mute, BOLD); await wait(400); for (const i of range(120)) { const c = talk(g, 460 + (i % 10) * 44, 70 + Math.floor(i / 10) * 12, 1, 40, 9); if (i % 4 === 0) await wait(22); } show(T(g, 680, 260, '10,000 rows', 36, C.ink, BOLD)); },
      async steps() { block(g, 60, 255, 1, 300); T(g, 210, 515, 'one batch: 16 rows', 32, C.mute, BOLD); await wait(2200); fact(g, 335, 'steps in one pass', '625', C.orange); await wait(2600); fact(g, 390, 'three passes', '1,875', C.orange); },
      async total() { fact(g, 445, 'tokens processed', '3 million', C.orange); await wait(3000); fact(g, 500, 'fewer than pretraining', '800 ×', C.green); },
    };
  });

  picture('sft-run-multi', (p, svg) => {
    const g = G(svg);
    return {
      async same() { T(g, 60, 45, 'one exchange in a row', 30, C.mute, LEFT); block(g, 60, 60, 1, 120); await wait(500); T(g, 60, 335, 'five exchanges in a row', 30, C.mute, LEFT); block(g, 60, 350 - 0, 5, 120).slice(12).forEach(r => r.remove()); await wait(500); for (const y of [150, 430]) show(T(g, y === 150 ? 230 : 690, y, '1,875 steps', 38, C.orange, LEFT)); },
      async work() { await clear(svg); const u = 120, a = block(svg, 60, 40, 1, u), h = G(svg); T(h, 210, 150, '1,600 tokens', 36, C.mute, LEFT); await wait(500); block(svg, 60, 290, 5, u); await wait(900); const t = T(svg, 685, 390, '8,000 tokens', 36, C.orange, LEFT); show(t); show(T(svg, 685, 440, '5 × the work', 34, C.orange, LEFT)); },
      async follow() { await clear(svg); const r = talk(svg, 55, 200, 5, 170, 90); show(r); await wait(900); for (const i of [1, 2, 3, 4]) { const a = 55 + i * 170 + 145, l = line(svg, `M${a} 195 C${a - 20} 110 ${a - 150} 110 ${a - 170} 192`, C.orange, 7); show(l); r.ans[i].setAttribute('stroke', C.orange); r.ans[i].setAttribute('stroke-width', 6); await wait(450); } show(T(svg, 480, 400, 'follow-ups: 40,000 of 50,000 replies', 42, C.orange, BOLD)); },
    };
  });

  picture('sft-packing', (p, svg) => {
    const g = G(svg), F = ['#bcd0ea', '#e6d3a8', '#d9c4e6', '#f0c2b8', '#cfe0b8'];
    const two = (par, y, L, f) => { let x = 50; return L.map(([t, c]) => { const k = card(par, x, y, [t], { size: 27, pad: 9, fill: c, ink: c === RED ? '#fff' : C.ink }); x += k.w + 6; return k; }); };
    return {
      async pack() { box(g, 50, 330, 860, 80, PALE, { opacity: .7 }); T(g, 480, 455, 'one row: at most 1,024 tokens', 32, C.mute, BOLD); for (const i of range(10)) { const c = put(G(g), 60 + (i % 5) * 170, 70 + (i > 4 ? 110 : 0)); box(c, 0, 0, 56, 64, F[i % 5]); box(c, 58, 0, 20, 64, A); show(c, 150); c.dest = 54 + i * 84; } const cs = [...g.children].filter(e => e.dest); await wait(1500); for (const c of cs) { await fly(c, c.dest, 338, 260); } },
      async closed() { await clear(svg); const L = two(svg, 170, [['Capital of France?', Q], ['Paris.', A], ['end', RED], ['Largest planet?', '#e6d3a8'], ['Jupiter.', A], ['end', RED]]); L.forEach(k => show(k)); await wait(1500); line(svg, 'M745 165 C700 80 380 80 330 160', C.mute, 6); await wait(500); S('path', { d: 'M505 70 l60 60 M565 70 l-60 60', stroke: RED, 'stroke-width': 9, 'stroke-linecap': 'round' }, svg); await wait(1400); show(T(svg, 480, 370, 'a closed topic', 46, RED, BOLD)); },
      async turns() { await clear(svg); const L = two(svg, 170, [['Capital of France?', Q], ['Paris.', A], ['end', RED], ['And of Italy?', Q], ['Rome.', A], ['end', RED]]); L.forEach(k => show(k)); await wait(700); line(svg, 'M700 165 C660 75 270 75 220 160', C.orange, 8); await wait(3800); show(T(svg, 480, 370, 'packing: less computation', 38, C.mute, BOLD)); await wait(1700); show(T(svg, 480, 440, 'multi-turn: it learns to hold a conversation', 38, C.orange, BOLD)); },
      async recap() { await clear(svg); T(svg, 480, 200, 'the first loss: 10.8', 60, RED, BOLD); await wait(1500); show(T(svg, 480, 300, 'as if untrained', 44, C.ink, BOLD)); await wait(900); show(T(svg, 480, 390, 'weights not loaded, or the wrong tokens', 36, C.mute, BOLD)); },
      async open() { await clear(svg); const b = box(svg, 180, 110, 600, 210, C.dark); T(svg, 480, 80, 'what pretraining stored', 40, C.dark, BOLD); await wait(600); for (const i of range(7)) { S('path', { d: `M${230 + i * 80} 110 l26 60 l-30 50 l22 100`, fill: 'none', stroke: '#fff3da', 'stroke-width': 7 }, svg); await wait(130); } show(T(svg, 480, 430, 'large steps overwrite it', 44, RED, BOLD)); },
    };
  });

  // ---- the viewer sets up a run ----
  picture('sft-run-yourself', (p, svg) => {
    const g = G(svg), R = [2, 5, 1]; let o = { turns: 1, batch: 16, pass: 3, pack: 0 }, d = G(svg);
    const B = buttons(p, ['One exchange', 'Five exchanges', 'Batch of 16', 'Batch of 32', 'Pack the rows'], i => { if (i < 2) { o.turns = i ? 5 : 1; o.pack = i ? 0 : o.pack; } else if (i < 4) o.batch = i === 2 ? 16 : 32; else { o.pack = 1 - o.pack; if (o.pack) o.turns = 1; } paint(); });
    function paint() {
      const n = o.pack ? 10 : o.turns, rows = 10000 / (o.pack ? 10 : 1), s = Math.ceil(rows / o.batch), tok = s * o.batch * n * 100, u = 40; d.remove(); d = G(svg);
      range(o.batch).forEach(i => talk(d, 50, 45 + i * 11, n, u, 9)); T(d, 50, 32, `one batch: ${o.batch} rows of ${N(n * 100)} tokens`, 28, C.mute, LEFT);
      [['tokens in one batch', N(o.batch * n * 100)], ['steps in one pass', N(s)], ['steps in three passes', N(s * 3)], ['tokens processed', `${N(rows * n * 100 * 3 / 1e6)} million`], ['follow-ups in one row', o.pack ? 'none' : n > 1 ? 4 : 'none']].forEach(([k, v], i) => { T(d, 750, 90 + i * 66, k, 27, C.mute, RIGHT); T(d, 765, 90 + i * 66, v, 33, C.orange, LEFT); });
      lit(B, [o.turns === 1 && !o.pack, o.turns === 5, o.batch === 16, o.batch === 32, !!o.pack]);
      p.caption.innerHTML = '<p>' + (o.pack ? 'The same tokens in ten times fewer steps, and still no follow-up.' : o.turns > 1 ? 'The same number of steps, five times the work, and follow-ups to learn from.' : 'Short rows: a small batch, and nothing to look back at.') + '</p>';
    }
    paint(); return { play: stay(p) };
  });
})();
