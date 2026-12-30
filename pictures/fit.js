// Pictures for "Will it fit? The memory of each model". The numbers are from chapter 6, "The question" and section 4, "The memory".
(function () {
  const { C, S, G, T, fly, fade, hide, pop, chip, tween, wait, picture } = PLAY.film, { el } = PLAY, { pulse, BOLD } = PLAY.film.net, { line, range } = PLAY.film.attention;
  const LEFT = Object.assign({}, BOLD, { 'text-anchor': 'start' }), RIGHT = Object.assign({}, BOLD, { 'text-anchor': 'end' }), RED = '#b3372a', PALE = '#e9dcc0', all = l => Promise.all(l);
  const clear = async svg => { const l = [...svg.children]; l.forEach(e => fade(e, 0, 250).catch(() => {})); await wait(270); l.forEach(e => e.remove()); };
  const show = (e, ms) => fade(hide(e), 1, ms || 350), box = (par, x, y, w, h, f, at) => S('rect', Object.assign({ x, y, width: w, height: h, rx: 9, fill: f }, at), par), wide = (b, w, ms) => { const a = +b.getAttribute('width'); return tween(ms || 800, k => b.setAttribute('width', a + (w - a) * k)); };
  const laptop = (par, x, y, t) => { const h = G(par, x, y); box(h, -150, -190, 300, 190, C.dark); box(h, -132, -172, 264, 154, '#fffaf0'); S('path', { d: 'M-190 15 H190 L220 55 H-220 Z', fill: C.mute }, h); T(h, 0, 130, t, 30, C.ink, BOLD); return h; };

  picture('laptop-question', (p, svg) => {
    const g = G(svg);
    return {
      async run() { T(g, 480, 525, 'Qwen3-4B', 36, C.dark, BOLD); const a = laptop(g, 240, 290, 'to run'), b = laptop(g, 720, 290, 'to train'); await all([show(a), show(b)]); const x = chip(g, 240, 195, '8 GB', { size: 44, w: 190, fill: C.green, ink: '#fff' }); await pop(hide(x), 300); await wait(1500); const y = G(g, 720, 110); box(y, -210, -90, 420, 180, C.purple); T(y, 0, 20, '64 GB', 66, '#fff', BOLD); await pop(hide(y), 350); await wait(1800); T(g, 240, 478, 'fits', 40, C.green, BOLD); T(g, 720, 478, 'does not fit', 40, RED, BOLD); },
      async small() { await clear(svg); T(svg, 480, 65, 'to train, before any text', 32, C.mute, BOLD); for (const [i, [t, v, c]] of [['GPT-2 small', 1.99, C.green], ['BERT-base', 1.75, C.orange], ['T5-base', 3.57, C.purple]].entries()) { const y = 110 + i * 100; T(svg, 270, y + 46, t, 32, c, RIGHT); const b = box(svg, 295, y, 1, 68, c); await wide(b, v * 120, 500); T(svg, 282 + v * 120, y + 46, v + ' GB', 32, '#fff', RIGHT); await wait(500); } line(svg, 'M775 95 V400', RED, 5); T(svg, 775, 445, '4 GB', 34, RED, BOLD); },
      async between() { await clear(svg); T(svg, 480, 70, 'Llama 3.2 1B', 38, C.blue, BOLD); for (const [i, [t, v, w, c]] of [['to run', '2.5 GB', 65, C.green], ['to train', '20 GB', 520, C.purple]].entries()) { const y = 150 + i * 150; T(svg, 230, y + 62, t, 34, c, RIGHT); const b = box(svg, 255, y, 1, 100, c); await wide(b, w, 600); T(svg, 272 + w, y + 64, v, 38, c, LEFT); await wait(700); } },
    };
  });

  const bricks = (par, x, y, n, c) => range(12).map(i => box(par, x, y - i * 26, n, 21, c, { rx: 4 }));
  picture('length-decides', (p, svg) => {
    const g = G(svg); T(g, 480, 50, 'kept for the backward pass', 31, C.mute, BOLD);
    const kept = async (x, w, c, t, n, v) => { T(g, x, 455, t, 31, c, BOLD); T(g, x, 498, n, 26, C.mute, BOLD); for (const b of bricks(g, x - w / 2, 385, w, c).map(hide)) { fade(b, 1, 180).catch(() => {}); await wait(90); } return v; };
    return {
      async kept() { await kept(270, 340, C.green, 'GPT-2 small', '1,024 tokens'); await wait(1800); await show(T(g, 455, 262, '170 MB', 40, C.green, LEFT)); },
      async half() { await kept(720, 170, C.orange, 'BERT-base', '512 tokens'); await wait(900); await show(T(g, 818, 262, '85 MB', 36, C.orange, LEFT)); },
      async sides() { await clear(svg); T(svg, 480, 60, 'T5-base', 36, C.purple, BOLD); const X = [[290, 170, C.orange, 'encoder', '512 in', '85 MB'], [680, 43, C.purple, 'decoder', '128 out', '21 MB']]; for (const [x, w, c, t, n, v] of X) { const l = bricks(svg, x - w / 2, 385, w, c).map(hide); T(svg, x, 455, t, 31, c, BOLD); T(svg, x, 498, n, 28, C.mute, BOLD); for (const b of l) { fade(b, 1, 150).catch(() => {}); await wait(50); } T(svg, x + w / 2 + 20, 250, v, 38, c, LEFT); await wait(900); } },
    };
  });

  picture('who-writes-scores', (p, svg) => {
    const g = G(svg), N = 16, W = 34, R = [['BERT, classifying', C.orange], ['T5', C.purple], ['GPT-2 small', C.green]].map(([t, c], r) => { const y = 105 + r * 145; T(g, 285, y + 40, t, 29, c, RIGHT); return [range(N).map(i => box(g, 310 + i * W, y + 14, 28, 34, C.blue, { rx: 4 })), c, y]; }), score = async (r, from) => { const [L, c, y] = R[r]; for (const i of range(N).filter(i => i >= from)) { show(box(g, 310 + i * W + 4, y - 66, 20, 72, c, { rx: 4 }), 200).catch(() => {}); await wait(60); } };
    return {
      async rows() { for (const [L] of R) L.forEach(hide); for (const [L] of R) for (const l of L) { show(l, 180).catch(() => {}); await wait(12); } await wait(200); },
      async gpt() { await score(2, 0); await wait(900); T(g, 850, 490, '206 MB', 34, C.green, RIGHT); },
      async others() { await score(1, 13); T(g, 735, 210, '16 MB', 32, C.purple, RIGHT); T(g, 560, 210, 'only the output', 26, C.mute, RIGHT); await wait(3300); for (const i of [0, 1]) await pop(hide(chip(g, 330 + i * 60, 65, '', { size: 24, w: 44, fill: C.orange, ink: '#fff' })), 250); T(g, 440, 75, 'two numbers', 28, C.orange, LEFT); },
    };
  });

  picture('batch-of-32', (p, svg) => {
    const g = G(svg), P = [['training state', C.purple], ['activations', C.gold], ['logits', C.orange]], key = par => P.forEach(([t, c], i) => { box(par, 200 + i * 225, 32, 24, 24, c, { rx: 4 }); T(par, 232 + i * 225, 53, t, 25, C.ink, LEFT); });
    const row = async (par, y, h, t, c, v, k, x0) => { let x = x0; const out = []; for (const [i, n] of v.entries()) { if (!n) continue; const b = box(par, x, y, 1, h, P[i][1], { rx: 3 }); await wide(b, Math.max(n * k, 2), 450); x += n * k + 2; out.push(b); } return x; };
    return {
      async grow() { key(g); T(g, 480, 105, 'GPT-2 small', 32, C.green, BOLD); const k = 50, V = [1.99, 0.17, 0.206]; T(g, 60, 160, 'one sequence', 28, C.mute, LEFT); await row(g, 175, 80, '', 0, V, k, 60); await wait(1500); T(g, 60, 320, '32 sequences', 28, C.mute, LEFT); await row(g, 335, 80, '', 0, [1.99, 5.4, 6.6], k, 60); T(g, 60 + 1.99 * k / 2, 385, '1.99', 27, '#fff', BOLD); T(g, 60 + 4.69 * k, 385, '5.4 GB', 29, C.ink, BOLD); T(g, 60 + 10.7 * k, 385, '6.6 GB', 29, '#fff', BOLD); },
      async totals() { await clear(svg); key(svg); for (const [i, [t, v, s, c]] of [['GPT-2 small', [1.99, 5.4, 6.6], '14 GB', C.green], ['BERT-base, classifying', [1.75, 2.7, 0], '4.5 GB', C.orange]].entries()) { const y = 155 + i * 175; T(svg, 60, y - 18, t, 32, c, LEFT); const x = await row(svg, y, 90, '', 0, v, 48, 60); T(svg, x + 18, y + 58, s, 40, c, LEFT); await wait(i ? 200 : 700); } },
      async qwen() { await clear(svg); key(svg); T(svg, 480, 120, 'Qwen3-4B, 32 sequences', 34, C.dark, BOLD); await row(svg, 165, 120, '', 0, [64.4, 599, 159], 1.02, 60); T(svg, 60 + 365, 236, '599 GB', 36, C.ink, BOLD); T(svg, 60 + 760, 236, '159', 32, '#fff', BOLD); T(svg, 93, 236, '64', 30, '#fff', BOLD); await wait(1000); await show(T(svg, 480, 390, '823 GB', 84, RED, BOLD)); await wait(1000); T(svg, 480, 470, 'not one batch on one device', 34, RED, BOLD); },
      async tools() { await clear(svg); for (const [i, [t, c]] of [['one or two sequences', C.dark], ['gradient accumulation', C.blue], ['activation checkpointing', C.gold], ['the loss in chunks', C.orange]].entries()) { await pop(hide(chip(svg, 480, 95 + i * 112, t, { size: 38, w: 580, fill: c, ink: c === C.gold ? C.ink : '#fff' })), 280); await wait(i ? 1100 : 1500); } },
      async recap() { await clear(svg); T(svg, 480, 80, '32 sequences for one', 34, C.mute, BOLD); for (const [i, [t, c]] of P.entries()) { const y = 130 + i * 120; T(svg, 330, y + 50, t, 32, c === C.gold ? C.ink : c, RIGHT); const b = box(svg, 355, y, i ? 14 : 330, 74, c); if (i) await wide(b, 448, 600); T(svg, i ? 820 : 700, y + 49, i ? '× 32' : 'no change', 32, c === C.gold ? C.ink : c, LEFT); } },
      async open() { await clear(svg); for (const [i, [t, c, L]] of [['BERT, classifying', C.orange, false], ['GPT-2 small', C.green, true]].entries()) { const x = 260 + i * 440, h = G(svg); T(h, x, 70, t, 33, c, BOLD); range(4).forEach(k => box(h, x - 130, 260 + k * 60, 260, 50, C.blue)); T(h, x, 526, '12 blocks', 28, C.blue, BOLD); box(h, x - 130, 130, 260, 100, L ? C.purple : 'none', L ? {} : { stroke: PALE, 'stroke-width': 5, 'stroke-dasharray': '12 10' }); T(h, x, 190, L ? 'output layer' : 'none', 30, L ? '#fff' : C.mute, BOLD); await show(h); await wait(400); } },
    };
  });

  // ---- the viewer raises the batch ----
  picture('fit-yourself', (p, svg) => {
    const g = G(svg), M = [['BERT-base', 1.752, 0.0849, 0, 'BERT classifies here, with 512 tokens in a sequence'], ['T5-base', 3.566, 0.1062, 0.01645, 'T5 reads 512 tokens and writes 128'], ['GPT-2 small', 1.991, 0.1699, 0.2058, 'GPT-2 small has 1,024 tokens in a sequence'], ['Llama 3.2 1B', 19.77, 1.7448, 1.0507, 'Llama has 2,048 tokens in a sequence'], ['Qwen3-4B', 64.36, 18.7234, 4.979, 'Qwen has 8,192 tokens in a sequence']], bx = p.frame.appendChild(el('div', 'play', M.map(m => `<button>${m[0]}</button>`).join('') + ' <label>Sequences <input type="range" min="0" max="5" step="1" value="0"></label>')), B = [...bx.querySelectorAll('button')], I = bx.querySelector('input'); let m = 2;
    bx.style.cssText = 'left:2%;right:2%;top:88%;font:16px system-ui,sans-serif'; I.style.cssText = 'vertical-align:middle;width:120px;min-height:28px'; I.oninput = () => paint(); B.forEach((b, i) => { b.style.cssText = 'font:600 15px system-ui,sans-serif;min-height:42px;margin-right:5px;padding:0 9px'; b.onclick = () => { b.blur(); m = i; paint(); }; });
    function paint() {
      const q = 2 ** I.value, [, s, a, l, note] = M[m], V = [s, a * q, l * q], top = s + 32 * (a + l), sum = V[0] + V[1] + V[2], gb = v => v < 0.995 ? Math.round(v * 1000) + ' MB' : v < 9.95 ? v.toFixed(1) + ' GB' : Math.round(v) + ' GB';
      g.textContent = ''; B.forEach((b, i) => { b.style.background = i === m ? C.green : ''; b.style.color = i === m ? '#fff' : ''; b.setAttribute('aria-pressed', i === m); });
      T(g, 480, 75, gb(sum), 64, C.ink, BOLD); T(g, 480, 120, q > 1 ? q + ' sequences' : 'one sequence', 30, C.mute, BOLD);
      [['training state', C.purple], ['activations', C.gold], ['logits', C.orange]].forEach(([t, c], i) => { const y = 150 + i * 92, w = Math.max(V[i] / top * 760, V[i] ? 2 : 0); T(g, 265, y + 45, t, 29, c === C.gold ? C.ink : c, RIGHT); box(g, 285, y, w, 66, c, { rx: 4 }); T(g, w > 420 ? 285 + w - 15 : 300 + w, y + 45, V[i] ? gb(V[i]) : 'none', 29, w > 420 ? (c === C.gold ? C.ink : '#fff') : c === C.gold ? C.ink : c, w > 420 ? RIGHT : LEFT); });
      p.caption.innerHTML = '<p>' + note + '. The training state stays as the batch grows. The activations and the logits grow with it. The bars are drawn to the scale of each model.</p>';
    }
    paint(); return { async play() { p.caption.parentNode.style.marginBottom = p.caption.style.minHeight = '0'; PLAY.follow(); await wait(4000); } };
  });
})();
