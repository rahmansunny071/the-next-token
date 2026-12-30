// Pictures for "The same block, three different sizes". The numbers are from chapter 6, "The question" and section 3, "The parameters".
(function () {
  const { C, S, G, T, fade, hide, pop, chip, tween, wait, picture } = PLAY.film, { el } = PLAY, { pulse, BOLD } = PLAY.film.net, { line, range } = PLAY.film.attention;
  const LEFT = Object.assign({}, BOLD, { 'text-anchor': 'start' }), RIGHT = Object.assign({}, BOLD, { 'text-anchor': 'end' }), PALE = '#e9dcc0', all = l => Promise.all(l);
  const clear = async svg => { const l = [...svg.children]; l.forEach(e => fade(e, 0, 250).catch(() => {})); await wait(270); l.forEach(e => e.remove()); };
  const show = (e, ms) => fade(hide(e), 1, ms || 350), box = (par, x, y, w, h, f, at) => S('rect', Object.assign({ x, y, width: w, height: h, rx: 9, fill: f }, at), par), wide = (b, w, ms) => { const a = +b.getAttribute('width'); return tween(ms || 800, k => b.setAttribute('width', a + (w - a) * k)); };
  // n unit squares in a row, side s
  const squares = (par, x, y, n, s, c) => range(n).map(i => hide(box(par, x + i * (s + 4), y, s, s, c, { rx: 4 }))), light = async (l, ms) => { for (const e of l) { fade(e, 1, 200).catch(() => {}); await wait(ms || 90); } };
  const K = 6; // pixels for one million parameters in the bars

  picture('block-in-squares', (p, svg) => {
    const g = G(svg);
    return {
      async unit() { const b = box(g, 340, 110, 280, 280, C.blue); show(b); await wait(300); T(g, 480, 85, '768', 36, C.ink, BOLD); T(g, 325, 262, '768', 36, C.ink, RIGHT); await wait(1500); T(g, 480, 262, '589,824', 44, '#fff', BOLD); await wait(1800); T(g, 480, 455, 'one square', 38, C.blue, BOLD); },
      async attention() { await clear(svg); T(svg, 480, 70, 'attention', 38, C.blue, BOLD); const N = ['queries', 'keys', 'values', 'output']; for (const [i, t] of N.entries()) { const h = G(svg, 180 + i * 200, 240); box(h, -80, -80, 160, 160, C.blue); T(h, 0, 10, t, 29, '#fff', BOLD); await pop(hide(h), 280); await wait(i ? 700 : 1300); } await wait(600); T(svg, 480, 430, '4 squares', 46, C.blue, BOLD); },
      async forward() { await clear(svg); T(svg, 480, 70, 'feed-forward', 38, C.purple, BOLD); for (const r of [0, 1]) { const y = 130 + r * 140, L = squares(svg, 235, y, 4, 110, C.purple); await wait(400); await light(L, 160); T(svg, 215, y + 66, '768', 30, C.ink, RIGHT); if (!r) T(svg, 461, 115, '4 × 768', 28, C.ink, BOLD); T(svg, 715, y + 66, '4', 44, C.purple, LEFT); await wait(1700); } await show(T(svg, 480, 470, '8 squares', 46, C.purple, BOLD)); },
      async block() { await clear(svg); T(svg, 480, 80, 'one block', 38, C.ink, BOLD); const a = squares(svg, 72, 180, 4, 64, C.blue), f = squares(svg, 72 + 4 * 68, 180, 8, 64, C.purple); await light([...a, ...f], 80); T(svg, 72 + 134, 295, 'attention 4', 30, C.blue, BOLD); T(svg, 72 + 540, 295, 'feed-forward 8', 30, C.purple, BOLD); await wait(1500); T(svg, 72 + 540, 345, 'two thirds', 30, C.purple, BOLD); await wait(1500); const b = box(svg, 890, 180, 3, 64, C.orange, { rx: 0 }); show(b); await show(T(svg, 893, 440, 'biases and norms: a tenth of a percent', 29, C.orange, RIGHT)); line(svg, 'M891 405 V256 m-9 12 l9 -12 l9 12', C.orange, 4); },
    };
  });

  // a model drawn as bars: twelve blocks, the table and the rest, in true proportion
  const bar = (par, x, y, h, v, c, t) => { const b = box(par, x, y, 1, h, c, { rx: 3 }); return wide(b, v * K, 600).then(() => t && T(par, x + v * K / 2, y + h / 2 + 11, t, 27, '#fff', BOLD)); };
  picture('gpt-whole', (p, svg) => {
    const g = G(svg), x0 = 105; T(g, 480, 75, 'GPT-2 small', 38, C.green, BOLD);
    return {
      async blocks() { for (const i of range(12)) { show(box(g, x0 + i * 42.5, 200, 39, 110, C.blue, { rx: 5 }), 200); await wait(110); } T(g, x0 + 255, 175, '12 blocks', 31, C.blue, BOLD); T(g, x0 + 255, 360, '85.1 million', 34, C.blue, BOLD); },
      async table() { const b = box(g, x0 + 512, 200, 1, 110, C.purple, { rx: 5 }); await wide(b, 38.6 * K, 700); T(g, x0 + 628, 175, 'embedding table', 29, C.purple, BOLD); T(g, x0 + 628, 360, '38.6 million', 34, C.purple, BOLD); await wait(3000); await show(T(g, x0 + 628, 267, '31%', 38, '#fff', BOLD)); },
      async rest() { box(g, x0 + 747, 200, 5, 110, C.orange, { rx: 0 }); T(g, x0 + 752, 420, 'positions: 0.8 million', 29, C.orange, RIGHT); await wait(1300); await show(T(g, 480, 490, '124 million', 50, C.ink, BOLD)); },
    };
  });

  picture('bert-same-block', (p, svg) => {
    const g = G(svg);
    return {
      async block() { const at = [['BERT-base', C.orange, ['attention', 'norm', 'feed-forward', 'norm'], 250], ['GPT-2 small', C.green, ['norm', 'attention', 'norm', 'feed-forward'], 710]]; at.forEach(([t, c, L, x]) => { const h = G(g); T(h, x, 65, t, 34, c, BOLD); L.forEach((n, i) => { const y = 350 - i * 82; box(h, x - 150, y, 300, 70, n === 'norm' ? C.gold : n === 'attention' ? C.blue : C.purple); T(h, x, y + 45, n, 28, n === 'norm' ? C.ink : '#fff', BOLD); }); show(h); }); await wait(2500); for (const x of [250, 710]) show(T(g, x, 485, '7,087,872', 42, C.ink, BOLD)); await wait(300); T(g, 480, 485, '=', 46, C.ink, BOLD); },
      async guess() { await clear(svg); for (const [i, [t, v, c, n]] of [['GPT-2 small', 124.4, C.green, '124 million'], ['BERT-base', 109.5, C.orange, '110 million']].entries()) { T(svg, 60, 135 + i * 170, t, 32, c, LEFT); bar(svg, 60, 155 + i * 170, 80, v, c, n); } T(svg, 60 + 124.4 * K, 460, '15 million smaller', 30, C.ink, RIGHT); },
      async table() { await clear(svg); for (const [i, [t, v, c, n]] of [['GPT-2 small', 38.6, C.green, '50,257 rows'], ['BERT-base', 23.4, C.orange, '30,522 rows']].entries()) { const y = 155 + i * 170; T(svg, 60, y - 20, t, 32, c, LEFT); await bar(svg, 60, y, 80, 85.1, C.blue, 'the same blocks'); await bar(svg, 60 + 85.1 * K + 3, y, 80, v, C.purple); T(svg, 60 + 85.1 * K + 3 + v * K / 2, y + (v > 30 ? 50 : 108), n, 26, v > 30 ? '#fff' : C.purple, BOLD); await wait(500); } T(svg, 480, 490, 'the vocabulary makes the difference', 32, C.purple, BOLD); },
    };
  });

  picture('t5-second-stack', (p, svg) => {
    const g = G(svg), s = 46, row = async (y, t, c, parts) => { T(g, 60, y - 22, t, 31, c, LEFT); let x = 60; for (const [n, f, name] of parts) { const L = squares(g, x, y, n, s, f); await light(L, 60); T(g, x + n * 25 - 2, y + s + 34, name, 24, f, BOLD); x += n * 50; await wait(name === 'attention' ? 500 : 700); } };
    return {
      async encoder() { await row(95, 'encoder block: 12', C.orange, [[4, C.blue, 'attention'], [8, C.purple, 'feed-forward']]); },
      async decoder() { await row(305, 'decoder block: 16', C.purple, [[4, C.blue, 'attention'], [4, C.green, 'cross-attention'], [8, C.purple, 'feed-forward']]); await wait(700); const f = T(g, 480, 485, 'a third larger', 38, C.green, BOLD); await show(f); },
      async whole() { await clear(svg); const k = 3.7, B = [['12 encoder blocks', 85, C.orange], ['12 decoder blocks', 113.3, C.purple], ['table', 24.7, C.green]]; let x = 60; T(svg, 60, 120, 'T5-base', 34, C.purple, LEFT); for (const [t, v, c] of B) { const b = box(svg, x, 145, 1, 100, c, { rx: 4 }); await wide(b, v * k - 3, 650); T(svg, x + v * k / 2, 205, t, t === 'table' ? 25 : 29, '#fff', BOLD); x += v * k; await wait(350); } T(svg, x, 120, '223 million', 36, C.ink, RIGHT); await wait(900); T(svg, 60, 340, 'BERT-base', 34, C.orange, LEFT); const b = box(svg, 60, 365, 1, 100, C.blue, { rx: 4 }); await wide(b, 109.5 * k, 700); T(svg, 60 + 109.5 * k + 18, 427, '110 million', 34, C.ink, LEFT); },
    };
  });

  const M = [['BERT-base', C.orange, 85.1, 23.4, 1.0], ['T5-base', C.purple, 198.2, 24.7, 0.002], ['GPT-2 small', C.green, 85.1, 38.6, 0.8]];
  picture('hardly-weighs', (p, svg) => {
    const g = G(svg);
    return {
      async all() { const k = 2.75; [['blocks', C.blue, 160], ['embedding table', C.purple, 330], ['everything else', C.orange, 620]].forEach(([t, c, x]) => { box(g, x, 40, 26, 26, c, { rx: 4 }); T(g, x + 36, 63, t, 25, c, LEFT); }); for (const [i, [t, c, b, e, r]] of M.entries()) { const y = 110 + i * 110; T(g, 255, y + 50, t, 32, c, RIGHT); const a = box(g, 280, y, 1, 76, C.blue, { rx: 0 }), d = box(g, 280 + b * k, y, 1, 76, C.purple, { rx: 0 }); await wide(a, b * k, 450); await wide(d, e * k, 350); box(g, 280 + (b + e) * k, y, Math.max(r * k, 1), 76, C.orange, { rx: 0 }); } await wait(2300); await show(T(g, 480, 490, 'everything else: under 1%', 36, C.orange, BOLD)); },
      async position() { await clear(svg); T(svg, 480, 75, 'numbers spent on position', 34, C.mute, BOLD); for (const [i, [t, v, c]] of [['T5-base', '768', C.purple], ['GPT-2 small', '786,432', C.green]].entries()) { const h = G(svg, 260 + i * 440, 260); box(h, -190, -95, 380, 190, c); T(h, 0, -30, t, 32, '#fff', BOLD); T(h, 0, 48, v, 58, '#fff', BOLD); await pop(hide(h), 300); await wait(1800); } T(svg, 480, 440, 'the total hardly changes', 34, C.ink, BOLD); },
      async recap() { await clear(svg); T(svg, 230, 80, 'BERT-base', 36, C.orange, BOLD); T(svg, 670, 80, 'T5-base', 36, C.purple, BOLD); const st = (x, c, n, t) => { const h = G(svg); range(5).forEach(i => box(h, x - n * 7, 130 + i * 56, n * 14, 46, c)); T(h, x, 455, t, 28, c, BOLD); return show(h); }; st(230, C.orange, 12, 'encoder'); await wait(500); st(560, C.orange, 12, 'encoder'); await wait(700); st(785, C.purple, 16, 'decoder'); },
      async open() { await clear(svg); T(svg, 480, 80, 'one block of GPT-2 small', 34, C.green, BOLD); const L = squares(svg, 72, 130, 12, 64, C.green); await light(L, 60); T(svg, 480, 310, 'one block of a current model', 34, C.dark, BOLD); const R = range(12).map(i => box(svg, 72 + i * 68, 360, 64, 64, 'none', { stroke: C.dark, 'stroke-width': 4, 'stroke-dasharray': '9 8', rx: 4 })); R.forEach(r => show(r)); await wait(500); T(svg, 480, 490, '?', 54, C.orange, BOLD); },
    };
  });

  // ---- the viewer builds the model ----
  picture('count-yourself', (p, svg) => {
    const g = G(svg), bx = p.frame.appendChild(el('div', 'play', '<button>Encoder</button><button>Decoder</button><button>Both</button> <label>Blocks in a stack <input type="range" min="1" max="16" step="1" value="12"></label> <label>Vocabulary <input type="range" min="0" max="2" step="1" value="2"></label>')), B = [...bx.querySelectorAll('button')], I = [...bx.querySelectorAll('input')], V = [[30522, "BERT's"], [32128, "T5's"], [50257, "GPT-2's"]]; let m = 1;
    bx.style.cssText = 'left:2%;right:2%;top:88%;font:16px system-ui,sans-serif'; I.forEach((i, k) => { i.style.cssText = `vertical-align:middle;width:${k ? 70 : 100}px;min-height:28px`; i.oninput = () => paint(); }); B.forEach((b, i) => { b.style.cssText = 'font:600 16px system-ui,sans-serif;min-height:42px;margin-right:6px'; b.onclick = () => { b.blur(); m = i; paint(); }; });
    function paint() {
      const n = +I[0].value, [v, who] = V[I[1].value], u = 0.589824, e = m === 1 ? 0 : 12 * u * n, d = m === 0 ? 0 : (m === 2 ? 16 : 12) * u * n, t = v * 768 / 1e6, k = 2.9, sum = e + d + t, like = n === 12 ? (m === 0 && v === 30522 ? 'the shape of BERT-base' : m === 1 && v === 50257 ? 'the shape of GPT-2 small' : m === 2 && v === 32128 ? 'the shape of T5-base' : '') : '';
      g.textContent = ''; B.forEach((b, i) => { b.style.background = i === m ? C.green : ''; b.style.color = i === m ? '#fff' : ''; b.setAttribute('aria-pressed', i === m); });
      T(g, 480, 68, Math.round(sum) + ' million parameters', 46, C.ink, BOLD); T(g, 480, 115, like, 30, C.green, BOLD);
      let y = 145; for (const [name, w, c, note] of [['encoder', e, C.orange, `${n} × 12 squares`], ['decoder', d, C.purple, `${n} × ${m === 2 ? 16 : 12} squares`], ['table', t, C.blue, `${v.toLocaleString('en-US')} rows, ${who}`]]) { T(g, 190, y + 45, name, 30, w ? c : PALE, RIGHT); if (w) { box(g, 210, y, w * k, 66, c); T(g, 225 + w * k, y + 44, note, 26, c, LEFT); } y += 92; }
      p.caption.innerHTML = '<p>This counts the blocks and the embedding table, at a width of 768. Positions, biases and norms are left out: they are under 1%. The table counts once, whatever uses it.</p>';
    }
    paint(); return { async play() { p.caption.parentNode.style.marginBottom = p.caption.style.minHeight = '0'; PLAY.follow(); await wait(4000); } };
  });
})();
