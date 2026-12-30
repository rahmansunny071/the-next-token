// Pictures for "What a training token teaches". The numbers are from chapter 6, sections 2 and 5.
(function () {
  const { C, S, G, T, fly, fade, hide, pop, chip, tween, wait, picture } = PLAY.film, { el } = PLAY, { pulse, BOLD } = PLAY.film.net, { line, range } = PLAY.film.attention;
  const LEFT = Object.assign({}, BOLD, { 'text-anchor': 'start' }), RIGHT = Object.assign({}, BOLD, { 'text-anchor': 'end' }), RED = '#b3372a', PALE = '#e9dcc0', all = l => Promise.all(l);
  const clear = async svg => { const l = [...svg.children]; l.forEach(e => fade(e, 0, 250).catch(() => {})); await wait(270); l.forEach(e => e.remove()); };
  const show = (e, ms) => fade(hide(e), 1, ms || 350), box = (par, x, y, w, h, f, at) => S('rect', Object.assign({ x, y, width: w, height: h, rx: 9, fill: f }, at), par), wide = (b, w, ms) => { const a = +b.getAttribute('width'); return tween(ms || 800, k => b.setAttribute('width', a + (w - a) * k)); };
  // one sequence as a field of small tokens, 32 in a row
  const field = (par, x, y, n, s, of) => range(n).map(i => box(par, x + (i % of) * s, y + Math.floor(i / of) * s, s - 2, s - 2, PALE, { rx: 2 }));

  picture('paid-and-graded', (p, svg) => {
    const g = G(svg);
    return {
      async pay() { const m = G(g); box(m, 400, 170, 160, 170, C.dark); T(m, 480, 266, 'model', 34, '#fff', BOLD); T(g, 700, 420, 'paid for', 34, C.blue, BOLD); T(g, 700, 480, 'graded', 34, C.orange, BOLD); const L = range(8).map(i => box(g, 60 + i * 41, 235, 34, 40, C.blue, { rx: 5 })); await wait(300); for (const [i, b] of [...L].reverse().entries()) { const x0 = +b.getAttribute('x'), x1 = 890 - i * 41, on = i % 3 === 1; tween(1500, k => { b.setAttribute('x', x0 + (x1 - x0) * k); if (k > .55 && on) b.setAttribute('fill', C.orange); }).catch(() => {}); await wait(330); } g.appendChild(m); },
      async gpt() { await clear(svg); T(svg, 480, 80, 'GPT-2 small', 38, C.green, BOLD); const L = range(14).map(i => box(svg, 95 + i * 56, 210, 48, 60, C.blue, { rx: 6 })); L.forEach(l => show(l)); await wait(700); for (const l of L) { l.setAttribute('fill', C.orange); await wait(130); } await wait(300); T(svg, 480, 370, 'every token paid for is graded', 36, C.orange, BOLD); },
    };
  });

  picture('graded-share', (p, svg) => {
    const g = G(svg); let L;
    return {
      async guess() { T(g, 480, 55, 'one sequence of BERT: 512 tokens', 32, C.orange, BOLD); L = field(g, 128, 80, 512, 22, 32); L.forEach(l => { l.setAttribute('fill', C.blue); }); await show(L[0].parentNode, 500); },
      async bert() { let n = 0; for (let i = 0; i < 512 && n < 77; i++) if ((i * 77) % 512 < 77) { L[i].setAttribute('fill', C.gold); n++; if (n % 3 === 0) await wait(25); } await wait(400); T(g, 480, 485, '77 graded: 15%', 42, C.ink, BOLD); },
      async tfive() { await clear(svg); T(svg, 480, 50, 'one sequence of T5: 640 tokens', 32, C.purple, BOLD); const h = G(svg), F = field(h, 160, 68, 640, 20, 32).map((b, i) => { b.setAttribute('fill', C.blue); if (i >= 512) b.setAttribute('y', +b.getAttribute('y') + 10); return b; }); await show(h, 400); await wait(700); for (const [i, b] of F.slice(512).entries()) { b.setAttribute('fill', C.gold); if (i % 4 === 0) await wait(20); } T(svg, 480, 523, '128 graded: 20%', 36, C.ink, BOLD); },
      async won() { await clear(svg); T(svg, 480, 65, 'graded, of what is paid for', 32, C.mute, BOLD); for (const [i, [t, v, c]] of [['BERT', 15, C.orange], ['T5', 20, C.purple], ['GPT-2 small', 100, C.green]].entries()) { const y = 110 + i * 125; T(svg, 280, y + 56, t, 34, c, RIGHT); box(svg, 300, y, 500, 84, PALE); const b = box(svg, 300, y, 1, 84, c); await wide(b, v * 5, 600); T(svg, 818, y + 56, v + '%', 38, c, LEFT); } },
    };
  });

  const ROW = [['BERT-base', '1.1 hours', 1.1, C.orange], ['T5-base', '1 hour', 1, C.purple], ['GPT-2 small', '1.3 hours', 1.3, C.green], ['Llama 3.2 1B', '13 hours', 13, C.blue], ['Qwen3-4B', '42 hours', 42, C.dark]];
  picture('billion-each', (p, svg) => {
    const g = G(svg), bars = async (par, l, k, y0, step, gap) => { for (const [i, [t, v, h, c]] of l.entries()) { const y = y0 + i * step; T(par, 270, y + step * .45, t, 31, c, RIGHT); const b = box(par, 290, y, 1, step * .7, c, { rx: 4 }); await wide(b, h * k, 550); T(par, 306 + h * k, y + step * .45, v, 32, c, LEFT); await wait(gap[i] || 0); } };
    return {
      async small() { T(g, 480, 65, 'one billion tokens on one accelerator', 34, C.mute, BOLD); await wait(900); await bars(g, ROW.slice(0, 3), 320, 115, 125, [500, 500, 0]); },
      async large() { await clear(svg); T(svg, 480, 55, 'one billion tokens on one accelerator', 34, C.mute, BOLD); await bars(svg, ROW, 11, 85, 88, [0, 0, 0, 1200]); },
    };
  });

  picture('largest-is-cheapest', (p, svg) => {
    const g = G(svg);
    return {
      async size() { T(g, 250, 60, 'parameters', 32, C.mute, BOLD); T(g, 710, 60, 'a billion tokens', 32, C.mute, BOLD); for (const [i, [t, n, v, h, c]] of [['BERT', '110 M', 110, 1.1, C.orange], ['GPT-2', '124 M', 124, 1.3, C.green], ['T5', '223 M', 223, 1, C.purple]].entries()) { const x = 110 + i * 140, u = 570 + i * 140, a = box(g, x - 50, 420 - v * 1.35, 100, v * 1.35, c), b = box(g, u - 50, 420 - h * 200, 100, h * 200, c); show(a); show(b); T(g, x, 460, t, 30, c, BOLD); T(g, u, 460, t, 30, c, BOLD); T(g, x, 405 - v * 1.35, n, 27, c, BOLD); T(g, u, 405 - h * 200, h + ' h', 27, c, BOLD); await wait(500); } },
      async why() { await clear(svg); T(svg, 480, 60, "T5's tokens", 34, C.purple, BOLD); const x = 130, w = 700; for (const [i, [t, n, a, b, hgt, c]] of [['encoder', '80%', 0, .8, 85, C.orange], ['decoder', '20%', .8, .2, 138, C.purple]].entries()) { const h = G(svg); box(h, x + a * w + i * 5, 380 - hgt * 1.8, b * w, hgt * 1.8, c, { rx: 4 }); T(h, x + (a + b / 2) * w, 320, n, 44, '#fff', BOLD); T(h, x + (a + b / 2) * w, 425, t, 32, c, BOLD); await show(h); await wait(700); } T(svg, 480, 490, 'taller: more parameters for each token', 28, C.mute, BOLD); },
      async rule() { await clear(svg); for (const [i, [t, k, s, c]] of [['one stack', ['blocks'], 'the count predicts the cost', C.green], ['two stacks', ['encoder', 'decoder'], 'it does not', RED]].entries()) { const cx = 250 + i * 460, h = G(svg); T(h, cx, 80, t, 36, C.ink, BOLD); k.forEach((n, j) => { const X = cx + (j - (k.length - 1) / 2) * 180; range(5).forEach(r => box(h, X - 80, 120 + r * 52, 160, 44, i ? [C.orange, C.purple][j] : C.blue)); }); T(h, cx, 445, s, 30, c, BOLD); await show(h); await wait(1700); } },
    };
  });

  picture('published-runs', (p, svg) => {
    const g = G(svg), row = async (y, t, n, w, s, c) => { T(g, 60, y - 20, t, 33, c, LEFT); const b = box(g, 60, y, 1, 96, c); await wide(b, w, 800); T(g, 85, y + 60, n, 34, '#fff', LEFT); if (s) { await wait(1900); T(g, 78 + w, y + 60, s, 36, c, LEFT); } };
    return {
      async bert() { await row(110, 'BERT-base', '43 billion tokens', 645, '2 days', C.orange); },
      async tfive() { await row(330, 'T5-base', '34 billion input tokens', 510, '', C.purple); },
      async twenty() { await clear(svg); T(svg, 480, 75, '20 tokens for every parameter', 36, C.ink, BOLD); await wait(1100); for (const [i, [t, v, c]] of [['GPT-2 small', '3 hours', C.green], ['Qwen3-4B', '140 days', C.dark]].entries()) { const h = G(svg, 260 + i * 440, 290); box(h, -190, -110, 380, 220, c); T(h, 0, -35, t, 34, '#fff', BOLD); T(h, 0, 55, v, 60, '#fff', BOLD); await pop(hide(h), 300); await wait(1500); } },
      async recap() { await clear(svg); T(svg, 480, 70, "T5's tokens", 34, C.purple, BOLD); const L = range(20).map(i => hide(S('circle', { cx: 100 + i * 40, cy: 150, r: 15, fill: i < 16 ? C.orange : C.purple }, svg))); for (const l of L) { fade(l, 1, 150).catch(() => {}); await wait(45); } for (const [x, w, t, c] of [[400, 380, 'encoder: cheaper', C.orange], [800, 220, 'decoder', C.purple]]) { box(svg, x - w / 2, 260, w, 130, c); T(svg, x, 338, t, 34, '#fff', BOLD); } line(svg, 'M400 180 V245 m-14 -16 l14 16 l14 -16', C.orange, 6); line(svg, 'M800 180 V245 m-14 -16 l14 16 l14 -16', C.purple, 6); },
      async open() { await clear(svg); const A = ['the mask', 'the vocabulary', 'the width'], B = ['parameters', 'training state', 'activations', 'compute']; A.forEach((t, i) => chip(svg, 220, 135 + i * 130, t, { size: 32, w: 290, fill: C.orange, ink: '#fff' })); B.forEach((t, i) => chip(svg, 740, 90 + i * 115, t, { size: 32, w: 290, fill: [C.green, C.purple, C.gold, C.blue][i], ink: i === 2 ? C.ink : '#fff' })); await wait(400); await show(T(svg, 480, 290, '?', 120, C.ink, BOLD)); },
    };
  });

  // ---- the viewer sets the text ----
  picture('teach-yourself', (p, svg) => {
    const g = G(svg), M = [['BERT-base', 109.1, 77 / 512, C.orange], ['T5-base', 0.8 * 85 + 0.2 * 137.9, 0.2, C.purple], ['GPT-2 small', 123.7, 1, C.green], ['Llama 3.2 1B', 1235.8, 1, C.blue], ['Qwen3-4B', 4022.5, 1, C.dark]], bx = p.frame.appendChild(el('div', 'play', M.map(m => `<button>${m[0]}</button>`).join('') + ' <label>Text <input type="range" min="0" max="6" step="1" value="3"></label>')), B = [...bx.querySelectorAll('button')], I = bx.querySelector('input'), D = [1, 2, 5, 10, 20, 43, 80]; let m = 2;
    bx.style.cssText = 'left:2%;right:2%;top:88%;font:16px system-ui,sans-serif'; I.style.cssText = 'vertical-align:middle;width:130px;min-height:28px'; I.oninput = () => paint(); B.forEach((b, i) => { b.style.cssText = 'font:600 15px system-ui,sans-serif;min-height:42px;margin-right:5px;padding:0 9px'; b.onclick = () => { b.blur(); m = i; paint(); }; });
    function paint() {
      const [name, N, s, c] = M[m], d = D[I.value], h = 6 * N * 1e6 * d * 1e9 / 1.6e14 / 3600, time = h < 47.5 ? (h < 9.95 ? h.toFixed(1) : Math.round(h)) + ' hours' : Math.round(h / 24) + ' days', k = 700 / 80, gr = d * s;
      g.textContent = ''; B.forEach((b, i) => { b.style.background = i === m ? C.green : ''; b.style.color = i === m ? '#fff' : ''; b.setAttribute('aria-pressed', i === m); });
      T(g, 480, 62, name, 34, c, BOLD); T(g, 480, 135, time, 68, C.ink, BOLD); T(g, 480, 175, 'on one accelerator', 27, C.mute, BOLD);
      T(g, 60, 225, 'paid for: ' + d + ' billion tokens', 29, C.blue, LEFT); box(g, 60, 240, d * k, 56, C.blue, { rx: 4 }); T(g, 60, 340, 'graded: ' + (gr < 0.95 ? Math.round(gr * 1000) + ' million' : +gr.toFixed(1) + ' billion'), 29, C.orange, LEFT); box(g, 60, 355, Math.max(gr * k, 2), 56, C.orange, { rx: 4 });
      p.caption.innerHTML = '<p>' + (m === 0 ? 'BERT is graded on the hidden 15% of what it reads.' : m === 1 ? 'T5 reads 80% of the text with its encoder and is graded on the 20% that its decoder writes.' : 'A decoder alone is graded on every token it reads.') + ' The accelerator does 1.6 × 10<sup>14</sup> useful FLOPs a second.</p>';
    }
    paint(); return { async play() { p.caption.parentNode.style.marginBottom = p.caption.style.minHeight = '0'; PLAY.follow(); await wait(4000); } };
  });
})();
